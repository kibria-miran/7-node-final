# MongoDB Drivers — Full Reference

## Official Drivers

| Language | Package | Install |
|----------|---------|---------|
| Node.js | `mongodb` | `npm install mongodb` |
| Node.js ODM | `mongoose` | `npm install mongoose` |
| Python | `pymongo` | `pip install pymongo` |
| Java | mongodb-driver | Maven/Gradle |

## Node.js Native Driver Full Example

```js
const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function main() {
  await client.connect();
  const db = client.db('myapp');
  const col = db.collection('users');

  // CREATE
  const res = await col.insertOne({ name: 'Kibria', email: 'k@example.com' });
  console.log('Inserted:', res.insertedId);

  // READ
  const users = await col.find({ name: /kibria/i }).toArray();
  const one   = await col.findOne({ _id: new ObjectId(res.insertedId) });

  // UPDATE
  await col.updateOne(
    { _id: new ObjectId(res.insertedId) },
    { $set: { age: 25 } }
  );

  // DELETE
  await col.deleteOne({ _id: new ObjectId(res.insertedId) });

  await client.close();
}

main().catch(console.error);
```

## Connection Pooling

```js
// Don't connect/disconnect per request — reuse connection
let db;

async function getDb() {
  if (!db) {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db('myapp');
  }
  return db;
}

// In routes
app.get('/users', async (req, res) => {
  const db = await getDb();
  const users = await db.collection('users').find().toArray();
  res.json(users);
});
```

## ObjectId

```js
const { ObjectId } = require('mongodb');

// Create new
const id = new ObjectId();
console.log(id.toString());       // "64a1f2b3..."
console.log(id.getTimestamp());   // Date object

// Validate
ObjectId.isValid("64a1f2b3c4d5e6f7a8b9c0d1")  // true
ObjectId.isValid("invalid")                     // false

// Convert string to ObjectId (for queries)
const userId = new ObjectId(req.params.id);
await col.findOne({ _id: userId });
```

## Error Codes

```js
try {
  await col.insertOne({ email: "test@test.com" });
} catch (err) {
  err.code === 11000          // duplicate key
  err.name === 'MongoServerError'
  err.errorLabels             // ['TransientTransactionError']
}
```

## Summary

```
mongodb   → official Node.js driver (low level)
mongoose  → ODM built on top (high level, recommended)

MongoClient.connect()       → connect
client.db('name')           → get database
db.collection('name')       → get collection
new ObjectId(string)        → create ObjectId from string
ObjectId.isValid(str)       → validate ID format
```
