# React Events

## Event Handling Basics

```jsx
// onClick
function Button() {
  function handleClick() {
    console.log('Button clicked!')
  }

  return <button onClick={handleClick}>Click Me</button>
  // Note: onClick={handleClick} NOT onClick={handleClick()}
  //                                                     ^^^
  //                              Don't call it! Pass the function
}
```

## Event Object (SyntheticEvent)

```jsx
function handleClick(e) {
  e.preventDefault()       // prevent default behavior
  e.stopPropagation()      // stop event bubbling
  console.log(e.target)    // the element that fired
  console.log(e.target.value) // for inputs
}

<button onClick={handleClick}>Click</button>
<input onChange={handleClick} />
```

## Common Events

```jsx
// Mouse events
<button onClick={fn}>
<div onDoubleClick={fn}>
<div onMouseEnter={fn}>
<div onMouseLeave={fn}>
<div onMouseOver={fn}>

// Keyboard events
<input onKeyDown={fn}>
<input onKeyUp={fn}>
<input onKeyPress={fn}>    // deprecated

// Form events
<input onChange={fn}>
<form onSubmit={fn}>
<input onFocus={fn}>
<input onBlur={fn}>

// Other
<img onLoad={fn}>
<img onError={fn}>
<div onScroll={fn}>
```

## Pass Arguments to Handler

```jsx
// ❌ This calls handleDelete immediately
<button onClick={handleDelete(item.id)}>Delete</button>

// ✅ Wrap in arrow function
<button onClick={() => handleDelete(item.id)}>Delete</button>

// ✅ Or create the function
function handleDelete(id) {
  return () => {
    // delete logic
    console.log('Deleting', id)
  }
}
<button onClick={handleDelete(item.id)}>Delete</button>
```

## Controlled Input Pattern

```jsx
import { useState } from 'react'

function SearchBox() {
  const [query, setQuery] = useState('')

  return (
    <div>
      <input
        type="text"
        value={query}                           // controlled
        onChange={e => setQuery(e.target.value)} // update state
        placeholder="Search..."
      />
      <p>Searching for: {query}</p>
    </div>
  )
}
```

## Form Submit

```jsx
function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()   // prevent page reload
    console.log({ email, password })
    // call API...
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  )
}
```

## Event Bubbling

```jsx
// Events bubble up through the tree
<div onClick={() => console.log('div clicked')}>
  <button onClick={(e) => {
    console.log('button clicked')
    e.stopPropagation()  // stops div's handler from firing
  }}>
    Click
  </button>
</div>
```

## Summary

```jsx
onClick={fn}              → pass function, don't call it
onClick={() => fn(arg)}   → arrow function to pass args
e.preventDefault()        → prevent default (form submit, link)
e.stopPropagation()       → stop bubbling
e.target.value            → input value
```
