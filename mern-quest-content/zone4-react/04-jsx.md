# React JSX

## What is JSX?

JSX = JavaScript XML. It's syntactic sugar that compiles to `React.createElement()` calls.

```jsx
// JSX (what you write)
const element = <h1 className="title">Hello</h1>

// What Babel compiles it to
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello'
)
```

## JSX Rules

```jsx
// ✅ 1. One root element
return (
  <div>
    <h1>Title</h1>
    <p>Text</p>
  </div>
)

// ✅ Or use Fragment (no extra div in DOM)
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
)

// ✅ 2. className, not class
<div className="card">

// ✅ 3. htmlFor, not for
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// ✅ 4. Self-close tags
<img src={url} alt="" />
<input type="text" />
<br />
<hr />

// ✅ 5. JavaScript in curly braces
<p>{user.name}</p>
<p>{1 + 1}</p>
<p>{isActive ? 'Active' : 'Inactive'}</p>
```

## JSX Attributes

```jsx
// HTML attributes → camelCase
<div tabIndex="0">          // tabindex → tabIndex
<input readOnly />          // readonly → readOnly
<input autoFocus />         // autofocus → autoFocus

// Event handlers → camelCase
<button onClick={handleClick}>
<input onChange={handleChange} />
<form onSubmit={handleSubmit}>

// Boolean attributes
<input disabled />          // disabled={true}
<input required />          // required={true}
<input disabled={false} />  // not disabled
```

## JSX Expressions

```jsx
// Anything inside {} must be an expression (returns value)
{2 + 2}                   // ✅ 4
{user.name.toUpperCase()}  // ✅ "KIBRIA"
{arr.map(i => <li>{i}</li>)} // ✅

// Can't use statements in {}
{if (x) { ... }}           // ❌ if is a statement
{for (let i...) { ... }}   // ❌ for is a statement
```

## JSX as Values

```jsx
// JSX can be stored, passed, returned
const button = <button>Click</button>
const items = [1,2,3].map(n => <li key={n}>{n}</li>)

function renderTitle(text) {
  return <h1 className="title">{text}</h1>
}

// Conditional JSX
const alert = isError
  ? <div className="error">{errorMsg}</div>
  : null
```

## Spread Props

```jsx
const buttonProps = {
  className: "btn btn-primary",
  disabled: false,
  type: "submit"
}

<button {...buttonProps}>Submit</button>
// Same as:
<button className="btn btn-primary" disabled={false} type="submit">Submit</button>
```

## Comments in JSX

```jsx
return (
  <div>
    {/* This is a JSX comment */}
    <h1>Title</h1>
    {/* Multi-line
        comment */}
  </div>
)
```

## Summary

```
JSX is HTML-like syntax compiled to React.createElement()

Rules:
  One root element (or <>...</>)
  className, htmlFor (not class, for)
  Self-close empty tags
  { } for JS expressions
  camelCase event handlers (onClick, onChange)
```
