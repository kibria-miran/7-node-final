# Node.js MongoDB Join (populate)

## References Between Collections

```js
// User schema
const userSchema = new mongoose.Schema({ name: String });

// Post schema — references User
const postSchema = new mongoose.Schema({
  title: String,
  body: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
```

## populate() — The MongoDB "JOIN"

```js
// Without populate: { title: 'Post', author: '64a1f2...' }
const post = await Post.findById(id);

// With populate: { title: 'Post', author: { name: 'Kibria', ... } }
const post = await Post
  .findById(id)
  .populate('author', 'name email');
//                      ↑ only return these fields
```

## Populate All Posts

```js
const posts = await Post
  .find()
  .populate('author', 'name')
  .sort({ createdAt: -1 });
```

## Nested Populate

```js
// Comment → Post → User
const comments = await Comment
  .find()
  .populate({
    path: 'post',
    populate: { path: 'author', select: 'name' }
  });
```

## Virtual Populate (Reverse Lookup)

```js
// In userSchema — get all posts for a user
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author'
});

// Usage
const user = await User
  .findById(id)
  .populate('posts');
```

## Summary

```js
// Schema: ref tells mongoose which collection to look up
author: { type: ObjectId, ref: 'User' }

// Query: populate fills in the reference
.populate('author')            // full document
.populate('author', 'name')    // only 'name' field
```
