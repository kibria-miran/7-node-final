# Creating an HTTP Server with Express

## Express vs Raw http

```js
// Raw http (verbose)
const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ ok: true }));
  }
});
server.listen(3000);

// Express (clean)
const app = express();
app.get('/', (req, res) => res.json({ ok: true }));
app.listen(3000);
```

## Express IS an HTTP Server

```js
const express = require('express');
const http = require('http');

const app = express();

// Option 1: Express built-in
app.listen(3000, () => console.log('Up!'));

// Option 2: Manual http.Server (needed for Socket.io)
const server = http.createServer(app);
server.listen(3000, () => console.log('Up!'));
```

## Serving HTML

```js
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <body><h1>Hello World</h1></body>
    </html>
  `);
});

// Better: serve static files
app.use(express.static('public'));
// public/index.html → auto-served at /
```

## Static Files

```
public/
├── index.html
├── style.css
└── app.js
```

```js
app.use(express.static('public'));
// GET /index.html   → public/index.html
// GET /style.css    → public/style.css
```

## Summary

```
app.listen(port)                  → start server
app.use(express.static('public')) → serve static files
http.createServer(app)            → for Socket.io
```
