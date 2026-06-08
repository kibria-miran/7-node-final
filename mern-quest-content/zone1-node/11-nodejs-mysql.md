# Node.js MySQL

## What is MySQL with Node.js?

MySQL is a relational database. Use it with Node.js via the `mysql2` package.

```
Node.js App
    │
    │ mysql2 driver
    ▼
MySQL Server
    │
    ├── database: myapp
    │     ├── table: users
    │     ├── table: products
    │     └── table: orders
```

## Install

```bash
npm install mysql2
```

## Connect to MySQL

```js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp'
});

connection.connect((err) => {
  if (err) {
    console.error('Connection failed:', err.message);
    return;
  }
  console.log('Connected to MySQL!');
});
```

## Connection Pool (Recommended)

```js
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp',
  waitForConnections: true,
  connectionLimit: 10,    // max 10 connections
  queueLimit: 0
});

// Use promise wrapper
const db = pool.promise();
```

## Basic Query

```js
// Callback style
connection.query('SELECT * FROM users', (err, results) => {
  if (err) throw err;
  console.log(results);
});

// Promise style (pool)
const [rows] = await db.query('SELECT * FROM users');
console.log(rows);
```

## Summary

```
mysql2.createConnection()  → single connection
mysql2.createPool()        → connection pool (use this)
pool.promise()             → use async/await
db.query(sql, [params])    → run query
```
