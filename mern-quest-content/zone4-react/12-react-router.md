# React Router

## Install

```bash
npm install react-router-dom
```

## Basic Setup

```jsx
// main.jsx
import { BrowserRouter } from 'react-router-dom'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

```jsx
// App.jsx
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Users from './pages/Users'
import UserDetail from './pages/UserDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/about"     element={<About />} />
        <Route path="/users"     element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*"          element={<NotFound />} />
      </Routes>
    </>
  )
}
```

## Navigation

```jsx
import { Link, NavLink } from 'react-router-dom'

// Link — basic navigation
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to={`/users/${user.id}`}>View Profile</Link>

// NavLink — adds "active" class when route matches
<NavLink
  to="/dashboard"
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  Dashboard
</NavLink>
```

## URL Params

```jsx
import { useParams } from 'react-router-dom'

// Route: /users/:id
function UserDetail() {
  const { id } = useParams()

  // Fetch user with this id
  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then(r => r.json())
      .then(setUser)
  }, [id])

  return <div>{user?.name}</div>
}
```

## Query Strings

```jsx
import { useSearchParams } from 'react-router-dom'

// URL: /products?category=shoes&page=2
function Products() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category')
  const page = searchParams.get('page') || 1

  function handleFilter(cat) {
    setSearchParams({ category: cat, page: 1 })
  }

  return (
    <div>
      <p>Category: {category}</p>
      <button onClick={() => handleFilter('shoes')}>Shoes</button>
    </div>
  )
}
```

## Programmatic Navigation

```jsx
import { useNavigate } from 'react-router-dom'

function LoginForm() {
  const navigate = useNavigate()

  async function handleLogin() {
    // ... login logic
    navigate('/dashboard')          // go to dashboard
    navigate(-1)                    // go back
    navigate('/login', { replace: true })  // replace history entry
  }
}
```

## Nested Routes + Layout

```jsx
// Layout component with <Outlet />
function DashboardLayout() {
  return (
    <div>
      <Sidebar />
      <main>
        <Outlet />  {/* child route renders here */}
      </main>
    </div>
  )
}

// Routes
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index      element={<DashboardHome />} />    {/* /dashboard */}
  <Route path="profile" element={<Profile />} />      {/* /dashboard/profile */}
  <Route path="settings" element={<Settings />} />    {/* /dashboard/settings */}
</Route>
```

## Protected Routes

```jsx
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Usage
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

## Summary

```jsx
<BrowserRouter>     → wrap app
<Routes><Route />   → define routes
<Link to="/">       → navigate (no page reload)
useParams()         → /users/:id → { id }
useNavigate()       → navigate('/path') programmatically
useSearchParams()   → ?key=value
<Outlet />          → nested route render point
```
