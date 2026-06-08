# React Hooks Intro

## What are Hooks?

Hooks are **functions that let you use React features** inside function components.

```
Before Hooks (2019):
  State → class components only
  Lifecycle → class components only

After Hooks:
  State → useState()
  Lifecycle → useEffect()
  Context → useContext()
  ...all in function components ✅
```

## Built-in Hooks

```
State:
  useState      → local component state
  useReducer    → complex state logic

Side Effects:
  useEffect     → run after render (API calls, subscriptions)
  useLayoutEffect → run after DOM update (before paint)

Performance:
  useMemo       → memoize expensive calculations
  useCallback   → memoize functions

Refs:
  useRef        → access DOM / persist value without re-render

Context:
  useContext    → consume context without Consumer wrapper
```

## Rules of Hooks

```jsx
// ✅ RULE 1: Only call at TOP LEVEL
function Component() {
  const [a] = useState(0)    // ✅
  const [b] = useState('')   // ✅

  // ❌ No hooks inside conditions
  if (condition) {
    const [c] = useState(0)  // ❌ breaks hook order
  }

  // ❌ No hooks inside loops
  for (let i = 0; i < 3; i++) {
    const [d] = useState(0)  // ❌
  }
}

// ✅ RULE 2: Only call in React functions
function MyComponent() {
  const [a] = useState(0)  // ✅ in component
}

function useMyHook() {
  const [a] = useState(0)  // ✅ in custom hook
}

function regularFunction() {
  const [a] = useState(0)  // ❌ not in React context
}
```

## Why These Rules?

```
React tracks hooks by their ORDER of call.
If you skip a hook conditionally, the order breaks
and React assigns state to the wrong hook.

Always:
1. useState call 1 → state slot 1
2. useState call 2 → state slot 2
3. useEffect call 1 → effect slot 1

React depends on this order being the same every render.
```

## Custom Hooks (Bonus Preview)

```jsx
// Custom hook = function starting with "use"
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

// Use in any component
function App() {
  const { width, height } = useWindowSize()
  return <p>{width} x {height}</p>
}
```

## Summary

```
Hooks = functions to use React features in function components

Built-in: useState useEffect useContext useRef
          useMemo useCallback useReducer

Rules:
  Only at top level (not inside if/loops)
  Only in React functions or custom hooks
  Custom hooks start with "use"
```
