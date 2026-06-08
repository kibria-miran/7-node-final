# Spread Operator in React

## What is the Spread Operator?

`...` expands arrays or objects into individual elements/properties.

## Spread with Objects

```jsx
// Copy object
const original = { a: 1, b: 2 }
const copy = { ...original }              // { a: 1, b: 2 }

// Copy + override
const updated = { ...original, b: 99 }   // { a: 1, b: 99 }

// Merge objects
const defaults = { color: 'blue', size: 'md' }
const custom   = { color: 'red', rounded: true }
const merged   = { ...defaults, ...custom }
// { color: 'red', size: 'md', rounded: true }
// Later keys win ↑
```

## State Updates (Most Common in React)

```jsx
// ✅ Object state update — spread preserves other fields
function UserForm() {
  const [user, setUser] = useState({ name: '', email: '', city: '' })

  const handleChange = e => {
    setUser(prev => ({
      ...prev,                    // keep name, email, city
      [e.target.name]: e.target.value  // update one field
    }))
  }

  return (
    <form>
      <input name="name"  value={user.name}  onChange={handleChange} />
      <input name="email" value={user.email} onChange={handleChange} />
      <input name="city"  value={user.city}  onChange={handleChange} />
    </form>
  )
}
```

## Array State Updates

```jsx
const [items, setItems] = useState([])

// Add item
setItems(prev => [...prev, newItem])

// Prepend item
setItems(prev => [newItem, ...prev])

// Update item
setItems(prev => prev.map(item =>
  item.id === id ? { ...item, done: true } : item
))

// Remove item
setItems(prev => prev.filter(item => item.id !== id))

// Merge arrays
setItems(prev => [...prev, ...newItems])
```

## Spread Props

```jsx
// Pass all props of an object to a component
const buttonProps = {
  type: 'submit',
  disabled: loading,
  className: 'btn btn-primary'
}

<button {...buttonProps}>Submit</button>
// Same as:
<button type="submit" disabled={loading} className="btn btn-primary">Submit</button>

// Pass through unknown props (forwarding)
function Input({ label, error, ...inputProps }) {
  return (
    <div>
      <label>{label}</label>
      <input {...inputProps} />   {/* forwards: type, value, onChange... */}
      {error && <p>{error}</p>}
    </div>
  )
}

<Input
  label="Email"
  error={errors.email}
  type="email"
  value={email}
  onChange={handleChange}
/>
```

## Rest Parameters (Related)

```jsx
// Collect remaining props
function Card({ title, className, ...rest }) {
  return (
    <div className={`card ${className}`} {...rest}>
      <h2>{title}</h2>
    </div>
  )
}

// rest = any other props passed (onClick, style, id, etc.)
<Card title="Hello" className="featured" onClick={fn} id="main" />
```

## Spread in Function Calls

```jsx
const args = [1, 2, 3]
Math.max(...args)      // same as Math.max(1, 2, 3)

const parts = ['World', '!']
console.log('Hello', ...parts)   // Hello World !
```

## Summary

```jsx
// Objects
{ ...obj }                    → copy
{ ...obj, key: val }          → copy + override
{ ...obj1, ...obj2 }          → merge

// Arrays
[...arr]                      → copy
[...arr, item]                → add to end
[item, ...arr]                → add to start

// Props
<Comp {...props} />           → spread all props
function Comp({ a, ...rest }) → collect remaining props

// State updates (most important)
setUser(prev => ({ ...prev, name: newName }))
setItems(prev => [...prev, newItem])
```
