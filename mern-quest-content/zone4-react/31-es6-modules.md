# ES6 Modules in React

## Export Types

```jsx
// Named export — can have multiple per file
export function add(a, b) { return a + b }
export const PI = 3.14159
export class User { ... }

// Default export — one per file
export default function App() { return <div>App</div> }

// Both in one file
export const API_URL = 'https://api.example.com'
export default function App() { ... }
```

## Import Types

```jsx
// Default import (name you choose)
import App from './App'
import MyApp from './App'   // same thing, different name

// Named import (must match export name)
import { add, PI } from './math'

// Rename named import
import { add as sum } from './math'

// Import all as namespace
import * as Math from './math'
Math.add(1, 2)
Math.PI

// Default + named in one import
import App, { API_URL } from './App'
```

## React Project Module Patterns

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.jsx       ← component
│   │   ├── Button.module.css
│   │   └── index.js         ← re-export (barrel)
│   └── index.js             ← barrel file
├── hooks/
│   ├── useFetch.js
│   ├── useAuth.js
│   └── index.js             ← barrel file
├── utils/
│   ├── api.js
│   ├── helpers.js
│   └── index.js
└── context/
    └── AuthContext.jsx
```

## Barrel Files (index.js)

```js
// components/index.js — re-export everything
export { default as Button }   from './Button/Button'
export { default as Input }    from './Input/Input'
export { default as Modal }    from './Modal/Modal'
export { default as Spinner }  from './Spinner/Spinner'
```

```jsx
// Without barrel — many imports
import Button  from '../components/Button/Button'
import Input   from '../components/Input/Input'
import Modal   from '../components/Modal/Modal'

// With barrel — clean single import
import { Button, Input, Modal } from '../components'
```

## Dynamic Imports (Lazy Loading)

```jsx
import { lazy, Suspense } from 'react'

// Only loads when component is rendered
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Admin     = lazy(() => import('./pages/Admin'))

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin"     element={<Admin />} />
      </Routes>
    </Suspense>
  )
}
// Dashboard.js only downloads when user visits /dashboard ✅
```

## Module Aliases (Vite)

```js
// vite.config.js
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks':      path.resolve(__dirname, './src/hooks'),
    }
  }
})
```

```jsx
// With alias — clean imports anywhere in project
import { Button } from '@components'
import { useFetch } from '@hooks'
import { formatDate } from '@/utils/helpers'

// Without alias — relative paths get messy
import { Button } from '../../../components'
```

## Summary

```jsx
// Export
export function fn() {}           → named
export default function Comp() {} → default

// Import
import Comp from './Comp'          → default
import { fn } from './utils'       → named
import { fn as alias } from './x'  → renamed
import * as All from './math'      → namespace

// Patterns
Barrel files (index.js)  → cleaner imports
lazy() + Suspense         → code splitting
Path aliases (@/)         → no relative path mess
```
