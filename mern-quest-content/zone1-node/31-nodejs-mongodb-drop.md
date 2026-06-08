# Node.js MongoDB Drop

```js
// Drop entire collection
await User.collection.drop();

// Drop database
await mongoose.connection.dropDatabase();

// Via native driver
await db.collection('users').drop();
```

> ⚠️ Irreversible! All documents gone permanently.
