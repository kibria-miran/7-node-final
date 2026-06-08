# Node.js MySQL Insert Into

## Insert a Single Row

```js
// ✅ Always use parameterized queries — prevents SQL injection
const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
const values = ['Kibria', 'kibria@email.com', 'hashedpassword'];

const [result] = await db.query(sql, values);
console.log('Inserted ID:', result.insertId);
// Inserted ID: 1
```

## Why `?` Placeholders?

```js
// ❌ DANGEROUS — SQL Injection vulnerability
const sql = `INSERT INTO users (name) VALUES ('${userInput}')`;
// If userInput = "'); DROP TABLE users; --"  💀

// ✅ SAFE — mysql2 escapes the values
const sql = 'INSERT INTO users (name) VALUES (?)';
await db.query(sql, [userInput]);
```

## Insert with Object (Alternative)

```js
const user = {
  name: 'Kibria',
  email: 'kibria@email.com',
  password: 'hashed123'
};

const [result] = await db.query('INSERT INTO users SET ?', user);
console.log('New user ID:', result.insertId);
```

## Insert Multiple Rows

```js
const users = [
  ['Alice', 'alice@email.com', 'pass1'],
  ['Bob',   'bob@email.com',   'pass2'],
  ['Carol', 'carol@email.com', 'pass3'],
];

const [result] = await db.query(
  'INSERT INTO users (name, email, password) VALUES ?',
  [users]  // ← nested array for bulk insert
);

console.log('Inserted rows:', result.affectedRows);
// Inserted rows: 3
```

## result Object

```js
const [result] = await db.query(sql, values);

result.insertId       // ID of newly inserted row
result.affectedRows   // number of rows affected
result.changedRows    // number of rows actually changed
```

## Full Insert Route (Express)

```js
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;

  // Validate
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields required' });
  }

  try {
    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    const [result] = await db.query(sql, [name, email, password]);

    res.status(201).json({
      message: 'User created',
      id: result.insertId
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

## INSERT IGNORE (Skip Duplicates)

```js
// If email already exists, skip (no error)
await db.query(
  'INSERT IGNORE INTO users (name, email) VALUES (?, ?)',
  ['Alice', 'alice@email.com']
);
```

## INSERT ... ON DUPLICATE KEY UPDATE (Upsert)

```js
// Insert if not exists, update if exists
const sql = `
  INSERT INTO users (email, name, login_count)
  VALUES (?, ?, 1)
  ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    login_count = login_count + 1
`;

await db.query(sql, ['alice@email.com', 'Alice']);
```

## Summary

```js
// Single insert
await db.query('INSERT INTO table (col1, col2) VALUES (?, ?)', [val1, val2]);

// Object insert
await db.query('INSERT INTO table SET ?', { col1: val1 });

// Bulk insert
await db.query('INSERT INTO table (col1, col2) VALUES ?', [[ [v1,v2], [v3,v4] ]]);

result.insertId      → new row's ID
result.affectedRows  → rows inserted
```
