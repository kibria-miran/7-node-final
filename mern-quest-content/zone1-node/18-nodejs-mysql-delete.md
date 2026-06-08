# Node.js MySQL Delete

## DELETE Row

```js
const [result] = await db.query(
  'DELETE FROM users WHERE id = ?', [userId]
);

console.log('Deleted rows:', result.affectedRows);
// 1 if deleted, 0 if not found
```

## DELETE Route (Express)

```js
app.delete('/users/:id', async (req, res) => {
  const [result] = await db.query(
    'DELETE FROM users WHERE id = ?', [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ message: 'User deleted' });
});
```

## Soft Delete (Recommended)

```js
// Instead of actually deleting, mark as deleted
// Add column: is_deleted BOOLEAN DEFAULT FALSE

await db.query(
  'UPDATE users SET is_deleted = TRUE WHERE id = ?', [userId]
);

// When fetching, exclude deleted
await db.query('SELECT * FROM users WHERE is_deleted = FALSE');
```

```
Hard delete → row gone forever ❌
Soft delete → row hidden, restorable ✅
```

## DELETE with WHERE (Multiple Rows)

```js
// Delete all inactive users
await db.query(
  'DELETE FROM users WHERE last_login < ? AND is_active = ?',
  [thirtyDaysAgo, false]
);
```

## ⚠️ ALWAYS Use WHERE

```sql
-- ❌ THIS DELETES EVERYTHING
DELETE FROM users;

-- ✅ Always specify what to delete
DELETE FROM users WHERE id = ?;
```

## Summary

```sql
DELETE FROM table WHERE id = ?;

result.affectedRows  -- how many rows deleted
-- 0 = not found, 1 = deleted
```
