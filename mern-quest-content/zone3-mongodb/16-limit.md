# MongoDB $limit

## $limit — Limit Pipeline Output

```js
{ $limit: 10 }    // keep only first 10 documents
```

## Pagination in Aggregation

```js
const page  = 2;
const limit = 10;
const skip  = (page - 1) * limit;

const products = await Product.aggregate([
  { $match: { isActive: true } },
  { $sort: { createdAt: -1 } },
  { $skip: skip },
  { $limit: limit }
]);
```

## Top N Pattern

```js
// Top 5 best-selling products
await Order.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.productId",
      totalSold: { $sum: "$items.quantity" }
    }
  },
  { $sort: { totalSold: -1 } },
  { $limit: 5 }
]);
```

## $skip + $limit Order Matters

```
Pipeline order:
$match → $sort → $skip → $limit  ✅ correct

NOT:
$match → $sort → $limit → $skip  ❌ wrong results
```

## Summary

```
{ $limit: n }   → keep first n documents
{ $skip: n }    → skip first n documents
Always sort before skip/limit for consistent pagination
```
