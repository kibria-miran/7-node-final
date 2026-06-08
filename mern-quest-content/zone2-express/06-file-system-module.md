# File System Module in Express

## Serve Files with Express

```js
const path = require('path');

// Serve static assets
app.use('/static', express.static(path.join(__dirname, 'public')));

// Send a specific file
app.get('/download', (req, res) => {
  const file = path.join(__dirname, 'files', 'report.pdf');
  res.download(file);              // triggers download in browser
  // res.sendFile(file);           // displays in browser
});
```

## Read/Write Files in Routes

```js
const fs = require('fs').promises;
const path = require('path');

// Read a JSON config
app.get('/config', async (req, res) => {
  const raw = await fs.readFile(path.join(__dirname, 'config.json'), 'utf8');
  res.json(JSON.parse(raw));
});

// Append to a log file
app.post('/log', async (req, res) => {
  const entry = `${new Date().toISOString()} - ${req.body.message}\n`;
  await fs.appendFile('app.log', entry);
  res.json({ logged: true });
});
```

## Dynamic File Generation

```js
// Generate and send a report
app.get('/report', async (req, res) => {
  const data = await getReportData();
  const csv = data.map(row => Object.values(row).join(',')).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=report.csv');
  res.send(csv);
});
```

## Path Best Practices

```js
// ❌ Brittle — breaks if cwd changes
fs.readFile('data/users.json');

// ✅ Always use __dirname for relative paths
fs.readFile(path.join(__dirname, 'data', 'users.json'));
```

## Check File Exists Before Sending

```js
app.get('/files/:filename', async (req, res) => {
  const filepath = path.join(__dirname, 'uploads', req.params.filename);

  try {
    await fs.access(filepath);
    res.sendFile(filepath);
  } catch {
    res.status(404).json({ error: 'File not found' });
  }
});
```

## Summary

```
express.static('public')         → serve folder
res.sendFile(path)                → send file
res.download(path)                → force download
path.join(__dirname, 'file')      → safe file path
```
