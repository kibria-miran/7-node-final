# Uploading Files with Express

## Full Multer Setup

```bash
npm install multer
```

```js
const express = require('express');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');

const app = express();

// Ensure uploads dir
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  cb(null, allowed.includes(file.mimetype));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }  // 5MB
});
```

## Upload Routes

```js
// Single file
app.post('/upload/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file sent' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

// Multiple files
app.post('/upload/gallery', upload.array('images', 10), (req, res) => {
  const urls = req.files.map(f => `/uploads/${f.filename}`);
  res.json({ urls });
});

// Serve uploads
app.use('/uploads', express.static('uploads'));
```

## Error Handling for Uploads

```js
app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ ok: true });
});

// Multer error middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large (max 5MB)' });
    }
  }
  res.status(500).json({ error: err.message });
});
```

## Frontend Fetch Upload

```js
// React / vanilla JS
const formData = new FormData();
formData.append('avatar', fileInput.files[0]);

const response = await fetch('/upload/avatar', {
  method: 'POST',
  body: formData
  // Don't set Content-Type — browser sets it with boundary
});
const { url } = await response.json();
```

## Summary

```
multer({ storage, fileFilter, limits })
upload.single('field')    → req.file
upload.array('field', n)  → req.files
app.use('/uploads', express.static('uploads'))
```
