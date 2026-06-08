# MongoDB Find Documents

## find() — Get All or Filtered

```bash
# mongosh

# All documents
db.users.find()

# With filter
db.users.find({ role: "admin" })

# Pretty print
db.users.find().pretty()

# Find one
db.users.findOne({ email: "kibria@example.com" })
```

## Projection — Select Fields

```bash
# Second argument = projection: 1=include, 0=exclude
db.users.find({}, { name: 1, email: 1 })
# Shows: _id, name, email

db.users.find({}, { password: 0 })
# Shows everything EXCEPT password

# _id excluded
db.users.find({}, { name: 1, _id: 0 })
```

## find() with Filters

```bash
# Exact match
db.users.find({ age: 25 })

# Comparison
db.users.find({ age: { $gt: 18 } })
db.users.find({ age: { $gte: 18, $lte: 30 } })

# In array
db.users.find({ role: { $in: ["admin", "moderator"] } })

# Regex (pattern match)
db.users.find({ name: /kibria/i })
```

## Mongoose find()

```js
// All
const users = await User.find();

// With filter
const admins = await User.find({ role: 'admin' });

// Projection
const users = await User.find().select('name email -_id');

// findOne
const user = await User.findOne({ email: 'test@test.com' });

// findById
const user = await User.findById('64a1f2...');
```

## Chaining Methods

```js
const users = await User
  .find({ isActive: true })     // filter
  .select('name email role')    // fields
  .sort({ createdAt: -1 })      // newest first
  .limit(10)                    // max 10
  .skip(20)                     // page offset
  .lean();                      // plain JS object (faster)
```

## .lean() — Performance Tip

```js
// Without .lean() → Mongoose document (with methods)
// With .lean()    → plain JS object (2-3x faster for reads)

const users = await User.find().lean();
// users are plain objects, not Mongoose documents
// can't call user.save() but much faster for API responses
```

## Count Documents

```js
const total = await User.countDocuments({ isActive: true });
const all   = await User.countDocuments();
```

## Express GET Routes

```js
// GET /users
app.get('/users', async (req, res) => {
  const users = await User.find().select('-password').lean();
  res.json(users);
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});
```

## Summary

```
find()                   → all documents
find({ key: val })       → filtered
findOne({ key: val })    → first match
findById(id)             → by _id
.select('f1 f2 -f3')     → include/exclude fields
.lean()                  → plain JS (faster)
countDocuments()         → count
```
