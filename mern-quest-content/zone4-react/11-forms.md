# React Forms

## Controlled Components (Recommended)

State controls input value. React is the "single source of truth."

```jsx
import { useState } from 'react'

function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    //              ↑ spread keeps other fields intact
  }

  function handleSubmit(e) {
    e.preventDefault()
    console.log('Submitted:', form)
    // call API...
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Your name"
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Your email"
      />
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Your message"
      />
      <button type="submit">Send</button>
    </form>
  )
}
```

## Input Types

```jsx
// Text
<input type="text" value={val} onChange={e => setVal(e.target.value)} />

// Checkbox — uses checked not value
<input
  type="checkbox"
  checked={isChecked}
  onChange={e => setIsChecked(e.target.checked)}
/>

// Radio
<input
  type="radio"
  name="size"
  value="small"
  checked={size === 'small'}
  onChange={e => setSize(e.target.value)}
/>

// Select (dropdown)
<select value={selected} onChange={e => setSelected(e.target.value)}>
  <option value="">-- Choose --</option>
  <option value="admin">Admin</option>
  <option value="user">User</option>
</select>

// Multiple select
<select multiple value={selectedArr} onChange={handleMulti}>
  ...
</select>
```

## Form Validation

```jsx
function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  function validate() {
    const errs = {}
    if (!form.email) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Min 6 characters'
    return errs
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    // submit...
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={form.email}
        onChange={e => setForm(p => ({...p, email: e.target.value}))}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <input
        type="password"
        value={form.password}
        onChange={e => setForm(p => ({...p, password: e.target.value}))}
      />
      {errors.password && <p className="error">{errors.password}</p>}

      <button type="submit">Login</button>
    </form>
  )
}
```

## API Submit Pattern

```jsx
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)

async function handleSubmit(e) {
  e.preventDefault()
  setLoading(true)
  setError(null)

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    // success
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}
```

## Summary

```jsx
// Controlled input pattern
const [value, setValue] = useState('')
<input value={value} onChange={e => setValue(e.target.value)} />

// Multi-field form
const [form, setForm] = useState({ name: '', email: '' })
onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

// Always e.preventDefault() in onSubmit
```
