# HTTP Status Codes & Error Handling

## Complete Status Code Reference

```
INFORMATIONAL (100-199)
├── 100 Continue
├── 101 Switching Protocols
└── 102 Processing

SUCCESS (200-299)
├── 200 OK              ← GET /users
├── 201 Created         ← POST /users
├── 202 Accepted        ← async task started
├── 204 No Content      ← DELETE success
└── 206 Partial Content ← range requests

REDIRECTION (300-399)
├── 301 Moved Permanently  ← URL changed forever
├── 302 Found              ← temporary redirect
├── 304 Not Modified       ← cached version OK
└── 307 Temporary Redirect

CLIENT ERRORS (400-499)
├── 400 Bad Request           ← malformed data
├── 401 Unauthorized          ← not logged in
├── 403 Forbidden             ← logged in, no permission
├── 404 Not Found             ← resource doesn't exist
├── 409 Conflict              ← duplicate email
├── 422 Unprocessable Entity  ← validation failed
└── 429 Too Many Requests     ← rate limited

SERVER ERRORS (500-599)
├── 500 Internal Server Error ← our code crashed
├── 502 Bad Gateway           ← upstream server error
├── 503 Service Unavailable   ← server overloaded
└── 504 Gateway Timeout       ← upstream timeout
```

---

## Standard Error Response Format

```js
// ✅ Consistent error format (use this everywhere!)
{
  "error": "Short message about what went wrong",
  "details": "Optional longer explanation",
  "code": "VALIDATION_ERROR",       // Optional: custom error code
  "timestamp": "2024-01-15T10:30:00Z"
}

// Multiple errors
{
  "errors": [
    "Name is required",
    "Email must be valid"
  ]
}
```

---

## Express Routes with Proper Status Codes

```js
// GET /products/:id
app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: 'Product not found',
        code: 'RESOURCE_NOT_FOUND'
      });
    }

    res.status(200).json(product);  // OK

  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid product ID format' });
    }
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /products
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);  // Created

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Product with this SKU already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(422).json({
        errors: Object.values(err.errors).map(e => e.message)
      });
    }
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// DELETE /products/:id
app.delete('/products/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.status(204).send();  // No Content — no response body
});
```

---

## Custom Error Classes

```js
// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode, code = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;  // Known error, not a bug
  }
}

class ValidationError extends AppError {
  constructor(errors) {
    super('Validation failed', 422, 'VALIDATION_ERROR');
    this.errors = errors;
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Insufficient permissions') {
    super(message, 403, 'FORBIDDEN');
  }
}

module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError, ForbiddenError };
```

---

## Using Custom Errors in Routes

```js
const { NotFoundError } = require('../utils/errors');

app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) throw new NotFoundError('User');
    res.json(user);
  } catch (err) {
    next(err);  // Pass to global error handler
  }
});
```

---

## Global Error Handler

```js
// server.js — LAST middleware
app.use((err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error(err.stack);
  }

  // Known operational errors (our custom errors)
  if (err.isOperational) {
    const response = { error: err.message };
    if (err.errors) response.errors = err.errors;
    if (err.code) response.code = err.code;
    return res.status(err.statusCode).json(response);
  }

  // Mongoose validation
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(422).json({ error: 'Validation failed', errors });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      error: `Duplicate value for ${field}`,
      code: 'DUPLICATE_KEY'
    });
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      error: `Invalid ${err.path}: ${err.value}`,
      code: 'INVALID_ID'
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token', code: 'INVALID_TOKEN' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expired', code: 'TOKEN_EXPIRED' });
  }

  // Unknown error
  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
    code: 'INTERNAL_ERROR'
  });
});
```

---

## Async Error Wrapper (Avoid try-catch everywhere)

```js
// utils/catchAsync.js
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

// Instead of this:
app.get('/users', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Use this:
app.get('/users', catchAsync(async (req, res) => {
  const users = await User.find();
  res.json(users);
}));
```

---

## Summary

```
200 OK          → success (GET)
201 Created     → created (POST)
204 No Content  → deleted (DELETE)
400 Bad Request → invalid input
401 Unauthorized→ not logged in
403 Forbidden   → logged in, wrong role
404 Not Found   → doesn't exist
409 Conflict    → duplicate
422 Validation  → schema validation failed
429 Too Many    → rate limited
500 Internal    → server bug

✅ Always return consistent error format
✅ Use custom error classes
✅ Global error handler handles all cases
```
