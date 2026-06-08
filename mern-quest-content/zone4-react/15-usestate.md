# useState

## Basic Usage

```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  //     ^state  ^setter    ^initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
```

## State Update Rules

```jsx
// ✅ Use previous state when updating based on current
setCount(prev => prev + 1)   // safe

// ❌ Stale closure issue in async code
setTimeout(() => setCount(count + 1), 1000)  // count might be stale
// ✅ Use callback form
setTimeout(() => setCount(prev => prev + 1), 1000)
```

## Object State

```jsx
function UserForm() {
  const [user, setUser] = useState({ name: '', email: '', age: 0 })

  // ✅ Spread to keep other fields
  function handleNameChange(e) {
    setUser(prev => ({ ...prev, name: e.target.value }))
  }

  // ❌ This replaces the whole object!
  function badUpdate(e) {
    setUser({ name: e.target.value })  // email and age gone!
  }
}
```

## Array State

```jsx
function TodoList() {
  const [todos, setTodos] = useState([])

  // Add
  function addTodo(text) {
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
  }

  // Remove
  function removeTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  // Toggle
  function toggleTodo(id) {
    setTodos(prev => prev.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ))
  }
}
```

## Multiple State Variables

```jsx
function Profile() {
  const [name, setName]     = useState('')
  const [email, setEmail]   = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState(null)

  // Organize into one object when fields are related
  const [form, setForm] = useState({ name: '', email: '' })
}
```

## Lazy Initial State

```jsx
// If initial value is expensive to compute:
// ❌ Runs on every render
const [state, setState] = useState(expensiveComputation())

// ✅ Only runs once (on mount)
const [state, setState] = useState(() => expensiveComputation())
```

## useState vs useRef

```
useState   → re-renders when changed (for UI)
useRef     → no re-render (for DOM refs or timers)
```

## Summary

```jsx
const [value, setValue] = useState(initialValue)

setValue(newValue)                    // set directly
setValue(prev => prev + 1)           // callback form (safer)

// Arrays: use map/filter/spread (never push/splice)
// Objects: spread to preserve fields
```
