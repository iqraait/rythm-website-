const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { sendSmtpMail } = require('./smtp-mailer');

const PORT = Number(process.env.PORT) || 4100;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const SMTP_FILE = path.join(DATA_DIR, 'smtp-config.json');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'applications.json');
const UPLOADS_DIR = path.join(ROOT, 'uploads');
const RESUMES_DIR = path.join(UPLOADS_DIR, 'resumes');

// Ensure required folders exist
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });
fs.mkdirSync(RESUMES_DIR, { recursive: true });

// Password hashing helper (PBKDF2)
function hashPassword(password, salt) {
  return crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256').toString('hex');
}

function getOrCreateAuthConfig() {
  if (!fs.existsSync(AUTH_FILE)) {
    const salt = crypto.randomBytes(16).toString('hex');
    const secret = crypto.randomBytes(32).toString('hex');
    const config = {
      username: 'admin',
      salt,
      passwordHash: hashPassword('rytm@2026', salt),
      secret,
    };
    fs.writeFileSync(AUTH_FILE, JSON.stringify(config, null, 2), 'utf8');
    return config;
  }
  return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
}

let authConfig = getOrCreateAuthConfig();

function readJsonFile(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function getSmtpConfig() {
  return readJsonFile(SMTP_FILE, {
    host: '',
    port: 587,
    secure: false,
    user: '',
    pass: '',
    fromName: 'Rytm Health Foundation Careers',
    fromEmail: '',
    recipientEmail: '',
  });
}

function signToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', authConfig.secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', authConfig.secret).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    return decoded;
  } catch {
    return null;
  }
}

function parseCookies(req) {
  const raw = req.headers.cookie || '';
  const cookies = {};
  raw.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      cookies[k] = decodeURIComponent(v);
    }
  });
  return cookies;
}

function getAuthSession(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const verified = verifyToken(authHeader.slice(7).trim());
    if (verified) return verified;
  }
  const cookies = parseCookies(req);
  if (cookies.rytm_admin) {
    return verifyToken(cookies.rytm_admin);
  }
  return null;
}

function readJsonBody(req, maxBytes = 18 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.pdf': 'application/pdf',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const ALLOWED_UPLOAD_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/gif': '.gif',
  'application/pdf': '.pdf',
};

const ALLOWED_RESUME_EXT = new Set(['.pdf', '.doc', '.docx']);

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  // ---------------- API ROUTES ----------------
  if (pathname === '/api/content' && req.method === 'GET') {
    try {
      const content = JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf8'));
      return sendJson(res, 200, content);
    } catch {
      return sendJson(res, 500, { error: 'Failed to read content store' });
    }
  }

  if (pathname === '/api/auth/status' && req.method === 'GET') {
    const session = getAuthSession(req);
    return sendJson(res, 200, {
      authenticated: Boolean(session),
      username: session ? session.u : null,
    });
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    try {
      const { username, password } = await readJsonBody(req, 64 * 1024);
      authConfig = getOrCreateAuthConfig();
      const candidateHash = hashPassword(String(password || ''), authConfig.salt);
      const validUser = String(username || '').trim() === authConfig.username;
      const validPass =
        candidateHash.length === authConfig.passwordHash.length &&
        crypto.timingSafeEqual(Buffer.from(candidateHash), Buffer.from(authConfig.passwordHash));

      if (!validUser || !validPass) {
        return sendJson(res, 401, { error: 'Invalid username or password' });
      }

      const token = signToken(authConfig.username);
      return sendJson(
        res,
        200,
        { ok: true, username: authConfig.username, token },
        { 'Set-Cookie': `rytm_admin=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800` }
      );
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === '/api/logout' && req.method === 'POST') {
    return sendJson(
      res,
      200,
      { ok: true },
      { 'Set-Cookie': 'rytm_admin=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0' }
    );
  }

  if (pathname === '/api/auth/change-password' && req.method === 'POST') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });

    try {
      const { currentPassword, newUsername, newPassword } = await readJsonBody(req, 64 * 1024);
      authConfig = getOrCreateAuthConfig();
      const currentHash = hashPassword(String(currentPassword || ''), authConfig.salt);
      if (
        currentHash.length !== authConfig.passwordHash.length ||
        !crypto.timingSafeEqual(Buffer.from(currentHash), Buffer.from(authConfig.passwordHash))
      ) {
        return sendJson(res, 400, { error: 'Current password is incorrect' });
      }

      const trimmedPass = String(newPassword || '');
      if (trimmedPass.length < 6) {
        return sendJson(res, 400, { error: 'New password must be at least 6 characters' });
      }

      const nextSalt = crypto.randomBytes(16).toString('hex');
      authConfig = {
        username: String(newUsername || authConfig.username).trim() || authConfig.username,
        salt: nextSalt,
        passwordHash: hashPassword(trimmedPass, nextSalt),
        secret: authConfig.secret,
      };
      writeJsonFile(AUTH_FILE, authConfig);
      const token = signToken(authConfig.username);
      return sendJson(
        res,
        200,
        { ok: true, username: authConfig.username, token },
        { 'Set-Cookie': `rytm_admin=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=604800` }
      );
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === '/api/content' && req.method === 'PUT') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });

    try {
      const nextContent = await readJsonBody(req, 5 * 1024 * 1024);
      if (!nextContent || typeof nextContent !== 'object') {
        return sendJson(res, 400, { error: 'Invalid content object' });
      }
      writeJsonFile(CONTENT_FILE, nextContent);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === '/api/upload' && req.method === 'POST') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });

    try {
      const { filename, dataUrl } = await readJsonBody(req, 15 * 1024 * 1024);
      if (!dataUrl || typeof dataUrl !== 'string') {
        return sendJson(res, 400, { error: 'Missing image data' });
      }

      const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (!match) {
        return sendJson(res, 400, { error: 'Invalid base64 data URL' });
      }

      const mimeType = match[1].toLowerCase();
      const ext = ALLOWED_UPLOAD_EXT[mimeType];
      if (!ext) {
        return sendJson(res, 400, { error: `Unsupported file type: ${mimeType}` });
      }

      const baseSlug =
        String(filename || 'image')
          .replace(/\.[^.]+$/, '')
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, '-')
          .replace(/^-+|-+$/g, '')
          .slice(0, 40) || 'image';

      const finalName = `${baseSlug}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}${ext}`;
      const outPath = path.join(UPLOADS_DIR, finalName);
      fs.writeFileSync(outPath, Buffer.from(match[2], 'base64'));
      return sendJson(res, 200, { ok: true, url: `uploads/${finalName}` });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // ---------------- SMTP SETTINGS API (ADMIN) ----------------
  if (pathname === '/api/smtp' && req.method === 'GET') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    const cfg = getSmtpConfig();
    return sendJson(res, 200, {
      host: cfg.host || '',
      port: cfg.port || 587,
      secure: Boolean(cfg.secure),
      user: cfg.user || '',
      hasPassword: Boolean(cfg.pass),
      fromName: cfg.fromName || 'Rytm Health Foundation Careers',
      fromEmail: cfg.fromEmail || '',
      recipientEmail: cfg.recipientEmail || '',
    });
  }

  if (pathname === '/api/smtp' && req.method === 'PUT') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    try {
      const body = await readJsonBody(req, 64 * 1024);
      const existing = getSmtpConfig();
      const next = {
        host: String(body.host ?? existing.host ?? '').trim(),
        port: Number(body.port) || 587,
        secure: Boolean(body.secure),
        user: String(body.user ?? existing.user ?? '').trim(),
        pass: body.pass ? String(body.pass) : existing.pass || '',
        fromName: String(body.fromName ?? existing.fromName ?? 'Rytm Health Foundation Careers').trim(),
        fromEmail: String(body.fromEmail ?? existing.fromEmail ?? '').trim(),
        recipientEmail: String(body.recipientEmail ?? existing.recipientEmail ?? '').trim(),
      };
      writeJsonFile(SMTP_FILE, next);
      return sendJson(res, 200, { ok: true, hasPassword: Boolean(next.pass) });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  if (pathname === '/api/smtp/test' && req.method === 'POST') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    try {
      const content = readJsonFile(CONTENT_FILE, {});
      const cfg = getSmtpConfig();
      const targetEmail = cfg.recipientEmail || content.careers?.recipientEmail || content.footer?.email;
      if (!cfg.host || !cfg.user || !cfg.pass) {
        return sendJson(res, 400, { error: 'Please save SMTP Host, Username, and Password/App Password first.' });
      }
      if (!targetEmail) {
        return sendJson(res, 400, { error: 'Please configure a Recipient Email address first.' });
      }
      await sendSmtpMail(cfg, {
        to: targetEmail,
        subject: 'Rytm Health Foundation — Test Career Email Configuration',
        textBody:
          'This is a confirmation email from the Rytm Health Foundation Careers CMS. Career applications and attached resumes will be delivered to this inbox.',
        htmlBody: `<div style="font-family:Inter,Arial,sans-serif;color:#1F2937;line-height:1.6;">
          <h2 style="color:#0D3B26;margin-bottom:8px;">Rytm Health Foundation — Email Verified</h2>
          <p>Your SMTP configuration is working properly. New job applications and uploaded resumes from the Careers page will arrive directly in this inbox.</p>
        </div>`,
      });
      return sendJson(res, 200, { ok: true, sentTo: targetEmail });
    } catch (err) {
      return sendJson(res, 500, { error: `SMTP Test Failed: ${err.message}` });
    }
  }

  // ---------------- PUBLIC CAREER APPLICATION SUBMIT ----------------
  if (pathname === '/api/careers/apply' && req.method === 'POST') {
    try {
      const body = await readJsonBody(req, 16 * 1024 * 1024);
      const fullName = String(body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();
      const location = String(body.location || '').trim();
      const experience = String(body.experience || '').trim();
      const positionTitle = String(body.positionTitle || 'General Application').trim();
      const positionId = String(body.positionId || 'general').trim();
      const coverNote = String(body.coverNote || '').trim();

      if (!fullName || !email || !phone) {
        return sendJson(res, 400, { error: 'Full Name, Email Address, and Phone Number are required.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' });
      }

      // Optional/required resume file
      let savedResumeName = '';
      let originalResumeName = '';
      let resumeBuffer = null;
      let resumeMime = 'application/octet-stream';

      if (body.resume && body.resume.dataUrl) {
        const rawName = String(body.resume.filename || 'resume.pdf');
        const ext = path.extname(rawName).toLowerCase();
        if (!ALLOWED_RESUME_EXT.has(ext)) {
          return sendJson(res, 400, { error: 'Resume must be a PDF, DOC, or DOCX file.' });
        }

        const match = String(body.resume.dataUrl).match(/^data:([^;]+);base64,(.+)$/);
        if (!match) {
          return sendJson(res, 400, { error: 'Invalid resume file encoding.' });
        }

        resumeBuffer = Buffer.from(match[2], 'base64');
        if (resumeBuffer.length > 10 * 1024 * 1024) {
          return sendJson(res, 400, { error: 'Resume file exceeds 10 MB limit.' });
        }

        const slug =
          fullName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '')
            .slice(0, 32) || 'applicant';
        savedResumeName = `${slug}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}${ext}`;
        originalResumeName = rawName.replace(/[^\w.\- ()]/g, '_');
        resumeMime = MIME[ext] || match[1] || 'application/octet-stream';
        fs.writeFileSync(path.join(RESUMES_DIR, savedResumeName), resumeBuffer);
      } else {
        return sendJson(res, 400, { error: 'Please attach your resume (PDF, DOC, or DOCX).' });
      }

      const content = readJsonFile(CONTENT_FILE, {});
      const smtpCfg = getSmtpConfig();
      const recipientEmail =
        smtpCfg.recipientEmail || content.careers?.recipientEmail || content.footer?.email || 'care@rytmhealth.org';

      const appId = `app-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
      const submittedAt = new Date().toISOString();

      let emailSent = false;
      let emailStatus = 'not_configured';
      let emailError = '';

      if (smtpCfg.host && smtpCfg.user && smtpCfg.pass) {
        try {
          const textBody = [
            `New Career Application — Rytm Health Foundation`,
            `----------------------------------------------`,
            `Position: ${positionTitle}`,
            `Full Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            location ? `Location: ${location}` : null,
            experience ? `Experience / Qualification: ${experience}` : null,
            `Resume Attached: ${originalResumeName}`,
            `Submitted At: ${submittedAt}`,
            '',
            `Cover Note / Message:`,
            coverNote || '(No additional message provided)',
          ]
            .filter((line) => line !== null)
            .join('\n');

          const htmlBody = `
            <div style="font-family:Inter,Arial,sans-serif;max-width:640px;color:#1F2937;line-height:1.6;">
              <div style="background:#0D3B26;color:#FFFFFF;padding:20px 24px;border-radius:12px 12px 0 0;">
                <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#D9E5C3;">Rytm Health Foundation — Careers</p>
                <h2 style="margin:6px 0 0;font-size:22px;">New Application: ${escapeHtml(positionTitle)}</h2>
              </div>
              <div style="border:1px solid #DCE3DD;border-top:none;padding:24px;border-radius:0 0 12px 12px;background:#FFFFFF;">
                <table style="width:100%;border-collapse:collapse;font-size:14px;">
                  <tr><td style="padding:6px 0;color:#4B5563;width:180px;"><strong>Full Name</strong></td><td style="padding:6px 0;">${escapeHtml(fullName)}</td></tr>
                  <tr><td style="padding:6px 0;color:#4B5563;"><strong>Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
                  <tr><td style="padding:6px 0;color:#4B5563;"><strong>Phone</strong></td><td style="padding:6px 0;">${escapeHtml(phone)}</td></tr>
                  ${location ? `<tr><td style="padding:6px 0;color:#4B5563;"><strong>Location</strong></td><td style="padding:6px 0;">${escapeHtml(location)}</td></tr>` : ''}
                  ${experience ? `<tr><td style="padding:6px 0;color:#4B5563;"><strong>Qualification / Exp.</strong></td><td style="padding:6px 0;">${escapeHtml(experience)}</td></tr>` : ''}
                  <tr><td style="padding:6px 0;color:#4B5563;"><strong>Resume File</strong></td><td style="padding:6px 0;">${escapeHtml(originalResumeName)} (attached)</td></tr>
                </table>
                ${
                  coverNote
                    ? `<div style="margin-top:18px;padding:14px 16px;background:#F8F6F0;border-radius:8px;border-left:3px solid #166534;">
                        <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:#9A5B3C;"><strong>Cover Note</strong></p>
                        <p style="margin:0;white-space:pre-wrap;">${escapeHtml(coverNote)}</p>
                      </div>`
                    : ''
                }
              </div>
            </div>`;

          await sendSmtpMail(smtpCfg, {
            to: recipientEmail,
            replyTo: email,
            subject: `[Careers] ${positionTitle} — ${fullName}`,
            textBody,
            htmlBody,
            attachment: {
              filename: originalResumeName,
              contentType: resumeMime,
              buffer: resumeBuffer,
            },
          });
          emailSent = true;
          emailStatus = 'sent';
        } catch (mailErr) {
          emailSent = false;
          emailStatus = 'failed';
          emailError = mailErr.message;
          console.error('Career email delivery failed:', mailErr.message);
        }
      }

      const apps = readJsonFile(APPLICATIONS_FILE, []);
      apps.unshift({
        id: appId,
        positionId,
        positionTitle,
        fullName,
        email,
        phone,
        location,
        experience,
        coverNote,
        resumeFilename: originalResumeName,
        resumeStoredName: savedResumeName,
        recipientEmail,
        emailSent,
        emailStatus,
        emailError,
        submittedAt,
      });
      writeJsonFile(APPLICATIONS_FILE, apps);

      return sendJson(res, 200, {
        ok: true,
        id: appId,
        emailSent,
        emailStatus,
        recipientEmail,
      });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // ---------------- ADMIN APPLICATIONS INBOX API ----------------
  if (pathname === '/api/applications' && req.method === 'GET') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    const apps = readJsonFile(APPLICATIONS_FILE, []);
    return sendJson(res, 200, { applications: apps });
  }

  const appResumeMatch = pathname.match(/^\/api\/applications\/([^/]+)\/resume$/);
  if (appResumeMatch && req.method === 'GET') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    const appId = appResumeMatch[1];
    const apps = readJsonFile(APPLICATIONS_FILE, []);
    const item = apps.find((a) => a.id === appId);
    if (!item || !item.resumeStoredName) {
      return sendJson(res, 404, { error: 'Resume not found' });
    }
    const safeStored = path.basename(item.resumeStoredName);
    const resumePath = path.join(RESUMES_DIR, safeStored);
    if (!fs.existsSync(resumePath)) {
      return sendJson(res, 404, { error: 'Resume file missing on disk' });
    }
    const ext = path.extname(safeStored).toLowerCase();
    const downloadName = (item.resumeFilename || safeStored).replace(/["\r\n]/g, '');
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${downloadName}"`,
    });
    fs.createReadStream(resumePath).pipe(res);
    return;
  }

  const appDeleteMatch = pathname.match(/^\/api\/applications\/([^/]+)$/);
  if (appDeleteMatch && req.method === 'DELETE') {
    const session = getAuthSession(req);
    if (!session) return sendJson(res, 401, { error: 'Unauthorized' });
    const appId = appDeleteMatch[1];
    const apps = readJsonFile(APPLICATIONS_FILE, []);
    const idx = apps.findIndex((a) => a.id === appId);
    if (idx === -1) return sendJson(res, 404, { error: 'Application not found' });
    const [removed] = apps.splice(idx, 1);
    if (removed.resumeStoredName) {
      const resumePath = path.join(RESUMES_DIR, path.basename(removed.resumeStoredName));
      if (fs.existsSync(resumePath)) {
        try {
          fs.unlinkSync(resumePath);
        } catch {
          // ignore
        }
      }
    }
    writeJsonFile(APPLICATIONS_FILE, apps);
    return sendJson(res, 200, { ok: true });
  }

  // ---------------- STATIC FILE SERVING ----------------
  let targetRel = pathname;
  if (targetRel === '/' || targetRel === '') targetRel = '/index.html';
  if (targetRel === '/admin' || targetRel === '/admin/') targetRel = '/admin.html';
  if (targetRel === '/careers' || targetRel === '/careers/') targetRel = '/careers.html';
  if (targetRel === '/about' || targetRel === '/about/') targetRel = '/about.html';
  if (targetRel === '/research' || targetRel === '/research/') targetRel = '/research.html';

  // Block direct public access to private server, data, and applicant resume files
  if (
    targetRel.startsWith('/data/') ||
    targetRel.startsWith('/uploads/resumes/') ||
    targetRel === '/server.js' ||
    targetRel === '/smtp-mailer.js'
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  const safePath = path.normalize(targetRel).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(ROOT, safePath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Rytm Health Foundation CMS running at http://${HOST}:${PORT}`);
  console.log(`Careers Page available at http://${HOST}:${PORT}/careers`);
  console.log(`Admin Portal available at http://${HOST}:${PORT}/admin`);
});
