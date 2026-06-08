# Node.js Introduction

## What is Node.js?

Node.js is a **JavaScript runtime** built on Chrome's V8 engine. It lets you run JavaScript *outside* the browser — on your server, terminal, or machine.

```
  Browser                     Node.js
┌─────────────────┐         ┌─────────────────┐
│  JavaScript     │         │  JavaScript     │
│  V8 Engine      │  same → │  V8 Engine      │
│  DOM / Window   │         │  File System    │
│  fetch / alert  │         │  HTTP / OS      │
└─────────────────┘         └─────────────────┘
```

## Why Node.js?

- **Non-blocking I/O** — handles thousands of requests without waiting
- **Same language** — JS on frontend AND backend
- **npm** — largest package ecosystem in the world
- **Fast** — V8 compiles JS to machine code

## How Node.js Works (Event Loop)

```
  Incoming Request
        │
        ▼
┌───────────────┐
│  Event Loop   │ ◄─── Single Thread
└───────┬───────┘
        │
   Is it async?
   ┌────┴────┐
  YES        NO
   │          │
   ▼          ▼
Thread     Execute
Pool       Directly
(libuv)
   │
   ▼
Callback → Event Loop → Response
```

## Blocking vs Non-Blocking

```js
// ❌ Blocking (waits for file before continuing)
const data = fs.readFileSync('file.txt', 'utf8');
console.log(data);
console.log('This waits...');

// ✅ Non-Blocking (continues immediately)
fs.readFile('file.txt', 'utf8', (err, data) => {
  console.log(data);
});
console.log('This runs immediately!');
```

## Your First Node.js Program

```js
// hello.js
console.log('Hello from Node.js!');
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
```

```bash
node hello.js
# Hello from Node.js!
# Node version: v18.x.x
# Platform: linux
```

## Key Global Objects

| Object | Description |
|--------|-------------|
| `process` | Info about current Node process |
| `__dirname` | Directory of current file |
| `__filename` | Full path of current file |
| `console` | Logging to terminal |
| `setTimeout` | Async timer |

```js
console.log(__dirname);   // /home/user/myproject
console.log(__filename);  // /home/user/myproject/hello.js
console.log(process.env.PATH); // environment variables
```

## Node.js vs Browser JS

| Feature | Browser | Node.js |
|---------|---------|---------|
| DOM | ✅ | ❌ |
| `window` | ✅ | ❌ |
| File System | ❌ | ✅ |
| HTTP Server | ❌ | ✅ |
| `process` | ❌ | ✅ |

## Summary

```
Node.js = V8 Engine + File System + Networking + OS Access
```

> Node.js is not a language — it's an **environment** to run JavaScript on the server.
