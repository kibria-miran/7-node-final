# MongoDB Indexing & Text Search

## What is an Index?

Without index: MongoDB scans every document (COLLSCAN).
With index: MongoDB jumps directly to matches (IXSCAN).

```
Without index:        With index:
[doc1]               Index Tree
[doc2]  ← scan all  email: "a@..." → doc47
[doc3]               email: "b@..." → doc12
...                  email: "k@..." → doc3
[doc100]             ↑ jump straight here!
```

## Create Indexes

```js
// Single field index
await User.collection.createIndex({ email: 1 });

// Unique index (prevent duplicates)
await User.collection.createIndex({ email: 1 }, { unique: true });

// Compound index
await Post.collection.createIndex({ userId: 1, createdAt: -1 });

// In Mongoose schema (recommended)
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, index: true },
  username: { type: String, index: true }
});

// Compound in schema
userSchema.index({ firstName: 1, lastName: 1 });
userSchema.index({ createdAt: -1 });
```

## Types of Indexes

```js
// Regular
{ email: 1 }               // ascending
{ createdAt: -1 }          // descending

// Unique
{ email: 1 }, { unique: true }

// Sparse (skip null values)
{ phone: 1 }, { sparse: true }

// TTL (auto-delete after time)
{ expiresAt: 1 }, { expireAfterSeconds: 0 }
// Document deleted when expiresAt date is reached

// Text (full-text search)
{ title: "text", body: "text" }

// Wildcard
{ "$**": 1 }    // index every field
```

## TTL Index (Auto-Expiry)

```js
// Sessions auto-deleted after 24 hours
const sessionSchema = new mongoose.Schema({
  userId: mongoose.Types.ObjectId,
  token:  String,
  createdAt: { type: Date, default: Date.now, index: { expires: '24h' } }
});

// Password reset tokens expire in 1 hour
const tokenSchema = new mongoose.Schema({
  token: String,
  expiresAt: Date  // set to Date.now() + 3600000
});
tokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

## Text Search Index

```js
// Create text index
await Post.collection.createIndex({
  title: "text",
  body: "text",
  tags: "text"
});

// Or in schema
postSchema.index({ title: 'text', body: 'text' });
```

## $text Search Queries

```js
// Basic text search
const posts = await Post.find({
  $text: { $search: "nodejs express tutorial" }
});

// With relevance score
const posts = await Post.find(
  { $text: { $search: "nodejs" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } });
// Sorts by relevance

// Phrase search (quotes)
Post.find({ $text: { $search: '"nodejs express"' } })

// Exclude word (- prefix)
Post.find({ $text: { $search: "nodejs -express" } })

// Case insensitive by default
```

## Manage Indexes

```bash
# mongosh
db.users.getIndexes()           # list indexes
db.users.dropIndex("email_1")   # drop specific index
db.users.dropIndexes()          # drop all (except _id)

# Check query performance
db.users.find({ email: "test@test.com" }).explain("executionStats")
# Look for: "IXSCAN" (good) vs "COLLSCAN" (bad)
```

```js
// Node.js
await User.collection.listIndexes().toArray();
await User.collection.dropIndex('email_1');
```

## Indexing Best Practices

```
✅ Index fields used in find(), sort(), $match
✅ Compound index order: equality → sort → range
✅ Use explain() to verify index usage
✅ TTL indexes for session/token expiry

❌ Don't index every field (slows writes)
❌ Don't create redundant indexes
❌ Avoid indexes on low-cardinality fields (boolean)
```

## Summary

```js
// Schema
field: { type: String, index: true }
field: { type: String, unique: true }
schema.index({ f1: 1, f2: -1 })     // compound
schema.index({ title: 'text' })      // text search
{ expires: '1h' }                    // TTL

// Query
$text: { $search: "keywords" }       // text search
.explain()                           // debug performance
```
