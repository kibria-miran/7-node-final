# Node.js MongoDB

## What is MongoDB with Node.js?

Use `mongoose` (ODM) or the native `mongodb` driver to connect Node.js to MongoDB.

```
Node.js App
    │
    │ mongoose / mongodb
    ▼
MongoDB Server
    │
    ├── Database: myapp
    │     ├── Collection: users   ← like a table
    │     ├── Collection: posts
    │     └── Collection: products
```

## Install

```bash
npm install mongoose
# or native driver
npm install mongodb
```

## Connect with Mongoose

```js
const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error('Connection error:', err));

// .env
// MONGO_URI=mongodb://localhost:27017/myapp
```

## Define a Schema + Model

```js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  age:       { type: Number, min: 0 },
  isActive:  { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
```

## Summary

```
mongoose.connect(uri)           → connect
new Schema({ field: type })     → define shape
mongoose.model('Name', schema)  → create model
```
