# React Introduction

## What is React?

React is a **JavaScript library** for building user interfaces. Made by Facebook/Meta.

```
Traditional JS                React
──────────────────            ──────────────────────
Manually update DOM           Declare what UI looks like
Imperative                    Declarative
Hard to manage state          Component-based state
Spaghetti event listeners     Data flows one way

document.getElementById('btn')  →  <Button onClick={fn} />
.addEventListener('click', fn)
```

## Key Concepts

```
Component  → reusable piece of UI (function that returns JSX)
JSX        → HTML-like syntax in JavaScript
Props      → data passed INTO a component
State      → data that lives INSIDE a component
Virtual DOM→ React's copy of the real DOM (fast updates)
```

## How React Updates the DOM

```
1. State changes
       │
       ▼
2. React re-renders component (returns new JSX)
       │
       ▼
3. React diffs old vs new Virtual DOM
       │
       ▼
4. Only changed parts update in real DOM ← fast!
```

## Why React?

- **Component reuse** — build once, use everywhere
- **Ecosystem** — huge community + libraries
- **Performance** — Virtual DOM diffing
- **React Native** — mobile apps with same knowledge
- **Most in-demand** — top frontend job skill

## React vs Vue vs Angular

| Feature | React | Vue | Angular |
|---------|-------|-----|---------|
| Type | Library | Framework | Full Framework |
| Learning | Medium | Easy | Hard |
| Size | Small | Small | Large |
| Jobs | Most | Some | Enterprise |

## Create React App

```bash
# Modern way (Vite — fast)
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

# CRA (older, slower)
npx create-react-app my-app
cd my-app
npm start
```

## Project Structure (Vite)

```
my-app/
├── src/
│   ├── main.jsx        ← entry point
│   ├── App.jsx         ← root component
│   ├── components/     ← your components
│   └── assets/
├── public/
├── index.html
└── package.json
```

## First React Component

```jsx
// App.jsx
function App() {
  return (
    <div>
      <h1>Hello, React! 🚀</h1>
      <p>Welcome to MERN Quest</p>
    </div>
  );
}

export default App;
```

## Summary

```
React = UI library using components + JSX
Component = function that returns JSX
Virtual DOM = fast DOM updates
npm create vite@latest my-app -- --template react
```
