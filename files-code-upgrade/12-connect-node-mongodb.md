# Connecting Node.js to MongoDB

## Installation

```bash
npm install mongoose
```

---

## Basic Connection (Local)

```js
// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/myapp');
    console.log('MongoDB connected successfully ✅');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);  // Exit with failure
  }
};

module.exports = connectDB;
```

```js
// server.js
const express = require('express');
const connectDB = require('./db');

const app = express();

connectDB();  // Connect to database FIRST

app.listen(3000, () => console.log('Server running'));
```

---

## Connection with Environment Variables

```bash
# .env
MONGO_URI=mongodb://localhost:27017/mern_quest
MONGO_URI_PROD=mongodb+srv://username:password@cluster.mongodb.net/myapp
```

```js
// db.js
require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.NODE_ENV === 'production'
    ? process.env.MONGO_URI_PROD
    : process.env.MONGO_URI;

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,  // Timeout after 5s
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

---

## Connection Events

```js
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to DB');
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose disconnected on app termination');
  process.exit(0);
});
```

---

## MongoDB Atlas (Cloud) Connection

```bash
# 1. Sign up at mongodb.com/cloud/atlas
# 2. Create a cluster (free tier)
# 3. Get connection string:
#    mongodb+srv://username:password@cluster.mongodb.net/database

# .env
MONGO_URI_ATLAS=mongodb+srv://kibria:pass123@cluster.mongodb.net/mern_quest?retryWrites=true&w=majority
```

```js
await mongoose.connect(process.env.MONGO_URI_ATLAS);
```

---

## Mongoose Schema & Model

```js
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age cannot exceed 120']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
```

---

## CRUD Operations After Connection

```js
const express = require('express');
const connectDB = require('./db');
const User = require('./models/User');

const app = express();
app.use(express.json());

connectDB();

// CREATE
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

// READ all
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// READ one
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// UPDATE
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(user);
});

// DELETE
app.delete('/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

app.listen(3000);
```

---

## Common Connection Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `MongooseServerSelectionError` | MongoDB not running | `sudo service mongod start` |
| `Authentication failed` | Wrong username/password | Check `.env` credentials |
| `ECONNREFUSED` | Wrong host/port | Use `localhost:27017` |
| `uri parameter` missing | Missing connection string | Set `MONGO_URI` in `.env` |

---

## Summary

```
npm install mongoose

await mongoose.connect(uri)

// Local:  mongodb://localhost:27017/dbname
// Atlas:  mongodb+srv://user:pass@cluster.mongodb.net/dbname

connectDB() before starting server
Always use environment variables for connection strings
Listen to connection events for debugging
```
