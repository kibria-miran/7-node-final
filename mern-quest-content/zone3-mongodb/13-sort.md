# MongoDB $sort

## $sort — Sort Pipeline Results

```js
{ $sort: { field: 1 } }    // ASC  (1)
{ $sort: { field: -1 } }   // DESC (-1)

// Multiple fields
{ $sort: { category: 1, price: -1 } }
```

## After $group

```js
await Product.aggregate([
  { $group: { _id: "$category", count: { $sum: 1 } } },
  { $sort: { count: -1 } }   // most products first
]);
```

## $sort on Computed Fields

```js
await Order.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" }
    }
  },
  { $sort: { totalSpent: -1 } },  // top spenders
  { $limit: 10 }
]);
```

## Summary

```
{ $sort: { field: 1 } }   → ascending
{ $sort: { field: -1 } }  → descending
Always $sort AFTER $group, $project
```
