# Express.js Introduction
### 🗺️ Zone 2 — Level 1 of 9

---

## 🤔 Why Express? What Problem Does It Solve?

You *can* build a web server with pure Node.js. But raw Node.js is like building a house with just a hammer and nails — *possible*, but painfully slow.

Express is the **power drill** that makes the same job 10× faster and cleaner.

```
┌──────────────────────────────────────────────────────────────┐
│              RAW NODE.JS vs EXPRESS.JS                       │
│                                                              │
│  RAW NODE.JS:                                                │
│  ┌────────────────────────────────────────────────┐          │
│  │  const http = require('http');                │          │
│  │                                               │          │
│  │  const server = http.createServer((req, res) => { │       │
│  │    if (req.url === '/' && req.method === 'GET') { │       │
│  │      res.writeHead(200, {'Content-Type': 'application/json'}); │
│  │      res.end(JSON.stringify({ ok: true }));   │          │
│  │    } else if (req.url === '/users') { ... }   │          │
│  │    else if (req.url === '/products') { ... }  │          │
│  │    // gets very messy very fast               │          │
│  │  });                                          │          │
│  │  server.listen(3000);                         │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  EXPRESS (same result, 80% less code):                       │
│  ┌────────────────────────────────────────────────┐          │
│  │  const app = express();                       │          │
│  │  app.get('/', (req, res) => res.json({ ok: true })); │    │
│  │  app.get('/users', getAllUsers);              │          │
│  │  app.get('/products', getAllProducts);        │          │
│  │  app.listen(3000);                            │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

> 💡 **Beginner Tip:** Express doesn't replace Node.js — it's *built on top of* Node.js. Think of it like a really nice wrapper.

---

## 🌐 How the Web Works (The Big Picture)

Before writing any code, let's understand what a web server actually does:

```
┌──────────────────────────────────────────────────────────────┐
│              THE FULL REQUEST-RESPONSE CYCLE                 │
│                                                              │
│  YOUR BROWSER                    YOUR EXPRESS APP            │
│  ┌─────────────┐                 ┌──────────────────┐        │
│  │             │                 │                  │        │
│  │  You visit: │                 │                  │        │
│  │  /products  │                 │                  │        │
│  │             │──── REQUEST ───►│                  │        │
│  │             │   GET /products │  Express router  │        │
│  │             │                 │  finds the right │        │
│  │             │                 │  handler...      │        │
│  │             │                 │       │          │        │
│  │             │                 │       ▼          │        │
│  │             │                 │  Talks to MongoDB│        │
│  │             │                 │  Gets products   │        │
│  │             │                 │       │          │        │
│  │             │◄─── RESPONSE ───│       ▼          │        │
│  │  Shows list │  JSON / HTML    │  Sends response  │        │
│  │  of products│                 │                  │        │
│  └─────────────┘                 └──────────────────┘        │
│                                                              │
│  This whole cycle happens in milliseconds!                   │
└──────────────────────────────────────────────────────────────┘
```

---

## ⚙️ Install and First Server

```bash
# In your project folder:
npm init -y
npm install express
```

```js
// server.js
const express = require('express');
const app = express();

// Route: when someone visits the homepage
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// Start listening for requests
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

```bash
node server.js
# Server running on http://localhost:3000

# Open browser → http://localhost:3000
# You should see: Hello from Express!
```

---

## 📬 HTTP Methods: The 5 Verbs

Every request has a "verb" that says *what you want to do*:

```
┌──────────────────────────────────────────────────────────────┐
│                   THE 5 HTTP VERBS                           │
│                                                              │
│  GET    → Read / Fetch data                                  │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like asking a waiter: "Show me the menu"     │          │
│  │  GET /products → get all products             │          │
│  │  GET /products/5 → get product with ID 5      │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  POST   → Create new data                                    │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like telling a waiter: "I'd like to order X" │          │
│  │  POST /products → create a new product        │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  PUT    → Replace/Update (send the WHOLE thing)              │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like replacing your entire order             │          │
│  │  PUT /products/5 → replace product 5 fully    │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  PATCH  → Partial Update (send only WHAT CHANGED)            │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like saying "actually, no pickles please"    │          │
│  │  PATCH /products/5 → change just the price    │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  DELETE → Remove data                                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like cancelling your order                   │          │
│  │  DELETE /products/5 → delete product 5        │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

## 🛣️ RESTful API Convention

REST is a set of **rules for naming your API routes** that the whole world agreed on:

```
┌──────────────────────────────────────────────────────────────┐
│                  REST API NAMING RULES                       │
│                                                              │
│  Resource: products                                          │
│                                                              │
│  Action          Method   URL                               │
│  ─────────────────────────────────────────────────────────  │
│  Get all         GET      /products                         │
│  Get one         GET      /products/:id                     │
│  Create new      POST     /products                         │
│  Replace one     PUT      /products/:id                     │
│  Partial update  PATCH    /products/:id                     │
│  Delete one      DELETE   /products/:id                     │
│                                                              │
│  :id is a "URL parameter" — it gets replaced with real ID   │
│  /products/42  → req.params.id = '42'                        │
│  /products/99  → req.params.id = '99'                        │
└──────────────────────────────────────────────────────────────┘
```

In Express code:

```js
app.get('/products',       getAllProducts);   // GET all
app.get('/products/:id',   getProductById);  // GET one
app.post('/products',      createProduct);   // CREATE
app.put('/products/:id',   updateProduct);   // REPLACE
app.patch('/products/:id', patchProduct);    // PARTIAL
app.delete('/products/:id',deleteProduct);   // DELETE
```

---

## 📨 The Request Object (`req`)

The `req` (request) object is everything the client *sent to you*:

```
┌──────────────────────────────────────────────────────────────┐
│                  THE REQUEST OBJECT                          │
│                                                              │
│  Browser sends:  GET /products/42?color=red                  │
│                                                              │
│  In your handler:                                            │
│  ┌────────────────────────────────────────────────┐          │
│  │                                               │          │
│  │  req.method     → 'GET'                       │          │
│  │                   (what HTTP verb was used?)  │          │
│  │                                               │          │
│  │  req.url        → '/products/42?color=red'    │          │
│  │                   (the full URL path)         │          │
│  │                                               │          │
│  │  req.params.id  → '42'                        │          │
│  │                   (:id from the route)        │          │
│  │                                               │          │
│  │  req.query.color → 'red'                      │          │
│  │                   (?color=red after ?)        │          │
│  │                                               │          │
│  │  req.body       → { name: 'Shoe', price: 50 } │         │
│  │                   (data sent in POST body)    │          │
│  │                                               │          │
│  │  req.headers    → { 'content-type': '...' }   │          │
│  │                   (technical info about req)  │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

## 📤 The Response Object (`res`)

The `res` (response) object is how you *send something back*:

```
┌──────────────────────────────────────────────────────────────┐
│                  THE RESPONSE OBJECT                         │
│                                                              │
│  res.send('Hello!')          → Send a string                 │
│  res.json({ key: 'value' }) → Send JSON data                 │
│  res.status(404).json({...}) → Set status then send JSON     │
│  res.redirect('/other-page') → Send user to another URL      │
│  res.sendFile('/path/file')  → Send a file                   │
│                                                              │
│  Common status codes:                                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  200  OK               (success)              │          │
│  │  201  Created          (POST success)          │          │
│  │  400  Bad Request      (you sent bad data)     │          │
│  │  401  Unauthorized     (not logged in)         │          │
│  │  403  Forbidden        (logged in, no access)  │          │
│  │  404  Not Found        (route doesn't exist)   │          │
│  │  500  Server Error     (our code crashed)      │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔧 Middleware: Code That Runs Between Request and Response

Middleware is like a **security checkpoint** or **baggage scanner** at an airport.  
Every request passes through it before reaching its destination.

```
┌──────────────────────────────────────────────────────────────┐
│                  MIDDLEWARE FLOW                             │
│                                                              │
│  Request arrives                                             │
│       │                                                      │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 1: express.json()    │                        │
│  │  (parse JSON body)               │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 2: logger            │                        │
│  │  (log the request to console)    │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 3: auth check        │                        │
│  │  (is this user logged in?)       │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  YOUR ROUTE HANDLER              │                        │
│  │  app.get('/products', ...)       │                        │
│  └──────────────────────────────────┘                        │
│                     │                                        │
│       ▼                                                      │
│  Response sent back to browser                               │
└──────────────────────────────────────────────────────────────┘
```

```js
// Most important middlewares to always include:
app.use(express.json());                       // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form data
```

---

## 📋 Complete Starter Template

This is your go-to boilerplate for every Express project:

```js
const express = require('express');
require('dotenv').config();  // load .env variables

const app = express();
const PORT = process.env.PORT || 3000;

// ─────────────────────────────────────────
// MIDDLEWARE (process every request)
// ─────────────────────────────────────────
app.use(express.json());                        // read JSON body
app.use(express.urlencoded({ extended: true })); // read form data

// ─────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'API running', status: 'ok' });
});

app.get('/products', (req, res) => {
  res.json({ products: [] });
});

// ─────────────────────────────────────────
// ERROR HANDLERS (put these LAST)
// ─────────────────────────────────────────

// 404 — route not found
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// 500 — server errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// ─────────────────────────────────────────
// START
// ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

---

## 📝 Summary

```
┌──────────────────────────────────────────────────────────────┐
│                  EXPRESS CHEAT SHEET                         │
│                                                              │
│  Install:        npm install express                         │
│  Import:         const express = require('express')          │
│  Create app:     const app = express()                       │
│                                                              │
│  Routes:                                                     │
│    app.get(path, handler)    → read                         │
│    app.post(path, handler)   → create                       │
│    app.put(path, handler)    → replace                      │
│    app.patch(path, handler)  → update                       │
│    app.delete(path, handler) → delete                       │
│                                                              │
│  Middleware:                                                  │
│    app.use(express.json())   → read JSON bodies             │
│                                                              │
│  Start server:                                               │
│    app.listen(3000, () => console.log('Running'))           │
│                                                              │
│  Request data:                                               │
│    req.params.id  → /products/:id                           │
│    req.query.name → /products?name=shoe                     │
│    req.body       → POST body (needs express.json())        │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** Creating HTTP Servers — static files, serving HTML, and Socket.io setup!
