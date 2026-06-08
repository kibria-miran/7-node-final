# Arrow Functions in React

## Syntax Variations

```jsx
// No parameters
const greet = () => 'Hello!'

// One parameter (parens optional)
const double = n => n * 2
const double = (n) => n * 2

// Multiple parameters
const add = (a, b) => a + b

// Expression body (implicit return)
const square = x => x * x

// Block body (explicit return needed)
const greet = name => {
  const msg = `Hello, ${name}!`
  return msg
}

// Return object (wrap in parens)
const getUser = id => ({ id, name: 'User' + id })
//                     ↑ parens prevent {} being read as block
```

## In React Components

```jsx
// Function component
const Greeting = () => <h1>Hello!</h1>
const Greeting = ({ name }) => <h1>Hello, {name}!</h1>

// Multi-line JSX (wrap in parens)
const Card = ({ title, body }) => (
  <div className="card">
    <h2>{title}</h2>
    <p>{body}</p>
  </div>
)
```

## Event Handlers

```jsx
function App() {
  // Stored handler
  const handleClick = () => console.log('clicked')

  // Inline handler
  return (
    <div>
      <button onClick={handleClick}>Click 1</button>
      <button onClick={() => console.log('inline')}>Click 2</button>
      <button onClick={() => doSomething(id)}>With arg</button>
    </div>
  )
}
```

## Arrow Functions vs Regular Functions

```jsx
// this binding difference (matters in class components)
class Timer extends React.Component {
  // ❌ Regular method — 'this' is undefined in event handler
  handleClick() {
    this.setState({ ... })  // Error: this is undefined
  }

  // ✅ Arrow function — 'this' is always the class instance
  handleClick = () => {
    this.setState({ ... })  // works!
  }
}

// In function components — doesn't matter (no 'this')
function App() {
  const handleClick = () => { ... }  // fine
  function handleClick() { ... }     // also fine
}
```

## Callbacks

```jsx
// Map with arrow function
{items.map(item => <li key={item.id}>{item.name}</li>)}

// Filter + map chained
{items
  .filter(item => item.active)
  .map(item => <Item key={item.id} item={item} />)
}

// Passing handlers down
function List({ items, onDelete }) {
  return items.map(item => (
    <div key={item.id}>
      {item.name}
      <button onClick={() => onDelete(item.id)}>Delete</button>
      {/* ↑ arrow wraps onDelete to pass item.id */}
    </div>
  ))
}
```

## Summary

```jsx
// Arrow function variations
() => value              // no params, expression
x => x * 2              // one param
(x, y) => x + y         // multiple params
x => ({ key: value })   // return object
x => { ... return val } // block body

// React uses
const Comp = (props) => <jsx />
const handler = () => setState(...)
.map(item => <Comp key={item.id} />)
onClick={() => fn(arg)}
```
