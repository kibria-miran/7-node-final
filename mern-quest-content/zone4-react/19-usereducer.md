# useReducer

## What is useReducer?

Like `useState` but for **complex state logic** with multiple sub-values or complex transitions.

```
useState:   setCount(count + 1)
useReducer: dispatch({ type: 'INCREMENT' })
                │
                ▼
            reducer(state, action) → new state
```

## Basic Syntax

```jsx
const [state, dispatch] = useReducer(reducer, initialState)

function reducer(state, action) {
  switch (action.type) {
    case 'ACTION_NAME':
      return { ...state, /* new state */ }
    default:
      return state
  }
}
```

## Counter Example

```jsx
import { useReducer } from 'react'

const initialState = { count: 0 }

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    case 'RESET':
      return initialState
    case 'SET':
      return { count: action.payload }
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <button onClick={() => dispatch({ type: 'SET', payload: 10 })}>Set 10</button>
    </div>
  )
}
```

## Todo App with useReducer

```jsx
const initialState = { todos: [], filter: 'all' }

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, {
          id: Date.now(),
          text: action.payload,
          done: false
        }]
      }
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(t =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        )
      }
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(t => t.id !== action.payload)
      }
    case 'SET_FILTER':
      return { ...state, filter: action.payload }
    default:
      return state
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(reducer, initialState)

  const filtered = state.todos.filter(t => {
    if (state.filter === 'active') return !t.done
    if (state.filter === 'done')   return t.done
    return true
  })

  return (
    <div>
      <input
        onKeyDown={e => {
          if (e.key === 'Enter' && e.target.value) {
            dispatch({ type: 'ADD_TODO', payload: e.target.value })
            e.target.value = ''
          }
        }}
        placeholder="Add todo..."
      />
      <div>
        {['all','active','done'].map(f => (
          <button key={f} onClick={() => dispatch({ type: 'SET_FILTER', payload: f })}>
            {f}
          </button>
        ))}
      </div>
      {filtered.map(todo => (
        <div key={todo.id}>
          <span
            style={{ textDecoration: todo.done ? 'line-through' : 'none' }}
            onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
          >
            {todo.text}
          </span>
          <button onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}>
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}
```

## useState vs useReducer

```
useState:
  ✅ Simple values
  ✅ Independent state variables
  ✅ Quick updates

useReducer:
  ✅ Related state fields (object)
  ✅ Complex transitions (many actions)
  ✅ Next state depends on previous
  ✅ State logic you want to test separately
```

## Summary

```jsx
const [state, dispatch] = useReducer(reducer, initialState)

function reducer(state, action) {
  switch (action.type) {
    case 'ACTION': return { ...state, field: newValue }
    default:       return state
  }
}

dispatch({ type: 'ACTION', payload: data })

Rules:
  Always return NEW object (don't mutate)
  Use payload for data passed with action
```
