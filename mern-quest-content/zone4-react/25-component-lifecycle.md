# React Component Lifecycle

## Component Lifecycle Phases

```
MOUNT              UPDATE             UNMOUNT
─────────          ──────────         ─────────
Component          Props or           Component
created            state change       removed from DOM
    │                   │                  │
    ▼                   ▼                  ▼
render()           render()           cleanup
DOM update         DOM update
useEffect([])      useEffect([dep])   return fn
```

## Function Component Lifecycle with Hooks

```jsx
function DataComponent({ userId }) {
  const [data, setData] = useState(null)

  // 1. MOUNT — runs once after first render
  useEffect(() => {
    console.log('Component mounted')
    initializeSomething()

    // 3. UNMOUNT — cleanup
    return () => {
      console.log('Component unmounted')
      cleanup()
    }
  }, [])  // empty array = mount only

  // 2. UPDATE — runs when userId changes
  useEffect(() => {
    console.log('userId changed:', userId)
    fetchData(userId).then(setData)
  }, [userId])  // dependency = run on change

  // UPDATE — runs on EVERY render
  useEffect(() => {
    console.log('Component updated')
  })  // no array = every render

  return <div>{data?.name}</div>
}
```

## Lifecycle Diagram

```
Component Created
      │
      ▼
  render JSX
      │
      ▼
  DOM updates
      │
      ▼
useEffect([])  ← Mount effects
      │
      ▼ (later, props/state change)
      │
  re-render
      │
      ▼
  DOM updates
      │
      ▼
  cleanup prev effects
      │
      ▼
useEffect([dep]) ← Update effects
      │
      ▼ (component removed)
      │
  cleanup functions run ← Unmount
```

## Class vs Function Lifecycle

```
Class Method                  Hook Equivalent
────────────────────────      ──────────────────────────────
constructor()                 useState() initial value
render()                      return JSX
componentDidMount()           useEffect(() => {}, [])
componentDidUpdate(prev,prev) useEffect(() => {}, [dep])
componentWillUnmount()        useEffect(() => { return cleanup }, [])
shouldComponentUpdate()       React.memo
getDerivedStateFromProps()    Render-time calculation
```

## Fetch on Mount Pattern

```jsx
function UserProfile({ id }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch on mount AND when id changes
  useEffect(() => {
    let active = true
    setLoading(true)

    fetch(`/api/users/${id}`)
      .then(r => r.json())
      .then(data => {
        if (active) {
          setUser(data)
          setLoading(false)
        }
      })

    // Cleanup: if id changes before fetch completes,
    // don't update state for old request
    return () => { active = false }
  }, [id])

  if (loading) return <p>Loading...</p>
  return <div>{user?.name}</div>
}
```

## Subscription Lifecycle

```jsx
function LiveFeed({ channelId }) {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    // MOUNT: subscribe
    const socket = connectToChannel(channelId)
    socket.on('message', msg => setMessages(prev => [...prev, msg]))

    // UNMOUNT: unsubscribe (prevents memory leaks!)
    return () => socket.disconnect()
  }, [channelId])   // re-subscribe when channel changes

  return <MessageList messages={messages} />
}
```

## Lifecycle Order on Update

```
1. Parent re-renders
2. Child receives new props
3. Child re-renders
4. DOM updates
5. Cleanup of previous effects
6. New effects run
```

## Summary

```
Mount:    useEffect(() => { setup; return cleanup }, [])
Update:   useEffect(() => { run }, [dependency])
Unmount:  return () => { cleanup() }  inside useEffect

Always return cleanup for:
  - Event listeners    → removeEventListener
  - Timers             → clearInterval / clearTimeout
  - Subscriptions      → disconnect / unsubscribe
  - Fetch requests     → abort / cancel
```
