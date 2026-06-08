# Node.js MySQL Create Table

## Create a Table

```js
const db = pool.promise(); // from previous chapter

const createUsersTable = `
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

await db.query(createUsersTable);
console.log('Users table created!');
```

## Common Data Types

| Type | Use For |
|------|---------|
| `INT` | Integer numbers |
| `VARCHAR(n)` | Short text (max n chars) |
| `TEXT` | Long text |
| `BOOLEAN` | true/false |
| `FLOAT` / `DECIMAL` | Decimal numbers |
| `DATE` | Date (2024-01-15) |
| `TIMESTAMP` | Date + time |
| `JSON` | JSON data |

## Column Constraints

```sql
id    INT AUTO_INCREMENT PRIMARY KEY  -- auto id, unique
name  VARCHAR(100) NOT NULL           -- required
email VARCHAR(150) UNIQUE NOT NULL    -- unique + required
age   INT DEFAULT 0                   -- optional, defaults to 0
bio   TEXT                            -- nullable (optional)
```

## Full Products Table Example

```js
const createProducts = `
  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    category VARCHAR(50),
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

await db.query(createProducts);
```

## Foreign Keys

```js
// users and posts — posts belong to users
const createPosts = `
  CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`;
```

```
users              posts
┌────┬──────┐    ┌────┬─────────┬──────────┐
│ id │ name │    │ id │ user_id │ title    │
├────┼──────┤    ├────┼─────────┼──────────┤
│  1 │ Ali  │◄───│  1 │    1    │ Post one │
│  2 │ Sara │    │  2 │    1    │ Post two │
└────┴──────┘    └────┴─────────┴──────────┘
```

## Show / Drop Tables

```js
// List tables in current database
await db.query('SHOW TABLES');

// Show table structure
await db.query('DESCRIBE users');

// Drop table
await db.query('DROP TABLE IF EXISTS users');
```

## Alter Table (Add/Remove Columns)

```js
// Add a column
await db.query('ALTER TABLE users ADD COLUMN phone VARCHAR(20)');

// Remove a column
await db.query('ALTER TABLE users DROP COLUMN phone');

// Rename a column
await db.query('ALTER TABLE users RENAME COLUMN bio TO about');
```

## Summary

```sql
CREATE TABLE IF NOT EXISTS tablename (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  ...
);

SHOW TABLES;
DESCRIBE tablename;
DROP TABLE IF EXISTS tablename;
```
