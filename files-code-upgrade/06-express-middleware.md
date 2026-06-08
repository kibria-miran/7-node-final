# Express Middleware Deep Dive

## What is Middleware?

Middleware is a function that runs **between** the request and response.
Think of it as a security checkpoint at an airport.

```
Request → [Middleware 1] → [Middleware 2] → [Route Handler] → Response
              ↓                  ↓                 ↓
          log request       check auth        business logic
```

---

## The Anatomy of a Middleware

```js
function myMiddleware(req, res, next) {
  // 1. Do something with req or res
  console.log(`${req.method} ${req.url}`);

  // 2. Either send response OR call next()
  next();  // Pass control to the next middleware/route
}
```

---

## Types of Middleware

### 1. Application-Level Middleware

```js
const express = require('express');
const app = express();

// Runs on EVERY request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Runs only on /api routes
app.use('/api', (req, res, next) => {
  console.log('API request received');
  next();
});

// Runs on specific HTTP method + path
app.get('/special', (req, res, next) => {
  console.log('Special route');
  next();
});
```

### 2. Built-in Middleware

```js
// Parse JSON bodies (from POST/PUT requests)
app.use(express.json());

// Parse URL-encoded bodies (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));
```

### 3. Third-Party Middleware

```bash
npm install morgan cors helmet compression
```

```js
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

// Logging
app.use(morgan('dev'));  // GET /users 200 4.2ms

// Security headers
app.use(helmet());

// Cross-origin requests (for React frontend)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Gzip compression
app.use(compression());
```

---

## Custom Middleware Examples

### Logger Middleware

```js
// middleware/logger.js
const logger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
  });

  next();
};

app.use(logger);
```

### Auth Middleware

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// Use on protected routes
app.get('/profile', auth, (req, res) => {
  res.json({ user: req.user });
});
```

### Role-Based Middleware

```js
// middleware/roles.js
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Role '${req.user.role}' not authorized for this action`
      });
    }
    next();
  };
};

// Usage: only admin can delete users
app.delete('/users/:id', auth, authorize('admin'), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});
```

### Validation Middleware

```js
// middleware/validate.js
const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.length < 2)
    errors.push('Name must be at least 2 characters');
  if (!email || !email.includes('@'))
    errors.push('Valid email required');
  if (!password || password.length < 6)
    errors.push('Password must be at least 6 characters');

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

app.post('/users', validateUser, createUser);
```

### Rate Limiting Middleware

```js
// middleware/rateLimit.js
const rateLimitMap = new Map();

const rateLimit = (limit = 10, windowMs = 60 * 1000) => {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    if (!rateLimitMap.has(ip)) {
      rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }

    const entry = rateLimitMap.get(ip);

    if (now > entry.resetTime) {
      entry.count = 1;
      entry.resetTime = now + windowMs;
      return next();
    }

    if (entry.count >= limit) {
      return res.status(429).json({
        error: `Too many requests. Try again in ${Math.ceil((entry.resetTime - now) / 1000)}s`
      });
    }

    entry.count++;
    next();
  };
};

app.post('/login', rateLimit(5, 60 * 1000), loginHandler);
```

---

## Error Handling Middleware (Special — 4 Parameters)

```js
// Always put error handlers LAST, after all routes

// 404 Handler — Route not found
app.use((req, res) => {
  res.status(404).json({
    error: `Cannot ${req.method} ${req.url} - Route not found`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: Object.values(err.errors).map(e => e.message)
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate field value entered' });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});
```

---

## Middleware Order Matters!

```js
// ✅ CORRECT order
app.use(express.json());           // 1. Parse body
app.use(morgan('dev'));            // 2. Log request
app.use(cors());                   // 3. Handle CORS
app.use('/api/auth', authRoutes);  // 4. Routes
app.use(notFoundHandler);          // 5. 404 handler
app.use(errorHandler);             // 6. Error handler
```

```js
// ❌ WRONG — error handler blocks routes!
app.use(errorHandler);
app.use('/api/users', userRoutes); // Never reaches here
```

---

## Middleware Flow Diagram

```
                    ┌─────────────────────┐
                    │      REQUEST        │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  express.json()     │
                    │  (parse body)       │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  morgan()           │
                    │  (log request)      │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  auth()             │
                    │  (verify token)     │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  route handler      │
                    │  (business logic)   │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │      RESPONSE       │
                    └─────────────────────┘
```

---

## Summary

```
app.use(middleware)           → runs on every request
app.get('/path', middleware)  → runs only for this route
app.use(errorHandler)         → 4 parameters, must be last

Common middleware order:
1. express.json()
2. Third-party (cors, helmet, morgan)
3. Custom auth middleware
4. Routes
5. 404 handler
6. Error handler
```
