# MongoDB Schema Validation

## Two Levels of Validation

```
1. MongoDB Native   → database-level (JSON Schema)
2. Mongoose Schema  → application-level (recommended for Node.js)
```

## Mongoose Schema Validation (Primary)

```js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Required string
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 chars'],
    maxlength: [50, 'Name cannot exceed 50 chars']
  },

  // Unique email with format check
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  },

  // Number with range
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age cannot exceed 120']
  },

  // Enum (allowed values only)
  role: {
    type: String,
    enum: {
      values: ['user', 'admin', 'moderator'],
      message: 'Role must be user, admin, or moderator'
    },
    default: 'user'
  },

  // Array of strings
  tags: [{
    type: String,
    trim: true
  }],

  // Nested object
  address: {
    city:    { type: String },
    country: { type: String, default: 'Pakistan' }
  }
}, {
  timestamps: true   // auto adds createdAt + updatedAt
});
```

## Custom Validators

```js
const productSchema = new mongoose.Schema({
  price: {
    type: Number,
    validate: {
      validator: function(v) { return v > 0; },
      message: 'Price must be positive'
    }
  },

  // Async validator (DB check)
  slug: {
    type: String,
    validate: {
      isAsync: true,
      validator: async function(v) {
        const existing = await Product.findOne({ slug: v });
        return !existing || this._id.equals(existing._id);
      },
      message: 'Slug must be unique'
    }
  }
});
```

## Validation in Routes

```js
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.name === 'ValidationError') {
      // Extract all validation error messages
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ errors });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Email already taken' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

## Schema Options & Virtuals

```js
const userSchema = new mongoose.Schema({ ... }, {
  timestamps: true,       // createdAt + updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual field (not stored in DB)
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Instance method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Static method
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};
```

## MongoDB Native JSON Schema Validation

```js
// Database-level validation (applies even outside Node.js)
await db.createCollection('products', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'price'],
      properties: {
        name:  { bsonType: 'string', minLength: 1 },
        price: { bsonType: 'number', minimum: 0 },
        email: { bsonType: 'string', pattern: '^\\S+@\\S+\\.\\S+$' }
      }
    }
  },
  validationAction: 'error'   // 'error' or 'warn'
});
```

## Summary

```js
// Mongoose validation (use this)
required: [true, 'message']
minlength / maxlength
min / max
enum: ['a', 'b', 'c']
match: /regex/
default: value
unique: true

// Custom
validate: { validator: fn, message: 'msg' }

// Schema options
{ timestamps: true }   → auto createdAt/updatedAt

// Error handling
err.name === 'ValidationError'  → validation failed
err.code === 11000              → duplicate unique field
```
