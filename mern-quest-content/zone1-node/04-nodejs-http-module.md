# Node.js HTTP Module

## What is the HTTP Module?

The built-in `http` module lets you create a web server — **no Express needed**.

```
Client (Browser)          Node.js Server
      │                        │
      │── GET /  ─────────────►│
      │                        │ createServer()
      │◄──── Hello World ──────│
      │                        │
```

## Create a Basic Server

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello World!');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
```

```bash
node server.js
# Server running at http://localhost:3000
```

## Request Object (req)

```js
const server = http.createServer((req, res) => {
  console.log(req.method);   // GET, POST, PUT, DELETE
  console.log(req.url);      // /about, /users, /
  console.log(req.headers);  // { host, content-type... }
});
```

## Response Object (res)

```js
const server = http.createServer((req, res) => {
  // Set status code
  res.statusCode = 200;

  // Set headers
  res.setHeader('Content-Type', 'text/html');

  // Send response
  res.end('<h1>Hello!</h1>');
});
```

## Routing by URL

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');

  if (req.url === '/') {
    res.statusCode = 200;
    res.end('<h1>Home Page</h1>');

  } else if (req.url === '/about') {
    res.statusCode = 200;
    res.end('<h1>About Page</h1>');

  } else {
    res.statusCode = 404;
    res.end('<h1>404 - Not Found</h1>');
  }
});

server.listen(3000);
```

```
GET /        → Home Page
GET /about   → About Page
GET /xyz     → 404 Not Found
```

## Serving JSON (API Style)

```js
const http = require('http');

const users = [
  { id: 1, name: 'Kibria' },
  { id: 2, name: 'Ahmed' }
];

const server = http.createServer((req, res) => {
  if (req.url === '/api/users' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    res.end(JSON.stringify(users));
  }
});

server.listen(3000);
```

## Handling POST Request Body

```js
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();  // collect chunks
    });

    req.on('end', () => {
      const parsed = JSON.parse(body);
      console.log(parsed);
      res.end('Received!');
    });
  }
});
```

```
POST body comes in chunks:
chunk1 + chunk2 + chunk3 → full body
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 301 | Redirect |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

## Full Mini Server

```js
const http = require('http');

const server = http.createServer((req, res) => {
  const { url, method } = req;

  // Home
  if (url === '/' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end('<h1>Welcome!</h1>');
  }

  // API
  if (url === '/api' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(3000, () => console.log('Server on :3000'));
```

## Summary

```
http.createServer((req, res) => {
  req → what the client sent (url, method, headers, body)
  res → what you send back (status, headers, body)
})
.listen(PORT)
```

> In real apps, use **Express** instead of raw `http` — but understanding `http` shows you what Express does under the hood.
