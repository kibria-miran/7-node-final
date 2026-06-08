# Node.js MySQL Order By

## ORDER BY

```js
// Ascending (default)
const [rows] = await db.query('SELECT * FROM users ORDER BY name ASC');

// Descending
const [rows] = await db.query('SELECT * FROM products ORDER BY price DESC');

// Multiple columns
const [rows] = await db.query(
  'SELECT * FROM products ORDER BY category ASC, price DESC'
);
```

## With LIMIT

```js
// Get top 5 most expensive products
const [rows] = await db.query(
  'SELECT * FROM products ORDER BY price DESC LIMIT 5'
);
```

## Dynamic Sorting (Express)

```js
// GET /products?sort=price&order=desc
app.get('/products', async (req, res) => {
  const sort = ['name', 'price', 'created_at'].includes(req.query.sort)
    ? req.query.sort : 'id';
  const order = req.query.order === 'desc' ? 'DESC' : 'ASC';

  // ⚠️ Can't use ? for column names — whitelist them!
  const [rows] = await db.query(
    `SELECT * FROM products ORDER BY ${sort} ${order}`
  );
  res.json(rows);
});
```

## Summary

```sql
ORDER BY col ASC     -- A→Z, 1→9
ORDER BY col DESC    -- Z→A, 9→1
ORDER BY col1 ASC, col2 DESC  -- multi-sort
```
