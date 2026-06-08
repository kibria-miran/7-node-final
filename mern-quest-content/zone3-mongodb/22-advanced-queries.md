# MongoDB Advanced Queries & Transactions

## Transactions (ACID)

```js
// Multi-document transaction (like SQL transactions)
const session = await mongoose.startSession();

try {
  session.startTransaction();

  // Both operations succeed or both fail
  await Account.findByIdAndUpdate(
    fromId,
    { $inc: { balance: -amount } },
    { session }
  );

  await Account.findByIdAndUpdate(
    toId,
    { $inc: { balance: amount } },
    { session }
  );

  await session.commitTransaction();
  console.log('Transfer complete');
} catch (err) {
  await session.abortTransaction();
  console.error('Transfer failed, rolled back');
} finally {
  session.endSession();
}
```

## $unwind — Flatten Arrays

```js
// Order has items array, unwind to get one doc per item
await Order.aggregate([
  { $unwind: "$items" },
  // Now each doc has one item instead of array
  {
    $group: {
      _id: "$items.productId",
      totalSold: { $sum: "$items.quantity" }
    }
  }
]);
```

## $facet — Multiple Pipelines in One

```js
// Get search results + facets (filters) in one query
const result = await Product.aggregate([
  { $match: { isActive: true } },
  {
    $facet: {
      products: [
        { $sort: { price: 1 } },
        { $limit: 20 }
      ],
      byCategory: [
        { $group: { _id: "$category", count: { $sum: 1 } } }
      ],
      priceStats: [
        { $group: {
          _id: null,
          min: { $min: "$price" },
          max: { $max: "$price" },
          avg: { $avg: "$price" }
        }}
      ],
      total: [{ $count: "count" }]
    }
  }
]);

// result[0].products    → paginated products
// result[0].byCategory  → category filter counts
// result[0].priceStats  → min/max/avg price
// result[0].total       → total matching count
```

## Geospatial Queries

```js
// Store location as GeoJSON
const storeSchema = new mongoose.Schema({
  name: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: [Number]   // [longitude, latitude]
  }
});
storeSchema.index({ location: '2dsphere' });

// Find stores within 5km
const stores = await Store.find({
  location: {
    $near: {
      $geometry: { type: 'Point', coordinates: [74.35, 31.52] },
      $maxDistance: 5000   // meters
    }
  }
});
```

## Summary

```
Transactions:  session.startTransaction() / commitTransaction()
$unwind:       flatten array field into separate documents
$facet:        run multiple sub-pipelines in one query
Geospatial:    '2dsphere' index + $near / $geoWithin
```
