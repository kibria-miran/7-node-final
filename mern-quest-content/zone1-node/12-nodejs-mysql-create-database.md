# Node.js MySQL Create Database

## Create Database

```js
const mysql = require('mysql2');

// Connect WITHOUT specifying a database first
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password'
});

connection.connect();

// Create database
connection.query('CREATE DATABASE IF NOT EXISTS myapp', (err) => {
  if (err) throw err;
  console.log('Database created!');
});

connection.end();
```

## Show / Drop Databases

```js
// List all databases
connection.query('SHOW DATABASES', (err, results) => {
  console.log(results);
});

// Drop (delete) a database
connection.query('DROP DATABASE IF EXISTS myapp', (err) => {
  console.log('Database dropped');
});
```

## Select Database After Connect

```js
connection.query('USE myapp', (err) => {
  console.log('Using myapp database');
});

// Or specify in connection config
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp'    // ← auto-selects this db
});
```

## Full Setup Script

```js
const mysql = require('mysql2/promise');

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password'
  });

  await connection.query('CREATE DATABASE IF NOT EXISTS mernquest');
  await connection.query('USE mernquest');

  console.log('✅ Database ready');
  await connection.end();
}

setupDatabase();
```

## Database Naming Rules

```
✅  myapp
✅  mern_quest
✅  myapp2024
❌  my-app      ← no hyphens
❌  123myapp    ← no leading numbers
❌  SELECT      ← no reserved words
```

## Summary

```sql
CREATE DATABASE IF NOT EXISTS mydb;
SHOW DATABASES;
USE mydb;
DROP DATABASE IF EXISTS mydb;
```
