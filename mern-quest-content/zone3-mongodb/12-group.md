# MongoDB $group

## $group — Group and Aggregate

```js
{
  $group: {
    _id: <expression>,      // what to group by (null = all docs)
    field: { <accumulator>: <expression> }
  }
}
```

## Group by Single Field

```js
// Count users per role
await User.aggregate([
  {
    $group: {
      _id: "$role",          // group by role field
      count: { $sum: 1 }     // count each group
    }
  }
]);
// [{ _id: 'admin', count: 3 }, { _id: 'user', count: 97 }]
```

## Group by Multiple Fields

```js
// Sales per country + year
await Order.aggregate([
  {
    $group: {
      _id: {
        country: "$country",
        year: { $year: "$createdAt" }
      },
      totalSales: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  }
]);
```

## Group ALL Documents (null _id)

```js
// Get overall stats
await Product.aggregate([
  {
    $group: {
      _id: null,                      // don't group, just aggregate
      totalProducts: { $sum: 1 },
      avgPrice: { $avg: "$price" },
      maxPrice: { $max: "$price" },
      minPrice: { $min: "$price" },
      totalValue: { $sum: { $multiply: ["$price", "$stock"] } }
    }
  }
]);
// [{ _id: null, totalProducts: 200, avgPrice: 45.5, ... }]
```

## Accumulators

```js
{ $sum: "$amount" }        // total sum
{ $sum: 1 }                // count (add 1 per doc)
{ $avg: "$price" }         // average
{ $min: "$price" }         // minimum value
{ $max: "$price" }         // maximum value
{ $first: "$name" }        // first value in group
{ $last: "$name" }         // last value in group
{ $push: "$productName" }  // array of all values
{ $addToSet: "$tag" }      // array of unique values
```

## Dashboard Stats Example

```js
// E-commerce dashboard
const stats = await Order.aggregate([
  { $match: { status: { $in: ['completed', 'pending'] } } },
  {
    $group: {
      _id: "$status",
      count:   { $sum: 1 },
      revenue: { $sum: "$totalAmount" },
      avgOrder:{ $avg: "$totalAmount" }
    }
  },
  { $sort: { revenue: -1 } }
]);
```

## Summary

```
$group: {
  _id: "$field"          → group by this field
  _id: null              → aggregate all docs
  field: { $sum: 1 }     → count
  field: { $sum: "$f" }  → sum field
  field: { $avg: "$f" }  → average
  field: { $push: "$f" } → collect into array
}
```
