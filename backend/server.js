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
    const data = await UserEntry.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/admin/page-visits', async (req, res) => {
  try {
    const data = await PageVisit.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/admin/contact-submissions', async (req, res) => {
  try {
    const data = await ContactSubmission.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Track contact form submissions (save to DB)
app.post('/track/contact', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { name, email, message } = req.body;
  const entry = new ContactSubmission({ ip, name, email, message, timestamp: new Date().toISOString() });
  await entry.save();
  res.json({ status: 'ok', message: 'Contact submission logged', entry });
});

// Track page/link visit — saving to DB (preferred)
app.post('/track/visit', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { page, duration } = req.body;
  const entry = new PageVisit({ ip, page, duration, timestamp: new Date().toISOString() });
  await entry.save();
  res.json({ status: 'ok', message: 'Page visit logged', entry });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});

// Track user entry (first visit/session)
app.post('/track/user-entry', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const entry = new UserEntry({ ip, timestamp: new Date().toISOString() });
  await entry.save();
  res.json({ status: 'ok', message: 'User entry logged', entry });
});
