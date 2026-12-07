const net = require('net');
const tls = require('tls');
const crypto = require('crypto');

/**
 * Zero-dependency SMTP client supporting SSL/TLS (465) and STARTTLS (587)
 * with AUTH LOGIN and RFC 2045 MIME multipart attachments.
 */
function encodeHeader(text) {
  const str = String(text || '').replace(/[\r\n]+/g, ' ');
  if (/^[\x20-\x7E]*$/.test(str)) return str;
  return `=?UTF-8?B?${Buffer.from(str, 'utf8').toString('base64')}?=`;
}

function wrapBase64(b64) {
  return b64.replace(/.{1,76}/g, '$&\r\n').trimEnd();
}

function dotStuff(raw) {
  return raw.replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');
}

function buildMimeMessage({ from, to, replyTo, subject, textBody, htmlBody, attachment }) {
  const boundaryMix = `----rytm-mix-${crypto.randomBytes(8).toString('hex')}`;
  const boundaryAlt = `----rytm-alt-${crypto.randomBytes(8).toString('hex')}`;

  const headers = [
    `From: ${from}`,
    `To: ${to}`,
    replyTo ? `Reply-To: ${replyTo}` : null,
    `Subject: ${encodeHeader(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomBytes(12).toString('hex')}@rytmhealth.local>`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundaryMix}"`,
  ]
    .filter(Boolean)
    .join('\r\n');

  const parts = [];

  // Alternative plain + HTML body
  parts.push(
    [
      `--${boundaryMix}`,
      `Content-Type: multipart/alternative; boundary="${boundaryAlt}"`,
      '',
      `--${boundaryAlt}`,
      'Content-Type: text/plain; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      wrapBase64(Buffer.from(textBody || '', 'utf8').toString('base64')),
      '',
      `--${boundaryAlt}`,
      'Content-Type: text/html; charset=utf-8',
      'Content-Transfer-Encoding: base64',
      '',
      wrapBase64(Buffer.from(htmlBody || textBody || '', 'utf8').toString('base64')),
      '',
      `--${boundaryAlt}--`,
    ].join('\r\n')
  );

  // Optional resume attachment
  if (attachment && attachment.buffer && attachment.filename) {
    const safeFile = String(attachment.filename).replace(/["\r\n]/g, '');
    const mimeType = attachment.contentType || 'application/octet-stream';
    parts.push(
      [
        `--${boundaryMix}`,
        `Content-Type: ${mimeType}; name="${safeFile}"`,
        `Content-Disposition: attachment; filename="${safeFile}"`,
        'Content-Transfer-Encoding: base64',
        '',
        wrapBase64(attachment.buffer.toString('base64')),
      ].join('\r\n')
    );
  }

  parts.push(`--${boundaryMix}--`);
  return `${headers}\r\n\r\n${parts.join('\r\n')}\r\n`;
}

function createLineReader(socket) {
  let buffer = '';
  const waiters = [];

  const onData = (chunk) => {
    buffer += chunk.toString('utf8');
    while (waiters.length) {
      const idx = buffer.indexOf('\r\n');
      if (idx === -1) break;
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      const next = waiters.shift();
      next.resolve(line);
    }
  };

  const onError = (err) => {
    while (waiters.length) waiters.shift().reject(err);
  };

  const onClose = () => {
    while (waiters.length) waiters.shift().reject(new Error('SMTP connection closed unexpectedly'));
  };

  socket.on('data', onData);
  socket.on('error', onError);
  socket.on('close', onClose);

  const readLine = () =>
    new Promise((resolve, reject) => {
      const idx = buffer.indexOf('\r\n');
      if (idx !== -1) {
        const line = buffer.slice(0, idx);
        buffer = buffer.slice(idx + 2);
        return resolve(line);
      }
      waiters.push({ resolve, reject });
    });

  const readResponse = async () => {
    const lines = [];
    while (true) {
      const line = await readLine();
      lines.push(line);
      if (line.length >= 4 && line[3] === ' ') {
        return { code: parseInt(line.slice(0, 3), 10), lines };
      }
      if (line.length === 3) {
        return { code: parseInt(line, 10), lines };
      }
    }
  };

  const detach = () => {
    socket.off('data', onData);
    socket.off('error', onError);
    socket.off('close', onClose);
  };

  return { readResponse, detach };
}

async function sendSmtpMail(smtp, mail) {
  const host = String(smtp.host || '').trim();
  const port = Number(smtp.port) || 587;
  const user = String(smtp.user || '').trim();
  const pass = String(smtp.pass || '');
  const useImplicitTls = smtp.secure === true || port === 465;

  if (!host) throw new Error('SMTP host is not configured');

  let socket = await new Promise((resolve, reject) => {
    const conn = useImplicitTls
      ? tls.connect({ host, port, servername: host, rejectUnauthorized: true }, () => resolve(conn))
      : net.connect({ host, port }, () => resolve(conn));
    conn.setTimeout(15000, () => {
      conn.destroy(new Error('SMTP connection timed out'));
    });
    conn.once('error', reject);
  });

  let reader = createLineReader(socket);

  const sendCmd = async (cmd, expectedCodes) => {
    socket.write(`${cmd}\r\n`);
    const resp = await reader.readResponse();
    if (!expectedCodes.includes(resp.code)) {
      throw new Error(`SMTP error (${resp.code}): ${resp.lines.join(' | ')}`);
    }
    return resp;
  };

  try {
    const greeting = await reader.readResponse();
    if (greeting.code !== 220) {
      throw new Error(`Unexpected SMTP greeting (${greeting.code}): ${greeting.lines.join(' ')}`);
    }

    const ehloResp = await sendCmd('EHLO rytmhealth.local', [250]);
    const supportsStartTls = ehloResp.lines.some((l) => /STARTTLS/i.test(l));

    if (!useImplicitTls && supportsStartTls) {
      await sendCmd('STARTTLS', [220]);
      reader.detach();
      socket = await new Promise((resolve, reject) => {
        const tlsSock = tls.connect({ socket, servername: host, rejectUnauthorized: true }, () => resolve(tlsSock));
        tlsSock.once('error', reject);
      });
      reader = createLineReader(socket);
      await sendCmd('EHLO rytmhealth.local', [250]);
    }

    if (user && pass) {
      await sendCmd('AUTH LOGIN', [334]);
      await sendCmd(Buffer.from(user, 'utf8').toString('base64'), [334]);
      await sendCmd(Buffer.from(pass, 'utf8').toString('base64'), [235]);
    }

    const envelopeFrom = (smtp.fromEmail || user || 'noreply@rytmhealth.org').replace(/[<>]/g, '');
    const recipients = String(mail.to || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!recipients.length) throw new Error('No recipient email address specified');

    await sendCmd(`MAIL FROM:<${envelopeFrom}>`, [250]);
    for (const rcpt of recipients) {
      await sendCmd(`RCPT TO:<${rcpt.replace(/[<>]/g, '')}>`, [250, 251]);
    }

    await sendCmd('DATA', [354]);
    const fromHeader = smtp.fromName
      ? `${encodeHeader(smtp.fromName)} <${envelopeFrom}>`
      : `<${envelopeFrom}>`;

    const mime = buildMimeMessage({
      from: fromHeader,
      to: recipients.join(', '),
      replyTo: mail.replyTo,
      subject: mail.subject,
      textBody: mail.textBody,
      htmlBody: mail.htmlBody,
      attachment: mail.attachment,
    });

    socket.write(`${dotStuff(mime)}\r\n.\r\n`);
    const dataResp = await reader.readResponse();
    if (dataResp.code !== 250) {
      throw new Error(`SMTP DATA failed (${dataResp.code}): ${dataResp.lines.join(' ')}`);
    }

    try {
      await sendCmd('QUIT', [221]);
    } catch {
      // Ignore disconnect after QUIT
    }
    return { ok: true };
  } finally {
    socket.destroy();
  }
}

module.exports = { sendSmtpMail };
