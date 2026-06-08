# Node.js MySQL Where

## WHERE Clause

```js
// Single condition
const [rows] = await db.query(
  'SELECT * FROM users WHERE id = ?', [1]
);

// Multiple conditions
const [rows] = await db.query(
  'SELECT * FROM users WHERE age > ? AND city = ?',
  [18, 'Lahore']
);

// OR
const [rows] = await db.query(
  'SELECT * FROM products WHERE category = ? OR category = ?',
  ['shoes', 'bags']
);
```

## Comparison Operators

```sql
WHERE price > 100        -- greater than
WHERE price >= 100       -- greater than or equal
WHERE price < 100        -- less than
WHERE age BETWEEN 18 AND 30   -- range
WHERE name LIKE '%kibria%'    -- contains "kibria"
WHERE name LIKE 'k%'          -- starts with "k"
WHERE status IN ('active', 'pending')   -- in list
WHERE email IS NOT NULL       -- not null
WHERE email IS NULL           -- null
```

## Parameterized WHERE

```js
// GET /users?city=Lahore&age=25
app.get('/users', async (req, res) => {
  const { city, age } = req.query;
  let sql = 'SELECT * FROM users WHERE 1=1';
  const params = [];

  if (city) { sql += ' AND city = ?'; params.push(city); }
  if (age)  { sql += ' AND age = ?';  params.push(age); }

  const [rows] = await db.query(sql, params);
  res.json(rows);
});
```

## Summary

```sql
WHERE col = ?            -- exact match
WHERE col LIKE ?         -- pattern match ('%val%')
WHERE col BETWEEN ? AND ? -- range
WHERE col IN (?, ?, ?)   -- multiple values
```
