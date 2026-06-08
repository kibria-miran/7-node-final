# MongoDB $addFields

## $addFields — Add New Fields

Like `$project` but keeps all existing fields and adds new ones.

```js
await Product.aggregate([
  {
    $addFields: {
      priceWithTax: { $multiply: ["$price", 1.2] },
      inStock: { $gt: ["$stock", 0] },
      label: {
        $concat: ["$name", " - $", { $toString: "$price" }]
      }
    }
  }
]);
// All original fields kept + new fields added
```

## $addFields with Conditions

```js
await User.aggregate([
  {
    $addFields: {
      membershipLevel: {
        $switch: {
          branches: [
            { case: { $gte: ["$points", 1000] }, then: "Gold" },
            { case: { $gte: ["$points", 500] },  then: "Silver" }
          ],
          default: "Bronze"
        }
      }
    }
  }
]);
```

## Practical Example

```js
// Add computed fields to product list
const products = await Product.aggregate([
  { $match: { isActive: true } },
  {
    $addFields: {
      discountedPrice: {
        $round: [
          { $multiply: ["$price", { $subtract: [1, "$discountRate"] }] },
          2  // 2 decimal places
        ]
      },
      savings: {
        $round: [{ $multiply: ["$price", "$discountRate"] }, 2]
      }
    }
  },
  { $project: { name: 1, price: 1, discountedPrice: 1, savings: 1 } }
]);
```

# MongoDB $out

## $out — Write Results to a Collection

`$out` saves aggregation results to a new (or existing) collection.

```js
// Generate a report and save it
await Order.aggregate([
  { $match: { status: "completed" } },
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { totalSpent: -1 } },
  { $out: "customer_stats" }    // ← save to "customer_stats" collection
]);

// Now query the saved results
const stats = await mongoose.connection.db
  .collection('customer_stats')
  .find()
  .toArray();
```

## $out vs $merge

```
$out    → replaces entire collection
$merge  → merges into collection (upsert/merge)

{ $out: "reports" }                    → replace
{ $merge: { into: "reports",
            whenMatched: "merge" } }   → merge
```

## Summary

```
$addFields → add computed fields, keep existing
$out       → save pipeline results to collection
```
