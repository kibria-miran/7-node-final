# Node.js MongoDB Create Collection

Collections are like tables. Created automatically in Mongoose when you first save.

```js
// Defining a model creates the collection on first insert
const Product = mongoose.model('Product', productSchema);
// Collection "products" created when you do Product.create(...)
```

## Explicit Collection Creation (Native Driver)

```js
const db = client.db('myapp');
await db.createCollection('orders');
await db.createCollection('logs', {
  capped: true,    // fixed size
  size: 1000000,   // 1MB max
  max: 1000        // max 1000 documents
});

// List collections
const collections = await db.listCollections().toArray();
```

## Drop Collection

```js
await db.collection('orders').drop();
// or mongoose:
await mongoose.connection.dropCollection('orders');
```
