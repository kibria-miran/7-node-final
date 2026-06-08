# MongoDB Delete Documents

## Delete Methods

```bash
# mongosh

# Delete one document
db.users.deleteOne({ _id: ObjectId("64a...") })
# { acknowledged: true, deletedCount: 1 }

# Delete all matching
db.users.deleteMany({ isActive: false })
# { acknowledged: true, deletedCount: 42 }

# Delete ALL documents (keep collection)
db.users.deleteMany({})

# Find, delete, and return the document
db.users.findOneAndDelete({ email: "user@test.com" })
```

## Mongoose Delete Methods

```js
// Delete by ID (most common)
const deleted = await User.findByIdAndDelete(req.params.id);
if (!deleted) return res.status(404).json({ error: 'Not found' });

// Delete one matching filter
await User.deleteOne({ email: "user@example.com" });

// Delete many
const result = await User.deleteMany({ createdAt: { $lt: cutoffDate } });
console.log(`Deleted ${result.deletedCount} old accounts`);

// Find, delete, and return
const user = await User.findOneAndDelete({ resetToken: token });
```

## Express Delete Route

```js
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted', deletedUser: user });
  } catch (err) {
    // Invalid ObjectId format
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

## Soft Delete (Best Practice)

```js
// Schema with soft delete fields
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }
});

// Soft delete
async function softDelete(userId) {
  return User.findByIdAndUpdate(userId, {
    isDeleted: true,
    deletedAt: new Date()
  });
}

// Restore
async function restore(userId) {
  return User.findByIdAndUpdate(userId, {
    isDeleted: false,
    deletedAt: null
  });
}

// Always filter in queries
const users = await User.find({ isDeleted: false });
```

## Query Middleware for Auto-Filter

```js
// userSchema — auto-exclude deleted in all find queries
userSchema.pre(/^find/, function(next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// Now User.find() automatically excludes deleted users
```

## Cascade Delete (With populate refs)

```js
// When deleting a user, also delete their posts
app.delete('/users/:id', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await Post.deleteMany({ author: req.params.id }, { session });
    await User.findByIdAndDelete(req.params.id, { session });

    await session.commitTransaction();
    res.json({ message: 'User and posts deleted' });
  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ error: err.message });
  } finally {
    session.endSession();
  }
});
```

## Summary

```
deleteOne({ filter })          → delete first match
deleteMany({ filter })         → delete all matches
findByIdAndDelete(id)          → delete + return doc
result.deletedCount            → how many deleted

Soft delete → isDeleted + deletedAt fields
Always use { isDeleted: false } filter
```
