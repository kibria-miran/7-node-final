# Express.js Introduction

## What is Express?

Express is a **minimal web framework** for Node.js. It makes building APIs and web servers much easier than raw `http`.

```
Raw Node.js http          Express.js
─────────────────         ──────────────────────
Verbose routing           app.get('/path', fn)
Manual JSON parsing       express.json() middleware
No built-in routing       Organized routing
Manual error handling     Error middleware

Express wraps Node's http — same engine, cleaner API
```

## Install

```bash
npm init -y
npm install express
```

## Your First Express Server

```js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

## Request & Response

```js
app.get('/user', (req, res) => {
  // Request
  req.params    // URL params  /user/:id → req.params.id
  req.query     // Query string ?name=ali → req.query.name
  req.body      // POST body (needs express.json())
  req.headers   // Request headers
  req.method    // GET, POST...
  req.url       // /user?name=ali

  // Response
  res.send('text')              // send string/html
  res.json({ key: 'value' })    // send JSON
  res.status(404).json({...})   // status + JSON
  res.redirect('/other')        // redirect
  res.sendFile(path)            // send a file
});
```

## HTTP Method Routing

```js
app.get('/users',       getAllUsers);    // READ all
app.get('/users/:id',   getUserById);   // READ one
app.post('/users',      createUser);    // CREATE
app.put('/users/:id',   updateUser);    // UPDATE (full)
app.patch('/users/:id', patchUser);     // UPDATE (partial)
app.delete('/users/:id',deleteUser);    // DELETE
```

## RESTful API Convention

```
GET    /products          → list all
GET    /products/:id      → get one
POST   /products          → create new
PUT    /products/:id      → replace one
PATCH  /products/:id      → partial update
DELETE /products/:id      → delete one
```

## app Object

```js
const app = express();

app.use(middleware)     // apply middleware
app.get(path, handler)  // GET route
app.post(path, handler) // POST route
app.listen(port, cb)    // start server
app.set('key', val)     // app settings
app.get('key')          // read setting
```

## Complete Starter Template

```js
const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'API running', status: 'ok' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => console.log(`Server on :${PORT}`));
```

## Summary

```
npm install express

const app = express()
app.get('/path', (req, res) => { res.json({...}) })
app.listen(3000)
```
