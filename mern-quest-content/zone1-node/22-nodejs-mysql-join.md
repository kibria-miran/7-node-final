# Node.js MySQL Join

## What is JOIN?

JOIN combines rows from two tables based on a related column.

```
users                    posts
┌────┬──────┐           ┌────┬─────────┬─────────────┐
│ id │ name │           │ id │ user_id │ title       │
├────┼──────┤           ├────┼─────────┼─────────────┤
│  1 │ Ali  │◄──────────│  1 │    1    │ First Post  │
│  2 │ Sara │◄──────────│  2 │    1    │ Second Post │
└────┴──────┘           │  3 │    2    │ Sara's Post │
                        └────┴─────────┴─────────────┘
```

## JOIN Types

```
INNER JOIN  → only rows with matching data in BOTH tables
LEFT JOIN   → all rows from left + matched rows from right
RIGHT JOIN  → all rows from right + matched rows from left
```

## INNER JOIN

```js
const [rows] = await db.query(`
  SELECT posts.id, posts.title, users.name AS author
  FROM posts
  INNER JOIN users ON posts.user_id = users.id
`);

// Result:
// { id: 1, title: 'First Post', author: 'Ali' }
// { id: 2, title: 'Second Post', author: 'Ali' }
// { id: 3, title: "Sara's Post", author: 'Sara' }
```

## LEFT JOIN (Include Unmatched)

```js
// Get all users AND their posts (even if no posts)
const [rows] = await db.query(`
  SELECT users.name, posts.title
  FROM users
  LEFT JOIN posts ON users.id = posts.user_id
`);
// User with no posts → { name: 'Bob', title: null }
```

## JOIN with WHERE

```js
// Get all posts by a specific user
const [rows] = await db.query(`
  SELECT posts.title, users.name
  FROM posts
  INNER JOIN users ON posts.user_id = users.id
  WHERE users.id = ?
`, [userId]);
```

## Multiple JOINs

```js
// orders + users + products
const [rows] = await db.query(`
  SELECT
    orders.id AS order_id,
    users.name AS customer,
    products.name AS product,
    orders.quantity
  FROM orders
  INNER JOIN users    ON orders.user_id    = users.id
  INNER JOIN products ON orders.product_id = products.id
`);
```

## Summary

```sql
INNER JOIN  -- only matching rows
LEFT JOIN   -- all left + matching right
RIGHT JOIN  -- all right + matching left

ON table1.foreign_key = table2.primary_key
```
