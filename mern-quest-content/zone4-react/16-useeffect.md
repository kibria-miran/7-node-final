# useEffect

## What is useEffect?

`useEffect` runs side effects **after rendering** — API calls, subscriptions, timers, DOM manipulation.

```
Component renders
      │
      ▼
DOM updated
      │
      ▼
useEffect runs ← here
```

## Basic Syntax

```jsx
useEffect(() => {
  // side effect code
  return () => {
    // cleanup (optional)
  }
}, [dependencies])
```

## Dependency Array Controls When It Runs

```jsx
// 1. Runs EVERY render (no array) — usually avoid
useEffect(() => {
  console.log('Runs every render')
})

// 2. Runs ONCE on mount (empty array)
useEffect(() => {
  console.log('Runs once on mount')
  fetchData()
}, [])

// 3. Runs when dependency changes
useEffect(() => {
  console.log('Runs when userId changes')
  fetchUser(userId)
}, [userId])

// 4. Multiple dependencies
useEffect(() => {
  fetchProducts(category, page)
}, [category, page])
```

## Fetch Data Pattern

```jsx
function UserProfile({ userId }) {
  const [user, setUser]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    let cancelled = false  // prevent state update if unmounted

    async function fetchUser() {
      try {
        setLoading(true)
        const res  = await fetch(`/api/users/${userId}`)
        const data = await res.json()
        if (!cancelled) {
          setUser(data)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchUser()

    return () => { cancelled = true }  // cleanup
  }, [userId])

  if (loading) return <Spinner />
  if (error)   return <p>Error: {error}</p>
  return <div>{user?.name}</div>
}
```

## Cleanup Function

```jsx
// Timer cleanup
useEffect(() => {
  const timer = setInterval(() => {
    setCount(c => c + 1)
  }, 1000)

  return () => clearInterval(timer)  // cleanup on unmount
}, [])

// Event listener cleanup
useEffect(() => {
  const handler = () => setScrollY(window.scrollY)
  window.addEventListener('scroll', handler)
  return () => window.removeEventListener('scroll', handler)
}, [])

// WebSocket cleanup
useEffect(() => {
  const socket = io('http://localhost:3000')
  socket.on('message', handleMessage)
  return () => socket.disconnect()
}, [])
```

## Effect Lifecycle

```
Mount:
  render → DOM update → effect runs

Update (dependency changed):
  render → DOM update → cleanup previous effect → new effect runs

Unmount:
  cleanup runs
```

## Common Mistakes

```jsx
// ❌ Missing dependency
function Component({ id }) {
  useEffect(() => {
    fetchData(id)   // uses id but it's not in deps!
  }, [])            // should be [id]

// ❌ Object/array as dependency (new reference each render)
useEffect(() => {
  fetchData(filter)
}, [filter])  // if filter = {} it changes every render!
// ✅ Use primitive values or useMemo
```

## Summary

```jsx
useEffect(() => {
  // runs after render
  doSomething()

  return () => {
    // cleanup (timers, listeners, subscriptions)
    cleanup()
  }
}, [dependency])  // re-run when dependency changes

[]   → run once (mount)
[x]  → run when x changes
```
