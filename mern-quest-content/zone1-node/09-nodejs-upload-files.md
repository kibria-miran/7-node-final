# Node.js Upload Files

## File Upload Flow

```
Client                    Node Server
  │                            │
  │── POST /upload ──────────► │
  │   multipart/form-data      │
  │   [file data in body]      │ parse with multer
  │                            │ save to disk
  │◄── { success: true } ──── │
```

## Install Multer

```bash
npm install multer express
```

## Basic File Upload

```js
const express = require('express');
const multer = require('multer');
const app = express();

// Store in memory (buffer)
const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  console.log(req.file);
  // {
  //   fieldname: 'file',
  //   originalname: 'photo.jpg',
  //   mimetype: 'image/jpeg',
  //   size: 204800,
  //   path: 'uploads/a3f21b...'
  // }
  res.json({ message: 'Uploaded!', file: req.file });
});

app.listen(3000);
```

## Custom Storage (Control Filename)

```js
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');    // where to save
  },
  filename: (req, file, cb) => {
    // Create unique filename
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + unique + ext);
    // e.g. avatar-1701234567-123456789.jpg
  }
});

const upload = multer({ storage });
```

## File Type Filtering

```js
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);   // accept
    } else {
      cb(new Error('Only images allowed!'), false);  // reject
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024  // 5 MB max
  }
});
```

## Upload Types

```js
// Single file
upload.single('avatar')
// req.file → one file object

// Multiple files, same field
upload.array('photos', 5)
// req.files → array of files (max 5)

// Multiple fields
upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'gallery', maxCount: 10 }
])
// req.files.avatar[0], req.files.gallery[...]
```

## Full Upload Example

```js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads folder exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Images only!'));
  }
});

// Upload route
app.post('/upload', upload.single('image'), (req, res) => {
  res.json({
    success: true,
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`
  });
});

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Error handler
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

app.listen(3000, () => console.log('Server on :3000'));
```

## HTML Form (Frontend)

```html
<form action="/upload" method="POST" enctype="multipart/form-data">
  <input type="file" name="image" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

## Upload with Fetch (No Form)

```js
const fileInput = document.getElementById('file');
const file = fileInput.files[0];

const formData = new FormData();
formData.append('image', file);

const res = await fetch('/upload', {
  method: 'POST',
  body: formData  // no Content-Type header needed
});
const data = await res.json();
console.log(data.url);
```

## File Upload to Memory (Buffer)

```js
const upload = multer({ storage: multer.memoryStorage() });

app.post('/upload', upload.single('file'), (req, res) => {
  // req.file.buffer ← raw file bytes
  // useful for cloud storage (S3, Cloudinary)
  const buffer = req.file.buffer;
  // upload to S3...
});
```

## Summary

```
npm install multer

multer({ dest: 'uploads/' })    → quick setup
multer({ storage, limits, fileFilter }) → full control

upload.single('field')   → one file
upload.array('field', n) → multiple files

req.file  → single upload info
req.files → multiple upload info
```
