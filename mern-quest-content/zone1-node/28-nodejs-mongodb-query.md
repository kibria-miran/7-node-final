# Node.js MongoDB Query

## Query Operators

```js
// Comparison
{ age: { $eq: 25 } }     // equals (same as { age: 25 })
{ age: { $ne: 25 } }     // not equal
{ age: { $gt: 18 } }     // greater than
{ age: { $gte: 18 } }    // greater than or equal
{ age: { $lt: 60 } }     // less than
{ age: { $lte: 60 } }    // less than or equal
{ age: { $in: [18, 21, 25] } }   // in array
{ age: { $nin: [18, 21] } }      // not in array
```

## Logical Operators

```js
// AND (default when multiple fields)
User.find({ age: { $gte: 18 }, isActive: true });

// OR
User.find({ $or: [{ age: 18 }, { age: 25 }] });

// NOT
User.find({ age: { $not: { $gt: 18 } } });

// NOR
User.find({ $nor: [{ isActive: true }, { age: 18 }] });
```

## String / Regex

```js
// Case-insensitive search
User.find({ name: /kibria/i });
User.find({ name: { $regex: 'kibria', $options: 'i' } });

// Starts with
User.find({ name: /^kib/i });
```

## Element / Array

```js
// Field exists
User.find({ phone: { $exists: true } });

// Array contains value
Post.find({ tags: 'nodejs' });

// Array contains all values
Post.find({ tags: { $all: ['nodejs', 'express'] } });

// Array size
Post.find({ tags: { $size: 3 } });
```

## Practical Search

```js
app.get('/products/search', async (req, res) => {
  const { q, minPrice, maxPrice, category } = req.query;
  const filter = {};

  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const products = await Product.find(filter).limit(20);
  res.json(products);
});
```

## Summary

```
$eq $ne $gt $gte $lt $lte    → comparison
$in $nin                      → array membership
$or $and $not $nor            → logical
$exists                       → field presence
$regex                        → pattern match
```
