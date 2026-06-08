# MongoDB Update Documents

## Update Methods

```bash
# mongosh

# Update ONE document
db.users.updateOne(
  { _id: ObjectId("64a...") },     # filter
  { $set: { name: "New Name" } }   # update
)

# Update MANY documents
db.users.updateMany(
  { isActive: false },
  { $set: { deletedAt: new Date() } }
)

# Find and return updated document
db.users.findOneAndUpdate(
  { email: "user@test.com" },
  { $set: { role: "admin" } },
  { returnDocument: "after" }      # return updated version
)
```

## Update Operators

```js
// $set — set field values
{ $set: { name: "New Name", age: 26 } }

// $unset — remove a field
{ $unset: { tempToken: "" } }

// $inc — increment / decrement
{ $inc: { loginCount: 1 } }       // increment by 1
{ $inc: { balance: -50 } }        // decrement by 50

// $mul — multiply
{ $mul: { price: 1.1 } }          // increase price 10%

// $rename — rename field
{ $rename: { "fname": "firstName" } }

// $currentDate — set to current date
{ $currentDate: { updatedAt: true } }

// $min / $max — update only if lower/higher than current
{ $min: { lowestPrice: 45 } }     // set if 45 < current value
{ $max: { highScore: 9900 } }     // set if 9900 > current value
```

## Array Update Operators

```js
// $push — add to array
{ $push: { tags: "nodejs" } }

// $push with $each — add multiple
{ $push: { tags: { $each: ["nodejs", "express"] } } }

// $addToSet — add only if not exists (no duplicates)
{ $addToSet: { tags: "nodejs" } }

// $pull — remove matching value from array
{ $pull: { tags: "nodejs" } }

// $pop — remove first (-1) or last (1) element
{ $pop: { tags: 1 } }    // remove last
{ $pop: { tags: -1 } }   // remove first
```

## Mongoose Update Methods

```js
// findByIdAndUpdate
const user = await User.findByIdAndUpdate(
  userId,
  { $set: { name: "New Name" } },
  { new: true, runValidators: true }
  // new: true → return updated doc (default: old doc)
  // runValidators → validate against schema
);

// findOneAndUpdate
const user = await User.findOneAndUpdate(
  { email: req.body.email },
  { $inc: { loginCount: 1 }, $set: { lastLogin: new Date() } },
  { new: true }
);

// updateMany
const result = await User.updateMany(
  { trialExpired: true },
  { $set: { plan: 'free', isActive: false } }
);
console.log(result.modifiedCount);  // how many updated
```

## Upsert

```js
// Insert if not exists, update if exists
await User.findOneAndUpdate(
  { email: "user@example.com" },
  {
    $set: { name: "User" },
    $setOnInsert: { createdAt: new Date() }
  },
  { upsert: true, new: true }
);
```

## Express Update Routes

```js
// PUT /users/:id — full update
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PATCH /users/:id — partial update
app.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});
```

## Summary

```
$set      → set field
$unset    → remove field
$inc      → increment/decrement
$push     → add to array
$pull     → remove from array
$addToSet → add to array if unique

findByIdAndUpdate(id, update, { new: true })
updateMany({ filter }, { $set: { ... } })
```
