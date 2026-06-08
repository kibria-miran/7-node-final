# ES6 in React

## Why ES6 Matters for React

React code is written almost entirely in ES6+ syntax. Understanding these patterns is essential.

## Arrow Functions

```jsx
// Regular function
function greet(name) { return `Hello, ${name}!` }

// Arrow function
const greet = (name) => `Hello, ${name}!`

// In React components
const Button = ({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
)

// Event handlers
<button onClick={() => setCount(c => c + 1)}>+</button>
<input onChange={e => setName(e.target.value)} />

// In .map()
{users.map(user => <UserCard key={user.id} user={user} />)}
```

## Template Literals

```jsx
const name = 'Kibria'
const role = 'Developer'

// String interpolation
<h2>{`Hello, ${name}!`}</h2>
<p>{`You are a ${role}`}</p>

// Dynamic className
<div className={`card ${isActive ? 'card--active' : ''}`}>

// Multi-line
const query = `
  SELECT * FROM users
  WHERE id = ${userId}
`
```

## Destructuring

```jsx
// Object destructuring in props
function UserCard({ name, email, role = 'user' }) {
  return <div>{name} - {email} ({role})</div>
}

// Array destructuring (useState!)
const [count, setCount] = useState(0)
const [user, setUser]   = useState(null)

// Nested destructuring
const { address: { city, country } } = user

// In useEffect
useEffect(() => {
  const { data, error } = apiResponse
}, [apiResponse])

// Rename while destructuring
const { name: username, id: userId } = user
```

## Spread Operator

```jsx
// Spread props
const buttonProps = { className: 'btn', type: 'submit' }
<button {...buttonProps}>Submit</button>

// Copy + modify object (state updates)
setUser(prev => ({ ...prev, name: 'New Name' }))

// Copy + add to array
setItems(prev => [...prev, newItem])

// Merge arrays
const all = [...arr1, ...arr2]

// Clone object
const copy = { ...original, modified: true }
```

## Optional Chaining (?.)

```jsx
// Without optional chaining (verbose)
const city = user && user.address && user.address.city

// With optional chaining
const city = user?.address?.city

// In JSX
<p>{user?.profile?.bio || 'No bio yet'}</p>

// With methods
user?.getName?.()

// With arrays
const first = items?.[0]?.name
```

## Nullish Coalescing (??)

```jsx
// ?? returns right side only if left is null/undefined
// (unlike || which also triggers on 0, '', false)

const name    = user.name  ?? 'Anonymous'
const count   = data.count ?? 0           // 0 is valid!
const display = value      ?? 'Default'

// vs logical OR (can be buggy with falsy values)
const count = data.count || 0   // ❌ returns 0 if count is 0 anyway...
```

## Short-circuit Evaluation

```jsx
// && renders if truthy
{isLoggedIn && <Dashboard />}
{error && <ErrorMessage msg={error} />}
{items.length > 0 && <ItemList items={items} />}

// || fallback
{user.name || 'Guest'}
{description || 'No description provided.'}
```

## Array Methods

```jsx
// .map() — transform every item
{products.map(p => <ProductCard key={p.id} product={p} />)}

// .filter() — keep matching items
{users.filter(u => u.isActive).map(u => <UserRow user={u} />)}

// .find() — get first match
const user = users.find(u => u.id === targetId)

// .some() — any match?
const hasAdmin = users.some(u => u.role === 'admin')

// .every() — all match?
const allValid = fields.every(f => f.trim().length > 0)

// .reduce() — accumulate
const total = cart.reduce((sum, item) => sum + item.price, 0)

// .sort() — returns new sorted array
const sorted = [...products].sort((a, b) => a.price - b.price)
// Note: always spread before sort (sort mutates original)
```

## Summary

```jsx
Arrow functions    → const fn = (args) => value
Destructuring      → const { a, b } = obj
Spread             → { ...obj, key: val } / [...arr, item]
Optional chaining  → user?.address?.city
Nullish coalescing → value ?? 'default'
Template literals  → `Hello, ${name}`
Array methods      → .map() .filter() .find() .reduce()
```
