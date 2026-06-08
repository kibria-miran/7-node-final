# MongoDB $count

## $count — Count Pipeline Results

```js
// Count all active users
const result = await User.aggregate([
  { $match: { isActive: true } },
  { $count: "activeUsers" }
]);
// [{ activeUsers: 142 }]

// Count after group
const result = await Product.aggregate([
  { $group: { _id: "$category" } },
  { $count: "totalCategories" }
]);
```

## $count vs countDocuments()

```js
// For simple counts, use countDocuments (faster)
const count = await User.countDocuments({ isActive: true });

// Use $count in aggregation pipeline when you're already aggregating
```
