# URL Module & Routing in Express

## Route Parameters

```js
// :id is a URL parameter
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ userId: id });
});

// Multiple params
app.get('/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
  res.json({ userId, postId });
});
```

## Query Strings

```js
// GET /search?q=node&page=2
app.get('/search', (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  res.json({ query: q, page, limit });
});
```

## Express Router (Organize Routes)

```js
// routes/users.js
const express = require('express');
const router = express.Router();

router.get('/',    getAllUsers);
router.get('/:id', getUserById);
router.post('/',   createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;

// app.js
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);
// GET /users → getAllUsers
// GET /users/:id → getUserById
```

## Route Structure

```
app.js
  │
  ├── app.use('/users',    require('./routes/users'))
  ├── app.use('/products', require('./routes/products'))
  └── app.use('/auth',     require('./routes/auth'))
```

## Wildcard & Optional Params

```js
// Optional parameter
app.get('/users/:id?', (req, res) => {
  if (req.params.id) {
    res.json({ user: req.params.id });
  } else {
    res.json({ all: true });
  }
});

// Catch-all
app.get('*', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});
```

## Summary

```
req.params.id      → /users/:id
req.query.name     → /users?name=ali
express.Router()   → modular routing
app.use('/prefix', router) → mount router
```
