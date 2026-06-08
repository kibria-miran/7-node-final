# CORS (Cross-Origin Resource Sharing)

## The Problem

```
Frontend:  http://localhost:5173
Backend:   http://localhost:5000

Browser: "These are different origins! BLOCKED for security!"
```

---

## What is CORS?

CORS is a security mechanism that controls which websites can call your API.

```
Without CORS (Blocked):
┌─────────┐                    ┌─────────┐
│  React  │                    │ Express │
│  :5173  │──── FETCH ────────►│  :5000  │
└─────────┘                    └─────────┘
     │                              │
     │◄──── BLOCKED! ❌ ────────────│
     │      (CORS policy error)     │

With CORS (Allowed):
┌─────────┐                    ┌─────────┐
│  React  │                    │ Express │
│  :5173  │──── FETCH ────────►│  :5000  │
└─────────┘                    └─────────┘
     │                              │
     │◄──── RESPONSE ──────────────│
     │      (CORS headers added)    │
```

---

## Install CORS

```bash
npm install cors
```

---

## Basic Setup (Allow All — Development Only)

```js
const express = require('express');
const cors = require('cors');

const app = express();

// Allow ANY origin (ok for development)
app.use(cors());

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(5000);
```

---

## Production Setup (Allow Specific Origins)

```bash
# .env
CLIENT_URL=http://localhost:5173
# In production: CLIENT_URL=https://myapp.com
```

```js
const cors = require('cors');

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'https://myapp.com'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['X-Total-Count'],
  maxAge: 86400  // Cache preflight for 24 hours
}));
```

---

## Per-Route CORS

```js
// Public route — anyone can call
app.get('/api/public', cors(), (req, res) => {
  res.json({ message: 'Public data' });
});

// Protected route — only specific origin
app.get('/api/private', cors({ origin: 'https://admin.myapp.com' }), (req, res) => {
  res.json({ message: 'Admin only' });
});
```

---

## CORS with Cookies (Credentials)

```js
// Backend
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true  // Allow cookies to be sent
}));

// Set cookie
res.cookie('token', jwtToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

```js
// Frontend (React)
fetch('http://localhost:5000/api/login', {
  method: 'POST',
  credentials: 'include',  // ← MUST include this for cookies!
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

---

## Preflight Requests (OPTIONS)

For non-simple requests (PUT, DELETE, custom headers), browsers send a preflight first:

```
Browser                                    Server
   │                                          │
   │── OPTIONS /api/users ──────────────────►│  (Preflight)
   │   "Am I allowed to send DELETE?"         │
   │                                          │
   │◄── 204 No Content ──────────────────────│  (CORS headers)
   │   "Yes, you can"                         │
   │                                          │
   │── DELETE /api/users ───────────────────►│  (Actual request)
   │◄── 200 OK ──────────────────────────────│
```

> Express `cors()` middleware handles preflight automatically.

---

## Troubleshooting CORS

**Error: "No 'Access-Control-Allow-Origin' header"**
```js
// Solution: Add CORS middleware BEFORE routes
app.use(cors());      // ← Must be before routes
app.get('/api/users', ...)
```

**Error: "credentials + wildcard origin conflict"**
```js
// ❌ Can't use '*' with credentials
app.use(cors({ origin: '*', credentials: true }));

// ✅ Must specify exact origin
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
```

---

## Testing CORS with curl

```bash
curl -H "Origin: http://localhost:5173" \
     -H "Access-Control-Request-Method: GET" \
     -X OPTIONS \
     http://localhost:5000/api/users -v
```

---

## Complete Production Setup

```js
// config/cors.js
const allowedOrigins = {
  development: ['http://localhost:5173', 'http://localhost:3000'],
  production: ['https://myapp.com', 'https://www.myapp.com']
};

const corsOptions = {
  origin: (origin, callback) => {
    const origins = allowedOrigins[process.env.NODE_ENV] || allowedOrigins.development;

    if (!origin) return callback(null, true);  // Allow curl, mobile

    if (origins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`Blocked CORS request from: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
};

module.exports = corsOptions;
```

```js
// server.js
const corsOptions = require('./config/cors');
app.use(cors(corsOptions));
```

---

## Summary

```
npm install cors

app.use(cors())                                      → Allow all
app.use(cors({ origin: 'http://localhost:5173' }))   → Allow specific

For cookies/credentials:
  backend:  credentials: true  (origin cannot be '*')
  frontend: credentials: 'include'

CORS middleware MUST come before routes!
```
