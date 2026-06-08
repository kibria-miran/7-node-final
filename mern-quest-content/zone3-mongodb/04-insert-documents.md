# MongoDB Insert Documents

## insertOne()

```bash
# mongosh
db.users.insertOne({
  name: "Kibria",
  email: "kibria@example.com",
  age: 25,
  skills: ["JavaScript", "Node.js"],
  address: { city: "Lahore", country: "Pakistan" }
})

# Result:
# { acknowledged: true, insertedId: ObjectId('64a...') }
```

## insertMany()

```bash
db.users.insertMany([
  { name: "Alice", age: 28, role: "admin" },
  { name: "Bob",   age: 32, role: "user" },
  { name: "Carol", age: 24, role: "user" }
])

# Result:
# { acknowledged: true, insertedCount: 3, insertedIds: {...} }
```

## Mongoose — create()

```js
// Single
const user = await User.create({
  name: "Kibria",
  email: "kibria@example.com"
});
console.log(user._id);   // ObjectId

// Multiple
const users = await User.insertMany([
  { name: "Alice", email: "alice@example.com" },
  { name: "Bob",   email: "bob@example.com" }
]);
```

## _id Field

```js
// MongoDB auto-generates _id if not provided
{ _id: ObjectId("64a1f2b3c4d5e6f7a8b9c0d1") }

// You can provide your own _id
db.products.insertOne({ _id: "sku-001", name: "Shoe", price: 50 })

// ObjectId has embedded timestamp
const id = new mongoose.Types.ObjectId();
id.getTimestamp()   // creation date!
```

## ordered vs unordered Inserts

```js
// By default insertMany stops on first error (ordered: true)
await User.insertMany(docs, { ordered: false });
// ordered: false → continue inserting even if some fail
// good for bulk imports where some might be duplicates
```

## Nested Documents (Embedding)

```js
// Store related data inside the document
await Product.create({
  name: "Laptop",
  price: 999,
  specs: {             // ← embedded document
    ram: "16GB",
    storage: "512GB SSD",
    cpu: "Intel i7"
  },
  tags: ["electronics", "computers"]  // ← array
});
```

## Express Insert Route

```js
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate key' });
    }
    res.status(400).json({ error: err.message });
  }
});
```

## Summary

```
insertOne({ ... })      → insert one document
insertMany([{ }, { }])  → insert multiple
User.create({ ... })    → mongoose insert
_id auto-generated      → ObjectId (unique)
```
