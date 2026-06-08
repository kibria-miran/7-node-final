# Node.js MySQL Drop Table

```js
await db.query('DROP TABLE IF EXISTS users');
console.log('Table dropped');
```

> ⚠️ DROP removes the table AND all data permanently. Use carefully.

```sql
DROP TABLE users;             -- error if not exists
DROP TABLE IF EXISTS users;   -- safe (no error)
TRUNCATE TABLE users;         -- delete all rows, keep table
```
