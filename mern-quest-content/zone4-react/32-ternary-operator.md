# Ternary Operator in React

## Basic Syntax

```jsx
condition ? valueIfTrue : valueIfFalse
```

## In JSX

```jsx
// Show different content
{isLoggedIn
  ? <Dashboard />
  : <LoginPage />
}

// Inline text
<h1>Hello, {isLoggedIn ? user.name : 'Guest'}!</h1>

// Dynamic className
<button className={isActive ? 'btn-active' : 'btn-inactive'}>
  Click
</button>

// Dynamic style
<div style={{ color: hasError ? 'red' : 'green' }}>
  Status
</div>
```

## Real Patterns

```jsx
// Loading state
{loading
  ? <Spinner />
  : <UserList users={users} />
}

// Error state
{error
  ? <ErrorMessage message={error} />
  : <Content data={data} />
}

// Auth guard
{user
  ? <AdminPanel />
  : <AccessDenied />
}

// Count badge
<span>{count > 0 ? count : 'No'} items</span>

// Button label
<button>{isSaving ? 'Saving...' : 'Save'}</button>
<button disabled={isSaving}>
  {isSaving ? 'Saving...' : 'Save'}
</button>
```

## Ternary vs && (When to Use Each)

```jsx
// Use && when you want "show or nothing"
{user && <Avatar src={user.avatar} />}

// Use ternary when you want "show A or show B"
{user ? <Avatar src={user.avatar} /> : <DefaultAvatar />}

// ⚠️ 0 bug with &&
{count && <Badge>{count}</Badge>}
// If count is 0: renders "0" (not nothing!)

// ✅ Fix:
{count > 0 && <Badge>{count}</Badge>}
{Boolean(count) && <Badge>{count}</Badge>}
```

## Nested Ternary (Use Sparingly)

```jsx
// ❌ Hard to read
{loading ? <Spinner /> : error ? <Error /> : <Content />}

// ✅ Better — multi-line
{loading
  ? <Spinner />
  : error
    ? <Error message={error} />
    : <Content data={data} />
}

// ✅ Even better — early return pattern
function View({ loading, error, data }) {
  if (loading) return <Spinner />
  if (error)   return <Error message={error} />
  return <Content data={data} />
}
```

## Status Badges

```jsx
function StatusBadge({ status }) {
  const config = {
    active:   { label: 'Active',   className: 'badge-green' },
    pending:  { label: 'Pending',  className: 'badge-yellow' },
    inactive: { label: 'Inactive', className: 'badge-gray' },
    banned:   { label: 'Banned',   className: 'badge-red' }
  }

  // Object lookup instead of nested ternary
  const { label, className } = config[status] || config.inactive

  return <span className={`badge ${className}`}>{label}</span>
}
```

## Summary

```jsx
// Basic
condition ? <A /> : <B />
condition ? 'Yes' : 'No'

// In attributes
className={isActive ? 'active' : 'inactive'}
disabled={isLoading}

// Chained (use early returns instead)
a ? x : b ? y : z   → prefer if statements

// && vs ternary
{condition && <A />}          → show or nothing
{condition ? <A /> : <B />}   → show A or B
```
