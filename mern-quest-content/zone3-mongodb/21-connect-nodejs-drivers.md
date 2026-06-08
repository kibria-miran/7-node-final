# Connect to MongoDB with Node

## Mongoose (Recommended for Node.js)

```bash
npm install mongoose dotenv
```

```bash
# .env
MONGO_URI=mongodb://localhost:27017/myapp
# Atlas:
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/myapp
```

```js
// db/connect.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Modern mongoose doesn't need these options
      // but useful to know:
      // useNewUrlParser: true,
      // useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

```js
// server.js
require('dotenv').config();
const connectDB = require('./db/connect');
const app = require('./app');

connectDB().then(() => {
  app.listen(process.env.PORT || 3000, () => {
    console.log('Server started');
  });
});
```

## Connection Events

```js
mongoose.connection.on('connected', () => console.log('DB connected'));
mongoose.connection.on('error',     (err) => console.error('DB error:', err));
mongoose.connection.on('disconnected', () => console.log('DB disconnected'));

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('DB connection closed');
  process.exit(0);
});
```

## Multiple Databases

```js
const db1 = mongoose.createConnection('mongodb://localhost/db1');
const db2 = mongoose.createConnection('mongodb://localhost/db2');

const User    = db1.model('User', userSchema);
const Product = db2.model('Product', productSchema);
```

## MongoDB Atlas (Cloud)

```
1. mongodb.com/atlas → Create free cluster
2. Network Access → Allow 0.0.0.0/0 (or your IP)
3. Database Access → Create user + password
4. Connect → Drivers → Copy connection string

mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/myapp
```

# MongoDB Drivers

## Native Driver (No Mongoose)

```bash
npm install mongodb
```

```js
const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

async function run() {
  await client.connect();
  const db = client.db('myapp');
  const users = db.collection('users');

  // CRUD
  await users.insertOne({ name: 'Kibria', email: 'k@example.com' });
  const all = await users.find().toArray();
  await users.updateOne({ name: 'Kibria' }, { $set: { age: 25 } });
  await users.deleteOne({ name: 'Kibria' });

  await client.close();
}
```

## Mongoose vs Native Driver

| Feature | Mongoose | Native Driver |
|---------|----------|---------------|
| Schema validation | ✅ Built-in | ❌ Manual |
| Middleware hooks | ✅ pre/post | ❌ None |
| Populate/virtuals | ✅ Yes | ❌ No |
| Complexity | Higher | Lower |
| Best for | Apps | Scripts/tools |

## Summary

```
Mongoose:
  mongoose.connect(uri)     → connect
  mongoose.connection.on()  → events
  process.exit(1) on error  → don't start with no DB

Atlas:
  mongodb+srv://user:pass@cluster.mongodb.net/db

Use Mongoose for Express apps
Use native driver for scripts/migrations
```
