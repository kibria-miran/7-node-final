# MongoDB $lookup (Joins)

## What is $lookup?

`$lookup` joins data from another collection — like SQL JOIN.

```
Orders Collection          Users Collection
┌───────────────────┐      ┌─────────────────┐
│ _id: "o1"         │      │ _id: "u1"        │
│ userId: "u1"   ───┼──────►  name: "Kibria"  │
│ total: 150        │      │ email: "..."     │
└───────────────────┘      └─────────────────┘
```

## Basic $lookup

```js
await Order.aggregate([
  {
    $lookup: {
      from: "users",          // collection to join
      localField: "userId",   // field in orders
      foreignField: "_id",    // field in users
      as: "user"              // name for joined data
    }
  }
]);

// Result:
// {
//   _id: "o1",
//   userId: "u1",
//   total: 150,
//   user: [{ _id: "u1", name: "Kibria", email: "..." }]  ← array!
// }
```

## $unwind to Flatten the Array

```js
await Order.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" }    // flatten [user] to user
  // Now: user.name instead of user[0].name
]);
```

## Multiple Lookups

```js
// orders + users + products
await Order.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },
  {
    $lookup: {
      from: "products",
      localField: "productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      orderId: "$_id",
      customerName: "$customer.name",
      productName: "$product.name",
      total: 1
    }
  }
]);
```

## $lookup with Pipeline (Advanced)

```js
// Join with additional filter on joined collection
await User.aggregate([
  {
    $lookup: {
      from: "posts",
      let: { userId: "$_id" },    // pass variable
      pipeline: [
        { $match: { $expr: { $eq: ["$userId", "$$userId"] } } },
        { $match: { isPublished: true } },     // additional filter
        { $sort: { createdAt: -1 } },
        { $limit: 5 },
        { $project: { title: 1, createdAt: 1 } }
      ],
      as: "recentPosts"
    }
  }
]);
```

## Mongoose populate() vs $lookup

```
populate()  → easier, runs separate queries
$lookup     → single aggregation query, more complex

For most cases → use populate()
For complex analytics/reports → use $lookup
```

## Practical: Orders with Products

```js
app.get('/orders/:id', async (req, res) => {
  const order = await Order.aggregate([
    { $match: { _id: mongoose.Types.ObjectId(req.params.id) } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "customer"
      }
    },
    { $unwind: "$customer" },
    {
      $project: {
        total: 1,
        status: 1,
        "customer.name": 1,
        "customer.email": 1
      }
    }
  ]);

  if (!order[0]) return res.status(404).json({ error: 'Not found' });
  res.json(order[0]);
});
```

## Summary

```js
{
  $lookup: {
    from: "otherCollection",  // collection to join
    localField: "myField",    // my join key
    foreignField: "_id",      // their join key
    as: "resultArray"         // output field name
  }
}
// Always returns array → use $unwind to flatten
```
