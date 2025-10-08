function formatPKTime(date) {
  try {
    return new Date(date).toLocaleString('en-GB', {
      timeZone: 'Asia/Karachi',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).replace(/\//g, '-');
  } catch (e) {
    // Fallback to manual UTC+5 (PKT) offset if environment lacks Intl timezone data
    const d = new Date(date);
    const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
    const pkt = new Date(utcMs + 5 * 60 * 60000); // UTC+5 hours
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(pkt.getDate())}-${pad(pkt.getMonth() + 1)}-${pkt.getFullYear()}, ${pad(pkt.getHours())}:${pad(pkt.getMinutes())}:${pad(pkt.getSeconds())}`;
  }
}

// Detect if a timestamp string is already in PK formatted form: DD-MM-YYYY, HH:mm:ss (comma or space)
function isPKFormatted(ts) {
  return typeof ts === 'string' && /\b\d{2}-\d{2}-\d{4}[, ] ?\d{2}:\d{2}:\d{2}\b/.test(ts);
}
// ...existing code...
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');

const app = express();
app.use(cors({ origin: true, credentials: true }));
const PORT = process.env.PORT || 4000;
// Behind Railway/Proxies, trust the first proxy to get the real IP
app.set('trust proxy', true);

// Use MONGODB_URI from .env or Railway variables
const MONGO_URI = process.env.MONGODB_URI;

app.use(express.json());
app.use(cookieParser());

// Helper: determine if a path is an internal admin/auth route
function isInternalAdminPath(p) {
  try {
    const pathStr = (p || '').toString();
    // Treat admin, admin2 and mainadmin (and auth) as internal routes we don't want to track
    return (/^\/(admin2|admin|mainadmin|auth)(\/|$)/).test(pathStr);
  } catch (_) {
    return false;
  }
}

// Helper to get client IP consistently behind proxies
function getClientIp(req) {
  const fwd = (req.headers['x-forwarded-for'] || '').toString();
  if (fwd) {
    const parts = fwd.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.length) return parts[0];
  }
  return req.ip || req.connection?.remoteAddress || req.socket?.remoteAddress || '';
}

// MongoDB connection (optional for local testing)
if (MONGO_URI) {
  mongoose.connect(MONGO_URI, {})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.warn('MONGO_URI not set — skipping MongoDB connection. Running without DB for local/testing. Some features may be disabled.');
}

// Schemas
const UserEntrySchema = new mongoose.Schema({
  ip: String,
  timestamp: String,
  sessionId: String, // for unique visit tracking
});
const PageVisitSchema = new mongoose.Schema({
  ip: String,
  page: String,
  duration: Number,
  timestamp: String,
});
const ContactSubmissionSchema = new mongoose.Schema({
  ip: String,
  name: String,
  email: String,
  message: String,
  timestamp: String,
});

// Admin activity schema
const AdminActivitySchema = new mongoose.Schema({
  email: String,
  action: String,
  details: Object,
  timestamp: String,
});

const UserEntry = mongoose.model('UserEntry', UserEntrySchema);
const PageVisit = mongoose.model('PageVisit', PageVisitSchema);
const ContactSubmission = mongoose.model('ContactSubmission', ContactSubmissionSchema);
const AdminActivity = mongoose.model('AdminActivity', AdminActivitySchema);

// ===== Auth helpers =====
const ADMIN_WHITELIST = (process.env.ADMIN_WHITELIST || '').split(',').map(e => e.trim().toLowerCase()).filter(Boolean);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';
const ADMIN_PASSWORD_SALT = process.env.ADMIN_PASSWORD_SALT || '';
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'change_me_secret';
const ADMIN2_PASSWORD = process.env.ADMIN2_PASSWORD || 'usman143';

function verifyPassword(password) {
  let ok = false;
  if (ADMIN_PASSWORD_HASH && ADMIN_PASSWORD_SALT) {
    try {
      const hash = crypto.scryptSync(password, ADMIN_PASSWORD_SALT, 64).toString('hex');
      const match = crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(ADMIN_PASSWORD_HASH, 'hex'));
      if (match) ok = true;
    } catch (_) {}
  }
  if (ADMIN_PASSWORD) {
    if (password === ADMIN_PASSWORD) ok = true;
  }
  return ok;
}

function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '12h' });
}

function authMiddleware(req, res, next) {
  try {
    const token = req.cookies.admintoken || (req.headers.authorization || '').replace('Bearer ', '') || (req.query && req.query.token) || '';
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

function signAdmin2Token() {
  const payload = { role: 'admin2' };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '12h' });
}

function admin2AuthMiddleware(req, res, next) {
  try {
    const token = (req.cookies && req.cookies.admin2token) || (req.headers.authorization || '').replace('Bearer ', '') || (req.query && req.query.token) || '';
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded || decoded.role !== 'admin2') return res.status(401).json({ error: 'Unauthorized' });
    req.admin2 = true;
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

async function logAdminActivity(email, action, details = {}) {
  try {
    // Do not record admin2 actions as per requirement
    if (email === 'admin2') return;
    const entry = new AdminActivity({ email, action, details, timestamp: formatPKTime(new Date()) });
    await entry.save();
    broadcastActivity(entry);
  } catch (e) {
    // swallow
  }
}

// ===== Auth routes =====
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const norm = (email || '').toLowerCase().trim();
  if (!norm || !password) return res.status(400).json({ error: 'Email and password required' });
  if (ADMIN_WHITELIST.length && !ADMIN_WHITELIST.includes(norm)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  if (!verifyPassword(password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = signToken({ email: norm });
  res.cookie('admintoken', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: 12 * 60 * 60 * 1000,
  });
  await logAdminActivity(norm, 'login', {});
  return res.json({ ok: true, email: norm, token });
});

app.post('/auth/logout', authMiddleware, async (req, res) => {
  const email = req.admin?.email;
  res.clearCookie('admintoken', { path: '/' });
  if (email) await logAdminActivity(email, 'logout', {});
  return res.json({ ok: true });
});

app.get('/auth/me', authMiddleware, (req, res) => {
  return res.json({ email: req.admin.email });
});

// ===== Admin2 (password-only) auth routes =====
app.post('/auth/admin2/login', async (req, res) => {
  const { password } = req.body || {};
  if (!password) return res.status(400).json({ error: 'Password required' });
  if (password !== ADMIN2_PASSWORD) return res.status(401).json({ error: 'Invalid password' });
  const token = signAdmin2Token();
  res.cookie('admin2token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: true,
    path: '/',
    maxAge: 12 * 60 * 60 * 1000,
  });
  return res.json({ ok: true, token });
});

app.post('/auth/admin2/logout', admin2AuthMiddleware, async (req, res) => {
  res.clearCookie('admin2token', { path: '/' });
  return res.json({ ok: true });
});

app.get('/auth/admin2/me', admin2AuthMiddleware, (req, res) => {
  return res.json({ ok: true, role: 'admin2' });
});

// ===== Activities feed =====
app.get('/admin/activities', admin2AuthMiddleware, async (req, res) => {
  // Return activities but exclude any admin2 actions and any actions explicitly originating from mainadmin
  const items = await AdminActivity.find({ email: { $ne: 'admin2' } }).sort({ _id: -1 }).limit(200);
  // Also filter out any activity details that reference mainadmin in a page/path field
  const filtered = items.filter(it => {
    try {
      const det = it.details || {};
      const page = (det.page || det.path || '').toString();
      if (!page) return true;
      return !(page.startsWith('/admin2') || page.startsWith('/mainadmin') || page.startsWith('/admin'));
    } catch (_) {
      return true;
    }
  });
  return res.json(filtered);
});

// SSE stream for real-time updates
const sseClients = new Set();
function broadcastActivity(activity) {
  try {
    // Do not broadcast admin2 or mainadmin-origin activities
    if (!activity) return;
    if (activity.email === 'admin2') return;
    const det = activity.details || {};
    const page = (det.page || det.path || '').toString();
    if (page.startsWith('/admin2') || page.startsWith('/mainadmin') || page.startsWith('/admin')) return;
    const data = `data: ${JSON.stringify(activity)}\n\n`;
    for (const res of sseClients) {
      try { res.write(data); } catch (_) {}
    }
  } catch (_) {}
}

app.get('/admin/activities/stream', admin2AuthMiddleware, (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders && res.flushHeaders();
  res.write(`retry: 3000\n\n`);
  sseClients.add(res);
  req.on('close', () => sseClients.delete(res));
});

// Health check
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// Admin endpoints to get tracking data (from DB)
app.get('/admin/user-entries', authMiddleware, async (req, res) => {
  try {
    // Sort by creation time (ObjectId) to ensure latest first
    const data = await UserEntry.find().sort({ _id: -1 });
    // Filter to unique IPs only (latest entry per IP)
    const uniqueIpMap = {};
    for (const entry of data) {
      if (!uniqueIpMap[entry.ip]) {
        uniqueIpMap[entry.ip] = entry;
      }
    }
    const uniqueEntries = Object.values(uniqueIpMap);
    // Ensure timestamps are PK formatted; avoid double-formatting if already formatted
    const formatted = uniqueEntries.map(e => ({
      ...e._doc,
      timestamp: isPKFormatted(e.timestamp) ? e.timestamp : formatPKTime(e.timestamp)
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/admin/page-visits', authMiddleware, async (req, res) => {
  try {
    // Sort by creation time
    const data = await PageVisit.find().sort({ _id: -1 });
    // Exclude internal/admin routes from visibility (admin2, mainadmin, admin, auth endpoints)
    const filtered = data.filter(e => {
      const p = (e.page || '').toString();
      return !(p.startsWith('/admin2') || p.startsWith('/mainadmin') || p.startsWith('/admin') || p.startsWith('/auth'));
    });
    // Format timestamps
    const formatted = filtered.map(e => ({
      ...e._doc,
      timestamp: isPKFormatted(e.timestamp) ? e.timestamp : formatPKTime(e.timestamp)
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/admin/contact-submissions', authMiddleware, async (req, res) => {
  try {
  // Sort by creation time
  const data = await ContactSubmission.find().sort({ _id: -1 });
  // Format timestamps
  const formatted = data.map(e => ({
    ...e._doc,
    timestamp: isPKFormatted(e.timestamp) ? e.timestamp : formatPKTime(e.timestamp)
  }));
  res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Track contact form submissions (save to DB)
app.post('/track/contact', async (req, res) => {
  const ip = getClientIp(req);
  const { name, email, message } = req.body || {};

  // Skip tracking if the origin is an internal admin/auth route
  const bodyPath = (req.body && (req.body.path || req.body.page)) || '';
  let refPath = '';
  try {
    if (req.headers.referer) refPath = new URL(req.headers.referer).pathname;
  } catch (_) {}
  const originPath = bodyPath || refPath;
  if (isInternalAdminPath(originPath)) {
    return res.json({ status: 'ignored', message: 'Internal route, not tracked' });
  }

  // Set time to Pakistan timezone
  const timestamp = formatPKTime(new Date());
  const entry = new ContactSubmission({ ip, name, email, message, timestamp });
  await entry.save();
  res.json({ status: 'ok', message: 'Contact submission logged', entry });
});

// Track page/link visit — saving to DB (preferred)
app.post('/track/visit', async (req, res) => {
  const ip = getClientIp(req);
  const { page, duration } = req.body || {};

  // Skip internal admin/auth pages
  const bodyPath = page || (req.body && req.body.path) || '';
  let refPath = '';
  try {
    if (req.headers.referer) refPath = new URL(req.headers.referer).pathname;
  } catch (_) {}
  const originPath = bodyPath || refPath;
  if (isInternalAdminPath(originPath)) {
    return res.json({ status: 'ignored', message: 'Internal route, not tracked' });
  }
  let correctDuration = Math.round(Number(duration));
  if (isNaN(correctDuration) || correctDuration < 0) correctDuration = 0;
  const now = new Date();
  const timestamp = formatPKTime(now);
  // Check for recent visit from same IP and page (within 1 minute)
  const oneMinuteAgo = new Date(now.getTime() - 60 * 1000);
  const recentVisit = await PageVisit.findOne({
    ip,
    page,
    timestamp: { $gte: formatPKTime(oneMinuteAgo) }
  });
  if (recentVisit) {
    return res.json({ status: 'duplicate', message: 'Recent visit already logged', entry: recentVisit });
  }
  const entry = new PageVisit({ ip, page, duration: correctDuration, timestamp });
  await entry.save();
  res.json({ status: 'ok', message: 'Page visit logged', entry });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});

// Track user entry (first visit/session)
// Track user entry (first visit/session)
app.post('/track/user-entry', async (req, res) => {
  const ip = getClientIp(req);
  const sessionId = (req.body && req.body.sessionId) || null;

  // Skip tracking if origin is an internal admin/auth route
  const bodyPath = (req.body && (req.body.path || req.body.page)) || '';
  let refPath = '';
  try {
    if (req.headers.referer) refPath = new URL(req.headers.referer).pathname;
  } catch (_) {}
  const originPath = bodyPath || refPath;
  if (isInternalAdminPath(originPath)) {
    return res.json({ status: 'ignored', message: 'Internal route, not tracked' });
  }
  // Always use live PK time for timestamp (native)
  const timestamp = formatPKTime(new Date());
  // Prevent duplicate user entry for same sessionId and ip
  if (sessionId) {
    const exists = await UserEntry.findOne({ ip, sessionId });
    if (exists) {
      return res.json({ status: 'duplicate', message: 'User entry already exists for this session', entry: exists });
    }
  } else {
    // If no sessionId, prevent duplicate by ip and timestamp (same day)
    const today = new Date().toLocaleDateString('en-GB', { timeZone: 'Asia/Karachi' });
    const exists = await UserEntry.findOne({ ip, timestamp: { $regex: today } });
    if (exists) {
      return res.json({ status: 'duplicate', message: 'User entry already exists for today', entry: exists });
    }
  }
  const entry = new UserEntry({ ip, timestamp, sessionId });
  await entry.save();
  res.json({ status: 'ok', message: 'User entry logged', entry });
});

// Admin endpoint to reset all analytics data
app.post('/admin/reset-data', authMiddleware, async (req, res) => {
  try {
    await UserEntry.deleteMany({});
    await PageVisit.deleteMany({});
    await ContactSubmission.deleteMany({});
    // log best-effort
    if (typeof logAdminActivity === 'function') {
      await logAdminActivity((req.admin && req.admin.email) || 'system', 'reset-data', {});
    }
    res.json({ status: 'ok', message: 'All analytics data reset.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin endpoints to reset specific datasets
app.post('/admin/reset-user-entries', authMiddleware, async (req, res) => {
  try {
    await UserEntry.deleteMany({});
    if (typeof logAdminActivity === 'function') {
      await logAdminActivity((req.admin && req.admin.email) || 'system', 'delete-user-entries', {});
    }
    res.json({ status: 'ok', message: 'User entries reset.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/reset-page-visits', authMiddleware, async (req, res) => {
  try {
    await PageVisit.deleteMany({});
    if (typeof logAdminActivity === 'function') {
      await logAdminActivity((req.admin && req.admin.email) || 'system', 'delete-page-visits', {});
    }
    res.json({ status: 'ok', message: 'Page visits reset.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/reset-contact-submissions', authMiddleware, async (req, res) => {
  try {
    await ContactSubmission.deleteMany({});
    if (typeof logAdminActivity === 'function') {
      await logAdminActivity((req.admin && req.admin.email) || 'system', 'delete-contact-submissions', {});
    }
    res.json({ status: 'ok', message: 'Contact submissions reset.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
