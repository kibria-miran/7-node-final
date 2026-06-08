# React Getting Started

## Setup with Vite (Recommended)

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
# → http://localhost:5173
```

## Entry Point

```jsx
// main.jsx — mounts React app into HTML
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

```html
<!-- index.html -->
<body>
  <div id="root"></div>   <!-- React mounts here -->
  <script type="module" src="/src/main.jsx"></script>
</body>
```

## Your First Component

```jsx
// src/App.jsx
import './App.css'

function App() {
  const name = "MERN Developer"
  const year = new Date().getFullYear()

  return (
    <div className="app">
      <h1>Hello, {name}!</h1>
      <p>Year: {year}</p>
      <button onClick={() => alert('Clicked!')}>
        Click me
      </button>
    </div>
  )
}

export default App
```

## File Naming Conventions

```
Component files → PascalCase.jsx
  UserCard.jsx
  NavBar.jsx
  ProductList.jsx

Utility files → camelCase.js
  formatDate.js
  apiService.js
```

## JSX Rules

```jsx
// 1. Return ONE root element (or Fragment)
return (
  <div>            // ← single root
    <h1>Title</h1>
    <p>Text</p>
  </div>
)

// Or use Fragment (no extra div)
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
)

// 2. className instead of class
<div className="container">

// 3. Self-close empty tags
<img src="..." alt="..." />
<input type="text" />
<br />

// 4. JavaScript in curly braces
<p>{2 + 2}</p>
<p>{user.name}</p>
<p>{isLoggedIn ? 'Welcome' : 'Please login'}</p>
```

## Import / Export

```jsx
// Named export
export function Button() { ... }
import { Button } from './Button'

// Default export
export default function App() { ... }
import App from './App'

// Import CSS
import './App.css'

// Import image
import logo from './assets/logo.png'
<img src={logo} alt="Logo" />
```

## npm Scripts

```bash
npm run dev      # start dev server (hot reload)
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Summary

```
Vite setup:
  npm create vite@latest app -- --template react
  npm install && npm run dev

JSX: HTML-like syntax in JS
  className not class
  {expression} for JS values
  Self-close: <Input />
  One root element or <>...</>
```
