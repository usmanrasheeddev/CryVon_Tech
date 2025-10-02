const fs = require('fs');
const path = require('path');

function logUserEntry(ip) {
  const logPath = path.join(__dirname, 'user_entries.json');
  const entry = { ip, timestamp: new Date().toISOString() };
  let data = [];
  if (fs.existsSync(logPath)) {
    data = JSON.parse(fs.readFileSync(logPath));
  }
  data.push(entry);
  fs.writeFileSync(logPath, JSON.stringify(data, null, 2));
}

module.exports = { logUserEntry };
