# MongoDB Aggregation Introduction

## What is Aggregation?

Aggregation processes documents through a **pipeline** of stages — like an assembly line transforming data.

```
Collection → [$match] → [$group] → [$sort] → [$project] → Result

Documents
   │
   ▼
$match     ← filter (like WHERE)
   │
   ▼
$group     ← group + calculate (like GROUP BY)
   │
   ▼
$sort      ← sort results
   │
   ▼
$project   ← shape output (like SELECT)
   │
   ▼
Result
```

## Basic Syntax

```js
const result = await Order.aggregate([
  { $match: { status: "completed" } },      // stage 1
  { $group: { _id: "$userId", total: { $sum: "$amount" } } }, // stage 2
  { $sort: { total: -1 } },                 // stage 3
  { $limit: 10 }                            // stage 4
]);
```

## Count by Category (Simple Example)

```js
// "How many products in each category?"
const stats = await Product.aggregate([
  {
    $group: {
      _id: "$category",          // group by category
      count: { $sum: 1 },        // count documents
      avgPrice: { $avg: "$price" }
    }
  },
  { $sort: { count: -1 } }
]);

// Result:
// [
//   { _id: 'Electronics', count: 45, avgPrice: 299 },
//   { _id: 'Clothing', count: 38, avgPrice: 55 },
// ]
```

## Accumulator Operators in $group

```js
{
  $group: {
    _id: "$category",
    count:    { $sum: 1 },           // count documents
    total:    { $sum: "$price" },    // sum of prices
    average:  { $avg: "$price" },    // average price
    highest:  { $max: "$price" },    // max price
    lowest:   { $min: "$price" },    // min price
    names:    { $push: "$name" },    // collect all names into array
    unique:   { $addToSet: "$brand" } // unique brands
  }
}
```

## Common Pipeline Stages

| Stage | SQL Equivalent | Description |
|-------|---------------|-------------|
| `$match` | WHERE | Filter documents |
| `$group` | GROUP BY | Group + aggregate |
| `$sort` | ORDER BY | Sort results |
| `$project` | SELECT | Shape output |
| `$limit` | LIMIT | Max documents |
| `$skip` | OFFSET | Skip documents |
| `$lookup` | JOIN | Join collections |
| `$unwind` | - | Flatten array field |
| `$count` | COUNT(*) | Count result |
| `$addFields` | - | Add new fields |

## Sales Report Example

```js
// Daily revenue for last 30 days
const report = await Order.aggregate([
  {
    $match: {
      status: 'completed',
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    }
  },
  {
    $group: {
      _id: {
        year:  { $year:  "$createdAt" },
        month: { $month: "$createdAt" },
        day:   { $dayOfMonth: "$createdAt" }
      },
      revenue:    { $sum: "$totalAmount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } }
]);
```

## Summary

```js
Model.aggregate([
  { $match: { ... } },      // filter first (uses indexes)
  { $group: { _id, ... } }, // group and calculate
  { $sort: { ... } },       // sort results
  { $project: { ... } },    // shape output
  { $limit: n }             // limit
])

Always $match early to reduce pipeline data
```
