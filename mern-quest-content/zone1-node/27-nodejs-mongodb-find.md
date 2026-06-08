# Node.js MongoDB Find

## Find All

```js
const users = await User.find();
```

## Find with Filter

```js
// Exact match
const activeUsers = await User.find({ isActive: true });

// Multiple conditions (AND)
const users = await User.find({ isActive: true, age: 25 });

// Comparison operators
const adults = await User.find({ age: { $gte: 18 } });
const cheap  = await User.find({ price: { $lt: 100 } });
```

## Find One

```js
const user = await User.findOne({ email: 'kibria@example.com' });
// Returns single document or null

const user = await User.findById('64a1f2...'); // by _id
```

## Select Fields (Projection)

```js
// Only return name and email (exclude password)
const users = await User.find().select('name email -_id');
// -fieldName means EXCLUDE it
```

## Chaining

```js
const users = await User
  .find({ isActive: true })
  .select('name email')
  .sort({ name: 1 })
  .limit(10)
  .skip(20);
```

## Express Routes

```js
// GET /users
app.get('/users', async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});
```

## Summary

```js
User.find()                    // all
User.find({ key: value })      // filter
User.findOne({ key: value })   // single
User.findById(id)              // by _id
.select('field1 field2')       // columns
.sort({ field: 1 })            // sort
.limit(n)                      // max results
.skip(n)                       // offset
```
