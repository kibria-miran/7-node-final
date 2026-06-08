# MongoDB Query Operators

## Comparison Operators

```js
// $eq — equals (same as { field: value })
User.find({ age: { $eq: 25 } })
User.find({ age: 25 })            // shorthand

// $ne — not equal
User.find({ status: { $ne: 'banned' } })

// $gt / $gte — greater than / greater than or equal
User.find({ age: { $gt: 18 } })
User.find({ price: { $gte: 10, $lte: 100 } })

// $lt / $lte — less than / less than or equal
User.find({ stock: { $lt: 5 } })

// $in — value in array
User.find({ role: { $in: ['admin', 'moderator'] } })

// $nin — value NOT in array
User.find({ status: { $nin: ['banned', 'inactive'] } })
```

## Logical Operators

```js
// $and — both conditions must match
User.find({
  $and: [
    { age: { $gte: 18 } },
    { isActive: true }
  ]
})
// Same as:
User.find({ age: { $gte: 18 }, isActive: true })

// $or — either condition
User.find({
  $or: [
    { role: 'admin' },
    { role: 'moderator' }
  ]
})

// $not — inverts condition
User.find({ age: { $not: { $gt: 18 } } })

// $nor — neither condition
User.find({
  $nor: [
    { isActive: false },
    { isBanned: true }
  ]
})
```

## Element Operators

```js
// $exists — field exists
User.find({ phone: { $exists: true } })
User.find({ phone: { $exists: false } })  // field missing

// $type — field type
User.find({ age: { $type: 'number' } })
User.find({ tags: { $type: 'array' } })
```

## Array Operators

```js
// Match if array contains a value
Post.find({ tags: 'nodejs' })

// $all — contains ALL values
Post.find({ tags: { $all: ['nodejs', 'express'] } })

// $elemMatch — at least one element matches condition
Order.find({
  items: {
    $elemMatch: { price: { $gt: 50 }, qty: { $gte: 2 } }
  }
})

// $size — array has exact length
Post.find({ tags: { $size: 3 } })
```

## String / Regex

```js
// Regex — pattern matching
User.find({ name: /kibria/i })               // contains, case-insensitive
User.find({ name: { $regex: '^A' } })        // starts with A
User.find({ email: { $regex: '@gmail.com$' } }) // ends with @gmail.com

// $text search (requires text index)
await User.collection.createIndex({ bio: 'text' });
User.find({ $text: { $search: 'developer javascript' } })
```

## Combined Query (Real World)

```js
// Search products: in category, price range, in stock, name match
app.get('/products', async (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  const filter = { isActive: true };

  if (q)        filter.name     = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = +minPrice;
    if (maxPrice) filter.price.$lte = +maxPrice;
  }

  const products = await Product.find(filter)
    .select('name price category image')
    .sort({ price: 1 })
    .limit(20)
    .lean();

  res.json(products);
});
```

## Summary

```
Comparison:  $eq $ne $gt $gte $lt $lte $in $nin
Logical:     $and $or $not $nor
Element:     $exists $type
Array:       $all $elemMatch $size
String:      $regex
```
