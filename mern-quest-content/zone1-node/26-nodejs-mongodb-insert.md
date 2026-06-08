# Node.js MongoDB Insert

## Insert One Document

```js
const User = require('./models/User');

// create() = new User() + .save()
const user = await User.create({
  name: 'Kibria',
  email: 'kibria@example.com',
  age: 25
});

console.log(user._id);   // auto-generated ObjectId
console.log(user.name);  // Kibria
```

## Insert Many Documents

```js
const users = await User.insertMany([
  { name: 'Alice', email: 'alice@example.com' },
  { name: 'Bob',   email: 'bob@example.com' },
  { name: 'Carol', email: 'carol@example.com' }
]);

console.log(`Inserted ${users.length} users`);
```

## Express Route

```js
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(400).json({ error: err.message });
  }
});
```

## MongoDB Document Structure

```json
{
  "_id": "ObjectId('64a1f2...')",   ← auto-generated unique ID
  "name": "Kibria",
  "email": "kibria@example.com",
  "age": 25,
  "__v": 0                          ← mongoose version key
}
```

## Summary

```js
Model.create({ ... })              // insert one
Model.insertMany([{ }, { }, { }])  // insert many
```
