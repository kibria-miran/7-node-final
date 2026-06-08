# useMemo

## What is useMemo?

`useMemo` memoizes the **result of a calculation** — only re-runs when dependencies change.

```jsx
// Without useMemo — recalculates every render
const filtered = products.filter(p => p.price < 100)

// With useMemo — only recalculates when products or maxPrice changes
const filtered = useMemo(
  () => products.filter(p => p.price < maxPrice),
  [products, maxPrice]
)
```

## Basic Example

```jsx
import { useState, useMemo } from 'react'

function ProductList({ products }) {
  const [search, setSearch]   = useState('')
  const [sortBy, setSortBy]   = useState('name')

  // Only re-runs when products, search, or sortBy changes
  const processedProducts = useMemo(() => {
    console.log('Computing filtered + sorted products...')
    return products
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a[sortBy] > b[sortBy] ? 1 : -1)
  }, [products, search, sortBy])

  return (
    <div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search..."
      />
      <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="name">Name</option>
        <option value="price">Price</option>
      </select>
      {processedProducts.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
```

## Expensive Calculations

```jsx
// Fibonacci — expensive for large n
function App() {
  const [n, setN] = useState(1)
  const [darkMode, setDarkMode] = useState(false)

  // ❌ Without useMemo — re-calculates on every state change
  const fib = calculateFibonacci(n)

  // ✅ With useMemo — only re-calculates when n changes
  const fib = useMemo(() => calculateFibonacci(n), [n])

  return (
    <div className={darkMode ? 'dark' : ''}>
      <p>fib({n}) = {fib}</p>
      <input type="number" value={n} onChange={e => setN(+e.target.value)} />
      <button onClick={() => setDarkMode(d => !d)}>Toggle Dark</button>
      {/* Without memo, fib recalculates when dark mode toggles — wasteful! */}
    </div>
  )
}
```

## Stable Object Reference

```jsx
// Context/child components get new object reference every render:
// ❌ Causes re-renders even if data is the same
const contextValue = { user, permissions: ['read', 'write'] }

// ✅ Stable reference — only changes when user changes
const contextValue = useMemo(
  () => ({ user, permissions: ['read', 'write'] }),
  [user]
)
```

## useCallback vs useMemo

```
useCallback(fn, deps)   → memoize a FUNCTION
useMemo(() => val, deps) → memoize a VALUE

// These are equivalent:
useCallback(fn, deps)
useMemo(() => fn, deps)
```

## When to Use (and Not Use)

```
✅ Use useMemo for:
  Expensive calculations (filtering, sorting large lists)
  Stable object/array references passed to React.memo children
  Context values

❌ Don't use for:
  Simple calculations (a + b)
  Values used rarely
  Premature optimization

Rule of thumb:
  Only add useMemo if you can measure a performance problem
```

## Summary

```jsx
const value = useMemo(() => {
  return expensiveCalculation(a, b)
}, [a, b])

// Recalculates only when a or b changes
// Returns cached value otherwise
```
