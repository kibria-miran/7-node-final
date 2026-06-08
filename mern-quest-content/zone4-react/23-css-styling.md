# CSS Styling in React

## 1. Regular CSS Files

```css
/* Button.css */
.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.btn-primary { background: #4f46e5; color: white; }
.btn-danger  { background: #dc2626; color: white; }
.btn-sm      { padding: 6px 12px; font-size: 14px; }
```

```jsx
import './Button.css'

function Button({ label, variant = 'primary', size }) {
  return (
    <button className={`btn btn-${variant} ${size ? `btn-${size}` : ''}`}>
      {label}
    </button>
  )
}
```

## 2. CSS Modules (Scoped — Recommended)

```css
/* Button.module.css */
.btn {
  padding: 10px 20px;
  border-radius: 6px;
}
.primary { background: #4f46e5; color: white; }
.danger  { background: #dc2626; color: white; }
```

```jsx
import styles from './Button.module.css'

function Button({ label, variant = 'primary' }) {
  return (
    <button className={`${styles.btn} ${styles[variant]}`}>
      {label}
    </button>
  )
}
// Generates: <button class="Button_btn__x7a2k Button_primary__3kj9l">
// Scoped — no conflicts with other components!
```

## 3. Inline Styles

```jsx
function Alert({ message, type }) {
  const colors = {
    info:    { background: '#dbeafe', color: '#1d4ed8' },
    success: { background: '#dcfce7', color: '#16a34a' },
    error:   { background: '#fee2e2', color: '#dc2626' }
  }

  return (
    <div style={{
      padding: '12px 16px',
      borderRadius: '8px',
      ...colors[type]
    }}>
      {message}
    </div>
  )
}
```

## 4. Dynamic Classes with clsx/classnames

```bash
npm install clsx
```

```jsx
import clsx from 'clsx'

function Button({ variant, size, disabled, active }) {
  return (
    <button
      className={clsx(
        'btn',
        `btn-${variant}`,
        size && `btn-${size}`,
        disabled && 'btn-disabled',
        active && 'btn-active'
      )}
    >
      Click
    </button>
  )
}
```

## 5. Tailwind CSS (Utility-First)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

```jsx
// No separate CSS files — classes directly in JSX
function Card({ title, description }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function Button({ label, variant }) {
  return (
    <button className={clsx(
      'px-4 py-2 rounded-lg font-medium transition',
      variant === 'primary' && 'bg-indigo-600 text-white hover:bg-indigo-700',
      variant === 'danger'  && 'bg-red-600 text-white hover:bg-red-700'
    )}>
      {label}
    </button>
  )
}
```

## 6. CSS Variables (Custom Properties)

```css
/* index.css */
:root {
  --primary:    #4f46e5;
  --secondary:  #7c3aed;
  --background: #ffffff;
  --text:       #1f2937;
  --radius:     8px;
  --shadow:     0 4px 6px rgba(0,0,0,0.1);
}

.dark {
  --background: #0f172a;
  --text:       #f1f5f9;
}
```

```jsx
// Apply dark mode on root
function App() {
  const [dark, setDark] = useState(false)
  return (
    <div className={dark ? 'dark' : ''}>
      <button onClick={() => setDark(d => !d)}>Toggle</button>
    </div>
  )
}
```

## Style Comparison

| Method | Scoped | Dynamic | DX |
|--------|--------|---------|-----|
| CSS file | ❌ | ❌ | Simple |
| CSS Modules | ✅ | Medium | Good |
| Inline styles | ✅ | ✅ | Limited |
| Tailwind | ✅ | ✅ | Fastest |
| styled-components | ✅ | ✅ | Complex |

## Summary

```
CSS file      → global, simple projects
CSS Modules   → scoped, medium projects
Inline styles → dynamic, one-off
Tailwind      → utility-first, most popular now
clsx          → conditional class names
```
