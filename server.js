const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 4100;
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const UPLOADS_DIR = path.join(ROOT, 'uploads');

// Ensure required folders exist
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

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

function readJsonBody(req, maxBytes = 15 * 1024 * 1024) {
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
};

const ALLOWED_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/gif': '.gif',
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  // ---------------- API ROUTES ----------------
  if (pathname === '/api/content' && req.method === 'GET') {
    try {
      const content = JSON.parse(fs.readFileSync(CONTENT_FILE, 'utf8'));
      return sendJson(res, 200, content);
    } catch (err) {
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
      fs.writeFileSync(AUTH_FILE, JSON.stringify(authConfig, null, 2), 'utf8');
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
      fs.writeFileSync(CONTENT_FILE, JSON.stringify(nextContent, null, 2), 'utf8');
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
      const ext = ALLOWED_EXT[mimeType];
      if (!ext) {
        return sendJson(res, 400, { error: `Unsupported image type: ${mimeType}` });
      }

      const baseSlug = String(filename || 'image')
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

  // ---------------- STATIC FILE SERVING ----------------
  let targetRel = pathname;
  if (targetRel === '/' || targetRel === '') targetRel = '/index.html';
  if (targetRel === '/admin' || targetRel === '/admin/') targetRel = '/admin.html';

  // Block direct access to private data/server files
  if (targetRel.startsWith('/data/') || targetRel === '/server.js') {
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

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Rytm Health Foundation CMS running at http://localhost:${PORT}`);
  console.log(`Admin Portal available at http://localhost:${PORT}/admin`);
});
