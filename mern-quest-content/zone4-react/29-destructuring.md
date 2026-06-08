# Destructuring in React

## Object Destructuring

```jsx
// Basic
const user = { name: 'Kibria', age: 25, city: 'Lahore' }
const { name, age, city } = user

// With defaults
const { name, role = 'user', isAdmin = false } = user

// Rename
const { name: username, id: userId } = user

// Nested
const { address: { city, country } } = user
const { profile: { bio = 'No bio' } } = user
```

## Props Destructuring

```jsx
// ❌ Without destructuring — verbose
function UserCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <span>{props.role}</span>
    </div>
  )
}

// ✅ With destructuring — clean
function UserCard({ name, email, role = 'user' }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
      <span>{role}</span>
    </div>
  )
}

// Nested props
function ProductCard({ product: { name, price, image, specs: { weight } } }) {
  return <div>{name} - ${price}</div>
}
```

## Array Destructuring

```jsx
// useState always uses array destructuring
const [count, setCount]     = useState(0)
const [user, setUser]       = useState(null)
const [loading, setLoading] = useState(true)

// Skip elements with commas
const [first, , third] = [1, 2, 3]   // first=1, third=3

// Rest element
const [head, ...tail] = [1, 2, 3, 4]  // head=1, tail=[2,3,4]
```

## Destructuring in Loops

```jsx
// Objects in .map()
{users.map(({ id, name, email }) => (
  <tr key={id}>
    <td>{name}</td>
    <td>{email}</td>
  </tr>
))}

// With index
{items.map(({ id, text }, index) => (
  <li key={id}>{index + 1}. {text}</li>
))}
```

## Function Return Destructuring

```jsx
// Custom hook returns object
function useAuth() {
  const [user, setUser] = useState(null)
  return { user, setUser, isLoggedIn: !!user }
}

const { user, isLoggedIn } = useAuth()

// Or as array
function useToggle(init = false) {
  const [on, setOn] = useState(init)
  return [on, () => setOn(v => !v)]
}

const [isOpen, toggle] = useToggle()
```

## useReducer + Destructuring

```jsx
const [{ count, name, loading }, dispatch] = useReducer(reducer, {
  count: 0,
  name: '',
  loading: false
})
// Direct access to all state fields
```

## Renaming to Avoid Conflicts

```jsx
// Multiple hooks with same names
const { data: userData,    loading: userLoading    } = useFetch('/api/user')
const { data: productData, loading: productLoading } = useFetch('/api/products')
```

## Summary

```jsx
// Props
function Comp({ name, age = 25, role: userRole }) { ... }

// State
const [value, setValue] = useState(init)

// Object
const { a, b, c = default } = obj
const { x: renamed } = obj
const { nested: { deep } } = obj

// Array
const [first, second, ...rest] = arr
```
