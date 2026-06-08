# useCallback

## What is useCallback?

`useCallback` memoizes a **function** so it keeps the same reference between renders.

```jsx
// Without useCallback — new function every render
const handleClick = () => console.log('clicked')

// With useCallback — same function reference (if deps unchanged)
const handleClick = useCallback(() => {
  console.log('clicked')
}, [])   // dependencies
```

## Why It Matters

```jsx
// Child with React.memo — re-renders only when props change
const Button = React.memo(function({ onClick, label }) {
  console.log('Button rendered:', label)
  return <button onClick={onClick}>{label}</button>
})

// Parent WITHOUT useCallback
function Parent() {
  const [count, setCount] = useState(0)

  // ❌ New function every render → Button re-renders every time
  const handleSave = () => console.log('save')

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Button onClick={handleSave} label="Save" />
    </>
  )
}

// Parent WITH useCallback
function Parent() {
  const [count, setCount] = useState(0)

  // ✅ Same function reference → Button does NOT re-render
  const handleSave = useCallback(() => {
    console.log('save')
  }, [])   // no deps → never changes

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Button onClick={handleSave} label="Save" />
    </>
  )
}
```

## With Dependencies

```jsx
function UserList({ userId }) {
  const [users, setUsers] = useState([])

  // Re-creates only when userId changes
  const fetchUsers = useCallback(async () => {
    const res  = await fetch(`/api/users?manager=${userId}`)
    const data = await res.json()
    setUsers(data)
  }, [userId])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])  // fetchUsers is stable unless userId changes
}
```

## Summary

```jsx
const fn = useCallback(() => {
  // function body
}, [dependencies])

Use with:
  React.memo components receiving function props
  Functions passed to useEffect as dependency
```
