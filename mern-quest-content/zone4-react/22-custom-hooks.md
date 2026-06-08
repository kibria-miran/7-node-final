# Custom Hooks

## What are Custom Hooks?

Custom hooks let you **extract and reuse stateful logic** across components. Any function starting with `use` that calls other hooks.

```
Without custom hooks:          With custom hooks:
─────────────────────          ──────────────────
Copy-paste useEffect           useFetch('/api/users')
in every component             ← one line!
```

## useFetch — Data Fetching

```jsx
// hooks/useFetch.js
import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        if (!cancelled) { setData(data); setLoading(false) }
      })
      .catch(err => {
        if (!cancelled) { setError(err.message); setLoading(false) }
      })

    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

export default useFetch
```

```jsx
// Usage — any component
function Users() {
  const { data: users, loading, error } = useFetch('/api/users')

  if (loading) return <Spinner />
  if (error)   return <p>Error: {error}</p>
  return <UserList users={users} />
}
```

## useLocalStorage — Persist State

```jsx
// hooks/useLocalStorage.js
import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
```

```jsx
// Usage — works like useState but persists to localStorage
function Settings() {
  const [theme, setTheme]   = useLocalStorage('theme', 'light')
  const [lang, setLang]     = useLocalStorage('language', 'en')

  return (
    <div>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle theme ({theme})
      </button>
    </div>
  )
}
```

## useDebounce — Delay Input

```jsx
// hooks/useDebounce.js
import { useState, useEffect } from 'react'

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
```

```jsx
function SearchBar() {
  const [query, setQuery]       = useState('')
  const debouncedQuery          = useDebounce(query, 400)
  const { data: results }       = useFetch(
    debouncedQuery ? `/api/search?q=${debouncedQuery}` : null
  )

  // Only fetches 400ms after user stops typing
  return (
    <input
      value={query}
      onChange={e => setQuery(e.target.value)}
      placeholder="Search..."
    />
  )
}
```

## useToggle

```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue(v => !v), [])
  return [value, toggle]
}

// Usage
function Modal() {
  const [isOpen, toggleModal] = useToggle(false)
  return (
    <>
      <button onClick={toggleModal}>Open</button>
      {isOpen && <div className="modal">...</div>}
    </>
  )
}
```

## useWindowSize

```jsx
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handler = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

// Usage
function ResponsiveComponent() {
  const { width } = useWindowSize()
  return <p>{width < 768 ? 'Mobile' : 'Desktop'}</p>
}
```

## Custom Hook Rules

```
✅ Name must start with "use"
✅ Can use other hooks inside
✅ Can return anything (value, array, object)
✅ Separate logic from UI
❌ Can't be called inside conditions/loops
```

## Summary

```
Custom hook = function starting with "use" that uses hooks

Common custom hooks:
  useFetch(url)         → data fetching
  useLocalStorage(key)  → persistent state
  useDebounce(value)    → delayed value
  useToggle()           → boolean toggle
  useWindowSize()       → window dimensions
  useForm(initial)      → form state + validation
  useAuth()             → authentication state
```
