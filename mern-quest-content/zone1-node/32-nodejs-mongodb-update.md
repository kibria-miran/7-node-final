# Node.js MongoDB Update

## Update Methods

```js
// Find by ID and update
const user = await User.findByIdAndUpdate(
  userId,
  { name: 'New Name', age: 26 },
  { new: true }    // ← return UPDATED document
);

// Update one
await User.updateOne(
  { email: 'old@example.com' },  // filter
  { $set: { email: 'new@example.com' } }  // update
);

// Update many
await User.updateMany(
  { isActive: false },
  { $set: { deletedAt: new Date() } }
);
```

## Update Operators

```js
{ $set: { name: 'New' } }           // set fields
{ $unset: { phone: '' } }           // remove fields
{ $inc: { loginCount: 1 } }         // increment
{ $push: { tags: 'nodejs' } }       // add to array
{ $pull: { tags: 'nodejs' } }       // remove from array
{ $addToSet: { tags: 'nodejs' } }   // add if not exists
```

## Express Routes

```js
// PUT /users/:id — full replace style
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PATCH /users/:id — partial update
app.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },  // only update provided fields
    { new: true, runValidators: true }
  );
  res.json(user);
});
```

## Upsert (Insert if Not Exists)

```js
await User.findOneAndUpdate(
  { email: 'user@example.com' },
  { $set: { name: 'User', lastLogin: new Date() } },
  { upsert: true, new: true }
);
// Creates document if email not found
```

## Summary

```js
findByIdAndUpdate(id, update, { new: true })
updateOne({ filter }, { $set: { ... } })
updateMany({ filter }, { $set: { ... } })

{ new: true }          → return updated doc
{ runValidators: true } → run schema validation
{ upsert: true }       → create if not found
```
