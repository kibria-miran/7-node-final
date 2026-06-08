# Node.js MongoDB Delete

## Delete Methods

```js
// Delete one document
await User.deleteOne({ _id: userId });

// Find by ID and delete
const deleted = await User.findByIdAndDelete(userId);
if (!deleted) return res.status(404).json({ error: 'Not found' });

// Delete many
await User.deleteMany({ isActive: false });
```

## Express Route

```js
app.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ message: 'Deleted', user });
});
```

## Soft Delete Pattern

```js
// Schema with deletedAt
const schema = new mongoose.Schema({
  name: String,
  deletedAt: { type: Date, default: null }
});

// Soft delete
await User.findByIdAndUpdate(id, { deletedAt: new Date() });

// Query only active
await User.find({ deletedAt: null });
```

## Summary

```js
deleteOne({ filter })           // delete first match
deleteMany({ filter })          // delete all matches
findByIdAndDelete(id)           // delete by _id, return doc
```
