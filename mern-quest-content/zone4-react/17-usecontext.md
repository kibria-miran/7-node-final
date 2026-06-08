# useContext

## What is Context?

Context solves **prop drilling** — sharing data across the component tree without passing props at every level.

```
Without context:               With context:
App (has user)                 App (has user)
 └── Layout                     └── Layout
       └── Sidebar                    └── Sidebar ← gets user directly
             └── UserMenu ← needs user
```

## Create & Provide Context

```jsx
// context/AuthContext.jsx
import { createContext, useContext, useState } from 'react'

// 1. Create context
const AuthContext = createContext(null)

// 2. Create provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  function login(userData) {
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// 3. Custom hook for convenience
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be inside AuthProvider')
  return context
}
```

## Wrap App with Provider

```jsx
// main.jsx
import { AuthProvider } from './context/AuthContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>
)
```

## Consume Context Anywhere

```jsx
// Any component — no prop drilling!
import { useAuth } from '../context/AuthContext'

function NavBar() {
  const { user, logout } = useAuth()

  return (
    <nav>
      {user
        ? <>
            <span>Hi, {user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        : <Link to="/login">Login</Link>
      }
    </nav>
  )
}

function Dashboard() {
  const { user } = useAuth()
  return <h1>Welcome, {user?.name}!</h1>
}
```

## Theme Context Example

```jsx
// context/ThemeContext.jsx
const ThemeContext = createContext('light')

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggle = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <div className={`app ${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
```

```jsx
function ThemeButton() {
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}
```

## Multiple Contexts

```jsx
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>
</AuthProvider>
```

## Context vs Props vs State

```
useState  → local to one component
props     → parent → direct child only
context   → any component in the tree

Use context for:
  ✅ Auth state
  ✅ Theme (dark/light)
  ✅ Language/locale
  ✅ Shopping cart

Don't use for:
  ❌ Frequently updating data (causes re-renders)
  ❌ Data that belongs to one component
```

## Summary

```jsx
createContext(defaultValue)       → create context
<Context.Provider value={data}>  → provide value
useContext(Context)               → consume value

Best practice:
  - Create custom hook (useAuth, useTheme)
  - Throw error if used outside provider
```
