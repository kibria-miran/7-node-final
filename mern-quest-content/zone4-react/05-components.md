# React Components

## What is a Component?

A component is a **reusable piece of UI** — a function that returns JSX.

```
App
├── NavBar
│   └── Logo
│   └── NavLinks
│       └── NavLink
│       └── NavLink
├── Main
│   └── ProductList
│       └── ProductCard
│       └── ProductCard
└── Footer
```

## Function Component (Modern)

```jsx
// Basic
function Greeting() {
  return <h1>Hello World!</h1>
}

// Arrow function
const Greeting = () => <h1>Hello World!</h1>

// With props
function UserCard({ name, role, avatar }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <span>{role}</span>
    </div>
  )
}
```

## Using Components

```jsx
function App() {
  return (
    <div>
      <Greeting />
      <UserCard
        name="Kibria"
        role="Developer"
        avatar="/avatar.jpg"
      />
      <UserCard
        name="Ahmed"
        role="Designer"
        avatar="/avatar2.jpg"
      />
    </div>
  )
}
```

## Component Rules

```jsx
// ✅ Must start with capital letter
function MyComponent() { ... }

// ❌ lowercase = HTML tag
function mycomponent() { ... }  // React treats as HTML!

// ✅ Must return JSX or null
function Empty() { return null }  // valid — renders nothing

// ✅ Pure — same props = same output
function Double({ n }) {
  return <p>{n * 2}</p>  // always same output for same n
}
```

## Composing Components

```jsx
function Avatar({ src, alt }) {
  return <img className="avatar" src={src} alt={alt} />
}

function UserInfo({ user }) {
  return (
    <div className="user-info">
      <Avatar src={user.avatar} alt={user.name} />
      <div>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    </div>
  )
}

function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <UserInfo user={user} />
        </li>
      ))}
    </ul>
  )
}
```

## Summary

```
Component = function returning JSX
Capital letter name (MyComponent not mycomponent)
Reusable, composable, one responsibility
Props = data passed in
```
