# MongoDB $match

## $match — Filter Stage

`$match` filters documents — like a WHERE clause. **Always put it first** to use indexes.

```js
// Basic filter
{ $match: { status: "active" } }

// Multiple conditions
{ $match: { status: "active", age: { $gte: 18 } } }

// Use query operators
{ $match: {
  $or: [
    { role: "admin" },
    { verified: true }
  ]
}}

// Date range
{ $match: {
  createdAt: {
    $gte: new Date("2024-01-01"),
    $lt:  new Date("2024-12-31")
  }
}}
```

## $match with $expr (Compare Fields)

```js
// Find orders where discount > 20% of price
{ $match: {
  $expr: { $gt: ["$discount", { $multiply: ["$price", 0.2] }] }
}}
```

## Practical Example

```js
const activeAdults = await User.aggregate([
  {
    $match: {
      isActive: true,
      age: { $gte: 18 },
      role: { $in: ['user', 'premium'] }
    }
  },
  { $count: "total" }
]);
```

## Summary

```
$match works exactly like find() filter
Put $match FIRST to reduce documents early
Supports all query operators: $gt $lt $in $or etc.
```
