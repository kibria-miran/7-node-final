# React Lists & Keys

## Rendering Lists with .map()

```jsx
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Mango', 'Kiwi']

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}
```

## Why Keys Matter

```jsx
// ❌ No key — React can't track items efficiently
{items.map(item => <Item item={item} />)}

// ✅ Unique key — React knows which item is which
{items.map(item => <Item key={item.id} item={item} />)}

// ❌ Index as key (bad if list can be sorted/filtered)
{items.map((item, i) => <Item key={i} item={item} />)}

// ✅ Stable unique ID as key
{items.map(item => <Item key={item._id} item={item} />)}
```

```
Without keys:
[A, B, C] → remove B → React re-renders ALL

With keys:
[A(1), B(2), C(3)] → remove B(2) → React only removes B ✅
```

## List of Objects (API Data)

```jsx
function UserList() {
  const users = [
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob',   role: 'User' },
    { id: 3, name: 'Carol', role: 'User' }
  ]

  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Role</th></tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
```

## Filter + Map

```jsx
function ActiveUsers({ users }) {
  return (
    <ul>
      {users
        .filter(user => user.isActive)
        .map(user => (
          <li key={user.id}>{user.name}</li>
        ))
      }
    </ul>
  )
}
```

## Empty State

```jsx
function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="empty">No products found.</p>
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
```

## Nested Lists

```jsx
function CategoryList({ categories }) {
  return (
    <div>
      {categories.map(category => (
        <div key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.items.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
```

## Summary

```jsx
arr.map(item => <Component key={item.id} ... />)

key rules:
✅ Unique among siblings
✅ Use stable IDs (from database)
❌ Avoid array index (unless static, never reordered)
❌ Don't use random values (re-generates each render)
```
