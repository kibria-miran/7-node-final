# Node Modules & require() in Express

## Project Structure with Modules

```
my-api/
├── app.js              ← entry point
├── routes/
│   ├── users.js
│   └── products.js
├── controllers/
│   ├── userController.js
│   └── productController.js
├── models/
│   └── User.js
├── middleware/
│   ├── auth.js
│   └── validate.js
└── utils/
    └── helpers.js
```

## Controller Pattern

```js
// controllers/userController.js
const User = require('../models/User');

exports.getAll = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.getOne = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
};

exports.create = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};
```

```js
// routes/users.js
const router = require('express').Router();
const { getAll, getOne, create } = require('../controllers/userController');

router.get('/',    getAll);
router.get('/:id', getOne);
router.post('/',   create);

module.exports = router;
```

```js
// app.js
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);
```

## Middleware Module

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Usage
const auth = require('./middleware/auth');
router.get('/profile', auth, getProfile);
```

## Summary

```
Separate concerns:
routes/       → URL + HTTP method mapping
controllers/  → business logic
models/       → data schema
middleware/   → reusable request handlers
utils/        → helper functions
```
