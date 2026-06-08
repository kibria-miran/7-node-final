# Node.js File System Module

## What is the `fs` Module?

The `fs` (File System) module lets you read, write, update, and delete files on disk.

```
Node.js (fs)
     │
     ├── Read files
     ├── Write files
     ├── Delete files
     ├── Create directories
     └── Watch for changes
```

## Two Styles: Async vs Sync

```js
const fs = require('fs');

// ❌ Sync — blocks everything (avoid in servers)
const data = fs.readFileSync('file.txt', 'utf8');

// ✅ Async with callbacks
fs.readFile('file.txt', 'utf8', (err, data) => { ... });

// ✅ Async with Promises (modern)
const fs = require('fs').promises;
const data = await fs.readFile('file.txt', 'utf8');
```

## Read Files

```js
const fs = require('fs');

// Callback style
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err.message);
    return;
  }
  console.log(data);
});

// Promise style
const fsPromises = require('fs').promises;

async function readNote() {
  try {
    const data = await fsPromises.readFile('notes.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error(err.message);
  }
}
```

## Write Files

```js
const fs = require('fs');

// Creates file if not exists, OVERWRITES if exists
fs.writeFile('output.txt', 'Hello Node.js!', (err) => {
  if (err) throw err;
  console.log('File written!');
});

// Append to file (adds to end)
fs.appendFile('output.txt', '\nNew line!', (err) => {
  if (err) throw err;
  console.log('Appended!');
});
```

## Delete Files

```js
fs.unlink('output.txt', (err) => {
  if (err) throw err;
  console.log('File deleted!');
});

// Promise style
await fsPromises.unlink('output.txt');
```

## Check if File Exists

```js
const fs = require('fs');

// Modern way
try {
  await fsPromises.access('file.txt');
  console.log('File exists');
} catch {
  console.log('File does not exist');
}

// Sync way
if (fs.existsSync('file.txt')) {
  console.log('File exists');
}
```

## Directory Operations

```js
// Create directory
fs.mkdir('myFolder', (err) => { ... });
fs.mkdir('a/b/c', { recursive: true }, (err) => { ... }); // nested

// Read directory contents
fs.readdir('./', (err, files) => {
  console.log(files); // ['index.js', 'notes.txt', ...]
});

// Remove directory
fs.rmdir('myFolder', (err) => { ... });
fs.rm('myFolder', { recursive: true }, (err) => { ... }); // with contents
```

## File Stats (Metadata)

```js
fs.stat('file.txt', (err, stats) => {
  console.log(stats.size);          // bytes
  console.log(stats.isFile());      // true
  console.log(stats.isDirectory()); // false
  console.log(stats.mtime);         // last modified time
});
```

## Rename / Move Files

```js
fs.rename('old.txt', 'new.txt', (err) => {
  if (err) throw err;
  console.log('Renamed!');
});

// Move to different folder
fs.rename('file.txt', 'archive/file.txt', (err) => { ... });
```

## Watch Files for Changes

```js
fs.watch('notes.txt', (eventType, filename) => {
  console.log(`${filename} changed! Event: ${eventType}`);
});

// Watch directory
fs.watch('./', { recursive: true }, (event, file) => {
  console.log(`${file}: ${event}`);
});
```

## Streams for Large Files

```js
// Don't readFile() a 1GB file — use streams!
const readStream = fs.createReadStream('bigfile.txt', 'utf8');
const writeStream = fs.createWriteStream('copy.txt');

readStream.on('data', chunk => {
  console.log('Chunk received:', chunk.length, 'bytes');
  writeStream.write(chunk);
});

readStream.on('end', () => {
  writeStream.end();
  console.log('Copy complete!');
});

// Shortcut: pipe
readStream.pipe(writeStream);
```

```
Large File
    │
    │ createReadStream
    ▼
[chunk1] → write
[chunk2] → write      ← memory efficient!
[chunk3] → write
    │
    ▼
Output File
```

## Practical: Config File Reader

```js
const fs = require('fs');
const path = require('path');

function readConfig(filename) {
  const filePath = path.join(__dirname, filename);
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Could not read config:', err.message);
    return {};
  }
}

const config = readConfig('config.json');
console.log(config.port); // 3000
```

## Summary

```
fs.readFile(path, 'utf8', cb)    → read file
fs.writeFile(path, data, cb)     → write (overwrite)
fs.appendFile(path, data, cb)    → append
fs.unlink(path, cb)              → delete file
fs.mkdir(path, cb)               → create folder
fs.readdir(path, cb)             → list folder
fs.rename(old, new, cb)          → rename/move
fs.stat(path, cb)                → file metadata
fs.createReadStream(path)        → stream large files
```
