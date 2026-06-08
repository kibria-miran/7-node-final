# useRef

## What is useRef?

`useRef` gives you a **mutable container** that persists across renders but **doesn't trigger re-renders**.

Two main uses:
1. Access DOM elements directly
2. Store values that persist without causing re-renders

## Access DOM Elements

```jsx
import { useRef } from 'react'

function SearchInput() {
  const inputRef = useRef(null)

  function focusInput() {
    inputRef.current.focus()   // direct DOM access
  }

  function clearInput() {
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={focusInput}>Focus</button>
      <button onClick={clearInput}>Clear</button>
    </div>
  )
}
```

## Auto-focus on Mount

```jsx
function LoginModal() {
  const emailRef = useRef(null)

  useEffect(() => {
    emailRef.current?.focus()   // focus email input when modal opens
  }, [])

  return (
    <form>
      <input ref={emailRef} type="email" />
    </form>
  )
}
```

## Store Value Without Re-render

```jsx
// Track previous value
function Counter() {
  const [count, setCount] = useState(0)
  const prevCount = useRef(0)

  useEffect(() => {
    prevCount.current = count   // update after render
  })

  return (
    <p>Now: {count}, Before: {prevCount.current}</p>
  )
}

// Store timer ID
function Timer() {
  const [time, setTime] = useState(0)
  const intervalRef = useRef(null)

  function start() {
    intervalRef.current = setInterval(() => setTime(t => t + 1), 1000)
  }

  function stop() {
    clearInterval(intervalRef.current)
  }

  return (
    <div>
      <p>{time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  )
}
```

## useRef vs useState

```
useRef:
  .current changes → NO re-render
  Good for: DOM refs, timers, previous values

useState:
  setter called → triggers re-render
  Good for: values that should update the UI
```

## Scroll to Element

```jsx
function Article() {
  const topRef     = useRef(null)
  const sectionRef = useRef(null)

  function scrollToTop() {
    topRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  function scrollToSection() {
    sectionRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <div ref={topRef}><h1>Article Title</h1></div>
      {/* lots of content */}
      <div ref={sectionRef}><h2>Section 2</h2></div>

      <button onClick={scrollToTop}>↑ Back to Top</button>
      <button onClick={scrollToSection}>Go to Section 2</button>
    </div>
  )
}
```

## Summary

```jsx
const ref = useRef(initialValue)
ref.current     → the stored value

// DOM ref
<input ref={inputRef} />
inputRef.current.focus()
inputRef.current.value

// Value ref (no re-render)
timerRef.current = setTimeout(...)
clearTimeout(timerRef.current)
```
