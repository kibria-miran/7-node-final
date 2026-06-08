# React Conditional Rendering

## Ternary Operator

```jsx
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn
        ? <h1>Welcome back!</h1>
        : <h1>Please sign in</h1>
      }
    </div>
  )
}
```

## && Operator (Show or Nothing)

```jsx
function Notification({ message }) {
  return (
    <div>
      {message && <div className="alert">{message}</div>}
      {/* if message is falsy → renders nothing */}
    </div>
  )
}
```

## Early Return

```jsx
function UserProfile({ user }) {
  if (!user) return <p>Loading...</p>
  if (user.error) return <p>Error: {user.error}</p>

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  )
}
```

## Multiple Conditions

```jsx
function StatusBadge({ status }) {
  const badge = {
    active:   <span className="green">Active</span>,
    pending:  <span className="yellow">Pending</span>,
    banned:   <span className="red">Banned</span>
  }

  return badge[status] || <span className="gray">Unknown</span>
}
```

## Loading / Error / Data Pattern

```jsx
function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  if (loading) return <Spinner />
  if (error)   return <p className="error">{error}</p>
  if (products.length === 0) return <p>No products found.</p>

  return (
    <ul>
      {products.map(p => <ProductCard key={p._id} product={p} />)}
    </ul>
  )
}
```

## Summary

```jsx
{condition ? <A /> : <B />}     → either/or
{condition && <A />}            → show or nothing
if (!data) return <Loading />   → early return
{ obj[key] }                    → object lookup
```
