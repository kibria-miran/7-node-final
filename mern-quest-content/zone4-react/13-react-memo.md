# React Memo

## What is React.memo?

`React.memo` is a HOC (Higher Order Component) that **prevents re-renders** if props haven't changed.

```jsx
// Without memo — re-renders every time parent re-renders
function ExpensiveChild({ data }) {
  console.log('Re-rendering!')
  return <div>{data}</div>
}

// With memo — only re-renders if `data` prop changes
const ExpensiveChild = React.memo(function({ data }) {
  console.log('Only re-renders when data changes')
  return <div>{data}</div>
})
```

## When to Use

```
Use React.memo when:
✅ Component renders frequently
✅ Component is expensive to render
✅ Props don't change often

Don't use when:
❌ Component is simple/cheap
❌ Props change every render anyway
❌ Premature optimization
```

## Memo with Custom Comparison

```jsx
const UserCard = React.memo(function({ user }) {
  return <div>{user.name} - {user.email}</div>
}, (prevProps, nextProps) => {
  // Return true to SKIP re-render (props are "equal")
  // Return false to RE-RENDER
  return prevProps.user.id === nextProps.user.id &&
         prevProps.user.name === nextProps.user.name
})
```

## Memo Problem: New Functions

```jsx
// ❌ Even with memo, this re-renders every time!
function Parent() {
  const handleClick = () => console.log('clicked')  // new function each render!
  return <MemoChild onClick={handleClick} />
}

// ✅ Use useCallback to stabilize function reference
function Parent() {
  const handleClick = useCallback(() => console.log('clicked'), [])
  return <MemoChild onClick={handleClick} />
}
```

## Summary

```jsx
const MyComponent = React.memo(function(props) {
  return <div>...</div>
})

// Only re-renders when props change (shallow comparison)
// Pair with useCallback for function props
```
