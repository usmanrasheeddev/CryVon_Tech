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

const app = express();
app.use(cors({ origin: true, credentials: true }));
const PORT = process.env.PORT || 4000;

// Use MONGODB_URI from .env or Railway variables
const MONGO_URI = process.env.MONGODB_URI;

app.use(express.json());

// MongoDB connection
mongoose.connect(MONGO_URI, {})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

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

const UserEntry = mongoose.model('UserEntry', UserEntrySchema);
const PageVisit = mongoose.model('PageVisit', PageVisitSchema);
const ContactSubmission = mongoose.model('ContactSubmission', ContactSubmissionSchema);

// Health check
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

// Admin endpoints to get tracking data (from DB)
app.get('/admin/user-entries', async (req, res) => {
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
app.get('/admin/page-visits', async (req, res) => {
  try {
  // Sort by creation time
  const data = await PageVisit.find().sort({ _id: -1 });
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
app.get('/admin/contact-submissions', async (req, res) => {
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
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { name, email, message } = req.body;
  // Set time to Pakistan timezone
  const timestamp = formatPKTime(new Date());
  const entry = new ContactSubmission({ ip, name, email, message, timestamp });
  await entry.save();
  res.json({ status: 'ok', message: 'Contact submission logged', entry });
});

// Track page/link visit — saving to DB (preferred)
app.post('/track/visit', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { page, duration, sessionId } = req.body;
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
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const sessionId = req.body.sessionId || null;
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
app.post('/admin/reset-data', async (req, res) => {
  try {
    await UserEntry.deleteMany({});
    await PageVisit.deleteMany({});
    await ContactSubmission.deleteMany({});
    res.json({ status: 'ok', message: 'All analytics data reset.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
