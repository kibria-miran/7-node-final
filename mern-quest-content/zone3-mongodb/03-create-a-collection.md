# MongoDB Create a Collection

## Collections Are Auto-Created

```bash
# mongosh — collection created on first insert
use myapp
db.users.insertOne({ name: "Kibria" })
# "users" collection created automatically ✅

show collections    # users
```

## Explicit Creation (Optional)

```bash
# With options
db.createCollection("orders")

# Capped collection — fixed size, auto-deletes oldest
db.createCollection("logs", {
  capped: true,
  size: 5242880,    # 5MB max
  max: 5000         # max 5000 documents
})
```

## Collection Operations (mongosh)

```bash
show collections                # list all
db.users.drop()                 # delete collection + all docs
db.users.renameCollection("customers")  # rename
db.users.countDocuments()       # count docs
db.users.stats()                # stats (size, count...)
```

## Mongoose — Collections from Models

```js
// Model name "User" → collection "users" (lowercase + plural)
const User = mongoose.model('User', schema);         // → users
const Product = mongoose.model('Product', schema);   // → products
const OrderItem = mongoose.model('OrderItem', schema);// → orderitems

// Custom collection name
const User = mongoose.model('User', schema, 'my_users');
```

## Via Native Driver

```js
const db = client.db('myapp');

// Create
await db.createCollection('products');

// List
const cols = await db.listCollections().toArray();
cols.forEach(c => console.log(c.name));

// Drop
await db.collection('products').drop();
```

## Summary

```
Collections auto-created on first insert
db.createCollection('name')         → explicit creation
db.createCollection('logs', {...})  → with options (capped)
db.collectionName.drop()            → delete collection
mongoose model 'User' → 'users' collection
```
