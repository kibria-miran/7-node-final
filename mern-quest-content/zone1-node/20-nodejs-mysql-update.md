# Node.js MySQL Update

## UPDATE Row

```js
const [result] = await db.query(
  'UPDATE users SET name = ?, email = ? WHERE id = ?',
  ['New Name', 'newemail@example.com', userId]
);

console.log('Updated rows:', result.affectedRows);
console.log('Changed rows:', result.changedRows);
```

## Update Route (Express)

```js
// PUT /users/:id
app.put('/users/:id', async (req, res) => {
  const { name, email } = req.body;

  const [result] = await db.query(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ message: 'User updated' });
});
```

## Partial Update (PATCH)

```js
// PATCH — only update fields that were sent
app.patch('/users/:id', async (req, res) => {
  const { name, email, city } = req.body;
  const updates = [];
  const values = [];

  if (name)  { updates.push('name = ?');  values.push(name); }
  if (email) { updates.push('email = ?'); values.push(email); }
  if (city)  { updates.push('city = ?');  values.push(city); }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'Nothing to update' });
  }

  values.push(req.params.id);
  await db.query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  res.json({ message: 'Updated' });
});
```

## ⚠️ Always Use WHERE

```sql
-- ❌ Updates EVERY row
UPDATE users SET name = 'Anonymous';

-- ✅ Update specific row
UPDATE users SET name = 'Anonymous' WHERE id = ?;
```

## affectedRows vs changedRows

```
affectedRows = 1, changedRows = 0
→ Row found but data was same (no actual change)

affectedRows = 1, changedRows = 1
→ Row found and data was updated
```

## Summary

```sql
UPDATE table SET col1 = ?, col2 = ? WHERE id = ?;

result.affectedRows  -- rows that matched WHERE
result.changedRows   -- rows actually modified
```
