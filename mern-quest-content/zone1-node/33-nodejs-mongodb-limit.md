# Node.js MongoDB Limit

## Pagination with limit() + skip()

```js
const page  = parseInt(req.query.page)  || 1;
const limit = parseInt(req.query.limit) || 10;
const skip  = (page - 1) * limit;

const [products, total] = await Promise.all([
  Product.find().sort({ createdAt: -1 }).limit(limit).skip(skip),
  Product.countDocuments()
]);

res.json({
  data: products,
  pagination: {
    total,
    page,
    pages: Math.ceil(total / limit),
    limit
  }
});
```

```
Page 1: skip(0).limit(10)   → docs 1-10
Page 2: skip(10).limit(10)  → docs 11-20
Page 3: skip(20).limit(10)  → docs 21-30
```

## Summary

```js
.limit(10)     // max 10 docs
.skip(20)      // skip first 20
.countDocuments()  // total count (for pagination)
```
