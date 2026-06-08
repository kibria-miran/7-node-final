# React Props

## What are Props?

Props (properties) are **read-only data** passed from parent to child component.

```
Parent
  │
  │  name="Kibria"  age={25}
  ▼
Child
  (uses name and age)
```

## Passing Props

```jsx
// Parent passes props
function App() {
  return (
    <UserCard
      name="Kibria"
      age={25}
      isAdmin={true}
      tags={['JS', 'Node']}
      address={{ city: 'Lahore' }}
      onClick={() => console.log('clicked')}
    />
  )
}

// Child receives props
function UserCard(props) {
  return <h2>{props.name} - {props.age}</h2>
}

// Destructure (cleaner)
function UserCard({ name, age, isAdmin, tags }) {
  return (
    <div>
      <h2>{name} ({age})</h2>
      {isAdmin && <span>Admin</span>}
      <ul>{tags.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
```

## Default Props

```jsx
function Button({ label = 'Submit', color = 'blue', size = 'md' }) {
  return (
    <button className={`btn btn-${color} btn-${size}`}>
      {label}
    </button>
  )
}

// Usage
<Button />                  // Submit, blue, md
<Button label="Save" />     // Save, blue, md
<Button color="red" size="lg" label="Delete" />
```

## Props are Read-Only

```jsx
// ❌ Never mutate props
function Child({ count }) {
  count = count + 1  // WRONG! Props are immutable
}

// ✅ Use state for mutable data
function Child({ initialCount }) {
  const [count, setCount] = useState(initialCount)
}
```

## children Prop

```jsx
// Build wrapper/layout components
function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children}
      </div>
    </div>
  )
}

// Usage
<Card title="My Card">
  <p>Any content goes here</p>
  <Button>Click me</Button>
</Card>
```

## Prop Drilling (Problem)

```
App
 └── Parent (has user)
       └── Child (needs user, passes down)
             └── GrandChild (needs user)
```

```jsx
// Prop drilling — tedious for deep trees
function App() {
  const user = { name: 'Kibria' }
  return <Parent user={user} />
}
function Parent({ user }) {
  return <Child user={user} />   // just passing through
}
function Child({ user }) {
  return <GrandChild user={user} /> // just passing through
}
function GrandChild({ user }) {
  return <p>{user.name}</p>  // finally uses it
}

// Solution: useContext (see Context chapter)
```

## Spread Props Pattern

```jsx
const userProps = { name: 'Kibria', role: 'Admin', avatar: '/img.jpg' }

<UserCard {...userProps} />
// Same as:
<UserCard name="Kibria" role="Admin" avatar="/img.jpg" />
```

## Summary

```
Props = read-only data from parent
{ propName = defaultValue } → default props
children → content between tags
Never mutate props
For dynamic data → use state
```
