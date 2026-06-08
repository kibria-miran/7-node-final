# useState Hook
### 🗺️ Zone 4 — Level 15 of 32

---

## 🤔 What Is "State"? (The Core Idea)

Before any code — understand *why* state exists.

```
┌──────────────────────────────────────────────────────────────┐
│                  WHAT IS STATE?                              │
│                                                              │
│  State = data that can CHANGE over time in a component       │
│  When state changes → React re-renders the component         │
│                                                              │
│  Examples of state:                                          │
│  ┌────────────────────────────────────────────────┐          │
│  │  ✓ Is this dropdown open or closed?           │          │
│  │  ✓ What text is in this input field?          │          │
│  │  ✓ How many items are in the cart?            │          │
│  │  ✓ Is the data still loading?                 │          │
│  │  ✓ Is the user logged in?                     │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  NOT state (it doesn't change):                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  ✗ A user's name passed as a prop             │          │
│  │  ✗ A constant like PI = 3.14                  │          │
│  │  ✗ Config values from a file                  │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 The State-Render Cycle

This is the most important mental model in React:

```
┌──────────────────────────────────────────────────────────────┐
│                THE STATE → RENDER LOOP                       │
│                                                              │
│                    ┌─────────────┐                           │
│                    │  Component  │                           │
│                    │  renders    │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  User sees  │                           │
│                    │  the UI     │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                    User does something                        │
│                    (clicks, types...)                         │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  setState() │                           │
│                    │  is called  │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  Component  │                           │
│   ◄────────────────│  re-renders │                           │
│   loop back up!    │  (new UI)   │                           │
│                    └─────────────┘                           │
│                                                              │
│  This loop keeps running for the lifetime of the component   │
└──────────────────────────────────────────────────────────────┘
```

---

## ⚙️ The useState Syntax

```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  //     ▲       ▲          ▲
  //     │       │          └── initial value (0)
  //     │       └── setter function (call to change state)
  //     └── current value (starts at 0)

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

```
┌──────────────────────────────────────────────────────────────┐
│                  USESTATE ANATOMY                            │
│                                                              │
│  const [count, setCount] = useState(0)                       │
│                                                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  useState(0)        → "start with value 0"    │          │
│  │                                               │          │
│  │  count              → the CURRENT value       │          │
│  │                        (read this in your JSX)│          │
│  │                                               │          │
│  │  setCount(newValue) → how you CHANGE it       │          │
│  │                       NEVER do count = 5!    │          │
│  │                       ALWAYS use setCount(5) │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Why not just count = count + 1?                             │
│  → React won't know the value changed                        │
│  → The UI won't update                                       │
│  → ALWAYS use the setter function! ⚠️                        │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔢 Number State — The Counter

```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
```

---

## 📝 String State — The Input Field

```jsx
import { useState } from 'react'

function NameInput() {
  const [name, setName] = useState('')  // start as empty string

  function handleChange(event) {
    setName(event.target.value)  // event.target.value = what was typed
  }

  return (
    <div>
      <input
        type="text"
        value={name}           // controlled: input shows state
        onChange={handleChange}
        placeholder="Type your name..."
      />
      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}
```

```
┌──────────────────────────────────────────────────────────────┐
│                  CONTROLLED INPUT FLOW                       │
│                                                              │
│  User types "K" in the input                                 │
│       │                                                      │
│       ▼                                                      │
│  onChange fires → handleChange(event) called                 │
│       │                                                      │
│       ▼                                                      │
│  setName('K') → state becomes 'K'                           │
│       │                                                      │
│       ▼                                                      │
│  Component re-renders                                        │
│       │                                                      │
│       ▼                                                      │
│  Input shows 'K', paragraph shows "Hello, K!"               │
│       │                                                      │
│  User types "i" → repeat...                                  │
└──────────────────────────────────────────────────────────────┘
```

---

## ✅ Boolean State — Toggle

```jsx
import { useState } from 'react'

function DarkMode() {
  const [isDark, setIsDark] = useState(false)

  function toggle() {
    setIsDark(prev => !prev)  // flip true→false or false→true
  }

  return (
    <div style={{ background: isDark ? '#222' : '#fff',
                  color: isDark ? '#fff' : '#000' }}>
      <p>Mode: {isDark ? 'Dark 🌙' : 'Light ☀️'}</p>
      <button onClick={toggle}>Toggle Mode</button>
    </div>
  )
}
```

---

## 📦 Object State — A Form

```jsx
import { useState } from 'react'

function UserForm() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    age: 0
  })

  // Update ONE field while keeping the others
  function handleChange(event) {
    const { name, value } = event.target
    setUser(prev => ({
      ...prev,        // keep all existing fields
      [name]: value   // update only this one field
    }))
  }

  return (
    <form>
      <input name="name"  value={user.name}  onChange={handleChange} />
      <input name="email" value={user.email} onChange={handleChange} />
      <input name="age"   value={user.age}   onChange={handleChange} type="number" />
      <p>{JSON.stringify(user)}</p>
    </form>
  )
}
```

```
┌──────────────────────────────────────────────────────────────┐
│                  OBJECT STATE GOLDEN RULE                    │
│                                                              │
│  ❌ WRONG — replaces the whole object!                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  setUser({ name: 'Kibria' })                  │          │
│  │  // email and age are GONE now                │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  ✅ CORRECT — spread to keep other fields                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  setUser(prev => ({                           │          │
│  │    ...prev,           // keep email and age   │          │
│  │    name: 'Kibria'     // update only name     │          │
│  │  }))                                          │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

## 📚 Array State — A Todo List

```jsx
import { useState } from 'react'

function TodoList() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  function addTodo() {
    if (!input.trim()) return
    setTodos(prev => [
      ...prev,
      { id: Date.now(), text: input, done: false }
    ])
    setInput('')  // clear the input
  }

  function removeTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  function toggleDone(id) {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ))
  }

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            {todo.text}
            <button onClick={() => toggleDone(todo.id)}>✓</button>
            <button onClick={() => removeTodo(todo.id)}>✗</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
```

```
┌──────────────────────────────────────────────────────────────┐
│                  ARRAY STATE OPERATIONS                      │
│                                                              │
│  ADD an item:                                                │
│    setTodos(prev => [...prev, newItem])                      │
│    (spread old array, add new item at end)                   │
│                                                              │
│  REMOVE an item:                                             │
│    setTodos(prev => prev.filter(t => t.id !== id))           │
│    (keep everything except the matching id)                  │
│                                                              │
│  UPDATE an item:                                             │
│    setTodos(prev => prev.map(t =>                            │
│      t.id === id ? { ...t, done: true } : t                  │
│    ))                                                        │
│    (replace matching item, keep others)                      │
│                                                              │
│  NEVER use .push(), .splice(), or .sort() directly!          │
│  Always create a NEW array — React needs to see a new ref!   │
└──────────────────────────────────────────────────────────────┘
```

---

## ⚠️ The "Stale State" Trap

```jsx
// ❌ PROBLEM: count might be stale in async code
function BadCounter() {
  const [count, setCount] = useState(0)

  function addThree() {
    setCount(count + 1)  // count = 0
    setCount(count + 1)  // count = 0  (still 0!)
    setCount(count + 1)  // count = 0  (still 0!)
    // Result: count = 1 (not 3!) 😱
  }
}

// ✅ SOLUTION: Use callback form to always get latest value
function GoodCounter() {
  const [count, setCount] = useState(0)

  function addThree() {
    setCount(prev => prev + 1)  // prev = 0, result: 1
    setCount(prev => prev + 1)  // prev = 1, result: 2
    setCount(prev => prev + 1)  // prev = 2, result: 3
    // Result: count = 3 ✅
  }
}
```

---

## 📝 Summary

```
┌──────────────────────────────────────────────────────────────┐
│                  USESTATE CHEAT SHEET                        │
│                                                              │
│  Syntax:                                                     │
│    const [value, setValue] = useState(initialValue)          │
│                                                              │
│  Change state:                                               │
│    setValue(newValue)           → set directly               │
│    setValue(prev => prev + 1)  → based on previous (safer)  │
│                                                              │
│  Common types:                                               │
│    useState(0)       → number                               │
│    useState('')      → string                               │
│    useState(false)   → boolean                              │
│    useState({})      → object (spread to update!)           │
│    useState([])      → array (map/filter to update!)        │
│    useState(null)    → nullable                             │
│                                                              │
│  GOLDEN RULES:                                               │
│    ✓ Never mutate state directly (no state.push() etc)      │
│    ✓ Always use setter function                              │
│    ✓ Use callback form for async or batched updates          │
│    ✓ Spread objects/arrays to preserve other fields          │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** useEffect — run code when state changes or component mounts!
