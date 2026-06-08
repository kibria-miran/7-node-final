# React Render HTML

## JSX → HTML

React renders JSX to real HTML via the Virtual DOM.

```jsx
// This JSX...
function App() {
  return <h1 className="title">Hello World</h1>
}

// ...becomes this HTML:
// <h1 class="title">Hello World</h1>
```

## Dynamic Rendering

```jsx
function UserInfo() {
  const name = "Kibria"
  const age  = 25
  const isAdmin = true

  return (
    <div>
      <h2>{name}</h2>                          {/* variable */}
      <p>Age: {age}</p>                         {/* variable */}
      <p>Role: {isAdmin ? 'Admin' : 'User'}</p> {/* ternary */}
      <p>Year: {new Date().getFullYear()}</p>   {/* expression */}
    </div>
  )
}
```

## Render Lists

```jsx
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Mango']

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}
```

## Render Objects

```jsx
const user = { name: 'Kibria', city: 'Lahore', role: 'Dev' }

return (
  <div>
    <p>Name: {user.name}</p>
    <p>City: {user.city}</p>
    <p>Role: {user.role}</p>
  </div>
)
```

## Conditional Rendering

```jsx
// Ternary
{isLoggedIn ? <Dashboard /> : <Login />}

// && (render if true)
{user && <UserCard user={user} />}
{error && <ErrorMessage message={error} />}

// if/else before return
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) return <h1>Welcome back!</h1>
  return <h1>Please sign in</h1>
}
```

## Inline Styles

```jsx
// Style prop takes an OBJECT (camelCase properties)
<div style={{ color: 'red', fontSize: '20px', marginTop: '10px' }}>
  Styled text
</div>

// Or use a variable
const styles = {
  container: { padding: '20px', background: '#f0f0f0' },
  title:     { color: '#333', fontSize: '24px' }
}

<div style={styles.container}>
  <h1 style={styles.title}>Title</h1>
</div>
```

## Null/Undefined Rendering

```jsx
// These render NOTHING
{null}
{undefined}
{false}
{0}        // ← careful! 0 renders as "0"

// Safe way to handle 0 count
{count > 0 && <span>{count} items</span>}
{!!count && <span>{count} items</span>}
```

## Summary

```jsx
{variable}                  → render value
{a ? 'yes' : 'no'}         → ternary
{condition && <Component />} → conditional
.map(item => <li key={id}>) → render list
style={{ property: 'value' }} → inline styles
```
