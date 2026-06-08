# React Class Components

## What are Class Components?

The older way to write components (pre-hooks). You'll see them in legacy code.

```jsx
// Old way (class)           // Modern way (function)
class Counter extends        function Counter() {
  React.Component {            const [count, setCount] = useState(0)
  constructor(props) {         return (
    super(props)                 <button onClick={() => setCount(c => c+1)}>
    this.state = { count: 0 }      {count}
  }                            </button>
  render() {                   )
    return (               }
      <button onClick={() =>
        this.setState({count: this.state.count + 1})}>
        {this.state.count}
      </button>
    )
  }
}
```

## Class Component Structure

```jsx
import React, { Component } from 'react'

class MyComponent extends Component {
  // 1. Constructor (optional)
  constructor(props) {
    super(props)   // always call super(props)!
    this.state = {
      count: 0,
      name: ''
    }
    // Bind methods (needed for event handlers)
    this.handleClick = this.handleClick.bind(this)
  }

  // 2. Lifecycle methods
  componentDidMount() {
    console.log('Component mounted')
    // Good for: API calls, subscriptions
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Count changed to', this.state.count)
    }
  }

  componentWillUnmount() {
    console.log('Cleanup here')
    // Clear timers, subscriptions
  }

  // 3. Event handlers
  handleClick() {
    this.setState(prev => ({ count: prev.count + 1 }))
    // setState is async! Use callback form to read prev state
  }

  // 4. Render (required)
  render() {
    const { count } = this.state
    const { title } = this.props

    return (
      <div>
        <h2>{title}</h2>
        <p>Count: {count}</p>
        <button onClick={this.handleClick}>Increment</button>
      </div>
    )
  }
}
```

## setState

```jsx
// ❌ Don't mutate state directly
this.state.count = 5

// ✅ Always use setState
this.setState({ count: 5 })

// ✅ Use callback for values based on prev state
this.setState(prev => ({ count: prev.count + 1 }))

// setState merges (not replaces)
this.state = { a: 1, b: 2 }
this.setState({ a: 10 })
// Result: { a: 10, b: 2 }  ← b preserved
```

## Lifecycle vs Hooks Comparison

```
Class Method              Hook Equivalent
─────────────────────     ──────────────────────
constructor               useState
componentDidMount         useEffect(() => {}, [])
componentDidUpdate        useEffect(() => {}, [dep])
componentWillUnmount      useEffect(() => { return cleanup }, [])
```

## When to Learn Class Components

```
✅ Reading legacy codebases
✅ Interview questions (some companies)
✅ Error boundaries (no hook equivalent yet)

❌ New projects → always use function components + hooks
```

## Error Boundary (Still Class-Only)

```jsx
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Error caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }
    return this.props.children
  }
}

// Usage
<ErrorBoundary>
  <MyApp />
</ErrorBoundary>
```

## Summary

```
Class components = legacy pattern (pre-2019)
Function components + hooks = modern standard

Use class components only for:
- Error boundaries
- Working with legacy code
```
