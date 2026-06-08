# Node.js MySQL Limit

## LIMIT & OFFSET (Pagination)

```js
// Get 10 rows per page
const page = parseInt(req.query.page) || 1;
const limit = 10;
const offset = (page - 1) * limit;

const [rows] = await db.query(
  'SELECT * FROM products LIMIT ? OFFSET ?',
  [limit, offset]
);
```

```
Page 1: LIMIT 10 OFFSET 0   → rows 1-10
Page 2: LIMIT 10 OFFSET 10  → rows 11-20
Page 3: LIMIT 10 OFFSET 20  → rows 21-30
```

## Full Pagination Response

```js
app.get('/products', async (req, res) => {
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM products');
  const [products] = await db.query(
    'SELECT * FROM products LIMIT ? OFFSET ?', [limit, offset]
  );

  res.json({
    data: products,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  });
});
```

## Summary

```sql
LIMIT 10            -- max 10 rows
LIMIT 10 OFFSET 20  -- skip 20, take 10
```
