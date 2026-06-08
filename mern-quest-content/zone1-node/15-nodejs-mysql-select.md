# Node.js MySQL Select From

## SELECT All Rows

```js
const [rows] = await db.query('SELECT * FROM users');
console.log(rows);
// [ { id: 1, name: 'Alice', email: '...' }, ... ]
```

## SELECT Specific Columns

```js
const [rows] = await db.query('SELECT id, name, email FROM users');
```

## SELECT with Alias

```js
const [rows] = await db.query(`
  SELECT id, name AS username, email AS contact
  FROM users
`);
// rows[0].username, rows[0].contact
```

## Full Express Route

```js
// GET /users
app.get('/users', async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, name, email FROM users');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE id = ?',
    [req.params.id]
  );

  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});
```

## Summary

```sql
SELECT * FROM table;
SELECT col1, col2 FROM table;
SELECT col AS alias FROM table;
```
