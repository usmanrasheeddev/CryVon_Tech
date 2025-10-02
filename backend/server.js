const fs = require('fs');
const path = require('path');

// Admin endpoints to get tracking data
app.get('/admin/user-entries', (req, res) => {
  const logPath = path.join(__dirname, 'user_entries.json');
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  res.json(data);
});

app.get('/admin/page-visits', (req, res) => {
  const logPath = path.join(__dirname, 'page_visits.json');
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  res.json(data);
});

app.get('/admin/contact-submissions', (req, res) => {
  const logPath = path.join(__dirname, 'contact_submissions.json');
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  res.json(data);
});
// Track contact form submissions
app.post('/track/contact', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { name, email, message } = req.body;
  const entry = { ip, name, email, message, timestamp: new Date().toISOString() };
  const fs = require('fs');
  const path = require('path');
  const logPath = path.join(__dirname, 'contact_submissions.json');
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  data.push(entry);
  fs.writeFileSync(logPath, JSON.stringify(data, null, 2));
  res.json({ status: 'ok', message: 'Contact submission logged', entry });
});
const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.send('Backend server is running!');
});

const { logUserEntry } = require('./logger');

// User entry tracking endpoint

// Track page/link visit
app.post('/track/visit', (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const { page, duration } = req.body;
  const entry = { ip, page, duration, timestamp: new Date().toISOString() };
  const fs = require('fs');
  const path = require('path');
  const logPath = path.join(__dirname, 'page_visits.json');
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  data.push(entry);
  fs.writeFileSync(logPath, JSON.stringify(data, null, 2));
  res.json({ status: 'ok', message: 'Page visit logged', entry });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
