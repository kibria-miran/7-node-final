# MERN Quest — Learning Material

---

## Module: Node.js

### Node.js Introduction

#### 🤔 What Even Is a "Runtime"?

Before we talk about Node.js, let's understand the *problem it solves*.

You know how JavaScript runs in a web browser (Chrome, Firefox, etc)?  
Well — what if you wanted JavaScript to run **outside** the browser, like on a server?

That's what a **runtime** is: an environment where code can actually execute.

```js
┌─────────────────────────────────────────────────────────┐
│                 THE PROBLEM                             │
│                                                         │
│  JavaScript was invented for browsers only.             │
│                                                         │
│   Browser                                               │
│   ┌───────────────────────────┐                         │
│   │  Chrome, Firefox, Safari  │                         │
│   │  ─────────────────────    │                         │
│   │  JavaScript runs here ✅  │                         │
│   └───────────────────────────┘                         │
│                                                         │
│   Server / Computer                                     │
│   ┌───────────────────────────┐                         │
│   │  Linux, Windows, Mac      │                         │
│   │  ─────────────────────    │                         │
│   │  JavaScript runs here ❌  │                         │
│   │  (before Node.js existed) │                         │
│   └───────────────────────────┘                         │
└─────────────────────────────────────────────────────────┘
```

**Node.js fixed this.** It took the JavaScript engine from Chrome and made it run *anywhere*.

#### 🏗️ What Is Node.js?

Node.js is a **JavaScript runtime** built on Chrome's V8 engine.  
It lets you run JavaScript *outside* the browser — on your server, terminal, or machine.

```js
┌──────────────────────────────────────────────────────────────┐
│                  BEFORE vs AFTER Node.js                     │
│                                                              │
│     Browser                      Node.js                     │
│  ┌─────────────────┐          ┌─────────────────┐           │
│  │  JavaScript     │          │  JavaScript     │           │
│  │  V8 Engine      │  same ──►│  V8 Engine      │           │
│  │  DOM / Window   │  engine  │  File System    │           │
│  │  fetch / alert  │          │  HTTP / OS      │           │
│  └─────────────────┘          └─────────────────┘           │
│                                                              │
│  Can only run in        Can run ANYWHERE:                    │
│  a browser              servers, terminals, Raspberry Pi     │
└──────────────────────────────────────────────────────────────┘
```

**🧠 Real World Analogy**

Think of JavaScript as **a person who only knows how to drive cars** (browsers).  
Node.js is like giving that same person a **truck, motorcycle, and airplane license** — same person, way more places to go.

#### 🌐 The Big Picture: Why Node.js Matters for MERN

MERN stands for **MongoDB + Express + React + Node.js**.

Node.js is the **foundation** that everything else runs on:

```js
┌──────────────────────────────────────────────────────────────┐
│                   THE MERN STACK BUILDING                    │
│                                                              │
│         ┌─────────────────────────────────┐                  │
│  🎨     │           REACT                 │  ← 4th floor     │
│         │    (what users see)             │    User Interface │
│         └─────────────────────────────────┘                  │
│                           │                                  │
│         ┌─────────────────────────────────┐                  │
│  🛤️     │           EXPRESS               │  ← 3rd floor     │
│         │    (the road between UI & DB)   │    Web Framework  │
│         └─────────────────────────────────┘                  │
│                           │                                  │
│         ┌─────────────────────────────────┐                  │
│  🗄️     │           MONGODB               │  ← 2nd floor     │
│         │    (where data is stored)       │    Database       │
│         └─────────────────────────────────┘                  │
│                           │                                  │
│         ┌─────────────────────────────────┐                  │
│  ⚙️     │           NODE.JS               │  ← FOUNDATION    │
│         │    (the engine running it all)  │    Runtime        │
│         └─────────────────────────────────┘                  │
└──────────────────────────────────────────────────────────────┘
```

#### ⚡ Why Is Node.js So Fast? The Event Loop

This is Node's secret weapon. Most servers **block** — they wait for one thing to finish before starting the next. Node.js **never waits**.

**🍕 Pizza Shop Analogy**

```js
┌──────────────────────────────────────────────────────────────┐
│                  BLOCKING vs NON-BLOCKING                    │
│                                                              │
│  Old way (blocking — like 1 cashier):                        │
│  Customer 1: "I'll have a pizza"                             │
│  Cashier: [waits 20 min for pizza] ⏳                        │
│  Customer 2: [standing in line, getting angry] 😤            │
│  Customer 3: [standing in line, getting angry] 😤            │
│                                                              │
│  Node.js way (non-blocking — smart cashier):                 │
│  Customer 1: "I'll have a pizza"                             │
│  Cashier: "Ticket #1! Next please!" 🎟️                       │
│  Customer 2: "I'll have pasta"                               │
│  Cashier: "Ticket #2! Next please!" 🎟️                       │
│  Customer 3: "I'll have salad"                               │
│  Cashier: "Ticket #3! Next please!" 🎟️                       │
│                                                              │
│  [Pizza ready] → calls "Ticket #1!"                         │
│  [Pasta ready] → calls "Ticket #2!"                         │
│  [Salad ready] → calls "Ticket #3!"                         │
└──────────────────────────────────────────────────────────────┘
```

**🔄 The Event Loop (Technical View)**

```js
NEW REQUESTS
                         │
                         ▼
              ┌─────────────────────┐
              │     EVENT LOOP      │ ◄──── Single Thread
              │  (one smart worker) │       (but super fast)
              └──────────┬──────────┘
                         │
              ┌──────────▼──────────┐
              │   Is it async?      │
              └──────────┬──────────┘
                         │
              ┌──────────┴──────────┐
              │                     │
             YES                    NO
              │                     │
              ▼                     ▼
    ┌─────────────────┐    ┌─────────────────┐
    │   Thread Pool   │    │  Execute Now    │
    │   (libuv)       │    │  ✅ Done        │
    │   - File I/O    │    └─────────────────┘
    │   - Network     │
    │   - Database    │
    └────────┬────────┘
             │
             │  (when done)
             ▼
    ┌─────────────────┐
    │    Callback     │──► Back to Event Loop ──► Response
    │    Queue        │
    └─────────────────┘
```

**💡 Code Example: Feel the Difference**

```js
// ❌ BLOCKING — Like a cashier who waits for your pizza
const data = fs.readFileSync('bigfile.txt', 'utf8');
console.log(data);
console.log('This WAITS until file is read...');
// Nothing else can happen while file is reading!

// ✅ NON-BLOCKING — Like a cashier with a ticket system
fs.readFile('bigfile.txt', 'utf8', (err, data) => {
  console.log(data);  // runs WHEN file is ready
});
console.log('This runs IMMEDIATELY!');
// Server can handle other requests while file reads!
```

**Output of non-blocking:**

```js
This runs IMMEDIATELY!      ← appears first
[...file contents here...]  ← appears later when ready
```

```js
┌────────────────────────────────────────────────────────────┐
│              SAME LANGUAGE, DIFFERENT POWERS               │
│                                                            │
│  Feature          Browser JS         Node.js              │
│  ─────────────────────────────────────────────────────     │
│  DOM (HTML tree)      ✅                  ❌              │
│  window object        ✅                  ❌              │
│  alert() / confirm()  ✅                  ❌              │
│  document.getElementById ✅               ❌              │
│                                                            │
│  Read/Write Files     ❌                  ✅              │
│  Create HTTP Server   ❌                  ✅              │
│  Access OS Info       ❌                  ✅              │
│  Connect to Database  ❌                  ✅              │
│  process object       ❌                  ✅              │
│  __dirname / __filename ❌                ✅              │
│                                                            │
│  V8 Engine            ✅                  ✅              │
│  console.log()        ✅                  ✅              │
│  setTimeout/setInterval ✅                ✅              │
│  Promises / async     ✅                  ✅              │
│  JSON.parse/stringify ✅                  ✅              │
└────────────────────────────────────────────────────────────┘
```

#### 🔑 Key Global Objects in Node.js

These are built-in tools you can use without importing anything:

```js
// Tell you WHERE your file lives
console.log(__dirname);   // /home/user/myproject
console.log(__filename);  // /home/user/myproject/hello.js

// The current running program
console.log(process.version);     // v18.x.x  (Node.js version)
console.log(process.platform);    // linux / win32 / darwin
console.log(process.env.NODE_ENV); // development / production

// Stop the program (like ctrl+C)
process.exit(0);  // 0 = success, 1 = error
```

```js
┌────────────────────────────────────────────────────────────┐
│                  NODE.JS GLOBAL OBJECTS                    │
│                                                            │
│   process                                                  │
│   ┌──────────────────────────────────────────┐            │
│   │  .version    → what Node.js version?     │            │
│   │  .platform   → linux / windows / mac?    │            │
│   │  .env        → environment variables     │            │
│   │  .argv       → command line arguments    │            │
│   │  .exit()     → stop the program          │            │
│   └──────────────────────────────────────────┘            │
│                                                            │
│   __dirname  → folder where this .js file lives           │
│   __filename → full path including the filename           │
│   console    → log things to terminal                     │
│   setTimeout → wait then do something                     │
└────────────────────────────────────────────────────────────┘
```

```js
// hello.js
console.log('Hello from Node.js!');
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
console.log('This file is at:', __filename);
```

Run it:

```js
node hello.js
# Hello from Node.js!
# Node version: v18.x.x
# Platform: linux
# This file is at: /home/user/hello.js
```

```js
┌──────────────────────────────────────────────────────────────┐
│                                                              │
│   Node.js = V8 Engine + File System + Networking + OS       │
│                                                              │
│   It is NOT a language — it's an ENVIRONMENT to run JS.     │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

#### 📝 Summary

| Concept | What it means |
|---------|---------------|
| **Node.js** | Run JavaScript outside the browser |
| **V8 Engine** | Chrome's JS engine — the core of Node.js |
| **Event Loop** | How Node handles thousands of requests without blocking |
| **Non-blocking** | Don't wait — do other things while tasks run in background |
| **Runtime** | An environment that can actually execute code |

> 🎯 **Next Level:** Node.js Get Started — install Node and run your first real file!

**⚡ Try It**

Print "Hello from Node.js!" to the console

```js
// Use console.log() to print a greeting
```

**Hints:**
- console.log() works the same as in the browser

**⚔️ Challenge**

Print your name and the current year on two separate lines.

```js
// Print two lines
```

**Hints:**
- Use two console.log() calls
- new Date().getFullYear() gives the current year

### Node.js Get Started

#### 🖥️ Step 1: Install Node.js

Think of installing Node.js like installing an app on your phone — you only do it once, then it's ready forever.

```js
┌──────────────────────────────────────────────────────────────┐
│               HOW TO INSTALL NODE.JS                         │
│                                                              │
│  Option A: Direct Download (easiest for beginners)          │
│  ┌────────────────────────────────────────────────┐          │
│  │  Go to → nodejs.org                           │          │
│  │  Click "LTS" (Long Term Support)              │          │
│  │  Run the installer → Next → Next → Finish ✅  │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Option B: NVM — Node Version Manager (recommended)         │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like a TV remote for Node.js versions        │          │
│  │  Lets you switch between v16, v18, v20         │          │
│  │  Useful when different projects need          │          │
│  │  different Node.js versions                   │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

**Install with NVM (Linux / Mac / WSL):**

```js
# Download and install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart your terminal, then:
nvm install 18       # install Node.js version 18
nvm use 18           # use version 18
```

**✅ Verify It Works**

```js
node --version   # should print: v18.x.x
npm --version    # should print: 9.x.x
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  WHAT YOU JUST INSTALLED                     │
│                                                              │
│   node        → the engine that runs JS files               │
│   npm         → Node Package Manager (install libraries)    │
│   npx         → run packages without installing them        │
│                                                              │
│   Think of npm like the App Store for code.                 │
│   There are 2+ million packages you can download!           │
└──────────────────────────────────────────────────────────────┘
```

#### 🎮 The Node.js REPL: JavaScript Playground

REPL stands for **Read-Eval-Print Loop**. It's like a calculator for JavaScript — type something, press Enter, see the result instantly.

```js
┌──────────────────────────────────────────────────────────────┐
│                     NODE.JS REPL                             │
│                                                              │
│  Your Terminal                                               │
│  ┌────────────────────────────────────────────────────┐      │
│  │  $ node                     ← open the REPL        │      │
│  │  Welcome to Node.js v18     ← Node greets you      │      │
│  │  > █                        ← you type here        │      │
│  │                                                    │      │
│  │  > 2 + 2                                           │      │
│  │  4                          ← instant answer       │      │
│  │                                                    │      │
│  │  > 'hello'.toUpperCase()                           │      │
│  │  'HELLO'                                           │      │
│  │                                                    │      │
│  │  > [1,2,3].map(x => x * 2)                        │      │
│  │  [2, 4, 6]                                         │      │
│  │                                                    │      │
│  │  > .exit                    ← quit REPL            │      │
│  │  $                                                 │      │
│  └────────────────────────────────────────────────────┘      │
└──────────────────────────────────────────────────────────────┘
```

> 💡 **Beginner Tip:** Use the REPL to test small bits of code before putting them in your file. It's like a scratch paper.

#### 📁 Setting Up Your First Project

Every Node.js project lives in its own folder. Think of a folder as a lunchbox — it holds everything that project needs.

```js
┌──────────────────────────────────────────────────────────────┐
│              PROJECT SETUP — STEP BY STEP                    │
│                                                              │
│  Step 1: Create a folder                                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  mkdir my-project                              │          │
│  │  cd my-project                                 │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Step 2: Initialize the project (create package.json)        │
│  ┌────────────────────────────────────────────────┐          │
│  │  npm init -y                                   │          │
│  │  # -y means "yes to all defaults"              │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Step 3: Create your entry file                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  touch index.js   (Mac/Linux)                  │          │
│  │  echo. > index.js (Windows)                    │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Step 4: Run it                                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  node index.js                                 │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 📋 Understanding package.json

This file is your project's **ID card**. Every project has one.

```js
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "My first Node.js app",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {},
  "devDependencies": {}
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│               WHAT EACH FIELD MEANS                          │
│                                                              │
│  "name"         → your project's name (no spaces)           │
│  "version"      → what version is this? (start at 1.0.0)   │
│  "main"         → which file runs first?                    │
│  "scripts"      → shortcuts for commands                    │
│  "dependencies" → libraries your app NEEDS to run           │
│  "devDependencies" → libraries only for development         │
│                                                              │
│  "scripts" example:                                          │
│  ┌──────────────────────────────────────────┐                │
│  │  "start": "node index.js"               │                │
│  │                                         │                │
│  │  Instead of typing: node index.js       │                │
│  │  You type:          npm start           │                │
│  │                                         │                │
│  │  Saves keystrokes, more consistent ✅   │                │
│  └──────────────────────────────────────────┘                │
└──────────────────────────────────────────────────────────────┘
```

#### 🔄 Nodemon: Auto-Restart on Save

Without nodemon, every time you change your code you must stop Node and start it again.  
Nodemon watches your files and **restarts automatically** when you save.

```js
┌──────────────────────────────────────────────────────────────┐
│               WITHOUT vs WITH NODEMON                        │
│                                                              │
│  Without Nodemon:                                            │
│  ┌──────────────────────────────────────┐                    │
│  │  You edit code                       │                    │
│  │       │                              │                    │
│  │       ▼                              │                    │
│  │  Ctrl+C  (stop server)               │                    │
│  │       │                              │                    │
│  │       ▼                              │                    │
│  │  node index.js  (start again)        │                    │
│  │       │                              │                    │
│  │       ▼                              │                    │
│  │  Test your change                    │                    │
│  │  Repeat 100x per day 😩             │                    │
│  └──────────────────────────────────────┘                    │
│                                                              │
│  With Nodemon:                                               │
│  ┌──────────────────────────────────────┐                    │
│  │  You edit code → press Save          │                    │
│  │       │                              │                    │
│  │       ▼                              │                    │
│  │  Nodemon detects the change          │                    │
│  │       │                              │                    │
│  │       ▼                              │                    │
│  │  Restarts server automatically ✅    │                    │
│  │  Test your change immediately        │                    │
│  └──────────────────────────────────────┘                    │
└──────────────────────────────────────────────────────────────┘
```

```js
# Install globally (once, ever)
npm install -g nodemon

# Use it instead of "node"
nodemon index.js
# [nodemon] watching: *.*
# [nodemon] restarting due to changes...
# [nodemon] clean exit
```

```js
my-project/
│
├── index.js          ← Entry point (where app starts)
│
├── package.json      ← Project ID card (npm init creates this)
│
├── package-lock.json ← Exact versions locked (auto-generated)
│
├── node_modules/     ← All installed packages (never edit this!)
│   └── express/
│   └── mongoose/
│   └── ...
│
└── .gitignore        ← Tell Git what NOT to save
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  ⚠️  IMPORTANT RULES                         │
│                                                              │
│  node_modules/ folder:                                       │
│  ┌────────────────────────────────────────────────┐          │
│  │  NEVER push this to GitHub!                   │          │
│  │  It can be 100MB+ and has thousands of files  │          │
│  │  Anyone can recreate it by running:           │          │
│  │      npm install                              │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  .gitignore file should contain:                             │
│  ┌────────────────────────────────────────────────┐          │
│  │  node_modules/                                │          │
│  │  .env                                         │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 📥 Command Line Arguments

You can pass information to your Node.js program when you run it:

```js
// greet.js
const name = process.argv[2];    // 3rd argument (0=node, 1=filename)
const greeting = process.argv[3] || 'Hello'; // optional, default 'Hello'

console.log(`${greeting}, ${name}!`);
```

```js
node greet.js Kibria Hello
# Hello, Kibria!

node greet.js Ahmed "Assalamu Alaikum"
# Assalamu Alaikum, Ahmed!
```

```js
┌──────────────────────────────────────────────────────────────┐
│               PROCESS.ARGV BREAKDOWN                         │
│                                                              │
│  Command:  node greet.js Kibria Hello                        │
│                                                              │
│  process.argv is an array:                                   │
│  ┌────────────────────────────────────────────────┐          │
│  │  Index 0 → 'node'       (always)              │          │
│  │  Index 1 → 'greet.js'   (your filename)       │          │
│  │  Index 2 → 'Kibria'     ← YOUR FIRST ARG      │          │
│  │  Index 3 → 'Hello'      ← YOUR SECOND ARG     │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  So process.argv[2] is always your first real argument       │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  THE QUICK-START RECIPE                      │
│                                                              │
│  1. mkdir my-project && cd my-project                        │
│  2. npm init -y              ← creates package.json          │
│  3. touch index.js           ← create entry file            │
│  4. npm install nodemon -g   ← auto-restart on save         │
│  5. Write code in index.js                                   │
│  6. nodemon index.js         ← run with auto-restart        │
│                                                              │
│  Test quickly in REPL:                                       │
│  node  →  > yourCode  →  .exit                              │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** Node.js Modules — split your code into organized files!

**⚡ Try It**

Run this HTTP server and see "Hello World!" in the output

```js
const http = require('http');

http.createServer(function(req, res) {
  res.write('Hello World!');
  res.end();
}).listen(8080);

console.log('Server running');
```

**Hints:**
- The server emits a console.log — that's the output we check
- res.write() sets the response body

**⚔️ Challenge**

Create an HTTP server that logs "My server is alive" when started.

```js
const http = require('http');

// Create and start the server
```

**Hints:**
- Use http.createServer()
- .listen(8080) starts it
- Use console.log() after .listen()

### Node.js Modules

#### 📦 What Is a Module? (The Real-World Explanation)

Imagine you're building a car. You don't weld the engine, doors, wheels, and dashboard all in one giant piece — you **build them separately** and bolt them together.

Modules are exactly that for code.

```js
┌──────────────────────────────────────────────────────────────┐
│                 ONE GIANT FILE vs MODULES                    │
│                                                              │
│  ❌ One giant file (bad):                                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  app.js  (2,000 lines)                        │          │
│  │  ─────────────────────────────────────────    │          │
│  │  [user login code]                            │          │
│  │  [database code]                              │          │
│  │  [email sending code]                         │          │
│  │  [file upload code]                           │          │
│  │  [payment code]                               │          │
│  │  ... impossible to navigate 🤯               │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  ✅ Modules (good):                                           │
│  ┌────────────────────────────────────────────────┐          │
│  │  app.js          (30 lines, just wires things) │          │
│  │   ├── auth.js    (login/logout)               │          │
│  │   ├── db.js      (database)                   │          │
│  │   ├── email.js   (sending emails)             │          │
│  │   ├── upload.js  (file uploads)               │          │
│  │   └── payment.js (payments)                   │          │
│  │  Each file has one job. Easy to find! ✅       │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│                   THE 3 MODULE TYPES                         │
│                                                              │
│  1. YOUR OWN FILES (Custom)                                  │
│  ┌────────────────────────────────────────────────┐          │
│  │  require('./math')                            │          │
│  │  require('./utils/logger')                    │          │
│  │  The dot-slash (./) means "look in my folder" │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  2. BUILT-IN (Comes with Node.js, free)                      │
│  ┌────────────────────────────────────────────────┐          │
│  │  require('fs')       → read/write files       │          │
│  │  require('http')     → create web server      │          │
│  │  require('path')     → work with file paths   │          │
│  │  require('os')       → get OS information     │          │
│  │  require('crypto')   → encryption/hashing     │          │
│  │  No install needed!                           │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  3. NPM PACKAGES (from the internet)                         │
│  ┌────────────────────────────────────────────────┐          │
│  │  require('express')  → web framework          │          │
│  │  require('mongoose') → MongoDB tool           │          │
│  │  require('bcrypt')   → password hashing       │          │
│  │  Must run: npm install <name> first           │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
// math.js — this file EXPORTS functions
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

// Make them available to other files:
module.exports = { add, subtract, multiply };
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  HOW EXPORTS WORK                            │
│                                                              │
│  math.js                                                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  function add() { ... }                       │          │
│  │  function subtract() { ... }                  │          │
│  │                                               │          │
│  │  module.exports = { add, subtract }           │          │
│  │               │                               │          │
│  │               │ "here, take these"            │          │
│  └───────────────┼────────────────────────────────┘          │
│                  │                                           │
│                  ▼                                           │
│  app.js                                                      │
│  ┌────────────────────────────────────────────────┐          │
│  │  const math = require('./math')               │          │
│  │  math.add(5, 3)      // 8                     │          │
│  │  math.subtract(5, 3) // 2                     │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
// app.js — this file IMPORTS from math.js
const math = require('./math');    // import EVERYTHING as object

console.log(math.add(5, 3));       // 8
console.log(math.subtract(5, 3));  // 2
console.log(math.multiply(5, 3));  // 15
```

Or pick only what you need:

```js
// Destructuring — only take what you need
const { add, subtract } = require('./math');

console.log(add(5, 3));       // 8 ← no "math." prefix needed
console.log(subtract(5, 3));  // 2
```

```js
// ─────────────────────────────────────────────
// PATTERN 1: Export an object (most common)
// ─────────────────────────────────────────────
module.exports = { add, subtract };

// Usage:
const math = require('./math');
math.add(1, 2);


// ─────────────────────────────────────────────
// PATTERN 2: Export a single function
// ─────────────────────────────────────────────
module.exports = function greet(name) {
  return `Hello, ${name}!`;
};

// Usage:
const greet = require('./greet');
greet('Kibria');  // "Hello, Kibria!"


// ─────────────────────────────────────────────
// PATTERN 3: Export a class
// ─────────────────────────────────────────────
module.exports = class Database {
  connect() { ... }
  query() { ... }
};

// Usage:
const Database = require('./database');
const db = new Database();
db.connect();


// ─────────────────────────────────────────────
// PATTERN 4: Add to exports one by one
// ─────────────────────────────────────────────
exports.add = (a, b) => a + b;
exports.subtract = (a, b) => a - b;
// Same as Pattern 1 but written differently
```

#### 🆕 Modern Style: ES Modules

Node.js also supports the newer `import`/`export` syntax (same as React uses):

```js
// math.mjs  OR  add "type": "module" to package.json
export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }
export default function greet(name) { return `Hi ${name}`; }
```

```js
// app.js
import { add, subtract } from './math.js';
import greet from './math.js';   // default import, any name
```

```js
┌──────────────────────────────────────────────────────────────┐
│              CommonJS vs ES Modules                          │
│                                                              │
│  Feature            CommonJS         ES Modules             │
│  ─────────────────────────────────────────────────          │
│  Import syntax      require()        import                 │
│  Export syntax      module.exports   export                 │
│  When loads         Synchronous      Asynchronous           │
│  Default in Node    ✅               needs setup            │
│  Used in React      ❌               ✅                     │
│  Browser support    ❌               ✅                     │
│                                                              │
│  For this course: use CommonJS (require) in Node/Express    │
│  For Zone 4 (React): use ES Modules (import/export)         │
└──────────────────────────────────────────────────────────────┘
```

#### 🔍 How Node Finds a Module: Resolution Order

When you write `require('something')`, here's how Node.js decides what to load:

```js
┌──────────────────────────────────────────────────────────────┐
│              MODULE RESOLUTION — STEP BY STEP                │
│                                                              │
│  require('something')                                        │
│         │                                                    │
│         ▼                                                    │
│  ┌─────────────────────────────────────────────────┐         │
│  │  Step 1: Is it a CORE module?                  │         │
│  │  (fs, http, path, os, crypto...)               │         │
│  └──────────────────────┬──────────────────────────┘         │
│                         │                                    │
│               YES → load it ✅                               │
│               NO  ↓                                          │
│                                                              │
│  ┌─────────────────────────────────────────────────┐         │
│  │  Step 2: Does it start with "./" or "../"?     │         │
│  │  (like: require('./myfile'))                   │         │
│  └──────────────────────┬──────────────────────────┘         │
│                         │                                    │
│               YES → load that specific file ✅               │
│               NO  ↓                                          │
│                                                              │
│  ┌─────────────────────────────────────────────────┐         │
│  │  Step 3: Look in node_modules/ folder           │         │
│  │  (installed packages like express, mongoose)   │         │
│  └──────────────────────┬──────────────────────────┘         │
│                         │                                    │
│               FOUND → load it ✅                             │
│               NOT FOUND ↓                                    │
│                                                              │
│  ┌─────────────────────────────────────────────────┐         │
│  │  Step 4: MODULE NOT FOUND ERROR ❌              │         │
│  │  Error: Cannot find module 'something'         │         │
│  └─────────────────────────────────────────────────┘         │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│                    MODULE CACHING                            │
│                                                              │
│  First time you require a file:                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  require('./config')                          │          │
│  │       │                                       │          │
│  │       ▼                                       │          │
│  │  Read config.js from disk                     │          │
│  │       │                                       │          │
│  │       ▼                                       │          │
│  │  Execute the file                             │          │
│  │       │                                       │          │
│  │       ▼                                       │          │
│  │  Store result in cache memory                 │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Second time you require the same file:                      │
│  ┌────────────────────────────────────────────────┐          │
│  │  require('./config')                          │          │
│  │       │                                       │          │
│  │       ▼                                       │          │
│  │  Return from cache ⚡ (no disk read!)         │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  const a = require('./config');                              │
│  const b = require('./config');                              │
│  a === b  // true → same exact object!                       │
└──────────────────────────────────────────────────────────────┘
```

```js
project/
├── app.js
├── utils/
│   ├── logger.js
│   └── validator.js
└── config/
    └── db.js
```

```js
// utils/logger.js
const log = (msg) => console.log(`[LOG] ${new Date().toISOString()} — ${msg}`);
const error = (msg) => console.error(`[ERR] ${new Date().toISOString()} — ${msg}`);

module.exports = { log, error };


// utils/validator.js
function isEmail(str) {
  return str.includes('@') && str.includes('.');
}

function isRequired(str) {
  return str && str.trim().length > 0;
}

module.exports = { isEmail, isRequired };


// app.js — wires everything together
const logger = require('./utils/logger');
const { isEmail } = require('./utils/validator');

const email = 'kibria@example.com';

if (isEmail(email)) {
  logger.log(`Valid email: ${email}`);
} else {
  logger.error(`Invalid email: ${email}`);
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                   MODULES CHEAT SHEET                        │
│                                                              │
│  EXPORT (share from a file):                                 │
│    module.exports = { add, subtract }                        │
│    module.exports = myFunction                               │
│    exports.add = (a, b) => a + b                             │
│                                                              │
│  IMPORT (use in another file):                               │
│    const math = require('./math')     ← your file           │
│    const fs = require('fs')           ← built-in            │
│    const express = require('express') ← npm package         │
│                                                              │
│  PICKING ONLY WHAT YOU NEED:                                 │
│    const { add, subtract } = require('./math')               │
│                                                              │
│  RULE: start with ./ to load your own files                 │
│        no ./ for built-in and npm packages                  │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** HTTP Module — build a web server with pure Node.js!

**⚡ Try It**

Load the built-in "os" module and print the platform name

```js
const os = require('os');

console.log(os.platform());
```

**Hints:**
- os.platform() returns e.g. "linux" or "win32"

**⚔️ Challenge**

Use the built-in "path" module to print the file extension of "index.html".

```js
const path = require('path');

// Print the extension of "index.html"
```

**Hints:**
- path.extname() returns the extension
- path.extname("index.html") returns ".html"

### Node.js HTTP Module

#### What is the HTTP Module?

The built-in `http` module lets you create a web server — **no Express needed**.

```js
Client (Browser)          Node.js Server
      │                        │
      │── GET /  ─────────────►│
      │                        │ createServer()
      │◄──── Hello World ──────│
      │                        │
```

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello World!');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
```

```js
node server.js
# Server running at http://localhost:3000
```

```js
const server = http.createServer((req, res) => {
  console.log(req.method);   // GET, POST, PUT, DELETE
  console.log(req.url);      // /about, /users, /
  console.log(req.headers);  // { host, content-type... }
});
```

```js
const server = http.createServer((req, res) => {
  // Set status code
  res.statusCode = 200;

  // Set headers
  res.setHeader('Content-Type', 'text/html');

  // Send response
  res.end('<h1>Hello!</h1>');
});
```

```js
const http = require('http');

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');

  if (req.url === '/') {
    res.statusCode = 200;
    res.end('<h1>Home Page</h1>');

  } else if (req.url === '/about') {
    res.statusCode = 200;
    res.end('<h1>About Page</h1>');

  } else {
    res.statusCode = 404;
    res.end('<h1>404 - Not Found</h1>');
  }
});

server.listen(3000);
```

```js
GET /        → Home Page
GET /about   → About Page
GET /xyz     → 404 Not Found
```

```js
const http = require('http');

const users = [
  { id: 1, name: 'Kibria' },
  { id: 2, name: 'Ahmed' }
];

const server = http.createServer((req, res) => {
  if (req.url === '/api/users' && req.method === 'GET') {
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    res.end(JSON.stringify(users));
  }
});

server.listen(3000);
```

```js
const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/data') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();  // collect chunks
    });

    req.on('end', () => {
      const parsed = JSON.parse(body);
      console.log(parsed);
      res.end('Received!');
    });
  }
});
```

```js
POST body comes in chunks:
chunk1 + chunk2 + chunk3 → full body
```

#### HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 301 | Redirect |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

```js
const http = require('http');

const server = http.createServer((req, res) => {
  const { url, method } = req;

  // Home
  if (url === '/' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end('<h1>Welcome!</h1>');
  }

  // API
  if (url === '/api' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(3000, () => console.log('Server on :3000'));
```

```js
http.createServer((req, res) => {
  req → what the client sent (url, method, headers, body)
  res → what you send back (status, headers, body)
})
.listen(PORT)
```

> In real apps, use **Express** instead of raw `http` — but understanding `http` shows you what Express does under the hood.

**⚡ Try It**

Create a server that responds with your name

```js
const http = require('http');

http.createServer(function(req, res) {
  res.write('My name is Node');
  res.end();
}).listen(8080);
console.log('ready');
```

**Hints:**
- Change the res.write() text
- The console.log is what we check

**⚔️ Challenge**

Make a server that logs "HTTP server started on 8080".

```js
const http = require('http');
// Create server and log the message
```

**Hints:**
- Use console.log after .listen()

### Node.js URL Module

#### What is the URL Module?

The `url` module parses and constructs URLs — breaking them into parts you can work with.

```js
https://example.com:3000/users?name=kibria&age=25#section
  │         │        │     │         │              │
protocol  hostname  port  path    query           hash
```

#### Two Approaches

**1. WHATWG URL API (Modern — Recommended)**

```js
const myURL = new URL('https://example.com:3000/users?name=kibria&age=25');

console.log(myURL.protocol);  // https:
console.log(myURL.hostname);  // example.com
console.log(myURL.port);      // 3000
console.log(myURL.pathname);  // /users
console.log(myURL.search);    // ?name=kibria&age=25
console.log(myURL.hash);      // #section
```

**2. Legacy `url` Module**

```js
const url = require('url');
const parsed = url.parse('https://example.com/users?name=kibria');

console.log(parsed.pathname); // /users
console.log(parsed.query);    // name=kibria (string)
```

```js
const myURL = new URL('https://site.com/search?q=node&page=2&sort=asc');

const params = myURL.searchParams;

// Get a value
console.log(params.get('q'));      // node
console.log(params.get('page'));   // 2

// Check if exists
console.log(params.has('sort'));   // true

// Loop all params
params.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});
// q: node
// page: 2
// sort: asc
```

```js
const myURL = new URL('https://example.com/page');

// Add/change query params
myURL.searchParams.set('theme', 'dark');
myURL.searchParams.append('lang', 'en');

console.log(myURL.href);
// https://example.com/page?theme=dark&lang=en

// Delete a param
myURL.searchParams.delete('theme');
console.log(myURL.href);
// https://example.com/page?lang=en
```

```js
const http = require('http');

const server = http.createServer((req, res) => {
  // Construct full URL (req.url is just the path)
  const baseURL = `http://${req.headers.host}`;
  const myURL = new URL(req.url, baseURL);

  const pathname = myURL.pathname;
  const name = myURL.searchParams.get('name');

  if (pathname === '/greet') {
    res.end(`Hello, ${name || 'stranger'}!`);
  } else {
    res.end('Home');
  }
});

server.listen(3000);
```

```js
# Visit: http://localhost:3000/greet?name=Kibria
# Output: Hello, Kibria!
```

```js
┌─────────────────────────────────────────────────────────┐
│  https://user:pass@sub.example.com:8080/path?q=1#hash   │
│  ─────   ─────────  ───────────── ────  ──── ──── ─────  │
│  proto   auth        hostname     port  path query hash  │
└─────────────────────────────────────────────────────────┘
```

```js
const u = new URL('https://user:pass@sub.example.com:8080/path?q=1#hash');

u.protocol  // 'https:'
u.username  // 'user'
u.password  // 'pass'
u.hostname  // 'sub.example.com'
u.port      // '8080'
u.pathname  // '/path'
u.search    // '?q=1'
u.hash      // '#hash'
u.origin    // 'https://sub.example.com:8080'
u.href      // full URL string
```

```js
const myURL = new URL('https://example.com');
myURL.pathname = '/products';
myURL.searchParams.set('category', 'shoes');
myURL.searchParams.set('page', '1');

console.log(myURL.toString());
// https://example.com/products?category=shoes&page=1
```

```js
const path = require('path');

path.join('/users', 'kibria', 'file.txt')  // /users/kibria/file.txt
path.resolve('folder', 'file.txt')         // absolute path
path.basename('/users/kibria/file.txt')    // file.txt
path.extname('file.txt')                   // .txt
path.dirname('/users/kibria/file.txt')     // /users/kibria
```

```js
new URL(string)             → parse a URL
url.searchParams.get(key)   → read query param
url.searchParams.set(k, v)  → set query param
url.toString()              → back to string

path.join()    → safe path combining
path.resolve() → absolute path
```

**⚡ Try It**

Example

```js
const url = require('url');

  const adr = 'http://localhost:8080/default.htm?year=2017&month=february';

  const q = url.parse(adr, true);


  console.log(q.host); //returns 'localhost:8080'

  console.log(q.pathname); //returns '/default.htm'
console.log(q.search); //returns '?year=2017&month=february'


  const qdata = q.query; //returns an object: { year: 2017, month: 'february' }

  console.log(qdata.month); //returns 'february'
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js NPM

#### What is NPM?

**NPM** = Node Package Manager. It's a tool to install, manage, and share JavaScript packages.

```js
npmjs.com
    │
    │  npm install express
    ▼
node_modules/
    express/
    └── index.js   ← ready to use
```

```js
# Initialize a project
npm init          # interactive setup
npm init -y       # skip questions, use defaults

# Install packages
npm install express           # add to dependencies
npm install nodemon --save-dev # add to devDependencies
npm install -g nodemon        # global install

# Shorthand
npm i express
npm i -D nodemon
npm i -g nodemon

# Uninstall
npm uninstall express

# Update
npm update express

# List installed
npm list
npm list --depth=0   # top level only
```

```js
{
  "name": "my-app",
  "version": "1.0.0",
  "description": "My Node app",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
```

```js
dependencies    → needed in production
devDependencies → only needed during development
```

```js
"express": "^4.18.2"
             │  │ │
             │  │ └── patch (bug fixes)
             │  └──── minor (new features, safe)
             └─────── major (breaking changes)

^ = accept minor and patch updates
~ = accept patch updates only
* = accept any version (risky!)
```

```js
dependencies (npm i pkg)
├── express        ← runs in production
├── mongoose       ← runs in production
└── dotenv         ← runs in production

devDependencies (npm i -D pkg)
├── nodemon        ← only for development
├── jest           ← only for testing
└── eslint         ← only for linting
```

```js
package.json       → "I want express ~4.x"
package-lock.json  → "I installed express 4.18.2 exactly"
```

> Always commit `package-lock.json` — it ensures everyone installs **same versions**.

```js
node_modules/
├── express/
├── body-parser/   ← express's dependency
└── accepts/       ← body-parser's dependency
```

- Never edit `node_modules/`
- Always add to `.gitignore`
- Recreate with `npm install` (reads package.json)

```js
"scripts": {
  "start":   "node index.js",
  "dev":     "nodemon index.js",
  "build":   "webpack --config webpack.config.js",
  "test":    "jest --coverage",
  "lint":    "eslint .",
  "clean":   "rm -rf dist"
}
```

```js
npm run dev      # runs nodemon index.js
npm start        # shortcut for "start" script
npm test         # shortcut for "test" script
npm run build    # any other script needs "run"
```

#### Useful Packages to Know

| Package | Purpose |
|---------|---------|
| `express` | Web framework |
| `mongoose` | MongoDB ODM |
| `dotenv` | Environment variables |
| `nodemon` | Auto-restart server |
| `bcrypt` | Password hashing |
| `jsonwebtoken` | JWT auth |
| `cors` | CORS headers |
| `axios` | HTTP requests |
| `lodash` | Utility functions |
| `dayjs` | Date manipulation |

```js
npx create-react-app my-app   # run without global install
npx nodemon index.js          # run locally installed tool
```

```js
npm install dotenv
```

```js
# .env file
PORT=3000
DB_URL=mongodb://localhost:27017/mydb
SECRET=mysecretkey
```

```js
// index.js
require('dotenv').config();

console.log(process.env.PORT);    // 3000
console.log(process.env.DB_URL);  // mongodb://...
```

```js
npm init -y              → create package.json
npm install express      → install + add to dependencies
npm install -D nodemon   → devDependency
npm run dev              → run script
npm install              → restore node_modules from package.json
```

**⚡ Try It**

Use the built-in string method to convert text to uppercase (no package needed)

```js
const text = "hello from node";
console.log(text.toUpperCase());
```

**Hints:**
- String.toUpperCase() does the job without any npm package

**⚔️ Challenge**

Print the version of Node.js currently running.

```js
// Print the Node.js version
```

**Hints:**
- process.version holds the current Node version
- Use console.log(process.version)

### Node.js Events

#### What is the Event System?

Node.js is **event-driven**. Things happen, events fire, listeners respond.

```js
EventEmitter
     │
     ├── .on('event', callback)    ← subscribe
     ├── .emit('event', data)      ← trigger
     └── .off('event', callback)   ← unsubscribe

Real world analogy:
  YouTube Subscribe button = .on()
  YouTuber uploads video   = .emit()
  You get notified         = callback runs
```

```js
const EventEmitter = require('events');

// Create emitter
const emitter = new EventEmitter();

// Listen for 'greet' event
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Trigger 'greet' event
emitter.emit('greet', 'Kibria');
// Hello, Kibria!

emitter.emit('greet', 'Ahmed');
// Hello, Ahmed!
```

```js
const emitter = new EventEmitter();

emitter.on('data', (val) => console.log('Listener 1:', val));
emitter.on('data', (val) => console.log('Listener 2:', val));
emitter.on('data', (val) => console.log('Listener 3:', val));

emitter.emit('data', 42);
// Listener 1: 42
// Listener 2: 42
// Listener 3: 42
```

```js
const emitter = new EventEmitter();

emitter.once('connect', () => {
  console.log('Connected! (only fires once)');
});

emitter.emit('connect');  // Connected!
emitter.emit('connect');  // nothing happens
```

```js
const emitter = new EventEmitter();

function handler(data) {
  console.log('Got:', data);
}

emitter.on('message', handler);
emitter.emit('message', 'hello');   // Got: hello

emitter.off('message', handler);    // remove it
emitter.emit('message', 'bye');     // nothing
```

```js
const EventEmitter = require('events');

class Logger extends EventEmitter {
  log(message) {
    console.log(`[LOG] ${message}`);
    this.emit('logged', { message, time: new Date() });
  }
}

const logger = new Logger();

// Listen to the custom event
logger.on('logged', (data) => {
  console.log('Event recorded:', data.message);
});

logger.log('User signed in');
// [LOG] User signed in
// Event recorded: User signed in
```

```js
logger.log('User signed in')
            │
            ▼
    console.log('[LOG]...')
            │
            ▼
    this.emit('logged', data)
            │
     ┌──────┴──────┐
     ▼             ▼
listener1()    listener2()   ← all run
```

```js
const emitter = new EventEmitter();

// Always handle 'error' event or Node will crash!
emitter.on('error', (err) => {
  console.error('Caught error:', err.message);
});

emitter.emit('error', new Error('Something broke'));
// Caught error: Something broke
```

```js
⚠️  If you emit('error') with no listener → Node.js CRASHES
✅  Always add emitter.on('error', handler)
```

#### Built-in Event Emitters

Many Node.js objects extend EventEmitter:

```js
const fs = require('fs');
const http = require('http');

// HTTP server events
const server = http.createServer();
server.on('request', (req, res) => { ... });
server.on('close', () => console.log('Server closed'));

// Stream events
const readStream = fs.createReadStream('file.txt');
readStream.on('data', chunk => console.log(chunk));
readStream.on('end', () => console.log('Done!'));
readStream.on('error', err => console.error(err));
```

```js
// Use camelCase or kebab-case strings
emitter.on('userLoggedIn', handler);
emitter.on('data-received', handler);

// Use constants to avoid typos
const EVENTS = {
  USER_LOGIN: 'userLoggedIn',
  DATA_RECEIVED: 'dataReceived'
};

emitter.on(EVENTS.USER_LOGIN, handler);
emitter.emit(EVENTS.USER_LOGIN, userData);
```

```js
// Default max listeners = 10
// Adding more triggers a warning

// Increase the limit if needed
emitter.setMaxListeners(20);

// Or set globally
EventEmitter.defaultMaxListeners = 20;
```

```js
const EventEmitter = require('events');
const e = new EventEmitter();

e.on('event', callback)      → listen (multiple times)
e.once('event', callback)    → listen (one time only)
e.emit('event', data)        → fire the event
e.off('event', callback)     → remove listener
e.on('error', handler)       → always handle errors!
```

**⚡ Try It**

Example

```js
const fs = require('fs');
const rs = fs.createReadStream('./demofile.txt');

  rs.on('open', function () {
  console.log('The file is open');

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const events = require('events');
const eventEmitter = new events.EventEmitter();

  
//Create an event handler:
const myEventHandler = function () {
  
  console.log('I hear a scream!');
}

//Assign the event handler to an 
  event:
eventEmitter.on('scream', myEventHandler);

//Fire the 
  'scream' event:
eventEmitter.emit('scream');
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js File System Module

#### What is the `fs` Module?

The `fs` (File System) module lets you read, write, update, and delete files on disk.

```js
Node.js (fs)
     │
     ├── Read files
     ├── Write files
     ├── Delete files
     ├── Create directories
     └── Watch for changes
```

```js
const fs = require('fs');

// ❌ Sync — blocks everything (avoid in servers)
const data = fs.readFileSync('file.txt', 'utf8');

// ✅ Async with callbacks
fs.readFile('file.txt', 'utf8', (err, data) => { ... });

// ✅ Async with Promises (modern)
const fs = require('fs').promises;
const data = await fs.readFile('file.txt', 'utf8');
```

```js
const fs = require('fs');

// Callback style
fs.readFile('notes.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error:', err.message);
    return;
  }
  console.log(data);
});

// Promise style
const fsPromises = require('fs').promises;

async function readNote() {
  try {
    const data = await fsPromises.readFile('notes.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.error(err.message);
  }
}
```

```js
const fs = require('fs');

// Creates file if not exists, OVERWRITES if exists
fs.writeFile('output.txt', 'Hello Node.js!', (err) => {
  if (err) throw err;
  console.log('File written!');
});

// Append to file (adds to end)
fs.appendFile('output.txt', '\nNew line!', (err) => {
  if (err) throw err;
  console.log('Appended!');
});
```

```js
fs.unlink('output.txt', (err) => {
  if (err) throw err;
  console.log('File deleted!');
});

// Promise style
await fsPromises.unlink('output.txt');
```

```js
const fs = require('fs');

// Modern way
try {
  await fsPromises.access('file.txt');
  console.log('File exists');
} catch {
  console.log('File does not exist');
}

// Sync way
if (fs.existsSync('file.txt')) {
  console.log('File exists');
}
```

```js
// Create directory
fs.mkdir('myFolder', (err) => { ... });
fs.mkdir('a/b/c', { recursive: true }, (err) => { ... }); // nested

// Read directory contents
fs.readdir('./', (err, files) => {
  console.log(files); // ['index.js', 'notes.txt', ...]
});

// Remove directory
fs.rmdir('myFolder', (err) => { ... });
fs.rm('myFolder', { recursive: true }, (err) => { ... }); // with contents
```

```js
fs.stat('file.txt', (err, stats) => {
  console.log(stats.size);          // bytes
  console.log(stats.isFile());      // true
  console.log(stats.isDirectory()); // false
  console.log(stats.mtime);         // last modified time
});
```

```js
fs.rename('old.txt', 'new.txt', (err) => {
  if (err) throw err;
  console.log('Renamed!');
});

// Move to different folder
fs.rename('file.txt', 'archive/file.txt', (err) => { ... });
```

```js
fs.watch('notes.txt', (eventType, filename) => {
  console.log(`${filename} changed! Event: ${eventType}`);
});

// Watch directory
fs.watch('./', { recursive: true }, (event, file) => {
  console.log(`${file}: ${event}`);
});
```

```js
// Don't readFile() a 1GB file — use streams!
const readStream = fs.createReadStream('bigfile.txt', 'utf8');
const writeStream = fs.createWriteStream('copy.txt');

readStream.on('data', chunk => {
  console.log('Chunk received:', chunk.length, 'bytes');
  writeStream.write(chunk);
});

readStream.on('end', () => {
  writeStream.end();
  console.log('Copy complete!');
});

// Shortcut: pipe
readStream.pipe(writeStream);
```

```js
Large File
    │
    │ createReadStream
    ▼
[chunk1] → write
[chunk2] → write      ← memory efficient!
[chunk3] → write
    │
    ▼
Output File
```

```js
const fs = require('fs');
const path = require('path');

function readConfig(filename) {
  const filePath = path.join(__dirname, filename);
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Could not read config:', err.message);
    return {};
  }
}

const config = readConfig('config.json');
console.log(config.port); // 3000
```

```js
fs.readFile(path, 'utf8', cb)    → read file
fs.writeFile(path, data, cb)     → write (overwrite)
fs.appendFile(path, data, cb)    → append
fs.unlink(path, cb)              → delete file
fs.mkdir(path, cb)               → create folder
fs.readdir(path, cb)             → list folder
fs.rename(old, new, cb)          → rename/move
fs.stat(path, cb)                → file metadata
fs.createReadStream(path)        → stream large files
```

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.appendFile('mynewfile1.txt', 'Hello 
  content!', function (err) {
  if (err) throw err;
  console.log('Saved!');

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.open('mynewfile2.txt', 'w', function (err, 
  file) {
  if (err) throw err;
  console.log('Saved!');
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.writeFile('mynewfile3.txt', 'Hello 
  content!', function (err) {
  if (err) throw err;
  
  console.log('Saved!');
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.appendFile('mynewfile1.txt', ' This is my 
  text.', function (err) {
  if (err) throw err;
  console.log('Updated!');

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.writeFile('mynewfile3.txt', 'This is my text', function (err) {
  if (err) throw err;
  
  console.log('Replaced!');
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.unlink('mynewfile2.txt', function (err) {
  
  if (err) throw err;
  console.log('File deleted!');
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const fs = require('fs');

fs.rename('mynewfile1.txt', 'myrenamedfile.txt', function (err) {
  
  if (err) throw err;
  console.log('File Renamed!');
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js Upload Files

```js
Client                    Node Server
  │                            │
  │── POST /upload ──────────► │
  │   multipart/form-data      │
  │   [file data in body]      │ parse with multer
  │                            │ save to disk
  │◄── { success: true } ──── │
```

```js
npm install multer express
```

```js
const express = require('express');
const multer = require('multer');
const app = express();

// Store in memory (buffer)
const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
  console.log(req.file);
  // {
  //   fieldname: 'file',
  //   originalname: 'photo.jpg',
  //   mimetype: 'image/jpeg',
  //   size: 204800,
  //   path: 'uploads/a3f21b...'
  // }
  res.json({ message: 'Uploaded!', file: req.file });
});

app.listen(3000);
```

```js
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');    // where to save
  },
  filename: (req, file, cb) => {
    // Create unique filename
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + unique + ext);
    // e.g. avatar-1701234567-123456789.jpg
  }
});

const upload = multer({ storage });
```

```js
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);   // accept
    } else {
      cb(new Error('Only images allowed!'), false);  // reject
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024  // 5 MB max
  }
});
```

```js
// Single file
upload.single('avatar')
// req.file → one file object

// Multiple files, same field
upload.array('photos', 5)
// req.files → array of files (max 5)

// Multiple fields
upload.fields([
  { name: 'avatar', maxCount: 1 },
  { name: 'gallery', maxCount: 10 }
])
// req.files.avatar[0], req.files.gallery[...]
```

```js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads folder exists
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Images only!'));
  }
});

// Upload route
app.post('/upload', upload.single('image'), (req, res) => {
  res.json({
    success: true,
    filename: req.file.filename,
    url: `/uploads/${req.file.filename}`
  });
});

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Error handler
app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message });
});

app.listen(3000, () => console.log('Server on :3000'));
```

```js
<form action="/upload" method="POST" enctype="multipart/form-data">
  <input type="file" name="image" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

```js
const fileInput = document.getElementById('file');
const file = fileInput.files[0];

const formData = new FormData();
formData.append('image', file);

const res = await fetch('/upload', {
  method: 'POST',
  body: formData  // no Content-Type header needed
});
const data = await res.json();
console.log(data.url);
```

```js
const upload = multer({ storage: multer.memoryStorage() });

app.post('/upload', upload.single('file'), (req, res) => {
  // req.file.buffer ← raw file bytes
  // useful for cloud storage (S3, Cloudinary)
  const buffer = req.file.buffer;
  // upload to S3...
});
```

```js
npm install multer

multer({ dest: 'uploads/' })    → quick setup
multer({ storage, limits, fileFilter }) → full control

upload.single('field')   → one file
upload.array('field', n) → multiple files

req.file  → single upload info
req.files → multiple upload info
```

**⚡ Try It**

Print the keys of a simulated form object

```js
const form = { username: "hero", file: "avatar.png" };
Object.keys(form).forEach(k => console.log(k));
```

**Hints:**
- Object.keys() returns an array of property names

**⚔️ Challenge**

Given a filename "photo.jpg", print just the file extension.

```js
const filename = "photo.jpg";
// Print the extension (e.g. ".jpg")
```

**Hints:**
- filename.split(".") gives you the parts
- Or use require("path").extname()

### Node.js Send an Email

```js
Your App
    │
    │  nodemailer
    ▼
SMTP Server (Gmail / Mailgun / SendGrid)
    │
    ▼
Recipient's Inbox
```

```js
npm install nodemailer
```

```js
const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS  // use App Password!
  }
});

// Send email
async function sendEmail() {
  const info = await transporter.sendMail({
    from: '"My App" <myapp@gmail.com>',
    to: 'user@example.com',
    subject: 'Hello from Node.js!',
    text: 'Plain text version',
    html: '<h1>Hello!</h1><p>This is HTML email</p>'
  });

  console.log('Email sent:', info.messageId);
}

sendEmail();
```

```js
Gmail → Security → 2-Factor Auth → App Passwords
Create App Password → use that instead of real password

⚠️  Never use your real Gmail password
✅  Use App Password or OAuth2
```

```js
# .env
EMAIL=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx   ← App Password (16 chars)
```

```js
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS
  }
});
```

```js
const htmlContent = `
  <div style="font-family: sans-serif; max-width: 600px;">
    <h2 style="color: #333;">Welcome to MERN Quest! 🚀</h2>
    <p>Hi <strong>${name}</strong>,</p>
    <p>Thanks for signing up!</p>
    <a href="${verifyLink}" 
       style="background:#4CAF50; color:white; padding:10px 20px; text-decoration:none;">
      Verify Email
    </a>
  </div>
`;

await transporter.sendMail({
  from: '"MERN Quest" <no-reply@mernquest.com>',
  to: userEmail,
  subject: 'Verify your email',
  html: htmlContent
});
```

```js
await transporter.sendMail({
  from: 'sender@example.com',
  to: 'user1@example.com, user2@example.com',  // comma separated
  cc: 'manager@example.com',
  bcc: 'admin@example.com',
  subject: 'Newsletter',
  text: 'Check out our latest updates!'
});
```

```js
await transporter.sendMail({
  from: 'me@example.com',
  to: 'user@example.com',
  subject: 'Your Invoice',
  text: 'Please find your invoice attached.',
  attachments: [
    {
      filename: 'invoice.pdf',
      path: './invoices/invoice.pdf'   // from disk
    },
    {
      filename: 'logo.png',
      content: Buffer.from(base64String, 'base64'),  // from buffer
      contentType: 'image/png'
    }
  ]
});
```

```js
// utils/emailService.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS
  }
});

async function sendWelcomeEmail(to, name) {
  return transporter.sendMail({
    from: '"My App" <no-reply@myapp.com>',
    to,
    subject: 'Welcome!',
    html: `<h1>Welcome, ${name}!</h1>`
  });
}

async function sendPasswordReset(to, resetLink) {
  return transporter.sendMail({
    from: '"My App" <no-reply@myapp.com>',
    to,
    subject: 'Password Reset',
    html: `<a href="${resetLink}">Reset your password</a>`
  });
}

module.exports = { sendWelcomeEmail, sendPasswordReset };
```

```js
// In your route
const { sendWelcomeEmail } = require('./utils/emailService');

app.post('/register', async (req, res) => {
  // ... create user
  await sendWelcomeEmail(user.email, user.name);
  res.json({ message: 'Registered! Check your email.' });
});
```

```js
// Create test account
const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
  host: 'smtp.ethereal.email',
  port: 587,
  auth: {
    user: testAccount.user,
    pass: testAccount.pass
  }
});

const info = await transporter.sendMail({ ... });

// Preview URL — see the email in browser!
console.log('Preview:', nodemailer.getTestMessageUrl(info));
```

#### Other Email Services

| Service | Free Tier | Best For |
|---------|-----------|---------|
| Gmail | 500/day | Dev / small apps |
| Mailgun | 1000/month | Production |
| SendGrid | 100/day | Production |
| Resend | 3000/month | Modern apps |
| Mailtrap | Testing only | Development |

```js
npm install nodemailer

createTransport({ service, auth }) → connect to SMTP
transporter.sendMail({ from, to, subject, html }) → send

Always use .env for credentials
Use App Password for Gmail
Use Ethereal for testing
```

**⚡ Try It**

Build a mail options object and print the recipient

```js
const mailOptions = {
  from: "sender@example.com",
  to: "recipient@example.com",
  subject: "Hello",
  text: "This is a test"
};
console.log(mailOptions.to);
```

**Hints:**
- mailOptions is just a plain JS object
- Access properties with dot notation

**⚔️ Challenge**

Create a mail options object and print its subject line.

```js
const mailOptions = {
  from: "a@a.com",
  to: "b@b.com",
  subject: "Quest Complete",
  text: "You won!"
};
// Print the subject
```

**Hints:**
- mailOptions.subject

### Node.js MySQL

#### What is MySQL with Node.js?

MySQL is a relational database. Use it with Node.js via the `mysql2` package.

```js
Node.js App
    │
    │ mysql2 driver
    ▼
MySQL Server
    │
    ├── database: myapp
    │     ├── table: users
    │     ├── table: products
    │     └── table: orders
```

```js
npm install mysql2
```

```js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp'
});

connection.connect((err) => {
  if (err) {
    console.error('Connection failed:', err.message);
    return;
  }
  console.log('Connected to MySQL!');
});
```

```js
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp',
  waitForConnections: true,
  connectionLimit: 10,    // max 10 connections
  queueLimit: 0
});

// Use promise wrapper
const db = pool.promise();
```

```js
// Callback style
connection.query('SELECT * FROM users', (err, results) => {
  if (err) throw err;
  console.log(results);
});

// Promise style (pool)
const [rows] = await db.query('SELECT * FROM users');
console.log(rows);
```

```js
mysql2.createConnection()  → single connection
mysql2.createPool()        → connection pool (use this)
pool.promise()             → use async/await
db.query(sql, [params])    → run query
```

**⚡ Try It**

demo_db_connection.js

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: ""

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Create Database

```js
const mysql = require('mysql2');

// Connect WITHOUT specifying a database first
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password'
});

connection.connect();

// Create database
connection.query('CREATE DATABASE IF NOT EXISTS myapp', (err) => {
  if (err) throw err;
  console.log('Database created!');
});

connection.end();
```

```js
// List all databases
connection.query('SHOW DATABASES', (err, results) => {
  console.log(results);
});

// Drop (delete) a database
connection.query('DROP DATABASE IF EXISTS myapp', (err) => {
  console.log('Database dropped');
});
```

```js
connection.query('USE myapp', (err) => {
  console.log('Using myapp database');
});

// Or specify in connection config
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'myapp'    // ← auto-selects this db
});
```

```js
const mysql = require('mysql2/promise');

async function setupDatabase() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password'
  });

  await connection.query('CREATE DATABASE IF NOT EXISTS mernquest');
  await connection.query('USE mernquest');

  console.log('✅ Database ready');
  await connection.end();
}

setupDatabase();
```

```js
✅  myapp
✅  mern_quest
✅  myapp2024
❌  my-app      ← no hyphens
❌  123myapp    ← no leading numbers
❌  SELECT      ← no reserved words
```

```js
CREATE DATABASE IF NOT EXISTS mydb;
SHOW DATABASES;
USE mydb;
DROP DATABASE IF EXISTS mydb;
```

**⚡ Try It**

Create a database named "mydb":

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: ""

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
  
  con.query("CREATE DATABASE mydb", function (err, result) {

      if (err) throw err;
    console.log("Database 
  created");
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Create Table

```js
const db = pool.promise(); // from previous chapter

const createUsersTable = `
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

await db.query(createUsersTable);
console.log('Users table created!');
```

#### Common Data Types

| Type | Use For |
|------|---------|
| `INT` | Integer numbers |
| `VARCHAR(n)` | Short text (max n chars) |
| `TEXT` | Long text |
| `BOOLEAN` | true/false |
| `FLOAT` / `DECIMAL` | Decimal numbers |
| `DATE` | Date (2024-01-15) |
| `TIMESTAMP` | Date + time |
| `JSON` | JSON data |

```js
id    INT AUTO_INCREMENT PRIMARY KEY  -- auto id, unique
name  VARCHAR(100) NOT NULL           -- required
email VARCHAR(150) UNIQUE NOT NULL    -- unique + required
age   INT DEFAULT 0                   -- optional, defaults to 0
bio   TEXT                            -- nullable (optional)
```

```js
const createProducts = `
  CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    category VARCHAR(50),
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  )
`;

await db.query(createProducts);
```

```js
// users and posts — posts belong to users
const createPosts = `
  CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  )
`;
```

```js
users              posts
┌────┬──────┐    ┌────┬─────────┬──────────┐
│ id │ name │    │ id │ user_id │ title    │
├────┼──────┤    ├────┼─────────┼──────────┤
│  1 │ Ali  │◄───│  1 │    1    │ Post one │
│  2 │ Sara │    │  2 │    1    │ Post two │
└────┴──────┘    └────┴─────────┴──────────┘
```

```js
// List tables in current database
await db.query('SHOW TABLES');

// Show table structure
await db.query('DESCRIBE users');

// Drop table
await db.query('DROP TABLE IF EXISTS users');
```

```js
// Add a column
await db.query('ALTER TABLE users ADD COLUMN phone VARCHAR(20)');

// Remove a column
await db.query('ALTER TABLE users DROP COLUMN phone');

// Rename a column
await db.query('ALTER TABLE users RENAME COLUMN bio TO about');
```

```js
CREATE TABLE IF NOT EXISTS tablename (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  ...
);

SHOW TABLES;
DESCRIBE tablename;
DROP TABLE IF EXISTS tablename;
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: "",

    database: "mydb"

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
  
  const sql = "CREATE TABLE customers (name VARCHAR(255), 
  address VARCHAR(255))";
  
  con.query(sql, function (err, result) {
    if (err) 
  throw err;
    console.log("Table created");
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: "",

    database: "mydb"

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
  
  const sql = "CREATE TABLE customers (id INT AUTO_INCREMENT PRIMARY 
  KEY, name VARCHAR(255), 
  address VARCHAR(255))";
  
  con.query(sql, function (err, result) {
    if (err) 
  throw err;
    console.log("Table created");
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: "",

    database: "mydb"

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");
  
  const sql = "ALTER TABLE customers ADD COLUMN id INT AUTO_INCREMENT 
  PRIMARY KEY";
  
  con.query(sql, function (err, result) {
    if (err) 
  throw err;
    console.log("Table altered");
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Insert Into

```js
// ✅ Always use parameterized queries — prevents SQL injection
const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
const values = ['Kibria', 'kibria@email.com', 'hashedpassword'];

const [result] = await db.query(sql, values);
console.log('Inserted ID:', result.insertId);
// Inserted ID: 1
```

```js
// ❌ DANGEROUS — SQL Injection vulnerability
const sql = `INSERT INTO users (name) VALUES ('${userInput}')`;
// If userInput = "'); DROP TABLE users; --"  💀

// ✅ SAFE — mysql2 escapes the values
const sql = 'INSERT INTO users (name) VALUES (?)';
await db.query(sql, [userInput]);
```

```js
const user = {
  name: 'Kibria',
  email: 'kibria@email.com',
  password: 'hashed123'
};

const [result] = await db.query('INSERT INTO users SET ?', user);
console.log('New user ID:', result.insertId);
```

```js
const users = [
  ['Alice', 'alice@email.com', 'pass1'],
  ['Bob',   'bob@email.com',   'pass2'],
  ['Carol', 'carol@email.com', 'pass3'],
];

const [result] = await db.query(
  'INSERT INTO users (name, email, password) VALUES ?',
  [users]  // ← nested array for bulk insert
);

console.log('Inserted rows:', result.affectedRows);
// Inserted rows: 3
```

```js
const [result] = await db.query(sql, values);

result.insertId       // ID of newly inserted row
result.affectedRows   // number of rows affected
result.changedRows    // number of rows actually changed
```

```js
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;

  // Validate
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields required' });
  }

  try {
    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    const [result] = await db.query(sql, [name, email, password]);

    res.status(201).json({
      message: 'User created',
      id: result.insertId
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

```js
// If email already exists, skip (no error)
await db.query(
  'INSERT IGNORE INTO users (name, email) VALUES (?, ?)',
  ['Alice', 'alice@email.com']
);
```

```js
// Insert if not exists, update if exists
const sql = `
  INSERT INTO users (email, name, login_count)
  VALUES (?, ?, 1)
  ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    login_count = login_count + 1
`;

await db.query(sql, ['alice@email.com', 'Alice']);
```

```js
// Single insert
await db.query('INSERT INTO table (col1, col2) VALUES (?, ?)', [val1, val2]);

// Object insert
await db.query('INSERT INTO table SET ?', { col1: val1 });

// Bulk insert
await db.query('INSERT INTO table (col1, col2) VALUES ?', [[ [v1,v2], [v3,v4] ]]);

result.insertId      → new row's ID
result.affectedRows  → rows inserted
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: "",

    database: "mydb"

  });

con.connect(function(err) {
  if (err) throw err;
  console.log("Connected!");

    const sql = "INSERT INTO customers (name, address) 
  VALUES ('Company Inc', 'Highway 37')";
  
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log("1 record inserted");
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  
  password: "",
  database: "mydb"
});


  con.connect(function(err) {
  if (err) throw err;
  
  console.log("Connected!");
  const sql = "INSERT INTO customers (name, 
  address) VALUES ?";
  const values = [
    ['John', 
  'Highway 71'],
    ['Peter', 'Lowstreet 4'],
    
  ['Amy', 'Apple st 652'],
    ['Hannah', 'Mountain 21'],
    
  ['Michael', 'Valley 345'],
    ['Sandy', 'Ocean blvd 2'],
    
  ['Betty', 'Green Grass 1'],
    ['Richard', 'Sky st 331'],
    
  ['Susan', 'One way 98'],
    ['Vicky', 'Yellow Garden 2'],
    
  ['Ben', 'Park Lane 38'],
    ['William', 'Central st 954'],
    
  ['Chuck', 'Main Road 989'],
    ['Viola', 'Sideway 1633']
  
  ];
  con.query(sql, [values], function (err, result) 
  {
    if (err) throw err;
    console.log("Number 
  of records inserted: " + result.affectedRows);
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');

const con = mysql.createConnection({
  
  host: "localhost",
  user: "",
  password: "",

    database: "mydb"

  });

con.connect(function(err) {
  if (err) throw err;
  const sql = "INSERT INTO customers (name, address) 
  VALUES ('Michelle', 'Blue Village 1')";
  
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log("1 record inserted, 
  ID: " + result.insertId);
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Select From

```js
const [rows] = await db.query('SELECT * FROM users');
console.log(rows);
// [ { id: 1, name: 'Alice', email: '...' }, ... ]
```

```js
const [rows] = await db.query('SELECT id, name, email FROM users');
```

```js
const [rows] = await db.query(`
  SELECT id, name AS username, email AS contact
  FROM users
`);
// rows[0].username, rows[0].contact
```

```js
// GET /users
app.get('/users', async (req, res) => {
  try {
    const [users] = await db.query('SELECT id, name, email FROM users');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM users WHERE id = ?',
    [req.params.id]
  );

  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});
```

```js
SELECT * FROM table;
SELECT col1, col2 FROM table;
SELECT col AS alias FROM table;
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT * FROM customers", function (err, result, fields) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT name, address FROM customers", function (err, 
  result, fields) {
    
  if (err) throw err;
    console.log(fields);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Where

```js
// Single condition
const [rows] = await db.query(
  'SELECT * FROM users WHERE id = ?', [1]
);

// Multiple conditions
const [rows] = await db.query(
  'SELECT * FROM users WHERE age > ? AND city = ?',
  [18, 'Lahore']
);

// OR
const [rows] = await db.query(
  'SELECT * FROM products WHERE category = ? OR category = ?',
  ['shoes', 'bags']
);
```

```js
WHERE price > 100        -- greater than
WHERE price >= 100       -- greater than or equal
WHERE price < 100        -- less than
WHERE age BETWEEN 18 AND 30   -- range
WHERE name LIKE '%kibria%'    -- contains "kibria"
WHERE name LIKE 'k%'          -- starts with "k"
WHERE status IN ('active', 'pending')   -- in list
WHERE email IS NOT NULL       -- not null
WHERE email IS NULL           -- null
```

```js
// GET /users?city=Lahore&age=25
app.get('/users', async (req, res) => {
  const { city, age } = req.query;
  let sql = 'SELECT * FROM users WHERE 1=1';
  const params = [];

  if (city) { sql += ' AND city = ?'; params.push(city); }
  if (age)  { sql += ' AND age = ?';  params.push(age); }

  const [rows] = await db.query(sql, params);
  res.json(rows);
});
```

```js
WHERE col = ?            -- exact match
WHERE col LIKE ?         -- pattern match ('%val%')
WHERE col BETWEEN ? AND ? -- range
WHERE col IN (?, ?, ?)   -- multiple values
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT * FROM customers WHERE address = 'Park Lane 38'", function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT * FROM customers WHERE address LIKE 'S%'", function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const adr = 'Mountain 21';
const sql = 'SELECT * FROM customers WHERE address = 
  ' + mysql.escape(adr);
con.query(sql, function (err, result) {
  
  if (err) throw err;
  console.log(result);
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const adr = 'Mountain 21';
const sql = 'SELECT * FROM customers WHERE address = 
  ?';
con.query(sql, [adr], function (err, result) {
  
  if (err) throw err;
  console.log(result);
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
let name = 'Amy';
const adr = 'Mountain 21';
const sql = 'SELECT * FROM 
  customers WHERE name = ? OR address = ?';
con.query(sql, [name, adr], function (err, result) {
  
  if (err) throw err;
  console.log(result);
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Order By

```js
// Ascending (default)
const [rows] = await db.query('SELECT * FROM users ORDER BY name ASC');

// Descending
const [rows] = await db.query('SELECT * FROM products ORDER BY price DESC');

// Multiple columns
const [rows] = await db.query(
  'SELECT * FROM products ORDER BY category ASC, price DESC'
);
```

```js
// Get top 5 most expensive products
const [rows] = await db.query(
  'SELECT * FROM products ORDER BY price DESC LIMIT 5'
);
```

```js
// GET /products?sort=price&order=desc
app.get('/products', async (req, res) => {
  const sort = ['name', 'price', 'created_at'].includes(req.query.sort)
    ? req.query.sort : 'id';
  const order = req.query.order === 'desc' ? 'DESC' : 'ASC';

  // ⚠️ Can't use ? for column names — whitelist them!
  const [rows] = await db.query(
    `SELECT * FROM products ORDER BY ${sort} ${order}`
  );
  res.json(rows);
});
```

```js
ORDER BY col ASC     -- A→Z, 1→9
ORDER BY col DESC    -- Z→A, 9→1
ORDER BY col1 ASC, col2 DESC  -- multi-sort
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT * FROM customers ORDER BY name", function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  con.query("SELECT * FROM customers ORDER BY name DESC", function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Delete

```js
const [result] = await db.query(
  'DELETE FROM users WHERE id = ?', [userId]
);

console.log('Deleted rows:', result.affectedRows);
// 1 if deleted, 0 if not found
```

```js
app.delete('/users/:id', async (req, res) => {
  const [result] = await db.query(
    'DELETE FROM users WHERE id = ?', [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ message: 'User deleted' });
});
```

```js
// Instead of actually deleting, mark as deleted
// Add column: is_deleted BOOLEAN DEFAULT FALSE

await db.query(
  'UPDATE users SET is_deleted = TRUE WHERE id = ?', [userId]
);

// When fetching, exclude deleted
await db.query('SELECT * FROM users WHERE is_deleted = FALSE');
```

```js
Hard delete → row gone forever ❌
Soft delete → row hidden, restorable ✅
```

```js
// Delete all inactive users
await db.query(
  'DELETE FROM users WHERE last_login < ? AND is_active = ?',
  [thirtyDaysAgo, false]
);
```

```js
-- ❌ THIS DELETES EVERYTHING
DELETE FROM users;

-- ✅ Always specify what to delete
DELETE FROM users WHERE id = ?;
```

```js
DELETE FROM table WHERE id = ?;

result.affectedRows  -- how many rows deleted
-- 0 = not found, 1 = deleted
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "DELETE FROM customers WHERE address = 'Mountain 21'";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log("Number of records 
  deleted: " + result.affectedRows);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Drop Table

```js
await db.query('DROP TABLE IF EXISTS users');
console.log('Table dropped');
```

> ⚠️ DROP removes the table AND all data permanently. Use carefully.

```js
DROP TABLE users;             -- error if not exists
DROP TABLE IF EXISTS users;   -- safe (no error)
TRUNCATE TABLE users;         -- delete all rows, keep table
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "DROP TABLE customers";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log("Table deleted");
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "DROP TABLE IF EXISTS customers";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Update

```js
const [result] = await db.query(
  'UPDATE users SET name = ?, email = ? WHERE id = ?',
  ['New Name', 'newemail@example.com', userId]
);

console.log('Updated rows:', result.affectedRows);
console.log('Changed rows:', result.changedRows);
```

```js
// PUT /users/:id
app.put('/users/:id', async (req, res) => {
  const { name, email } = req.body;

  const [result] = await db.query(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ message: 'User updated' });
});
```

```js
// PATCH — only update fields that were sent
app.patch('/users/:id', async (req, res) => {
  const { name, email, city } = req.body;
  const updates = [];
  const values = [];

  if (name)  { updates.push('name = ?');  values.push(name); }
  if (email) { updates.push('email = ?'); values.push(email); }
  if (city)  { updates.push('city = ?');  values.push(city); }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'Nothing to update' });
  }

  values.push(req.params.id);
  await db.query(
    `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
    values
  );

  res.json({ message: 'Updated' });
});
```

```js
-- ❌ Updates EVERY row
UPDATE users SET name = 'Anonymous';

-- ✅ Update specific row
UPDATE users SET name = 'Anonymous' WHERE id = ?;
```

```js
affectedRows = 1, changedRows = 0
→ Row found but data was same (no actual change)

affectedRows = 1, changedRows = 1
→ Row found and data was updated
```

```js
UPDATE table SET col1 = ?, col2 = ? WHERE id = ?;

result.affectedRows  -- rows that matched WHERE
result.changedRows   -- rows actually modified
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "UPDATE customers SET address = 'Canyon 123' WHERE address = 
  'Valley 345'";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result.affectedRows + " 
  record(s) updated");
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Limit

```js
// Get 10 rows per page
const page = parseInt(req.query.page) || 1;
const limit = 10;
const offset = (page - 1) * limit;

const [rows] = await db.query(
  'SELECT * FROM products LIMIT ? OFFSET ?',
  [limit, offset]
);
```

```js
Page 1: LIMIT 10 OFFSET 0   → rows 1-10
Page 2: LIMIT 10 OFFSET 10  → rows 11-20
Page 3: LIMIT 10 OFFSET 20  → rows 21-30
```

```js
app.get('/products', async (req, res) => {
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM products');
  const [products] = await db.query(
    'SELECT * FROM products LIMIT ? OFFSET ?', [limit, offset]
  );

  res.json({
    data: products,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit)
    }
  });
});
```

```js
LIMIT 10            -- max 10 rows
LIMIT 10 OFFSET 20  -- skip 20, take 10
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "SELECT * FROM customers LIMIT 5";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "SELECT * FROM customers LIMIT 5 OFFSET 2";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  
  const sql = "SELECT * FROM customers LIMIT 2, 5";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MySQL Join

#### What is JOIN?

JOIN combines rows from two tables based on a related column.

```js
users                    posts
┌────┬──────┐           ┌────┬─────────┬─────────────┐
│ id │ name │           │ id │ user_id │ title       │
├────┼──────┤           ├────┼─────────┼─────────────┤
│  1 │ Ali  │◄──────────│  1 │    1    │ First Post  │
│  2 │ Sara │◄──────────│  2 │    1    │ Second Post │
└────┴──────┘           │  3 │    2    │ Sara's Post │
                        └────┴─────────┴─────────────┘
```

```js
INNER JOIN  → only rows with matching data in BOTH tables
LEFT JOIN   → all rows from left + matched rows from right
RIGHT JOIN  → all rows from right + matched rows from left
```

```js
const [rows] = await db.query(`
  SELECT posts.id, posts.title, users.name AS author
  FROM posts
  INNER JOIN users ON posts.user_id = users.id
`);

// Result:
// { id: 1, title: 'First Post', author: 'Ali' }
// { id: 2, title: 'Second Post', author: 'Ali' }
// { id: 3, title: "Sara's Post", author: 'Sara' }
```

```js
// Get all users AND their posts (even if no posts)
const [rows] = await db.query(`
  SELECT users.name, posts.title
  FROM users
  LEFT JOIN posts ON users.id = posts.user_id
`);
// User with no posts → { name: 'Bob', title: null }
```

```js
// Get all posts by a specific user
const [rows] = await db.query(`
  SELECT posts.title, users.name
  FROM posts
  INNER JOIN users ON posts.user_id = users.id
  WHERE users.id = ?
`, [userId]);
```

```js
// orders + users + products
const [rows] = await db.query(`
  SELECT
    orders.id AS order_id,
    users.name AS customer,
    products.name AS product,
    orders.quantity
  FROM orders
  INNER JOIN users    ON orders.user_id    = users.id
  INNER JOIN products ON orders.product_id = products.id
`);
```

```js
INNER JOIN  -- only matching rows
LEFT JOIN   -- all left + matching right
RIGHT JOIN  -- all right + matching left

ON table1.foreign_key = table2.primary_key
```

**⚡ Try It**

Example

```js
const mysql = require('mysql');


  const con = mysql.createConnection({
  
  host: "localhost",
  user: "yourusername",
  
  password: "yourpassword",
  database: "mydb"
});

  
con.connect(function(err) {
  if (err) throw err;
  var 
  sql = "SELECT users.name AS user, products.name AS favorite FROM users 
  JOIN products ON 
  users.favorite_product = products.id";
  
  con.query(sql, function (err, result) {
    
  if (err) throw err;
    console.log(result);
  });

  });
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
SELECT users.name AS user,
products.name AS favorite
FROM users
LEFT
  JOIN products ON users.favorite_product = products.id
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
SELECT users.name AS user,
products.name AS favorite
FROM users
RIGHT
  JOIN products ON users.favorite_product = products.id
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB

#### What is MongoDB with Node.js?

Use `mongoose` (ODM) or the native `mongodb` driver to connect Node.js to MongoDB.

```js
Node.js App
    │
    │ mongoose / mongodb
    ▼
MongoDB Server
    │
    ├── Database: myapp
    │     ├── Collection: users   ← like a table
    │     ├── Collection: posts
    │     └── Collection: products
```

```js
npm install mongoose
# or native driver
npm install mongodb
```

```js
const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.error('Connection error:', err));

// .env
// MONGO_URI=mongodb://localhost:27017/myapp
```

```js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true, unique: true },
  age:       { type: Number, min: 0 },
  isActive:  { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
module.exports = User;
```

```js
mongoose.connect(uri)           → connect
new Schema({ field: type })     → define shape
mongoose.model('Name', schema)  → create model
```

**⚡ Try It**

Print a MongoDB-style document object

```js
const doc = { name: "Alice", age: 25, city: "Dhaka" };
console.log(doc.name);
```

**Hints:**
- MongoDB documents are just JavaScript objects

**⚔️ Challenge**

Create a MongoDB-style document for a user and print their city.

```js
const user = {
  name: "Bob",
  age: 30,
  city: "Chittagong"
};
// Print the city
```

**Hints:**
- user.city

### Node.js MongoDB Create Database

In MongoDB, databases and collections are **created automatically** on first use.

```js
// Just connect to a database name — it gets created when data is inserted
mongoose.connect('mongodb://localhost:27017/mernquest');
// "mernquest" database created automatically ✅
```

```js
No SQL needed:
CREATE DATABASE mernquest ← NOT needed in MongoDB
Just use it and it exists
```

```js
const { MongoClient } = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');
await client.connect();

const admin = client.db().admin();
const dbs = await admin.listDatabases();
console.log(dbs.databases);

await client.close();
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/mydb";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  console.log("Database 
  created!");
  db.close();
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Create Collection

Collections are like tables. Created automatically in Mongoose when you first save.

```js
// Defining a model creates the collection on first insert
const Product = mongoose.model('Product', productSchema);
// Collection "products" created when you do Product.create(...)
```

```js
const db = client.db('myapp');
await db.createCollection('orders');
await db.createCollection('logs', {
  capped: true,    // fixed size
  size: 1000000,   // 1MB max
  max: 1000        // max 1000 documents
});

// List collections
const collections = await db.listCollections().toArray();
```

```js
await db.collection('orders').drop();
// or mongoose:
await mongoose.connection.dropCollection('orders');
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    dbo.createCollection("customers", 
  function(err, res) {
    if (err) throw err;
    console.log("Collection created!");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Insert

```js
const User = require('./models/User');

// create() = new User() + .save()
const user = await User.create({
  name: 'Kibria',
  email: 'kibria@example.com',
  age: 25
});

console.log(user._id);   // auto-generated ObjectId
console.log(user.name);  // Kibria
```

```js
const users = await User.insertMany([
  { name: 'Alice', email: 'alice@example.com' },
  { name: 'Bob',   email: 'bob@example.com' },
  { name: 'Carol', email: 'carol@example.com' }
]);

console.log(`Inserted ${users.length} users`);
```

```js
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(400).json({ error: err.message });
  }
});
```

```js
{
  "_id": "ObjectId('64a1f2...')",   ← auto-generated unique ID
  "name": "Kibria",
  "email": "kibria@example.com",
  "age": 25,
  "__v": 0                          ← mongoose version key
}
```

```js
Model.create({ ... })              // insert one
Model.insertMany([{ }, { }, { }])  // insert many
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  const myobj = { name: "Company 
  Inc", address: "Highway 37" };
  dbo.collection("customers").insertOne(myobj, function(err, res) {

      if (err) throw err;
    console.log("1 
  document 
  inserted");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  const myobj = [
    { name: 'John', address: 'Highway 71'},
    
  { name: 'Peter', address: 'Lowstreet 4'},
    { name: 'Amy', 
  address: 'Apple st 652'},
    { name: 'Hannah', address: 
  'Mountain 21'},
    { name: 'Michael', address: 'Valley 
  345'},
    { name: 'Sandy', address: 'Ocean blvd 2'},
    
  { name: 'Betty', address: 'Green Grass 1'},
    { name: 
  'Richard', address: 'Sky st 331'},
    { name: 'Susan', 
  address: 'One way 98'},
    { name: 'Vicky', address: 
  'Yellow Garden 2'},
    { name: 'Ben', address: 'Park Lane 
  38'},
    { name: 'William', address: 'Central st 954'},
    
  { name: 'Chuck', address: 'Main Road 989'},
    { name: 
  'Viola', address: 'Sideway 1633'}
  ];
  dbo.collection("customers").insertMany(myobj, 
  function(err, res) {
    if (err) throw err;
    
  console.log("Number of documents inserted: " + res.insertedCount);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  const myobj = [
    { _id: 154, name: 
  'Chocolate Heaven'},
    { _id: 155, name: 
  'Tasty Lemon'},
    { _id: 156, name: 
  'Vanilla Dream'}
  ];
  dbo.collection("products").insertMany(myobj, 
  function(err, res) {
    if (err) throw err;
    
  console.log(res);
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Find

```js
const users = await User.find();
```

```js
// Exact match
const activeUsers = await User.find({ isActive: true });

// Multiple conditions (AND)
const users = await User.find({ isActive: true, age: 25 });

// Comparison operators
const adults = await User.find({ age: { $gte: 18 } });
const cheap  = await User.find({ price: { $lt: 100 } });
```

```js
const user = await User.findOne({ email: 'kibria@example.com' });
// Returns single document or null

const user = await User.findById('64a1f2...'); // by _id
```

```js
// Only return name and email (exclude password)
const users = await User.find().select('name email -_id');
// -fieldName means EXCLUDE it
```

```js
const users = await User
  .find({ isActive: true })
  .select('name email')
  .sort({ name: 1 })
  .limit(10)
  .skip(20);
```

```js
// GET /users
app.get('/users', async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});
```

```js
User.find()                    // all
User.find({ key: value })      // filter
User.findOne({ key: value })   // single
User.findById(id)              // by _id
.select('field1 field2')       // columns
.sort({ field: 1 })            // sort
.limit(n)                      // max results
.skip(n)                       // offset
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  dbo.collection("customers").findOne({}, function(err, result) {
    if (err) throw err;
    console.log(result.name);
    db.close();
  
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}, { projection: { _id: 0, name: 1, address: 
  1 } }).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}, { projection: { address: 0 
  } }).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}, { projection: { _id: 0, name: 1 
  } }).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}, { projection: { _id: 0 
  } }).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find({}, { projection: { name: 1, address: 0 
  } }).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Query

```js
// Comparison
{ age: { $eq: 25 } }     // equals (same as { age: 25 })
{ age: { $ne: 25 } }     // not equal
{ age: { $gt: 18 } }     // greater than
{ age: { $gte: 18 } }    // greater than or equal
{ age: { $lt: 60 } }     // less than
{ age: { $lte: 60 } }    // less than or equal
{ age: { $in: [18, 21, 25] } }   // in array
{ age: { $nin: [18, 21] } }      // not in array
```

```js
// AND (default when multiple fields)
User.find({ age: { $gte: 18 }, isActive: true });

// OR
User.find({ $or: [{ age: 18 }, { age: 25 }] });

// NOT
User.find({ age: { $not: { $gt: 18 } } });

// NOR
User.find({ $nor: [{ isActive: true }, { age: 18 }] });
```

```js
// Case-insensitive search
User.find({ name: /kibria/i });
User.find({ name: { $regex: 'kibria', $options: 'i' } });

// Starts with
User.find({ name: /^kib/i });
```

```js
// Field exists
User.find({ phone: { $exists: true } });

// Array contains value
Post.find({ tags: 'nodejs' });

// Array contains all values
Post.find({ tags: { $all: ['nodejs', 'express'] } });

// Array size
Post.find({ tags: { $size: 3 } });
```

```js
app.get('/products/search', async (req, res) => {
  const { q, minPrice, maxPrice, category } = req.query;
  const filter = {};

  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const products = await Product.find(filter).limit(20);
  res.json(products);
});
```

```js
$eq $ne $gt $gte $lt $lte    → comparison
$in $nin                      → array membership
$or $and $not $nor            → logical
$exists                       → field presence
$regex                        → pattern match
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const query = { address: "Park Lane 38" };
  dbo.collection("customers").find(query).toArray(function(err, result) {
    if (err) throw err;
    console.log(result);
    db.close();
  
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const query = { address: /^S/ };
  dbo.collection("customers").find(query).toArray(function(err, result) {
    if (err) throw err;
    console.log(result);
    db.close();
  
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Sort

```js
// Ascending: 1, Descending: -1
const users = await User.find().sort({ name: 1 });
const latest = await Post.find().sort({ createdAt: -1 });
const sorted = await Product.find().sort({ price: -1, name: 1 });
```

```js
const topProducts = await Product
  .find({ inStock: true })
  .sort({ sales: -1 })
  .limit(5);
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const mysort = { name: 1 };
  dbo.collection("customers").find().sort(mysort).toArray(function(err, result) {
    if (err) throw err;
    console.log(result);
    db.close();
  
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";

MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const mysort = { name: -1 };
  dbo.collection("customers").find().sort(mysort).toArray(function(err, result) {
    if (err) throw err;
    console.log(result);
    db.close();
  
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Delete

```js
// Delete one document
await User.deleteOne({ _id: userId });

// Find by ID and delete
const deleted = await User.findByIdAndDelete(userId);
if (!deleted) return res.status(404).json({ error: 'Not found' });

// Delete many
await User.deleteMany({ isActive: false });
```

```js
app.delete('/users/:id', async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ message: 'Deleted', user });
});
```

```js
// Schema with deletedAt
const schema = new mongoose.Schema({
  name: String,
  deletedAt: { type: Date, default: null }
});

// Soft delete
await User.findByIdAndUpdate(id, { deletedAt: new Date() });

// Query only active
await User.find({ deletedAt: null });
```

```js
deleteOne({ filter })           // delete first match
deleteMany({ filter })          // delete all matches
findByIdAndDelete(id)           // delete by _id, return doc
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";


  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const myquery = { address: 'Mountain 21' };
  
  dbo.collection("customers").deleteOne(myquery, function(err, obj) {
    
  if (err) throw err;
    console.log("1 
  document deleted");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;

  const url = "mongodb://localhost:27017/";


  MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");

    const myquery = { address: /^O/ };
  
  dbo.collection("customers").deleteMany(myquery, function(err, obj) {
    
  if (err) throw err;
    console.log(obj.result.n + " 
  document(s) deleted");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Drop

```js
// Drop entire collection
await User.collection.drop();

// Drop database
await mongoose.connection.dropDatabase();

// Via native driver
await db.collection('users').drop();
```

> ⚠️ Irreversible! All documents gone permanently.

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").drop(function(err, delOK) {
    
  if (err) throw err;
    if (delOK) console.log("Collection 
  deleted");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.dropCollection("customers", function(err, delOK) {
    
  if (err) throw err;
    if (delOK) console.log("Collection 
  deleted");
    db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Update

```js
// Find by ID and update
const user = await User.findByIdAndUpdate(
  userId,
  { name: 'New Name', age: 26 },
  { new: true }    // ← return UPDATED document
);

// Update one
await User.updateOne(
  { email: 'old@example.com' },  // filter
  { $set: { email: 'new@example.com' } }  // update
);

// Update many
await User.updateMany(
  { isActive: false },
  { $set: { deletedAt: new Date() } }
);
```

```js
{ $set: { name: 'New' } }           // set fields
{ $unset: { phone: '' } }           // remove fields
{ $inc: { loginCount: 1 } }         // increment
{ $push: { tags: 'nodejs' } }       // add to array
{ $pull: { tags: 'nodejs' } }       // remove from array
{ $addToSet: { tags: 'nodejs' } }   // add if not exists
```

```js
// PUT /users/:id — full replace style
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PATCH /users/:id — partial update
app.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },  // only update provided fields
    { new: true, runValidators: true }
  );
  res.json(user);
});
```

```js
await User.findOneAndUpdate(
  { email: 'user@example.com' },
  { $set: { name: 'User', lastLogin: new Date() } },
  { upsert: true, new: true }
);
// Creates document if email not found
```

```js
findByIdAndUpdate(id, update, { new: true })
updateOne({ filter }, { $set: { ... } })
updateMany({ filter }, { $set: { ... } })

{ new: true }          → return updated doc
{ runValidators: true } → run schema validation
{ upsert: true }       → create if not found
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://127.0.0.1:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  const myquery = { address: "Valley 345" };
  const newvalues = { 
  $set: {name: 
  "Mickey", address: "Canyon 123" } };
  dbo.collection("customers").updateOne(myquery, 
  newvalues, function(err, res) {
    if (err) throw err;
    
  console.log("1 document updated");
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
...
  const myquery = { address: "Valley 345" };
  const newvalues 
  = { $set: { address: "Canyon 123" } };
  dbo.collection("customers").updateOne(myquery, 
  newvalues, function(err, res) {
...
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://127.0.0.1:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  const myquery = { address: /^S/ };
  const newvalues = {$set: {name: 
  "Minnie"} };
  
  dbo.collection("customers").updateMany(myquery, newvalues, function(err, 
  res) {
    if (err) throw err;
    
  console.log(res.result.nModified + " document(s) updated");
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Limit

```js
const page  = parseInt(req.query.page)  || 1;
const limit = parseInt(req.query.limit) || 10;
const skip  = (page - 1) * limit;

const [products, total] = await Promise.all([
  Product.find().sort({ createdAt: -1 }).limit(limit).skip(skip),
  Product.countDocuments()
]);

res.json({
  data: products,
  pagination: {
    total,
    page,
    pages: Math.ceil(total / limit),
    limit
  }
});
```

```js
Page 1: skip(0).limit(10)   → docs 1-10
Page 2: skip(10).limit(10)  → docs 11-20
Page 3: skip(20).limit(10)  → docs 21-30
```

```js
.limit(10)     // max 10 docs
.skip(20)      // skip first 20
.countDocuments()  // total count (for pagination)
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection("customers").find().limit(5).toArray(function(err, result) {
    
  if (err) throw err;
    console.log(result);
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js MongoDB Join

```js
// User schema
const userSchema = new mongoose.Schema({ name: String });

// Post schema — references User
const postSchema = new mongoose.Schema({
  title: String,
  body: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
```

```js
// Without populate: { title: 'Post', author: '64a1f2...' }
const post = await Post.findById(id);

// With populate: { title: 'Post', author: { name: 'Kibria', ... } }
const post = await Post
  .findById(id)
  .populate('author', 'name email');
//                      ↑ only return these fields
```

```js
const posts = await Post
  .find()
  .populate('author', 'name')
  .sort({ createdAt: -1 });
```

```js
// Comment → Post → User
const comments = await Comment
  .find()
  .populate({
    path: 'post',
    populate: { path: 'author', select: 'name' }
  });
```

```js
// In userSchema — get all posts for a user
userSchema.virtual('posts', {
  ref: 'Post',
  localField: '_id',
  foreignField: 'author'
});

// Usage
const user = await User
  .findById(id)
  .populate('posts');
```

```js
// Schema: ref tells mongoose which collection to look up
author: { type: ObjectId, ref: 'User' }

// Query: populate fills in the reference
.populate('author')            // full document
.populate('author', 'name')    // only 'name' field
```

**⚡ Try It**

Example

```js
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://127.0.0.1:27017/";

  
MongoClient.connect(url, function(err, db) {
  if (err) throw err;
  
  const dbo = db.db("mydb");
  
  dbo.collection('orders').aggregate([
    { $lookup:
       
  {
         from: 'products',
         
  localField: 'product_id',
         
  foreignField: '_id',
         
  as: 'orderdetails'
       }
     
  }
    ]).toArray(function(err, 
  res) {
    if (err) throw err;
    
  console.log(JSON.stringify(res));
    
  db.close();
  });
});
```

**Hints:**
- Re-read the code example above
- Check the W3Schools explanation

**⚔️ Challenge**

Combine what you learned — write the key code pattern from this lesson from memory

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Remember: require() loads modules, then you use the returned object

### Node.js and Raspberry Pi

#### Node.js and Raspberry Pi

Raspberry Pi is a small, multi-use computer.

With Node.js you can do amazing things with your Raspberry Pi.

#### What is the Raspberry Pi?

The Raspberry Pi is a small, affordable, and amazingly capable, credit card 
size computer.

It is developed by the Raspberry Pi Foundation, and it might be the most 
versatile tech ever created.

Creator Eben Upton's goal was to create a low-cost device that would improve 
programming skills and hardware understanding.

Due to the small size and price of the device, it has become the center of a 
wide range of projects by tinkerers, makers, and electronics enthusiasts.

#### Raspberry Pi and Node.js

The Raspberry Pi has a row of GPIO (General Purpose input/output) pins, and 
these can be used to interact in amazing ways with the real world. This tutorial 
will focus on how to use these with Node.js.

#### What Do I Need?

For this tutorial you need a Raspberry Pi. In our examples we use a Raspberry Pi 3, 
but this tutorial should work for most versions.

Hardware needed:

For later chapters in this tutorial we will use special sensors or devices 
that we connect to the Raspberry Pi. We will specify these as special 
requirements in the relevant chapters.

> 💡 If you already have a Raspberry Pi set up with Raspbian, internet and enabled 
SSH, you can skip to the step "Install Node.js on Raspberry Pi".

#### Write Raspbian OS Image to MicroSD Card

Before we can start using our Raspberry Pi for anything, we need to get a OS 
installed.

Raspbian is a free operating system based on Debian Linux, and it is 
optimized Raspberry Pi.

Download the latest Raspbian image from https://www.raspberrypi.org/downloads/raspbian/ 
to your computer.

We use the "LITE" version in our tutorial, since we are setting the Raspberry 
Pi up as a headless server (we will connect to it through SSH, without having a 
keyboard/display connected to it). You can use whichever version you want, but 
this tutorial is written with the "LITE" version as its focus.

Insert the MicroSD memory card in your computer (via the SD adapter if 
needed). 
Open File Explorer to verify that it is operational.

Etcher is a program for flashing images to memory cards. Download and 
install Etcher from: https://etcher.io/

Launch Etcher:

Click "Select image" button and find the Raspbian zip file that 
you downloaded.

Click the "Select drive" button and specify the memory card as the target location.

Click the "Flash!" button to write the image to the memory card.

After Etcher is finished writing the image to the memory card, remove it from your computer.

#### Set up Your Raspberry Pi

To get the Raspberry Pi ready to boot we need to:

When the Raspberry Pi is finished booting up, log in using username: pi and password: raspberry

#### Set Up Network on the Raspberry Pi

If you will use a Ethernet cable to connect your Raspberry Pi to the 
internet, you can skip this step.

For this section we will assume you have a Raspberry Pi 3, with built in 
WiFi.

Start by scanning for wireless networks:

This will list all of the available WiFi networks. (It also confirms that 
your WiFi is working)

Now we need to open the wpa-supplicant file, to add the network you want to 
connect to:

This will open the file in the Nano editor. Add the following to the bottom 
of the file (change wifiName and wifiPassword with the actual network name and 
password):

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

And reboot the Raspberry Pi:

After reboot, log in again, and confirm that the WiFi is connected and working:

If the WiFi is working propery, the information displayed should include an 
IP address, similar to this:

Write down that IP address, as we will use it to connect to the Raspberry Pi 
via SSH.

#### Enable SSH, Change Hostname and Password

Now your Raspberry Pi is connected to the internet, it is time to enable SSH.

SSH allows you up use the Raspberry Pi without having a monitor and keyboard 
connected to it.

(You will need a SSH client for this on your non-Raspberry Pi computer. We use 
PuTTY for windows)

Open the Raspberry Pi Software Configuration Tool:

You should see a menu like this:

Select option 5 Interfacing Options:

Select option P2 SSH, to activate SSH:

Confirm with YES, to activate SSH:

SSH is now enabled, and you should be in the main menu again.

Select 1 Change User Password, and follow the instructions to change the password. Choose a secure password, but something you will remember:

After you have finished changing the password, you should be back in the main menu.

Select 2 Hostname, and follow the instructions to change the hostname:

After you have finished changing the hostname, you should be back in the main menu.

Now we will close the menu and save the changes:

When selecting Finish, you will get the option to reboot. Select Yes to reboot the Raspberry Pi.

You can now unplug the monitor and keyboard from the Raspberry Pi, and we can log in using out SSH client.

Open PuTTY, type in the IP address for your Raspberry Pi, and click Open:

Log in using the username pi and the new password you specified.

You should now see a command line like this: (we used w3demopi as our hostname)

You are now able to run your Raspberry Pi in "Headless-mode", meaning you do not need a monitor or keyboard. And if you have a WiFi connection, you do not need a ethernet cable either, just the power cable!

#### Install Node.js on Raspberry Pi

With the Raspberry Pi properly set up, login in via SSH, and update your Raspberry Pi system packages to their latest versions.

Update your system package list:

Upgrade all your installed packages to their latest version:

> 💡 Doing this regularly will keep your Raspberry Pi installation up to date.

To download and install newest version of Node.js, use the following command:

Now install it by running:

Check that the installation was successful, and the version number of 
Node.js with:

#### Get Started with Raspberry Pi and Node.js

Now you have a Raspberry Pi with Node.js installed!

If you want to learn more about Node.js, follow our tutorial:
https://www.w3schools.com/nodejs/

In the next chapter we will get to know the GPIO and how to use it with 
Node.js.

### Node.js Raspberry Pi GPIO - Blinking LED

#### Using the GPIO for Output

In this chapter we will use a Raspberry Pi and its GPIO to 
make a LED blink.

We use Node.js with the onoff module to control the GPIO.

To get a LED light to turn on, we use a GPIO pin as "Output", and create a 
script to turn it on and off (blinking).

#### What do we need?

In this chapter we will create a simple example where 
we control a LED light.

For this you need:

Click the links in the list above for descriptions of the different 
components.

> 💡 Note: The resistor you need can be different from what we use depending on the type of LED you use. Most small LEDs only need a small resistor, around 200-500 ohms. It is generally not critical what exact value you use, but the smaller the value of the resistor, the brighter the LED will
shine.

#### Building the Circuit

Now it is time to build the circuit on our Breadboard.

If you are new to electronics, we recommend you turn off the power for 
the Raspberry Pi. And use an anti-static mat or a grounding strap to avoid 
damaging it.

Shut down the Raspberry Pi properly with the command:

After the LEDs stop blinking on the Raspberry Pi, then pull out the power 
plug from the Raspberry Pi (or turn off the power strip it is connected to).

Just pulling the plug without shutting down properly may cause corruption of the memory card.

Look at the above illustration of the circuit.

Your circuit should now be complete, and your connections should look 
  pretty similar to the illustration above.

Now it is time to boot up the Raspberry Pi, and write the Node.js script to 
  interact with it.

> 💡 📌 Circuit diagrams for this section are available at:
https://www.raspberrypi.org/documentation/

The wiring layouts reference the GPIO pins on a Raspberry Pi 3 and standard breadboard connections.

#### Raspberry Pi and Node.js Blinking LED Script

Now that we have everything set up, we can write a script to turn the LED on and off.

Start by making a directory where we can keep our Node.js scripts:

Go to our new directory:

Now we will create a new file called "blink.js" using the Nano Editor:

The file is now open and can be edited with the built in Nano Editor.

Write, or paste the following code:

**blink.js**

```js
const Gpio = require('onoff').Gpio; //include onoff to interact with the GPIO
const LED = new Gpio(4, 'out'); 
  //use GPIO pin 4, and specify that it is output
var 
  blinkInterval = setInterval(blinkLED, 250); //run the blinkLED function every 
  250ms

function blinkLED() { //function to start blinking
  if (LED.readSync() === 
  0) { //check the pin state, if the state is 0 (or off)
    LED.writeSync(1); 
  //set pin state to 1 (turn LED on)
  } else {
    LED.writeSync(0); 
  //set pin state to 0 (turn LED off)
  }
}

function endBlink() 
  { //function to stop blinking
  clearInterval(blinkInterval); // Stop blink intervals
  
  LED.writeSync(0); // Turn LED off
  LED.unexport(); // Unexport GPIO 
  to free resources
}

setTimeout(endBlink, 5000); //stop blinking 
  after 5 seconds
```

- Line 1: include onoff to interact with the GPIO
- Line 3: use GPIO pin 4, and specify that it is output
- Line 5: run the blinkLED function every
- Line 8: function to start blinking
- Line 10: check the pin state, if the state is 0 (or off)
- Line 12: set pin state to 1 (turn LED on)
- Line 15: set pin state to 0 (turn LED off)
- Line 20: function to stop blinking
- Line 21: Stop blink intervals
- Line 23: Turn LED off
- Line 24: Unexport GPIO
- Line 28: stop blinking

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

Run the code:

Now the LED should blink for 5 seconds (10 times) before turning off again!

### Node.js Raspberry Pi - Components

#### What are Components?

Components are parts of a larger whole. In this chapter, we explain the different components we use in our tutorial.

#### The Raspberry Pi and GPIO Pins

The GPIO pins are the small 
red squares in two rows on the right side of the Raspberry Pi, on the actual Raspberry Pi they are small metal pins.

Input pins are like switches that you can turn on or off from the outside 
  world (like a on/off light switch).

Output pins are like switches that the Raspberry Pi can turn on or off (like 
turning on/off a LED light).

The Raspberry Pi 3 has 26 GPIO pins, the rest of the pins are power, ground 
or "other".

The pin placements correspond with the table below.

#### The Breadboard

A breadboard is used for prototyping electronics, it allows you to create 
circuits without soldering. It is basically a plastic board, with a grid of 
tie-points (holes). Inside the board there are metal strips connecting the 
different tie-points in specific ways.

 This is to show you how the grid is connected.

The different sections of the breadboard:

#### Other Electrical Components

Light emitting diode (LED). An LED is a diode that emits light when a voltage is applied to it. In our example we use a Through Hole LED. 
    They have a positive (called Anode), and a negative (called Cathode) pin. The 
    longer leg on the LED should indicate the positive pin.

Light emitting diode (LED). An LED is a diode that emits light when a voltage is applied to it. An RGB LED has 4 pins. One for each color (R = Red, G = Green, and, B = Blue), and a common cathode/anode. This one LED can display the pure colors, or with PWD to modulate and mix colors.

A push button is a type of switch. A switch makes or breaks a connection an an electric circuit.

Short pieces of wire called jumper wires are used to make connections. 
    Female to Male jumper wires can be used to connect from the GPIO on the 
    Raspberry Pi to the Breadboard.

Short pieces of wire called jumper wires are used to make connections. 
    Male to Male jumper wires can be used to make connections between different 
    parts of the Breadboard.

Resistors are used to reduce current, adjust signal levels, etc. This is 
    a 68 Ohm resistor.

Resistors are used to reduce current, adjust signal levels, etc. This is 
    a 220 Ohm resistor.

Resistors are used to reduce current, adjust signal levels, etc. This is 
    a 1k Ohm resistor.

#### Node.js Modules

onoff - GPIO access and interrupt detection with Node.js

documentation

Socket.IO - real-time bidirectional event-based communication

documentation

pigpio - wrapper for pigpio C library. Enables GPIO, PWM, servo control, state change notification and interrupt handling with Node.js

documentation

### Node.js Raspberry Pi GPIO - Flowing LEDs

#### Using Array With Output to Create Flowing LEDs

In this chapter we will use several GPIO pins to create a "flowing" effect by 
turning them on and off in sequence.

#### What do we need?

For this you need:

> 💡 Note: The resistor you need can be different from what we use depending on the type of LEDs you use. Most small LEDs only need a small resistor, around 200-500 ohms. It is generally not critical what exact value you use, but the smaller the value of the resistor, the brighter the LED will
shine.

Click the links in the list above for descriptions of the different 
components.

#### Building the Circuit

Now it is time to build the circuit on our Breadboard.

If you are new to electronics, we recommend you turn off the power for 
the Raspberry Pi. And use an anti-static mat or a grounding strap to avoid 
damaging it.

Shut down the Raspberry Pi properly with the command:

After the LEDs stop blinking on the Raspberry Pi, then pull out the power 
plug from the Raspberry Pi (or turn of the power strip it is connected to).

Just pulling the plug without shutting down properly may cause corruption of the memory card.

Look at the above illustration of the circuit.

Your circuit should now be complete, and your connections should look 
  pretty similar to the illustration above.

Now it is time to boot up the Raspberry Pi, and write the Node.js script to 
  interact with it.

> 💡 📌 Circuit diagrams for this section are available at:
https://www.raspberrypi.org/documentation/

The wiring layouts reference the GPIO pins on a Raspberry Pi 3 and standard breadboard connections.

#### Raspberry Pi and Node.js Flowing LEDs Script

Go to the "nodetest" directory, and create a new file called "flowingleds.js":

The file is now open and can be edited with the built in Nano Editor.

Write, or paste the following:

**flowingleds.js**

```js
const Gpio = require('onoff').Gpio; //include onoff to interact with the GPIO

  const LED04 = new Gpio(4, 'out'), //use declare variables for all the GPIO 
  output pins
  LED17 = new Gpio(17, 'out'),
  LED27 = new Gpio(27, 
  'out'),
  LED22 = new Gpio(22, 'out'),
  LED18 = new Gpio(18, 
  'out'),
  LED23 = new Gpio(23, 'out'),
  LED24 = new Gpio(24, 
  'out'),
  LED25 = new Gpio(25, 'out');

//Put all the LED 
  variables in an array
const leds = [LED04, 
  LED17, LED27, LED22, LED18, LED23, LED24, LED25];
const indexCount = 0; //a 
  counter
dir = "up"; //variable for flowing direction

var 
  flowInterval = setInterval(flowingLeds, 100); //run the flowingLeds function 
  every 100ms

function flowingLeds() { //function for flowing Leds
  
  leds.forEach(function(currentValue) { //for each item in array
    
  currentValue.writeSync(0); //turn off LED
  });
  if (indexCount 
  == 0) dir = "up"; //set flow direction to "up" if the count reaches zero
  
  if (indexCount >= leds.length) dir = "down"; //set flow direction to "down" if 
  the count reaches 7
  if (dir == "down") indexCount--; //count 
  downwards if direction is down
  leds[indexCount].writeSync(1); 
  //turn on LED that where array index matches count
  if (dir == 
  "up") indexCount++ //count upwards if direction is up
};

function unexportOnClose() { 
  //function to run when exiting program
  clearInterval(flowInterval); 
  //stop flow interwal
  leds.forEach(function(currentValue) { //for 
  each LED
    currentValue.writeSync(0); //turn off LED
    
  currentValue.unexport(); //unexport GPIO
  });
};

process.on('SIGINT', unexportOnClose); //function to 
  run when user closes using ctrl+cc
```

- Line 1: include onoff to interact with the GPIO
- Line 3: use declare variables for all the GPIO
- Line 16: Put all the LED
- Line 20: a
- Line 22: variable for flowing direction
- Line 25: run the flowingLeds function
- Line 28: function for flowing Leds
- Line 30: for each item in array
- Line 32: turn off LED
- Line 35: set flow direction to "up" if the count reaches zero
- Line 37: set flow direction to "down" if
- Line 39: count
- Line 42: turn on LED that where array index matches count
- Line 44: count upwards if direction is up
- Line 48: function to run when exiting program
- Line 50: stop flow interwal
- Line 51: for
- Line 53: turn off LED
- Line 55: unexport GPIO
- Line 59: function to

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

Run the code:

Now the LEDs should turn on and off in sequence, creating a flowing effect.

End the program with Ctrl+c.

### Node.js Raspberry Pi - GPIO Introduction

#### What is GPIO?

GPIO stands for General Purpose Input Output.

The Raspberry Pi has two rows of GPIO pins, which are connections between the 
Raspberry Pi, and the real world.

Output pins are like switches that the Raspberry Pi can turn on or off (like 
turning on/off a LED light). But it can also send a signal to another device.

Input pins are like switches that you can turn on or off from the outside 
world (like a on/off light switch). But it can also be a data from a sensor, or 
a signal from another device.

That means that you can interact with the real world, and control devices and 
electronics using the Raspberry PI and its GPIO pins!

#### Taking a Closer Look at the GPIO Pins

The GPIO pins are the small 
red squares in two rows on the right side of the Raspberry Pi, on the actual Raspberry Pi they are small metal pins.

The Raspberry Pi 3 has 26 GPIO pins, the rest of the pins are power, ground 
or "other".

The pin placements correspond with the table below.

#### Taking a Closer Look at the Breadboard

A breadboard is used for prototyping electronics, it allows you to create 
circuits without soldering. It is basically a plastic board, with a grid of 
tie-points (holes). Inside the board there are metal strips connecting the 
different tie-points in specific ways.

 This is to show you how the grid is connected.

The different sections of the breadboard:

#### Install the onoff Module

To interface with the GPIO on the Raspberry Pi using Node.js, we will use a 
Module called "onoff".

Install the onoff module using npm:

Now onoff should be installed and we can interact with the GPIO of the Raspberry Pi.

### Node.js Raspberry Pi GPIO - LED and Pushbutton

#### Using both Input and Output

In the previous chapter we learned how to use a Raspberry Pi and its GPIO to 
make a LED blink.

For that we used a GPIO pin as "Output".

In this chapter we will use another GPIO pin as "Input".

Instead of blinking for 5 seconds, we want the LED to light up when you push 
a button connected to the breadboard.

#### What do we need?

In this chapter we will create a simple example where 
we control a LED light with a Push Button.

For this you need:

Click the links in the list above for descriptions of the different 
components.

> 💡 Note: The resistor you need can be different from what we use depending on the type of LED you use. Most small LEDs only need a small resistor, around 200-500 ohms. It is generally not critical what exact value you use, but the smaller the value of the resistor, the brighter the LED will
shine.

In this chapter we will build on the circuit we built in last chapter, so you 
will recognize some of the parts in the list above.

#### Building the Circuit

Now it is time to build the circuit on our Breadboard. We will use the circuit we created in the last chapter as a starting point.

If you are new to electronics, we recommend you turn off the power for 
the Raspberry Pi. And use an anti-static mat or a grounding strap to avoid 
damaging it.

Shut down the Raspberry Pi properly with the command:

After the LEDs stop blinking on the Raspberry Pi, then pull out the power 
plug from the Raspberry Pi (or turn of the power strip it is connected to).

Just pulling the plug without shutting down properly may cause corruption of the memory card.

Look at the above illustration of the circuit.

Your circuit should now be complete, and your connections should look 
  pretty similar to the illustration above.

Now it is time to boot up the Raspberry Pi, and write the Node.js script to 
  interact with it.

> 💡 📌 Circuit diagrams for this section are available at:
https://www.raspberrypi.org/documentation/

The wiring layouts reference the GPIO pins on a Raspberry Pi 3 and standard breadboard connections.

#### Raspberry Pi and Node.js LED and Button Script

Go to the "nodetest" directory, and create a new file called "buttonled.js":

The file is now open and can be edited with the built in Nano Editor.

Write, or paste the following:

**buttonled.js**

```js
var
  Gpio = require('onoff').Gpio; //include onoff to interact with the GPIO
var 
  LED = new Gpio(4, 'out'); //use GPIO pin 4 as output
const pushButton = new 
  Gpio(17, 'in', 'both'); //use GPIO pin 17 as input, and 'both' button presses, 
  and releases should be handled

pushButton.watch(function (err, value) { 
  //Watch for hardware interrupts on pushButton GPIO, specify callback function
  
  if (err) { //if an error
    console.error('There was an 
  error', err); //output error message to console
  return;
  }
  
  LED.writeSync(value); //turn LED on or off depending on the button state (0 or 
  1)
});


  function unexportOnClose() { //function to run when exiting program
  
  LED.writeSync(0); // Turn LED off
  LED.unexport(); // Unexport LED 
  GPIO to free resources
  pushButton.unexport(); // Unexport Button 
  GPIO to free resources
};

process.on('SIGINT', unexportOnClose); //function to 
  run when user closes using ctrl+c
```

- Line 2: include onoff to interact with the GPIO
- Line 4: use GPIO pin 4 as output
- Line 6: use GPIO pin 17 as input, and 'both' button presses,
- Line 10: Watch for hardware interrupts on pushButton GPIO, specify callback function
- Line 12: if an error
- Line 14: output error message to console
- Line 18: turn LED on or off depending on the button state (0 or
- Line 23: function to run when exiting program
- Line 25: Turn LED off
- Line 26: Unexport LED
- Line 28: Unexport Button
- Line 32: function to

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

Run the code:

Now the LED should turn on when you press the button, and turn off when you 
release it.

End the program with Ctrl+c.

### Node.js Raspberry Pi RGB LED with WebSocket

#### Using Pulse-Width Modulation

In the previous chapters we have learned how to use WebSocket, and how to 
use GPIO to turn LEDs on and off.

In this we will use chapter we use a RGB LED, with PWM (Pulse-width 
modulation) to display different colors based on user input via WebSocket.

An RGB LED is a LED with 3 different colors. It has a RED, GREEN and 
BLUE LED (RGB LED).

And using PWM, we can set the individual strength of the 3 LEDs. This will allow us to 
mix them, to set a color.

#### What do we need?

In this chapter we will create an example where 
we control an RGB LED with a web page via WebSocket.

For this you need:

Click the links in the list above for descriptions of the different 
components.

> 💡 Note: The resistor you need can be different from what we use depending on the type of LED you use. Most small LEDs only need a small resistor, around 200-500 ohms. It is generally not critical what exact value you use, but the smaller the value of the resistor, the brighter the LED will
shine.

#### Install the pigpio Module

Earlier, we have used the "onoff" module, which works great for just turning 
on and off. Now we want to set the set the strength of the LEDs, so we need a 
GPIO Module with a bit more functionality.

We will use the "pigpio" Node.js module, as this allows for PWM.

With PWM we 
can set the strength of a LED from 0 to 255.

The "pigpio" Node.js module is based on the pigpio C library.

If you are using the "Lite" version of Raspbian, this is most likely not 
included and must be manually installed.

Update your system package list:

Install the pigpio C library:

Now we can install the "pigpio" Node.js module using npm:

Now the "pigpio" module should be installed and we can use it to 
interact with the GPIO of the Raspberry Pi.

> 💡 Note: Since the "pigpio" module uses the pigpio C library, 
  it requires root/sudo privileges to access hardware peripherals (like the 
  GPIO).

#### Building the Circuit

Now it is time to build the circuit on our Breadboard.

If you are new to electronics, we recommend you turn off the power for 
the Raspberry Pi. And use an anti-static mat or a grounding strap to avoid 
damaging it.

Shut down the Raspberry Pi properly with the command:

After the LEDs stop blinking on the Raspberry Pi, then pull out the power 
plug from the Raspberry Pi (or turn of the power strip it is connected to).

Just pulling the plug without shutting down properly may cause corruption of the memory card.

In building this Circuit it is important to know if you have a common 
  anode, or common cathode, RGB LED:

You can check with your provider, or test it yourself:

Connect cables to GND and 3.3V pin. Connect GND to the longest leg of the 
  RGB LED and the 3.3 V to any other leg. If the it lights up, your RGB LED has 
  a common cathode. If not, it has a common anode.

Look at the above illustration of the circuit.

Your circuit should now be complete, and your connections should look 
  pretty similar to the illustration above.

Now it is time to boot up the Raspberry Pi, and write the Node.js script to 
  interact with it.

Look at the above illustration of the circuit.

Your circuit should now be complete, and your connections should look 
  pretty similar to the illustration above.

Now it is time to boot up the Raspberry Pi, and write the Node.js script to 
  interact with it.

> 💡 📌 Circuit diagrams for this section are available at:
https://www.raspberrypi.org/documentation/

The wiring layouts reference the GPIO pins on a Raspberry Pi 3 and standard breadboard connections.

#### Raspberry Pi and Node.js RGB LED and WebSocket Script

Go to the "nodetest" directory, and create a new file called "rgbws.js":

The file is now open and can be edited with the built in Nano Editor.

Write, or paste the following:

**rgbws.js**

```js
const http = require('http').createServer(handler); //require http server, and 
  create server with function handler()
const fs = require('fs'); //require 
  filesystem module
const io = require('socket.io')(http) //require socket.io 
  module and pass the http object (server)
const Gpio = require('pigpio').Gpio, 
  //include pigpio to interact with the GPIO
ledRed = new Gpio(4, {mode: 
  Gpio.OUTPUT}), //use GPIO pin 4 as output for RED
ledGreen = new Gpio(17, 
  {mode: Gpio.OUTPUT}), //use GPIO pin 17 as output for GREEN
ledBlue = new 
  Gpio(27, {mode: Gpio.OUTPUT}), //use GPIO pin 27 as output for BLUE
redRGB 
  = 0, //set starting value of RED variable to off (0 for common cathode)

  greenRGB = 0, //set starting value of GREEN variable to off (0 for common 
  cathode)
blueRGB = 0; //set starting value of BLUE variable to off (0 for 
  common cathode)

//RESET RGB LED
ledRed.digitalWrite(0); // Turn RED 
  LED off
ledGreen.digitalWrite(0); // Turn GREEN LED off

  ledBlue.digitalWrite(0); // Turn BLUE LED off

http.listen(8080); 
  //listen to port 8080

function handler (req, res) { //what to do on 
  requests to port 8080
  fs.readFile(__dirname + '/public/rgb.html', 
  function(err, data) { //read file rgb.html in public folder
    
  if (err) {
      res.writeHead(404, 
  {'Content-Type': 'text/html'}); //display 404 on error
      
  return res.end("404 Not Found");
    }
    
  res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    
  res.write(data); //write data from rgb.html
    return 
  res.end();
  });
}

io.sockets.on('connection', function 
  (socket) {// Web Socket Connection
  socket.on('rgbLed', 
  function(data) { //get light switch status from client
    
  console.log(data); //output data from WebSocket connection to console

    
  //for common cathode RGB LED 0 is fully off, and 255 is fully on
    redRGB=parseInt(data.red);
  
    greenRGB=parseInt(data.green);
    
  blueRGB=parseInt(data.blue);

    ledRed.pwmWrite(redRGB); //set RED LED to specified 
  value
    ledGreen.pwmWrite(greenRGB); //set GREEN LED to 
  specified value
    ledBlue.pwmWrite(blueRGB); //set BLUE 
  LED to specified value
  });
});

process.on('SIGINT', 
  function () { //on ctrl+c
  ledRed.digitalWrite(0); // Turn RED LED 
  off
  ledGreen.digitalWrite(0); // Turn GREEN LED off
  
  ledBlue.digitalWrite(0); // Turn BLUE LED off
  process.exit(); //exit 
  completely
});
```

- Line 1: require http server, and
- Line 3: require
- Line 5: require socket.io
- Line 8: include pigpio to interact with the GPIO
- Line 10: use GPIO pin 4 as output for RED
- Line 12: use GPIO pin 17 as output for GREEN
- Line 14: use GPIO pin 27 as output for BLUE
- Line 16: set starting value of RED variable to off (0 for common cathode)
- Line 18: set starting value of GREEN variable to off (0 for common
- Line 20: set starting value of BLUE variable to off (0 for
- Line 23: RESET RGB LED
- Line 24: Turn RED
- Line 26: Turn GREEN LED off
- Line 28: Turn BLUE LED off
- Line 31: listen to port 8080
- Line 33: what to do on
- Line 36: read file rgb.html in public folder
- Line 40: display 404 on error
- Line 45: write HTML
- Line 47: write data from rgb.html
- Line 54: Web Socket Connection
- Line 56: get light switch status from client
- Line 58: output data from WebSocket connection to console
- Line 61: for common cathode RGB LED 0 is fully off, and 255 is fully on
- Line 68: set RED LED to specified
- Line 70: set GREEN LED to
- Line 72: set BLUE
- Line 78: on ctrl+c
- Line 79: Turn RED LED
- Line 81: Turn GREEN LED off
- Line 83: Turn BLUE LED off
- Line 84: exit

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

Write, or paste the following:

**rgbws.js**

```js
const http = require('http').createServer(handler); //require http server, and 
  create server with function handler()
const fs = require('fs'); //require 
  filesystem module
const io = require('socket.io')(http) //require socket.io 
  module and pass the http object (server)
const Gpio = require('pigpio').Gpio, 
  //include pigpio to interact with the GPIO
ledRed = new Gpio(4, {mode: 
  Gpio.OUTPUT}), //use GPIO pin 4 as output for RED
ledGreen = new Gpio(17, 
  {mode: Gpio.OUTPUT}), //use GPIO pin 17 as output for GREEN
ledBlue = new 
  Gpio(27, {mode: Gpio.OUTPUT}), //use GPIO pin 27 as output for BLUE
redRGB 
  = 255, //set starting value of RED variable to off (255 for common anode)

  greenRGB = 255, //set starting value of GREEN variable to off (255 for common 
  anode)
blueRGB = 255; //set starting value of BLUE variable to off (255 for 
  common anode)

//RESET RGB LED
ledRed.digitalWrite(1); // Turn RED 
  LED off
ledGreen.digitalWrite(1); // Turn GREEN LED off

  ledBlue.digitalWrite(1); // Turn BLUE LED off

http.listen(8080); 
  //listen to port 8080

function handler (req, res) { //what to do on 
  requests to port 8080
  fs.readFile(__dirname + '/public/rgb.html', 
  function(err, data) { //read file rgb.html in public folder
    
  if (err) {
      res.writeHead(404, 
  {'Content-Type': 'text/html'}); //display 404 on error
      
  return res.end("404 Not Found");
    }
    
  res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    
  res.write(data); //write data from rgb.html
    return 
  res.end();
  });
}

io.sockets.on('connection', function 
  (socket) {// Web Socket Connection
  socket.on('rgbLed', 
  function(data) { //get light switch status from client
    
  console.log(data); //output data from WebSocket connection to console

    
  //for common anode RGB LED  255 is fully off, and 0 is fully on, so we 
  have to change the value from the client
    redRGB=255-parseInt(data.red);
  
    greenRGB=255-parseInt(data.green);
    
  blueRGB=255-parseInt(data.blue);

    console.log("rbg: " 
  + redRGB + ", " + greenRGB + ", " + blueRGB); //output converted to console

  
    ledRed.pwmWrite(redRGB); //set RED LED to specified 
  value
    ledGreen.pwmWrite(greenRGB); //set GREEN LED to 
  specified value
    ledBlue.pwmWrite(blueRGB); //set BLUE 
  LED to specified value
  });
});

process.on('SIGINT', 
  function () { //on ctrl+c
  ledRed.digitalWrite(1); // Turn RED LED 
  off
  ledGreen.digitalWrite(1); // Turn GREEN LED off
  
  ledBlue.digitalWrite(1); // Turn BLUE LED off
  process.exit(); //exit 
  completely
});
```

- Line 1: require http server, and
- Line 3: require
- Line 5: require socket.io
- Line 8: include pigpio to interact with the GPIO
- Line 10: use GPIO pin 4 as output for RED
- Line 12: use GPIO pin 17 as output for GREEN
- Line 14: use GPIO pin 27 as output for BLUE
- Line 16: set starting value of RED variable to off (255 for common anode)
- Line 18: set starting value of GREEN variable to off (255 for common
- Line 20: set starting value of BLUE variable to off (255 for
- Line 23: RESET RGB LED
- Line 24: Turn RED
- Line 26: Turn GREEN LED off
- Line 28: Turn BLUE LED off
- Line 31: listen to port 8080
- Line 33: what to do on
- Line 36: read file rgb.html in public folder
- Line 40: display 404 on error
- Line 45: write HTML
- Line 47: write data from rgb.html
- Line 54: Web Socket Connection
- Line 56: get light switch status from client
- Line 58: output data from WebSocket connection to console
- Line 61: for common anode RGB LED  255 is fully off, and 0 is fully on, so we
- Line 70: output converted to console
- Line 73: set RED LED to specified
- Line 75: set GREEN LED to
- Line 77: set BLUE
- Line 83: on ctrl+c
- Line 84: Turn RED LED
- Line 86: Turn GREEN LED off
- Line 88: Turn BLUE LED off
- Line 89: exit

Press "Ctrl+x" to save the code. Confirm with "y", and confirm the name with "Enter".

#### Raspberry Pi and Node.js WebSocket UI

Now it is time add the HTML that allows for user input via WebSocket.

For this we want:

Go to the folder "public":

And create a HTML file, rgb.html:

**rgb.html:**

```js
.slider {
  
    -webkit-appearance: none;
  width: 100%;
  height: 15px;
  
    border-radius: 5px;
  background: #d3d3d3;
  outline: none;
  
    opacity: 0.7;
  -webkit-transition: .2s;
  transition: 
    opacity .2s;
}

.slider:hover {opacity: 1;}

    
.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  
    appearance: none;
  width: 25px;
  height: 25px;
  
    border-radius: 50%;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 
    25px;
  height: 25px;
  border-radius: 50%;
  
    background: #4CAF50;
  cursor: pointer;
}
#redSlider::-webkit-slider-thumb {background: red;}
#redSlider::-moz-range-thumb 
    {background: red;}
#greenSlider::-webkit-slider-thumb {background: 
    green;}
#greenSlider::-moz-range-thumb {background: green;}
#blueSlider::-webkit-slider-thumb 
    {background: blue;}
#blueSlider::-moz-range-thumb {background: blue;}

    



RGB Color

    


    

    

    

    




Or pick a color: 
    



    


    const socket = io(); //load socket.io-client and connect to the host that 
    serves the page
const rgb = w3color("rgb(0,0,0)"); //we use the w3color.js 
    library to keep the color as an object
window.addEventListener("load", 
    function(){ //when page loads
  const rSlider = 
    document.getElementById("redSlider");
  const gSlider = 
    document.getElementById("greenSlider");
  const bSlider = 
    document.getElementById("blueSlider");
  const picker = 
    document.getElementById("pickColor");

  rSlider.addEventListener("change", 
    function() { //add event listener for when red slider changes
    
    rgb.red = this.value; //update the RED color according to the slider
    
    colorShow.style.backgroundColor = rgb.toRgbString(); //update the "Current 
    color"
    socket.emit("rgbLed", rgb); //send the updated 
    color to RGB LED via WebSocket
  });
  
    gSlider.addEventListener("change", function() { //add event listener for 
    when green slider changes
    rgb.green = this.value; 
    //update the GREEN color according to the slider
    
    colorShow.style.backgroundColor = rgb.toRgbString(); //update the "Current 
    color"
    socket.emit("rgbLed", rgb); //send the updated 
    color to RGB LED via WebSocket
  });
  
    bSlider.addEventListener("change", function() { //add event listener for 
    when blue slider changes
    rgb.blue = this.value;  
    //update the BLUE color according to the slider
    
    colorShow.style.backgroundColor = rgb.toRgbString(); //update the "Current 
    color"
    socket.emit("rgbLed", rgb); //send the updated 
    color to RGB LED via WebSocket
  });
  
    picker.addEventListener("input", function() { //add event listener for when 
    colorpicker changes
    rgb.red = w3color(this.value).red; 
    //Update the RED color according to the picker
    
    rgb.green = w3color(this.value).green; //Update the GREEN color according to 
    the picker
    rgb.blue = w3color(this.value).blue; 
    //Update the BLUE color according to the picker
    
    colorShow.style.backgroundColor = rgb.toRgbString();  //update the 
    "Current color"
    rSlider.value = rgb.red;  
    //Update the RED slider position according to the picker
    
    gSlider.value = rgb.green;  //Update the GREEN slider position 
    according to the picker
    bSlider.value = rgb.blue;  
    //Update the BLUE slider position according to the picker
   
    socket.emit("rgbLed", rgb);  //send the updated color to RGB LED via 
    WebSocket
  });
});
```

- Line 78: load socket.io-client and connect to the host that
- Line 80: we use the w3color.js
- Line 83: when page loads
- Line 94: add event listener for when red slider changes
- Line 96: update the RED color according to the slider
- Line 98: update the "Current
- Line 100: send the updated
- Line 104: add event listener for
- Line 107: update the GREEN color according to the slider
- Line 109: update the "Current
- Line 111: send the updated
- Line 115: add event listener for
- Line 118: update the BLUE color according to the slider
- Line 120: update the "Current
- Line 122: send the updated
- Line 126: add event listener for when
- Line 129: Update the RED color according to the picker
- Line 131: Update the GREEN color according to
- Line 134: Update the BLUE color according to the picker
- Line 136: update the
- Line 139: Update the RED slider position according to the picker
- Line 141: Update the GREEN slider position
- Line 144: Update the BLUE slider position according to the picker
- Line 146: send the updated color to RGB LED via

Return to the "nodetest" folder:

Run the code:

> 💡 Note: Since the "pigpio" module uses the pigpio C library, 
  it requires root/sudo privileges to access hardware peripherals (like the 
  GPIO).

Open the website in a browser using http://[RaspberryPi_IP]:8080/

Now the RGB LED should change color depending on the user input.

End the program with Ctrl+c.

### Node.js and Raspberry Pi - Webserver with WebSocket

#### What is WebSocket?

WebSocket enables bidirectional communication in real time over the web.

WebSocket can be run together with a normal HTTP server. You can click a button in a web browser, and enable a GPIO on your Raspberry Pi which turns on a light in your house. All in real time, and with communication going both ways!

In this chapter, we will set up a web server with WebSocket. Then create a browser UI to interact with our earlier example of turning a LED on and off with a button.

#### What Do I Need?

For this tutorial you need a Raspberry Pi. In our examples we use a a Raspberry Pi 3, 
but this tutorial should work for most versions.

For this you need:

Click the links in the list above for descriptions of the different 
components.

> 💡 Note: The resistor you need can be different from what we use depending on the type of LED you use. Most small LEDs only need a small resistor, around 200-500 ohms. It is generally not critical what exact value you use, but the smaller the value of the resistor, the brighter the LED will
shine.

Compared to our earlier example, the only new thing we need is to set up a 
web server, and install the socket.io module.

#### Webserver for Raspberry Pi and Node.js

Following the earlier chapters in this Node.js tutorial, lets set up a web 
server that can serve HTML files.

In our "nodetest" directory create a new directory we can use for static html files:

Now lets set up a webserver. Create a Node.js file that opens the requested 
file and returns the content to the client. If anything goes wrong, throw a 404 
error.

**webserver.js:**

```js
const http = require('http').createServer(handler); //require http server, and 
    create server with function handler()
const fs = require('fs'); //require filesystem module

http.listen(8080); //listen to port 8080


    function handler (req, res) { //create server
  fs.readFile(__dirname + '/public/index.html', function(err, data) { //read 
    file index.html in public folder
    if (err) 
    {
      res.writeHead(404, 
    {'Content-Type': 'text/html'}); //display 404 on error
      
    return res.end("404 Not Found");
    } 
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    
    return res.end();
  });
}
```

- Line 1: require http server, and
- Line 3: require filesystem module
- Line 5: listen to port 8080
- Line 8: create server
- Line 9: read
- Line 14: display 404 on error
- Line 18: write HTML
- Line 19: write data from index.html

Go to the folder "public":

And create a HTML file, index.html:

**index.html:**

```js
Control LED light
LED
```

This file will not have any functionality yet. For now it is just a 
placeholder. Lets see if the webserver is working:

Open the website in a browser using http://[RaspberryPi_IP]:8080/:

The webserver should now be up and running, and we can move on to the 
WebSocket part.

#### Install socket.io for Node.js

With the webserver set up, update your Raspberry Pi system packages to their latest versions.

Update your system package list:

Upgrade all your installed packages to their latest version:

> 💡 Doing this regularly will keep your Raspberry Pi installation up to date.

To download and install newest version of socket.io, use the following command:

#### Adding WebSocket to our Webserver

Now we can use WebSocket in our application. Lets update our index.html 
file:

**index.html:**

```js
Control LED 
    light


 
    

const socket = io(); 
    //load socket.io-client and connect to the host that serves the page

    window.addEventListener("load", function(){ //when page loads
  var 
    lightbox = document.getElementById("light"); 
  
    lightbox.addEventListener("change", function() { //add event listener for 
    when checkbox changes
    socket.emit("light", Number(this.checked)); 
    //send button status to server (as 1 or 0)
  });
});
socket.on('light', 
    function (data) { //get button status from client
  
    document.getElementById("light").checked = data; //change checkbox according 
    to push button on Raspberry Pi
  socket.emit("light", data); //send 
    push button status to back to server
});
```

- Line 9: load socket.io-client and connect to the host that serves the page
- Line 11: when page loads
- Line 15: add event listener for
- Line 18: send button status to server (as 1 or 0)
- Line 22: get button status from client
- Line 24: change checkbox according
- Line 26: send

And our webserver.js file:

**webserver.js:**

```js
const http = require('http').createServer(handler); //require http server, and 
    create server with function handler()
const fs = require('fs'); //require filesystem module
const io 
    = require('socket.io')(http) //require socket.io module and pass the http 
    object (server)

http.listen(8080); //listen to port 8080


    function handler (req, res) { //create server
  fs.readFile(__dirname + '/public/index.html', function(err, data) { //read 
    file index.html in public folder
    if (err) 
    {
      res.writeHead(404, 
    {'Content-Type': 'text/html'}); //display 404 on error
      
    return res.end("404 Not Found");
    } 
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    
    return res.end();
  });
}


    io.sockets.on('connection', function (socket) {// WebSocket Connection
  
    let lightvalue = 0; //static variable for current status
  socket.on('light', 
    function(data) { //get light switch status from client
    
    lightvalue = data;
    if (lightvalue) {
      
    console.log(lightvalue); //turn LED on or off, for now we will just show it 
    in console.log
    }
  });
});
```

- Line 1: require http server, and
- Line 3: require filesystem module
- Line 5: require socket.io module and pass the http
- Line 8: listen to port 8080
- Line 11: create server
- Line 12: read
- Line 17: display 404 on error
- Line 21: write HTML
- Line 22: write data from index.html
- Line 29: WebSocket Connection
- Line 31: static variable for current status
- Line 33: get light switch status from client
- Line 38: turn LED on or off, for now we will just show it

Lets test the server:

Open the website in a browser using http://[RaspberryPi_IP]:8080/:

Now the server should output all the changes to the checkbox to the console 
on the Raspberry Pi.

The client is sending the changes to the server, and the server is 
responding.

Lets add the push button 
controlled LED from a previous chapter.

#### Adding Hardware, and sending a response to the Client

Lets update our webserver.js file again. We will use a lot of the code from 
the Pushbutton controlled LED chapter.

**webserver.js:**

```js
const http = require('http').createServer(handler); //require http server, and 
    create server with function handler()
const fs = require('fs'); //require filesystem module
const io 
    = require('socket.io')(http) //require socket.io module and pass the http 
    object (server)
const Gpio = require('onoff').Gpio; //include onoff to 
    interact with the GPIO
const LED = new Gpio(4, 'out'); //use GPIO pin 4 as 
    output
const pushButton = new Gpio(17, 'in', 'both'); //use GPIO pin 17 as 
    input, and 'both' button presses, and releases should be handled


    http.listen(8080); //listen to port 8080

function handler (req, res) 
    { //create server
  fs.readFile(__dirname 
    + '/public/index.html', function(err, data) { //read file index.html in 
    public folder
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'}); //display 404 on error
      
    return res.end("404 Not Found");
    } 
    res.writeHead(200, {'Content-Type': 'text/html'}); //write HTML
    res.write(data); //write data from index.html
    
    return res.end();
  });
}


    io.sockets.on('connection', function (socket) {// WebSocket Connection
  
    let lightvalue = 0; //static variable for current status
  
    pushButton.watch(function (err, value) { //Watch for hardware interrupts on 
    pushButton
    if (err) { //if an error
      
    console.error('There was an error', err); //output error message to console
      
    return;
    }
    lightvalue = value;
    
    socket.emit('light', lightvalue); //send button status to client
  
    });
  socket.on('light', function(data) { //get light switch status 
    from client
    lightvalue = data;
    
    if (lightvalue != LED.readSync()) { //only change LED if status has changed
      
    LED.writeSync(lightvalue); //turn LED on or off
    }
  
    });
});

process.on('SIGINT', function () { //on ctrl+c
  
    LED.writeSync(0); // Turn LED off
  LED.unexport(); // Unexport LED 
    GPIO to free resources
  pushButton.unexport(); // Unexport Button 
    GPIO to free resources
  process.exit(); //exit completely
});
```

- Line 1: require http server, and
- Line 3: require filesystem module
- Line 5: require socket.io module and pass the http
- Line 7: include onoff to
- Line 9: use GPIO pin 4 as
- Line 11: use GPIO pin 17 as
- Line 15: listen to port 8080
- Line 18: create server
- Line 20: read file index.html in
- Line 23: display 404 on error
- Line 27: write HTML
- Line 28: write data from index.html
- Line 35: WebSocket Connection
- Line 37: static variable for current status
- Line 39: Watch for hardware interrupts on
- Line 41: if an error
- Line 43: output error message to console
- Line 49: send button status to client
- Line 52: get light switch status
- Line 56: only change LED if status has changed
- Line 58: turn LED on or off
- Line 64: on ctrl+c
- Line 66: Turn LED off
- Line 67: Unexport LED
- Line 69: Unexport Button
- Line 71: exit completely

Lets test the server:

Open the website in a browser using http://[RaspberryPi_IP]:8080/:

Now the server should output all the changes to the checkbox to the console 
on the Raspberry Pi.

The client is sending the changes to the server, and the server is 
responding.

End the program with Ctrl+c.

### Project 1: CLI Todo App

#### What You'll Build

A command-line todo app that saves tasks to a JSON file.

```js
$ node todo.js add "Learn Node.js"
✅ Added: Learn Node.js

$ node todo.js list
📋 Your tasks:
  ○ 1. Learn Node.js

$ node todo.js done 1
✅ Completed: Learn Node.js

$ node todo.js list
📋 Your tasks:
  ✓ 1. Learn Node.js
```

#### Skills Used

- Node.js `fs` module (file system)
- `process.argv` for command-line arguments
- JSON parsing and stringifying
- No npm packages needed!

```js
// todo.js
const fs = require('fs');
const path = require('path');

const TODO_FILE = path.join(__dirname, 'todos.json');

// Load todos from file
function loadTodos() {
  try {
    return JSON.parse(fs.readFileSync(TODO_FILE, 'utf8'));
  } catch {
    return [];
  }
}

// Save todos to file
function saveTodos(todos) {
  fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
}

// Add a new todo
function addTodo(task) {
  const todos = loadTodos();
  const newTodo = { id: Date.now(), task, completed: false };
  todos.push(newTodo);
  saveTodos(todos);
  console.log(`✅ Added: ${task}`);
}

// List all todos
function listTodos() {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log('📭 No tasks. Add one with: node todo.js add "Your task"');
    return;
  }
  console.log('\n📋 Your tasks:');
  todos.forEach(todo => {
    const status = todo.completed ? '✓' : '○';
    console.log(`  ${status} ${todo.id}. ${todo.task}`);
  });
  console.log('');
}

// Mark todo as completed
function completeTodo(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === parseInt(id));
  if (!todo) {
    console.log(`❌ Task ${id} not found`);
    return;
  }
  todo.completed = true;
  saveTodos(todos);
  console.log(`✅ Completed: ${todo.task}`);
}

// Delete a todo
function deleteTodo(id) {
  let todos = loadTodos();
  const todo = todos.find(t => t.id === parseInt(id));
  if (!todo) {
    console.log(`❌ Task ${id} not found`);
    return;
  }
  todos = todos.filter(t => t.id !== parseInt(id));
  saveTodos(todos);
  console.log(`🗑️ Deleted: ${todo.task}`);
}

// ─── Main: parse command line ───────────────────────────────
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'add':
    if (!arg) console.log('Usage: node todo.js add "Your task"');
    else addTodo(arg);
    break;
  case 'list':
    listTodos();
    break;
  case 'done':
    if (!arg) console.log('Usage: node todo.js done <id>');
    else completeTodo(arg);
    break;
  case 'delete':
    if (!arg) console.log('Usage: node todo.js delete <id>');
    else deleteTodo(arg);
    break;
  default:
    console.log(`
📚 Todo CLI App Usage:
  node todo.js add "task"    → Add a new task
  node todo.js list          → Show all tasks
  node todo.js done <id>     → Mark task as complete
  node todo.js delete <id>   → Delete a task
    `);
}
```

```js
node todo.js add "Buy groceries"
node todo.js add "Learn MERN"
node todo.js add "Build full-stack app"
node todo.js list
node todo.js done 1
node todo.js list
node todo.js delete 2
node todo.js list
```

```js
process.argv = ['node', 'todo.js', 'add', 'Buy groceries']
                  [0]      [1]       [2]        [3]
                                  command       arg
```

The `todos.json` file is created automatically:

```js
[
  {
    "id": 1718000000000,
    "task": "Buy groceries",
    "completed": false
  }
]
```

### Project 2: Task API — Express + MongoDB

#### What You'll Build

A complete REST API for task management with MongoDB.

```js
GET    /api/tasks       → get all tasks
POST   /api/tasks       → create a task
GET    /api/tasks/:id   → get one task
PUT    /api/tasks/:id   → update a task
DELETE /api/tasks/:id   → delete a task
```

#### Skills Used

- Express.js routing
- MongoDB with Mongoose
- CRUD operations
- Environment variables
- CORS

```js
mkdir task-api && cd task-api
npm init -y
npm install express mongoose dotenv cors
npm install -D nodemon
```

```js
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

```js
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskdb
```

```js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  completed:   { type: Boolean, default: false },
  priority:    { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
```

```js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('DB error:', err));

// ─── ROUTES ──────────────────────────────────────────────

// GET all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single task
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });

    const task = await Task.create({ title, description, priority });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server on http://localhost:${process.env.PORT}`);
});
```

```js
# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MERN","priority":"high"}'

# Get all tasks
curl http://localhost:5000/api/tasks

# Update task (replace :id with actual MongoDB _id)
curl -X PUT http://localhost:5000/api/tasks/:id \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete task
curl -X DELETE http://localhost:5000/api/tasks/:id
```

```js
# Terminal 1: Start MongoDB
sudo service mongod start

# Terminal 2: Start API
npm run dev

# Open Thunder Client / Postman:
# http://localhost:5000/api/tasks
```

```js
task-api/
├── .env
├── server.js
├── models/
│   └── Task.js
└── package.json
```

### Project 3: Full Stack Task Manager

#### What You'll Build

A complete task management app with:
- React frontend (Vite)
- Express backend API
- MongoDB database
- Full CRUD operations

```js
┌─────────────────────────────────────────────────────────────┐
│                    FULL STACK APP                           │
│                                                             │
│   React (5173)  ←→  Express (5000)  ←→  MongoDB (27017)   │
│                                                             │
│   ✅ Add tasks         ✅ Mark complete                     │
│   ✅ Edit tasks        ✅ Set priority                      │
│   ✅ Delete tasks      ✅ Persists to DB                    │
└─────────────────────────────────────────────────────────────┘
```

```js
task-manager/
├── backend/
│   ├── .env
│   ├── server.js
│   ├── models/Task.js
│   ├── routes/tasks.js
│   ├── controllers/taskController.js
│   └── middleware/errorHandler.js
│
└── frontend/
    ├── .env
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── components/
    │   │   ├── TaskList.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── TaskItem.jsx
    │   └── services/api.js
    └── package.json
```

#### Step 1: Backend

> **Use Project 2** (task-api) as your backend. Copy that folder as `backend/`.

Or build fresh:

```js
mkdir task-manager && cd task-manager
mkdir backend && cd backend
npm init -y
npm install express mongoose cors dotenv
npm install -D nodemon
```

See `projects/02-task-api/README.md` for the full backend code.

```js
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

**frontend/.env**

```js
VITE_API_URL=http://localhost:5000/api
```

```js
# Terminal 1 — Backend
cd backend && npm run dev
# ✅ MongoDB connected
# 🚀 Server on http://localhost:5000

# Terminal 2 — Frontend
cd frontend && npm run dev
# ➜ Local: http://localhost:5173/
```

Open http://localhost:5173 in your browser.

#### Full Source Code

> All frontend source code is in `21-full-stack-integration-crud.md` — the capstone lesson file. Copy the components from there into this project's `src/` folder.

**Files to copy from `21-full-stack-integration-crud.md`:**
- `src/services/api.js`
- `src/components/TaskItem.jsx`
- `src/components/TaskForm.jsx`
- `src/components/TaskList.jsx`
- `src/App.jsx`
- `src/App.css`

```js
User fills form
    ↓
TaskForm.jsx calls onAdd(taskData)
    ↓
TaskList.jsx calls api.createTask(taskData)
    ↓
api.js sends POST to http://localhost:5000/api/tasks
    ↓
Express routes/tasks.js → taskController.createTask
    ↓
Mongoose saves to MongoDB
    ↓
Express returns saved task (with _id)
    ↓
React adds task to state → UI updates instantly
```

```js
Zone 1 (Node.js)  → JavaScript runtime, modules, npm
Zone 2 (Express)  → HTTP server, routes, middleware, env vars
Zone 3 (MongoDB)  → Database, Mongoose, CRUD, schemas
Zone 4 (React)    → Components, state, hooks, fetch

All 4 zones working together = MERN Stack Developer! 🚀
```

---

## Module: Express

### Express.js Introduction

#### 🤔 Why Express? What Problem Does It Solve?

You *can* build a web server with pure Node.js. But raw Node.js is like building a house with just a hammer and nails — *possible*, but painfully slow.

Express is the **power drill** that makes the same job 10× faster and cleaner.

```js
┌──────────────────────────────────────────────────────────────┐
│              RAW NODE.JS vs EXPRESS.JS                       │
│                                                              │
│  RAW NODE.JS:                                                │
│  ┌────────────────────────────────────────────────┐          │
│  │  const http = require('http');                │          │
│  │                                               │          │
│  │  const server = http.createServer((req, res) => { │       │
│  │    if (req.url === '/' && req.method === 'GET') { │       │
│  │      res.writeHead(200, {'Content-Type': 'application/json'}); │
│  │      res.end(JSON.stringify({ ok: true }));   │          │
│  │    } else if (req.url === '/users') { ... }   │          │
│  │    else if (req.url === '/products') { ... }  │          │
│  │    // gets very messy very fast               │          │
│  │  });                                          │          │
│  │  server.listen(3000);                         │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  EXPRESS (same result, 80% less code):                       │
│  ┌────────────────────────────────────────────────┐          │
│  │  const app = express();                       │          │
│  │  app.get('/', (req, res) => res.json({ ok: true })); │    │
│  │  app.get('/users', getAllUsers);              │          │
│  │  app.get('/products', getAllProducts);        │          │
│  │  app.listen(3000);                            │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

> 💡 **Beginner Tip:** Express doesn't replace Node.js — it's *built on top of* Node.js. Think of it like a really nice wrapper.

#### 🌐 How the Web Works (The Big Picture)

Before writing any code, let's understand what a web server actually does:

```js
┌──────────────────────────────────────────────────────────────┐
│              THE FULL REQUEST-RESPONSE CYCLE                 │
│                                                              │
│  YOUR BROWSER                    YOUR EXPRESS APP            │
│  ┌─────────────┐                 ┌──────────────────┐        │
│  │             │                 │                  │        │
│  │  You visit: │                 │                  │        │
│  │  /products  │                 │                  │        │
│  │             │──── REQUEST ───►│                  │        │
│  │             │   GET /products │  Express router  │        │
│  │             │                 │  finds the right │        │
│  │             │                 │  handler...      │        │
│  │             │                 │       │          │        │
│  │             │                 │       ▼          │        │
│  │             │                 │  Talks to MongoDB│        │
│  │             │                 │  Gets products   │        │
│  │             │                 │       │          │        │
│  │             │◄─── RESPONSE ───│       ▼          │        │
│  │  Shows list │  JSON / HTML    │  Sends response  │        │
│  │  of products│                 │                  │        │
│  └─────────────┘                 └──────────────────┘        │
│                                                              │
│  This whole cycle happens in milliseconds!                   │
└──────────────────────────────────────────────────────────────┘
```

```js
# In your project folder:
npm init -y
npm install express
```

```js
// server.js
const express = require('express');
const app = express();

// Route: when someone visits the homepage
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// Start listening for requests
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
```

```js
node server.js
# Server running on http://localhost:3000

# Open browser → http://localhost:3000
# You should see: Hello from Express!
```

#### 📬 HTTP Methods: The 5 Verbs

Every request has a "verb" that says *what you want to do*:

```js
┌──────────────────────────────────────────────────────────────┐
│                   THE 5 HTTP VERBS                           │
│                                                              │
│  GET    → Read / Fetch data                                  │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like asking a waiter: "Show me the menu"     │          │
│  │  GET /products → get all products             │          │
│  │  GET /products/5 → get product with ID 5      │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  POST   → Create new data                                    │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like telling a waiter: "I'd like to order X" │          │
│  │  POST /products → create a new product        │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  PUT    → Replace/Update (send the WHOLE thing)              │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like replacing your entire order             │          │
│  │  PUT /products/5 → replace product 5 fully    │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  PATCH  → Partial Update (send only WHAT CHANGED)            │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like saying "actually, no pickles please"    │          │
│  │  PATCH /products/5 → change just the price    │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  DELETE → Remove data                                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  Like cancelling your order                   │          │
│  │  DELETE /products/5 → delete product 5        │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 🛣️ RESTful API Convention

REST is a set of **rules for naming your API routes** that the whole world agreed on:

```js
┌──────────────────────────────────────────────────────────────┐
│                  REST API NAMING RULES                       │
│                                                              │
│  Resource: products                                          │
│                                                              │
│  Action          Method   URL                               │
│  ─────────────────────────────────────────────────────────  │
│  Get all         GET      /products                         │
│  Get one         GET      /products/:id                     │
│  Create new      POST     /products                         │
│  Replace one     PUT      /products/:id                     │
│  Partial update  PATCH    /products/:id                     │
│  Delete one      DELETE   /products/:id                     │
│                                                              │
│  :id is a "URL parameter" — it gets replaced with real ID   │
│  /products/42  → req.params.id = '42'                        │
│  /products/99  → req.params.id = '99'                        │
└──────────────────────────────────────────────────────────────┘
```

In Express code:

```js
app.get('/products',       getAllProducts);   // GET all
app.get('/products/:id',   getProductById);  // GET one
app.post('/products',      createProduct);   // CREATE
app.put('/products/:id',   updateProduct);   // REPLACE
app.patch('/products/:id', patchProduct);    // PARTIAL
app.delete('/products/:id',deleteProduct);   // DELETE
```

#### 📨 The Request Object (`req`)

The `req` (request) object is everything the client *sent to you*:

```js
┌──────────────────────────────────────────────────────────────┐
│                  THE REQUEST OBJECT                          │
│                                                              │
│  Browser sends:  GET /products/42?color=red                  │
│                                                              │
│  In your handler:                                            │
│  ┌────────────────────────────────────────────────┐          │
│  │                                               │          │
│  │  req.method     → 'GET'                       │          │
│  │                   (what HTTP verb was used?)  │          │
│  │                                               │          │
│  │  req.url        → '/products/42?color=red'    │          │
│  │                   (the full URL path)         │          │
│  │                                               │          │
│  │  req.params.id  → '42'                        │          │
│  │                   (:id from the route)        │          │
│  │                                               │          │
│  │  req.query.color → 'red'                      │          │
│  │                   (?color=red after ?)        │          │
│  │                                               │          │
│  │  req.body       → { name: 'Shoe', price: 50 } │         │
│  │                   (data sent in POST body)    │          │
│  │                                               │          │
│  │  req.headers    → { 'content-type': '...' }   │          │
│  │                   (technical info about req)  │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 📤 The Response Object (`res`)

The `res` (response) object is how you *send something back*:

```js
┌──────────────────────────────────────────────────────────────┐
│                  THE RESPONSE OBJECT                         │
│                                                              │
│  res.send('Hello!')          → Send a string                 │
│  res.json({ key: 'value' }) → Send JSON data                 │
│  res.status(404).json({...}) → Set status then send JSON     │
│  res.redirect('/other-page') → Send user to another URL      │
│  res.sendFile('/path/file')  → Send a file                   │
│                                                              │
│  Common status codes:                                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  200  OK               (success)              │          │
│  │  201  Created          (POST success)          │          │
│  │  400  Bad Request      (you sent bad data)     │          │
│  │  401  Unauthorized     (not logged in)         │          │
│  │  403  Forbidden        (logged in, no access)  │          │
│  │  404  Not Found        (route doesn't exist)   │          │
│  │  500  Server Error     (our code crashed)      │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 🔧 Middleware: Code That Runs Between Request and Response

Middleware is like a **security checkpoint** or **baggage scanner** at an airport.  
Every request passes through it before reaching its destination.

```js
┌──────────────────────────────────────────────────────────────┐
│                  MIDDLEWARE FLOW                             │
│                                                              │
│  Request arrives                                             │
│       │                                                      │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 1: express.json()    │                        │
│  │  (parse JSON body)               │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 2: logger            │                        │
│  │  (log the request to console)    │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  Middleware 3: auth check        │                        │
│  │  (is this user logged in?)       │                        │
│  └──────────────────┬───────────────┘                        │
│                     │ next()                                 │
│       ▼                                                      │
│  ┌──────────────────────────────────┐                        │
│  │  YOUR ROUTE HANDLER              │                        │
│  │  app.get('/products', ...)       │                        │
│  └──────────────────────────────────┘                        │
│                     │                                        │
│       ▼                                                      │
│  Response sent back to browser                               │
└──────────────────────────────────────────────────────────────┘
```

```js
// Most important middlewares to always include:
app.use(express.json());                       // parse JSON body
app.use(express.urlencoded({ extended: true })); // parse form data
```

#### 📋 Complete Starter Template

This is your go-to boilerplate for every Express project:

```js
const express = require('express');
require('dotenv').config();  // load .env variables

const app = express();
const PORT = process.env.PORT || 3000;

// ─────────────────────────────────────────
// MIDDLEWARE (process every request)
// ─────────────────────────────────────────
app.use(express.json());                        // read JSON body
app.use(express.urlencoded({ extended: true })); // read form data

// ─────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'API running', status: 'ok' });
});

app.get('/products', (req, res) => {
  res.json({ products: [] });
});

// ─────────────────────────────────────────
// ERROR HANDLERS (put these LAST)
// ─────────────────────────────────────────

// 404 — route not found
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// 500 — server errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong' });
});

// ─────────────────────────────────────────
// START
// ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  EXPRESS CHEAT SHEET                         │
│                                                              │
│  Install:        npm install express                         │
│  Import:         const express = require('express')          │
│  Create app:     const app = express()                       │
│                                                              │
│  Routes:                                                     │
│    app.get(path, handler)    → read                         │
│    app.post(path, handler)   → create                       │
│    app.put(path, handler)    → replace                      │
│    app.patch(path, handler)  → update                       │
│    app.delete(path, handler) → delete                       │
│                                                              │
│  Middleware:                                                  │
│    app.use(express.json())   → read JSON bodies             │
│                                                              │
│  Start server:                                               │
│    app.listen(3000, () => console.log('Running'))           │
│                                                              │
│  Request data:                                               │
│    req.params.id  → /products/:id                           │
│    req.query.name → /products?name=shoe                     │
│    req.body       → POST body (needs express.json())        │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** Creating HTTP Servers — static files, serving HTML, and Socket.io setup!

**⚡ Try It**

Simulate an Express-style route handler and print the response

```js
// Simulate a simple Express handler
const req = { url: "/hello", method: "GET" };
const res = { send: (msg) => console.log(msg) };

function handler(req, res) {
  res.send("Hello from Express!");
}

handler(req, res);
```

**Hints:**
- res.send() is Express's response method
- Call the handler function at the bottom

**⚔️ Challenge**

Write a handler function that calls res.send() with "Express is running".

```js
const res = { send: (msg) => console.log(msg) };

function myHandler(res) {
  // call res.send with "Express is running"
}

myHandler(res);
```

**Hints:**
- res.send("Express is running")

### Creating an HTTP Server

```js
// Raw http (verbose)
const http = require('http');
const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify({ ok: true }));
  }
});
server.listen(3000);

// Express (clean)
const app = express();
app.get('/', (req, res) => res.json({ ok: true }));
app.listen(3000);
```

```js
const express = require('express');
const http = require('http');

const app = express();

// Option 1: Express built-in
app.listen(3000, () => console.log('Up!'));

// Option 2: Manual http.Server (needed for Socket.io)
const server = http.createServer(app);
server.listen(3000, () => console.log('Up!'));
```

```js
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <body><h1>Hello World</h1></body>
    </html>
  `);
});

// Better: serve static files
app.use(express.static('public'));
// public/index.html → auto-served at /
```

```js
public/
├── index.html
├── style.css
└── app.js
```

```js
app.use(express.static('public'));
// GET /index.html   → public/index.html
// GET /style.css    → public/style.css
```

```js
app.listen(port)                  → start server
app.use(express.static('public')) → serve static files
http.createServer(app)            → for Socket.io
```

**⚡ Try It**

Simulate reading req.url and print a route response

```js
const req = { url: "/about", method: "GET" };
const res = { send: (m) => console.log(m) };

if (req.url === "/about") {
  res.send("About page");
} else {
  res.send("Home page");
}
```

**Hints:**
- The if/else checks req.url
- Change req.url to "/" to see the other branch

**⚔️ Challenge**

Print "POST request received" if req.method is "POST".

```js
const req = { url: "/submit", method: "POST" };
const res = { send: (m) => console.log(m) };

// Check req.method and respond
```

**Hints:**
- Use if (req.method === "POST")

### URL Module & Routing

```js
// :id is a URL parameter
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ userId: id });
});

// Multiple params
app.get('/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
  res.json({ userId, postId });
});
```

```js
// GET /search?q=node&page=2
app.get('/search', (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  res.json({ query: q, page, limit });
});
```

```js
// routes/users.js
const express = require('express');
const router = express.Router();

router.get('/',    getAllUsers);
router.get('/:id', getUserById);
router.post('/',   createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;

// app.js
const userRoutes = require('./routes/users');
app.use('/users', userRoutes);
// GET /users → getAllUsers
// GET /users/:id → getUserById
```

```js
app.js
  │
  ├── app.use('/users',    require('./routes/users'))
  ├── app.use('/products', require('./routes/products'))
  └── app.use('/auth',     require('./routes/auth'))
```

```js
// Optional parameter
app.get('/users/:id?', (req, res) => {
  if (req.params.id) {
    res.json({ user: req.params.id });
  } else {
    res.json({ all: true });
  }
});

// Catch-all
app.get('*', (req, res) => {
  res.status(404).json({ error: 'Not found' });
});
```

```js
req.params.id      → /users/:id
req.query.name     → /users?name=ali
express.Router()   → modular routing
app.use('/prefix', router) → mount router
```

**⚡ Try It**

Parse a URL query string and print a value

```js
const url = require("url");
const addr = "http://localhost:3000/search?q=nodejs&page=2";
const q = url.parse(addr, true);
console.log(q.query.q);
```

**Hints:**
- url.parse(addr, true).query gives you the query as an object

**⚔️ Challenge**

From the URL "http://localhost:3000/user?name=Kibria", print the name query param.

```js
const url = require("url");
const addr = "http://localhost:3000/user?name=Kibria";
// Parse and print the name
```

**Hints:**
- url.parse(addr, true).query.name

### Node Modules & require()

```js
my-api/
├── app.js              ← entry point
├── routes/
│   ├── users.js
│   └── products.js
├── controllers/
│   ├── userController.js
│   └── productController.js
├── models/
│   └── User.js
├── middleware/
│   ├── auth.js
│   └── validate.js
└── utils/
    └── helpers.js
```

```js
// controllers/userController.js
const User = require('../models/User');

exports.getAll = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.getOne = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
};

exports.create = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};
```

```js
// routes/users.js
const router = require('express').Router();
const { getAll, getOne, create } = require('../controllers/userController');

router.get('/',    getAll);
router.get('/:id', getOne);
router.post('/',   create);

module.exports = router;
```

```js
// app.js
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);
```

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Usage
const auth = require('./middleware/auth');
router.get('/profile', auth, getProfile);
```

```js
Separate concerns:
routes/       → URL + HTTP method mapping
controllers/  → business logic
models/       → data schema
middleware/   → reusable request handlers
utils/        → helper functions
```

**⚡ Try It**

Simulate a module export and import

```js
// Simulating module.exports
const greet = (name) => `Hello, ${name}!`;

// Simulate require
const greeting = greet;
console.log(greeting("Express"));
```

**Hints:**
- module.exports exposes functions to other files
- require() imports them

**⚔️ Challenge**

Create a function add(a, b) and print add(3, 4).

```js
// Define add and print the result
```

**Hints:**
- function add(a, b) { return a + b; }
- console.log(add(3, 4))

### NPM – Package Manager

```js
# Core
npm install express          # web framework
npm install dotenv           # environment variables
npm install cors             # cross-origin requests

# Auth
npm install bcryptjs         # password hashing
npm install jsonwebtoken     # JWT tokens

# Database
npm install mongoose         # MongoDB ODM
npm install mysql2           # MySQL driver

# Validation
npm install express-validator # input validation
npm install joi              # schema validation

# File upload
npm install multer           # multipart/form-data

# Dev tools
npm install -D nodemon       # auto-restart
npm install -D morgan        # HTTP request logger
```

```js
{
  "name": "mern-api",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start":  "node server.js",
    "dev":    "nodemon server.js",
    "test":   "jest"
  },
  "dependencies": {
    "bcryptjs":   "^2.4.3",
    "cors":       "^2.8.5",
    "dotenv":     "^16.0.0",
    "express":    "^4.18.2",
    "jsonwebtoken": "^9.0.0",
    "mongoose":   "^7.0.0",
    "multer":     "^1.4.5"
  },
  "devDependencies": {
    "morgan":  "^1.10.0",
    "nodemon": "^3.0.0"
  }
}
```

```js
PORT=5000
MONGO_URI=mongodb://localhost:27017/myapp
JWT_SECRET=supersecretkey123
NODE_ENV=development
```

```js
mkdir my-api && cd my-api
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon morgan
touch server.js .env .gitignore
echo "node_modules\n.env" > .gitignore
```

```js
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon morgan

npm run dev    → nodemon (development)
npm start      → node (production)
```

**⚡ Try It**

Print the keys of a simulated package.json

```js
const pkg = {
  name: "my-express-app",
  version: "1.0.0",
  dependencies: { express: "^4.18.0" }
};
console.log(Object.keys(pkg).join(", "));
```

**Hints:**
- Object.keys() returns an array of the top-level keys

**⚔️ Challenge**

Print the express version from the dependencies object above.

```js
const deps = { express: "^4.18.0", cors: "^2.8.5" };
// Print the express version string
```

**Hints:**
- deps.express

### File System Module

```js
const path = require('path');

// Serve static assets
app.use('/static', express.static(path.join(__dirname, 'public')));

// Send a specific file
app.get('/download', (req, res) => {
  const file = path.join(__dirname, 'files', 'report.pdf');
  res.download(file);              // triggers download in browser
  // res.sendFile(file);           // displays in browser
});
```

```js
const fs = require('fs').promises;
const path = require('path');

// Read a JSON config
app.get('/config', async (req, res) => {
  const raw = await fs.readFile(path.join(__dirname, 'config.json'), 'utf8');
  res.json(JSON.parse(raw));
});

// Append to a log file
app.post('/log', async (req, res) => {
  const entry = `${new Date().toISOString()} - ${req.body.message}\n`;
  await fs.appendFile('app.log', entry);
  res.json({ logged: true });
});
```

```js
// Generate and send a report
app.get('/report', async (req, res) => {
  const data = await getReportData();
  const csv = data.map(row => Object.values(row).join(',')).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=report.csv');
  res.send(csv);
});
```

```js
// ❌ Brittle — breaks if cwd changes
fs.readFile('data/users.json');

// ✅ Always use __dirname for relative paths
fs.readFile(path.join(__dirname, 'data', 'users.json'));
```

```js
app.get('/files/:filename', async (req, res) => {
  const filepath = path.join(__dirname, 'uploads', req.params.filename);

  try {
    await fs.access(filepath);
    res.sendFile(filepath);
  } catch {
    res.status(404).json({ error: 'File not found' });
  }
});
```

```js
express.static('public')         → serve folder
res.sendFile(path)                → send file
res.download(path)                → force download
path.join(__dirname, 'file')      → safe file path
```

**⚡ Try It**

Simulate reading a file and printing its content

```js
// Simulate fs.readFile result
const fileContent = "Hello from file!";
console.log(fileContent.toString());
```

**Hints:**
- fs.readFile gives you a Buffer — call .toString() to get text

**⚔️ Challenge**

Simulate appending to a file by joining two strings and printing the result.

```js
const existing = "Line 1\n";
const newLine = "Line 2\n";
// Print them joined together
```

**Hints:**
- Use existing + newLine or template literals

### Environment Variables & dotenv

```js
// ❌ NEVER DO THIS - Your secret is now public!
const DB_PASSWORD = "MySecretPassword123";
const API_KEY = "sk_live_abc123def456";
```

If you commit this code to GitHub, anyone can see your passwords and API keys.
Bots will find them and hack your account within minutes.

```js
Your Project/
├── .env              ← NOT committed to git (contains secrets)
├── .gitignore        ← lists .env
├── config.js         ← reads from .env
└── app.js
```

```js
npm install dotenv
```

```js
# .env
PORT=5000
MONGO_URI=mongodb://localhost:27017/myapp
JWT_SECRET=SuperSecretKeyChangeThis123!
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
NODE_ENV=development
```

```js
# .gitignore
node_modules/
.env
.DS_Store
```

```js
// config.js
require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  emailUser: process.env.EMAIL_USER,
  emailPass: process.env.EMAIL_PASS,
  isProd: process.env.NODE_ENV === 'production'
};
```

```js
// server.js
const config = require('./config');

console.log(config.port);    // 5000
console.log(config.isProd);  // false

app.listen(config.port, () => {
  console.log(`Server on port ${config.port}`);
});
```

```js
# SERVER
PORT=5000
NODE_ENV=production

# DATABASE
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/myapp
MONGO_URI_DEV=mongodb://localhost:27017/myapp_dev

# AUTH
JWT_SECRET=your-very-long-random-string-here
JWT_EXPIRES_IN=7d

# EMAIL
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=noreply@myapp.com
EMAIL_PASS=abcd efgh ijkl mnop

# CLOUD STORAGE
AWS_ACCESS_KEY_ID=AKIA...
AWS_SECRET_ACCESS_KEY=...
S3_BUCKET=myapp-uploads

# FRONTEND (for CORS)
CLIENT_URL=http://localhost:5173
```

```js
# .env (must start with VITE_)
VITE_API_URL=http://localhost:5000
VITE_MAPBOX_TOKEN=pk.abc123...
```

```js
// In React component
const apiUrl = import.meta.env.VITE_API_URL;
const mapToken = import.meta.env.VITE_MAPBOX_TOKEN;

fetch(`${apiUrl}/users`)
```

```js
// ❌ Wrong order — dotenv must be FIRST
const express = require('express');
require('dotenv').config();  // Too late!

// ✅ Correct — dotenv first
require('dotenv').config();
const express = require('express');
```

```js
# ❌ Spaces in .env values
JWT_SECRET=my secret   # WRONG — space causes bug
JWT_SECRET=mysecret    # CORRECT

# ❌ Quotes in .env
PORT="5000"   # WRONG — becomes string "5000"
PORT=5000     # CORRECT
```

> After changing `.env`, always **restart your Node server!**

```js
npm install dotenv
require('dotenv').config()
process.env.YOUR_VAR
Add .env to .gitignore
Restart server after .env changes

NEVER commit .env to GitHub!
```

### Express Middleware

#### What is Middleware?

Middleware is a function that runs **between** the request and response.
Think of it as a security checkpoint at an airport.

```js
Request → [Middleware 1] → [Middleware 2] → [Route Handler] → Response
              ↓                  ↓                 ↓
          log request       check auth        business logic
```

```js
function myMiddleware(req, res, next) {
  // 1. Do something with req or res
  console.log(`${req.method} ${req.url}`);

  // 2. Either send response OR call next()
  next();  // Pass control to the next middleware/route
}
```

#### Types of Middleware

**1. Application-Level Middleware**

```js
const express = require('express');
const app = express();

// Runs on EVERY request
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Runs only on /api routes
app.use('/api', (req, res, next) => {
  console.log('API request received');
  next();
});

// Runs on specific HTTP method + path
app.get('/special', (req, res, next) => {
  console.log('Special route');
  next();
});
```

**2. Built-in Middleware**

```js
// Parse JSON bodies (from POST/PUT requests)
app.use(express.json());

// Parse URL-encoded bodies (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));
```

**3. Third-Party Middleware**

```js
npm install morgan cors helmet compression
```

```js
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

// Logging
app.use(morgan('dev'));  // GET /users 200 4.2ms

// Security headers
app.use(helmet());

// Cross-origin requests (for React frontend)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Gzip compression
app.use(compression());
```

#### Custom Middleware Examples

**Logger Middleware**

```js
// middleware/logger.js
const logger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
  });

  next();
};

app.use(logger);
```

**Auth Middleware**

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// Use on protected routes
app.get('/profile', auth, (req, res) => {
  res.json({ user: req.user });
});
```

**Role-Based Middleware**

```js
// middleware/roles.js
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Role '${req.user.role}' not authorized for this action`
      });
    }
    next();
  };
};

// Usage: only admin can delete users
app.delete('/users/:id', auth, authorize('admin'), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});
```

**Validation Middleware**

```js
// middleware/validate.js
const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.length < 2)
    errors.push('Name must be at least 2 characters');
  if (!email || !email.includes('@'))
    errors.push('Valid email required');
  if (!password || password.length < 6)
    errors.push('Password must be at least 6 characters');

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

app.post('/users', validateUser, createUser);
```

**Rate Limiting Middleware**

```js
// middleware/rateLimit.js
const rateLimitMap = new Map();

const rateLimit = (limit = 10, windowMs = 60 * 1000) => {
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    if (!rateLimitMap.has(ip)) {
      rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
      return next();
    }

    const entry = rateLimitMap.get(ip);

    if (now > entry.resetTime) {
      entry.count = 1;
      entry.resetTime = now + windowMs;
      return next();
    }

    if (entry.count >= limit) {
      return res.status(429).json({
        error: `Too many requests. Try again in ${Math.ceil((entry.resetTime - now) / 1000)}s`
      });
    }

    entry.count++;
    next();
  };
};

app.post('/login', rateLimit(5, 60 * 1000), loginHandler);
```

```js
// Always put error handlers LAST, after all routes

// 404 Handler — Route not found
app.use((req, res) => {
  res.status(404).json({
    error: `Cannot ${req.method} ${req.url} - Route not found`
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: Object.values(err.errors).map(e => e.message)
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate field value entered' });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message
  });
});
```

```js
// ✅ CORRECT order
app.use(express.json());           // 1. Parse body
app.use(morgan('dev'));            // 2. Log request
app.use(cors());                   // 3. Handle CORS
app.use('/api/auth', authRoutes);  // 4. Routes
app.use(notFoundHandler);          // 5. 404 handler
app.use(errorHandler);             // 6. Error handler
```

```js
// ❌ WRONG — error handler blocks routes!
app.use(errorHandler);
app.use('/api/users', userRoutes); // Never reaches here
```

```js
┌─────────────────────┐
                    │      REQUEST        │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │  express.json()     │
                    │  (parse body)       │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  morgan()           │
                    │  (log request)      │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  auth()             │
                    │  (verify token)     │
                    └──────────┬──────────┘
                               │ next()
                    ┌──────────▼──────────┐
                    │  route handler      │
                    │  (business logic)   │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │      RESPONSE       │
                    └─────────────────────┘
```

```js
app.use(middleware)           → runs on every request
app.get('/path', middleware)  → runs only for this route
app.use(errorHandler)         → 4 parameters, must be last

Common middleware order:
1. express.json()
2. Third-party (cors, helmet, morgan)
3. Custom auth middleware
4. Routes
5. 404 handler
6. Error handler
```

### Uploading Files

```js
npm install multer
```

```js
const express = require('express');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');

const app = express();

// Ensure uploads dir
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`);
  }
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  cb(null, allowed.includes(file.mimetype));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }  // 5MB
});
```

```js
// Single file
app.post('/upload/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file sent' });
  res.json({ url: `/uploads/${req.file.filename}` });
});

// Multiple files
app.post('/upload/gallery', upload.array('images', 10), (req, res) => {
  const urls = req.files.map(f => `/uploads/${f.filename}`);
  res.json({ urls });
});

// Serve uploads
app.use('/uploads', express.static('uploads'));
```

```js
app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ ok: true });
});

// Multer error middleware
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large (max 5MB)' });
    }
  }
  res.status(500).json({ error: err.message });
});
```

```js
// React / vanilla JS
const formData = new FormData();
formData.append('avatar', fileInput.files[0]);

const response = await fetch('/upload/avatar', {
  method: 'POST',
  body: formData
  // Don't set Content-Type — browser sets it with boundary
});
const { url } = await response.json();
```

```js
multer({ storage, fileFilter, limits })
upload.single('field')    → req.file
upload.array('field', n)  → req.files
app.use('/uploads', express.static('uploads'))
```

**⚡ Try It**

Simulate a file upload object and print the filename

```js
const uploadedFile = {
  name: "profile.png",
  size: 24000,
  type: "image/png"
};
console.log(uploadedFile.name);
```

**Hints:**
- Access uploadedFile.name

**⚔️ Challenge**

Print "File accepted" if the file type starts with "image/", otherwise "File rejected".

```js
const file = { name: "photo.jpg", type: "image/jpeg" };
// Print "File accepted" or "File rejected"
```

**Hints:**
- file.type.startsWith("image/")

### Events & EventEmitter

```js
const EventEmitter = require('events');

// Global app event bus
const appEvents = new EventEmitter();
module.exports = appEvents;
```

```js
// Without events (tightly coupled)
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  await sendWelcomeEmail(user.email);   // ← tightly coupled
  await updateAnalytics('new_user');     // ← tightly coupled
  res.status(201).json(user);
});

// With events (loosely coupled)
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  appEvents.emit('user:created', user);  // fire and forget
  res.status(201).json(user);
});

// Separate listeners — don't block the response
appEvents.on('user:created', async (user) => {
  await sendWelcomeEmail(user.email);
});

appEvents.on('user:created', async (user) => {
  await updateAnalytics('new_user');
});
```

```js
POST /users
     │
     ▼
Create user in DB
     │
     ▼
emit('user:created', user)
     │
   ┌─┴─────────────────┐
   ▼                   ▼
Send email         Log analytics
(async)            (async)
     │
     ▼
res.json(user)  ← already returned!
```

```js
const appEvents = require('./events');

// Central logger listener
appEvents.on('log', ({ level, message }) => {
  const time = new Date().toISOString();
  console.log(`[${time}] [${level.toUpperCase()}] ${message}`);
});

// Emit from anywhere
appEvents.emit('log', { level: 'info', message: 'User logged in' });
appEvents.emit('log', { level: 'error', message: 'DB connection failed' });
```

```js
npm install socket.io
```

```js
const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: 'http://localhost:3000' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('message', (data) => {
    io.emit('message', data);  // broadcast to all
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(3000);
```

```js
EventEmitter           → decouple side effects
appEvents.emit(event)  → fire event
appEvents.on(event)    → listen to event
socket.io              → real-time browser events
```

**⚡ Try It**

Create an EventEmitter, listen for an event, and emit it

```js
const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("greet", (name) => {
  console.log("Hello, " + name + "!");
});

emitter.emit("greet", "World");
```

**Hints:**
- .on(event, fn) registers a listener
- .emit(event, ...args) fires it

**⚔️ Challenge**

Create an event called "done" that prints "Task complete" when emitted.

```js
const EventEmitter = require("events");
const emitter = new EventEmitter();

// Register "done" event and emit it
```

**Hints:**
- emitter.on("done", fn)
- emitter.emit("done")

### Sending Email

```js
npm install nodemailer dotenv
```

```js
# .env
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx   # Gmail App Password
```

```js
// utils/emailService.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async ({ to, subject, html }) => {
  return transporter.sendMail({
    from: `"My App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });
};

module.exports = sendEmail;
```

```js
// utils/emailTemplates.js
exports.welcomeTemplate = (name) => `
  <div style="font-family:sans-serif;max-width:600px;margin:auto">
    <h2>Welcome, ${name}! 🎉</h2>
    <p>Thanks for joining. You're all set up.</p>
    <a href="https://myapp.com/dashboard"
       style="background:#4f46e5;color:#fff;padding:12px 24px;
              border-radius:6px;text-decoration:none;display:inline-block">
      Go to Dashboard
    </a>
  </div>
`;

exports.resetTemplate = (link) => `
  <div style="font-family:sans-serif;max-width:600px;margin:auto">
    <h2>Reset Your Password</h2>
    <p>Click below (expires in 1 hour):</p>
    <a href="${link}"
       style="background:#dc2626;color:#fff;padding:12px 24px;
              border-radius:6px;text-decoration:none;display:inline-block">
      Reset Password
    </a>
    <p>If you didn't request this, ignore this email.</p>
  </div>
`;
```

```js
const sendEmail = require('./utils/emailService');
const { welcomeTemplate, resetTemplate } = require('./utils/emailTemplates');

// Register → send welcome email
app.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPw = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPw });

  // Send welcome (non-blocking)
  sendEmail({
    to: email,
    subject: 'Welcome to MyApp!',
    html: welcomeTemplate(name)
  }).catch(console.error);

  res.status(201).json({ message: 'Registered! Check your email.' });
});

// Forgot password → send reset link
app.post('/auth/forgot-password', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.json({ message: 'If that email exists, we sent a link.' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const resetLink = `https://myapp.com/reset-password?token=${token}`;

  await sendEmail({
    to: user.email,
    subject: 'Password Reset Request',
    html: resetTemplate(resetLink)
  });

  res.json({ message: 'Reset link sent!' });
});
```

```js
// For high volume → use a queue (Bull/BullMQ)
// Simple fire-and-forget pattern:

async function sendEmailSafe(options) {
  try {
    await sendEmail(options);
    console.log(`Email sent to ${options.to}`);
  } catch (err) {
    console.error(`Email failed to ${options.to}:`, err.message);
    // In production: retry, log to DB, alert monitoring
  }
}
```

```js
nodemailer.createTransport({ service, auth })
transporter.sendMail({ from, to, subject, html })

Pattern:
1. Create transporter once (module level)
2. Export sendEmail() helper
3. Call from routes, don't await if non-critical
4. Always catch errors
```

**⚡ Try It**

Build and log a mail options object

```js
const mail = {
  from: "app@mernquest.com",
  to: "user@example.com",
  subject: "Welcome!",
  text: "Thanks for joining MERN Quest."
};
console.log(mail.subject);
```

**Hints:**
- mail.subject gives you the subject line

**⚔️ Challenge**

Print the recipient from a mail options object where to is "hero@quest.com".

```js
const mail = { from:"app@app.com", to:"hero@quest.com", subject:"Hi", text:"Hello" };
// Print the recipient
```

**Hints:**
- mail.to

---

## Module: MongoDB

### MongoDB Get Started

#### 🗃️ What Is a Database? (Start from Zero)

A database is just an **organized way to store and find data permanently**.

Without a database, your data disappears when the server restarts — it's only in memory (RAM).

```js
┌──────────────────────────────────────────────────────────────┐
│                WITHOUT vs WITH a Database                    │
│                                                              │
│  WITHOUT DATABASE:                                           │
│  ┌────────────────────────────────────────────────┐          │
│  │  const users = [                              │          │
│  │    { name: 'Kibria', email: '...' }           │          │
│  │  ]  // stored in memory (RAM)                 │          │
│  │                                               │          │
│  │  Server restarts → ALL DATA GONE! ❌          │          │
│  │  1000 users logged in → all logged out        │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  WITH DATABASE:                                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  Data saved to disk → survives restarts ✅     │          │
│  │  Power outage → data still there ✅            │          │
│  │  Multiple servers → all share same data ✅     │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 📊 SQL vs NoSQL: Two Ways to Store Data

There are two main *types* of databases. You need to understand both:

```js
┌──────────────────────────────────────────────────────────────┐
│                  SQL vs NoSQL EXPLAINED                      │
│                                                              │
│  SQL (like MySQL, PostgreSQL):                               │
│  ┌────────────────────────────────────────────────┐          │
│  │  Stores data in TABLES — like spreadsheets    │          │
│  │                                               │          │
│  │  users table:                                 │          │
│  │  ┌──────┬──────────┬─────────────────────┐    │          │
│  │  │  id  │  name    │       email         │    │          │
│  │  ├──────┼──────────┼─────────────────────┤    │          │
│  │  │  1   │  Kibria  │  kibria@example.com │    │          │
│  │  │  2   │  Ahmed   │  ahmed@example.com  │    │          │
│  │  └──────┴──────────┴─────────────────────┘    │          │
│  │                                               │          │
│  │  STRICT: every row must have same columns    │          │
│  │  Can't add extra fields to just one row      │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  NoSQL / MongoDB:                                            │
│  ┌────────────────────────────────────────────────┐          │
│  │  Stores data as DOCUMENTS — like JSON         │          │
│  │                                               │          │
│  │  users collection:                            │          │
│  │  { name: 'Kibria', email: '...', age: 25 }   │          │
│  │  { name: 'Ahmed', email: '...',               │          │
│  │    skills: ['JS', 'Python'],  ← extra field! │          │
│  │    address: { city: 'Lahore' } ← nested!     │          │
│  │  }                                            │          │
│  │                                               │          │
│  │  FLEXIBLE: each document can be different    │          │
│  │  Can have nested objects and arrays          │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│              SQL vs MONGODB TERMINOLOGY                      │
│                                                              │
│  Concept         SQL Word       MongoDB Word                 │
│  ─────────────────────────────────────────────────────       │
│  Storage unit    Table          Collection                   │
│  Single record   Row            Document                     │
│  Single column   Column         Field                        │
│  Query language  SELECT         find()                       │
│  Combine tables  JOIN           $lookup / .populate()        │
│  Schema          Rigid (fixed)  Flexible (optional)          │
│                                                              │
│  DATABASE (same in both)                                     │
│  └── COLLECTION / TABLE                                      │
│        └── DOCUMENT / ROW                                    │
│              └── FIELD / COLUMN                              │
│                                                              │
│  MongoDB Example:                                            │
│  myapp (database)                                            │
│  ├── users (collection)                                      │
│  │   ├── { _id, name, email } (document)                    │
│  │   └── { _id, name, email } (document)                    │
│  ├── products (collection)                                   │
│  └── orders (collection)                                     │
└──────────────────────────────────────────────────────────────┘
```

#### 📄 What a Document Looks Like

A document is just a JSON object. MongoDB adds an automatic `_id` field:

```js
{
  "_id": "ObjectId('64a1f2b3c4d5e6f7a8b9c0d1')",

  "name": "Kibria",
  "email": "kibria@example.com",
  "age": 25,

  "address": {
    "city": "Lahore",
    "country": "Pakistan"
  },

  "skills": ["JavaScript", "Node.js", "MongoDB"],

  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  DOCUMENT FIELD TYPES                        │
│                                                              │
│  "name": "Kibria"           → String                        │
│  "age": 25                  → Number                        │
│  "isActive": true           → Boolean                       │
│  "skills": ["JS", "Node"]   → Array                         │
│  "address": { "city": "..." } → Nested Object               │
│  "createdAt": Date          → Date                          │
│  "_id": ObjectId(...)       → MongoDB's unique ID           │
│                                                              │
│  The _id field is automatically generated.                   │
│  It encodes the creation timestamp — you can                 │
│  extract WHEN a document was created from its _id!           │
└──────────────────────────────────────────────────────────────┘
```

```js
# Ubuntu / WSL
sudo apt-get install -y mongodb-org

# Start the MongoDB service (must be running for DB to work)
sudo service mongod start

# Check it's running
sudo service mongod status
# ● mongod.service - MongoDB Database Server
#    Active: active (running) ✅
```

```js
┌──────────────────────────────────────────────────────────────┐
│               MONGODB SERVICE COMMANDS                       │
│                                                              │
│  sudo service mongod start   → start MongoDB                │
│  sudo service mongod stop    → stop MongoDB                 │
│  sudo service mongod restart → restart                      │
│  sudo service mongod status  → check if running             │
│                                                              │
│  ⚠️  MongoDB must be RUNNING for your app to work!          │
│  If your app can't connect → first check this!              │
└──────────────────────────────────────────────────────────────┘
```

#### 🖥️ The MongoDB Shell: Talk to Your Database

The MongoDB shell is a command-line tool to interact with your database directly:

```js
mongosh    # open the shell (modern version)
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  MONGODB SHELL COMMANDS                      │
│                                                              │
│  $ mongosh                                                   │
│  Current Mongosh Log ID: ...                                 │
│  Connecting to: mongodb://127.0.0.1:27017                    │
│                                                              │
│  > show dbs                 ← list all databases            │
│  admin   40 kB                                               │
│  local   72 kB                                               │
│                                                              │
│  > use myapp                ← create/switch to db            │
│  switched to db myapp                                        │
│                                                              │
│  > show collections         ← list tables                   │
│  users                                                       │
│  products                                                    │
│                                                              │
│  > db.users.find()          ← see all user documents        │
│  [{ _id: ..., name: 'Kibria', ... }]                        │
│                                                              │
│  > exit                     ← quit shell                    │
└──────────────────────────────────────────────────────────────┘
```

#### 🖼️ MongoDB Compass: GUI Alternative

If you prefer clicking over typing, **MongoDB Compass** is a desktop app to visually browse your data:

```js
┌──────────────────────────────────────────────────────────────┐
│                  MONGODB COMPASS LAYOUT                      │
│                                                              │
│  Connection: mongodb://localhost:27017                       │
│  ┌─────────────────────────────────────────────────┐         │
│  │  ► admin                                       │         │
│  │  ► local                                       │         │
│  │  ▼ myapp                          ← your DB   │         │
│  │    ├── users       ← click to browse          │         │
│  │    ├── products                               │         │
│  │    └── orders                                 │         │
│  └─────────────────────────────────────────────────┘         │
│                                                              │
│  Click a collection → see all documents visually             │
│  Filter, sort, add, edit, delete with a GUI                  │
│                                                              │
│  Download at: mongodb.com/try/download/compass               │
└──────────────────────────────────────────────────────────────┘
```

#### 🔗 Connecting from Node.js (Preview)

You'll do this properly in Zone 3 later, but here's the big picture:

```js
┌──────────────────────────────────────────────────────────────┐
│              NODE.JS ↔ MONGODB CONNECTION                    │
│                                                              │
│  Your Express App                  MongoDB                   │
│  ┌──────────────────┐              ┌──────────────────┐      │
│  │                  │              │                  │      │
│  │  mongoose.connect│──────────────►  localhost:27017 │      │
│  │  ('mongodb://    │              │  ┌─────────────┐ │      │
│  │   localhost/app')│              │  │   myapp     │ │      │
│  │                  │◄─────────────│  │  (database) │ │      │
│  │  Now you can     │   responds   │  └─────────────┘ │      │
│  │  find() create() │              │                  │      │
│  │  update() etc.   │              │                  │      │
│  └──────────────────┘              └──────────────────┘      │
│                                                              │
│  Mongoose = a library that makes MongoDB easier in Node.js   │
│  Install: npm install mongoose                               │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  MONGODB CHEAT SHEET                         │
│                                                              │
│  MongoDB = NoSQL document database                           │
│  Document = a JSON object with a unique _id                  │
│  Collection = a group of documents (like a table)            │
│  Database = a group of collections                           │
│                                                              │
│  Start MongoDB:   sudo service mongod start                  │
│  Open shell:      mongosh                                    │
│  Use a database:  use myapp                                  │
│  See collections: show collections                           │
│  Query docs:      db.users.find()                            │
│                                                              │
│  SQL → MongoDB:                                              │
│    Table      → Collection                                   │
│    Row        → Document                                     │
│    Column     → Field                                        │
│    SELECT     → find()                                       │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** Create a Database — use and db commands in the shell!

**⚡ Try It**

Run the code example from this lesson

```js
mongosh --version
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "MongoDB Get Started" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: mongosh --version

### Create a Database

```js
# In mongosh
use myapp        # switches to (or creates) "myapp" db
                 # doesn't actually create until you insert data

db.users.insertOne({ name: "Kibria" })
# Now "myapp" database actually exists
```

```js
// Mongoose creates the DB on first write
mongoose.connect('mongodb://localhost:27017/myapp');
// DB "myapp" created when first document is saved
```

```js
# mongosh
show dbs                     # list all databases
db                           # current database name
db.dropDatabase()            # drop current database
```

```js
// Node.js native driver
const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://localhost:27017');
await client.connect();

const adminDb = client.db().admin();
const { databases } = await adminDb.listDatabases();
databases.forEach(db => console.log(db.name));
```

```js
✅  myapp
✅  mern_quest
✅  ecommerce2024
❌  my app       ← no spaces
❌  $myapp       ← no $ prefix
❌  system.*     ← reserved
```

```js
use dbname          → select/create DB (mongosh)
mongoose.connect()  → auto-creates on first insert
show dbs            → list databases
db.dropDatabase()   → delete current DB
```

**⚔️ Challenge**

Apply what you learned in "Create a Database" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

### Create a Collection

```js
# mongosh — collection created on first insert
use myapp
db.users.insertOne({ name: "Kibria" })
# "users" collection created automatically ✅

show collections    # users
```

```js
# With options
db.createCollection("orders")

# Capped collection — fixed size, auto-deletes oldest
db.createCollection("logs", {
  capped: true,
  size: 5242880,    # 5MB max
  max: 5000         # max 5000 documents
})
```

```js
show collections                # list all
db.users.drop()                 # delete collection + all docs
db.users.renameCollection("customers")  # rename
db.users.countDocuments()       # count docs
db.users.stats()                # stats (size, count...)
```

```js
// Model name "User" → collection "users" (lowercase + plural)
const User = mongoose.model('User', schema);         // → users
const Product = mongoose.model('Product', schema);   // → products
const OrderItem = mongoose.model('OrderItem', schema);// → orderitems

// Custom collection name
const User = mongoose.model('User', schema, 'my_users');
```

```js
const db = client.db('myapp');

// Create
await db.createCollection('products');

// List
const cols = await db.listCollections().toArray();
cols.forEach(c => console.log(c.name));

// Drop
await db.collection('products').drop();
```

```js
Collections auto-created on first insert
db.createCollection('name')         → explicit creation
db.createCollection('logs', {...})  → with options (capped)
db.collectionName.drop()            → delete collection
mongoose model 'User' → 'users' collection
```

**⚡ Try It**

Run the code example from this lesson

```js
db.createCollection("posts")
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Create a Collection" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.createCollection("posts")

### Insert Documents

```js
# mongosh
db.users.insertOne({
  name: "Kibria",
  email: "kibria@example.com",
  age: 25,
  skills: ["JavaScript", "Node.js"],
  address: { city: "Lahore", country: "Pakistan" }
})

# Result:
# { acknowledged: true, insertedId: ObjectId('64a...') }
```

```js
db.users.insertMany([
  { name: "Alice", age: 28, role: "admin" },
  { name: "Bob",   age: 32, role: "user" },
  { name: "Carol", age: 24, role: "user" }
])

# Result:
# { acknowledged: true, insertedCount: 3, insertedIds: {...} }
```

```js
// Single
const user = await User.create({
  name: "Kibria",
  email: "kibria@example.com"
});
console.log(user._id);   // ObjectId

// Multiple
const users = await User.insertMany([
  { name: "Alice", email: "alice@example.com" },
  { name: "Bob",   email: "bob@example.com" }
]);
```

```js
// MongoDB auto-generates _id if not provided
{ _id: ObjectId("64a1f2b3c4d5e6f7a8b9c0d1") }

// You can provide your own _id
db.products.insertOne({ _id: "sku-001", name: "Shoe", price: 50 })

// ObjectId has embedded timestamp
const id = new mongoose.Types.ObjectId();
id.getTimestamp()   // creation date!
```

```js
// By default insertMany stops on first error (ordered: true)
await User.insertMany(docs, { ordered: false });
// ordered: false → continue inserting even if some fail
// good for bulk imports where some might be duplicates
```

```js
// Store related data inside the document
await Product.create({
  name: "Laptop",
  price: 999,
  specs: {             // ← embedded document
    ram: "16GB",
    storage: "512GB SSD",
    cpu: "Intel i7"
  },
  tags: ["electronics", "computers"]  // ← array
});
```

```js
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Duplicate key' });
    }
    res.status(400).json({ error: err.message });
  }
});
```

```js
insertOne({ ... })      → insert one document
insertMany([{ }, { }])  → insert multiple
User.create({ ... })    → mongoose insert
_id auto-generated      → ObjectId (unique)
```

**⚡ Try It**

Run the code example from this lesson

```js
db.posts.insertOne({
  title: "Post Title 1",
  body: "Body of post.",
  category: "News",
  likes: 1,
  tags: ["news", "events"],
  date: Date()
})
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Insert Documents" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.posts.insertOne({

### Find Documents

```js
# mongosh

# All documents
db.users.find()

# With filter
db.users.find({ role: "admin" })

# Pretty print
db.users.find().pretty()

# Find one
db.users.findOne({ email: "kibria@example.com" })
```

```js
# Second argument = projection: 1=include, 0=exclude
db.users.find({}, { name: 1, email: 1 })
# Shows: _id, name, email

db.users.find({}, { password: 0 })
# Shows everything EXCEPT password

# _id excluded
db.users.find({}, { name: 1, _id: 0 })
```

```js
# Exact match
db.users.find({ age: 25 })

# Comparison
db.users.find({ age: { $gt: 18 } })
db.users.find({ age: { $gte: 18, $lte: 30 } })

# In array
db.users.find({ role: { $in: ["admin", "moderator"] } })

# Regex (pattern match)
db.users.find({ name: /kibria/i })
```

```js
// All
const users = await User.find();

// With filter
const admins = await User.find({ role: 'admin' });

// Projection
const users = await User.find().select('name email -_id');

// findOne
const user = await User.findOne({ email: 'test@test.com' });

// findById
const user = await User.findById('64a1f2...');
```

```js
const users = await User
  .find({ isActive: true })     // filter
  .select('name email role')    // fields
  .sort({ createdAt: -1 })      // newest first
  .limit(10)                    // max 10
  .skip(20)                     // page offset
  .lean();                      // plain JS object (faster)
```

```js
// Without .lean() → Mongoose document (with methods)
// With .lean()    → plain JS object (2-3x faster for reads)

const users = await User.find().lean();
// users are plain objects, not Mongoose documents
// can't call user.save() but much faster for API responses
```

```js
const total = await User.countDocuments({ isActive: true });
const all   = await User.countDocuments();
```

```js
// GET /users
app.get('/users', async (req, res) => {
  const users = await User.find().select('-password').lean();
  res.json(users);
});

// GET /users/:id
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});
```

```js
find()                   → all documents
find({ key: val })       → filtered
findOne({ key: val })    → first match
findById(id)             → by _id
.select('f1 f2 -f3')     → include/exclude fields
.lean()                  → plain JS (faster)
countDocuments()         → count
```

**⚡ Try It**

Run the code example from this lesson

```js
db.posts.findOne()
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Find Documents" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.posts.findOne()

### Query Operators

```js
// $eq — equals (same as { field: value })
User.find({ age: { $eq: 25 } })
User.find({ age: 25 })            // shorthand

// $ne — not equal
User.find({ status: { $ne: 'banned' } })

// $gt / $gte — greater than / greater than or equal
User.find({ age: { $gt: 18 } })
User.find({ price: { $gte: 10, $lte: 100 } })

// $lt / $lte — less than / less than or equal
User.find({ stock: { $lt: 5 } })

// $in — value in array
User.find({ role: { $in: ['admin', 'moderator'] } })

// $nin — value NOT in array
User.find({ status: { $nin: ['banned', 'inactive'] } })
```

```js
// $and — both conditions must match
User.find({
  $and: [
    { age: { $gte: 18 } },
    { isActive: true }
  ]
})
// Same as:
User.find({ age: { $gte: 18 }, isActive: true })

// $or — either condition
User.find({
  $or: [
    { role: 'admin' },
    { role: 'moderator' }
  ]
})

// $not — inverts condition
User.find({ age: { $not: { $gt: 18 } } })

// $nor — neither condition
User.find({
  $nor: [
    { isActive: false },
    { isBanned: true }
  ]
})
```

```js
// $exists — field exists
User.find({ phone: { $exists: true } })
User.find({ phone: { $exists: false } })  // field missing

// $type — field type
User.find({ age: { $type: 'number' } })
User.find({ tags: { $type: 'array' } })
```

```js
// Match if array contains a value
Post.find({ tags: 'nodejs' })

// $all — contains ALL values
Post.find({ tags: { $all: ['nodejs', 'express'] } })

// $elemMatch — at least one element matches condition
Order.find({
  items: {
    $elemMatch: { price: { $gt: 50 }, qty: { $gte: 2 } }
  }
})

// $size — array has exact length
Post.find({ tags: { $size: 3 } })
```

```js
// Regex — pattern matching
User.find({ name: /kibria/i })               // contains, case-insensitive
User.find({ name: { $regex: '^A' } })        // starts with A
User.find({ email: { $regex: '@gmail.com$' } }) // ends with @gmail.com

// $text search (requires text index)
await User.collection.createIndex({ bio: 'text' });
User.find({ $text: { $search: 'developer javascript' } })
```

```js
// Search products: in category, price range, in stock, name match
app.get('/products', async (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  const filter = { isActive: true };

  if (q)        filter.name     = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = +minPrice;
    if (maxPrice) filter.price.$lte = +maxPrice;
  }

  const products = await Product.find(filter)
    .select('name price category image')
    .sort({ price: 1 })
    .limit(20)
    .lean();

  res.json(products);
});
```

```js
Comparison:  $eq $ne $gt $gte $lt $lte $in $nin
Logical:     $and $or $not $nor
Element:     $exists $type
Array:       $all $elemMatch $size
String:      $regex
```

**⚔️ Challenge**

Apply what you learned in "Query Operators" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

### Update Documents

```js
# mongosh

# Update ONE document
db.users.updateOne(
  { _id: ObjectId("64a...") },     # filter
  { $set: { name: "New Name" } }   # update
)

# Update MANY documents
db.users.updateMany(
  { isActive: false },
  { $set: { deletedAt: new Date() } }
)

# Find and return updated document
db.users.findOneAndUpdate(
  { email: "user@test.com" },
  { $set: { role: "admin" } },
  { returnDocument: "after" }      # return updated version
)
```

```js
// $set — set field values
{ $set: { name: "New Name", age: 26 } }

// $unset — remove a field
{ $unset: { tempToken: "" } }

// $inc — increment / decrement
{ $inc: { loginCount: 1 } }       // increment by 1
{ $inc: { balance: -50 } }        // decrement by 50

// $mul — multiply
{ $mul: { price: 1.1 } }          // increase price 10%

// $rename — rename field
{ $rename: { "fname": "firstName" } }

// $currentDate — set to current date
{ $currentDate: { updatedAt: true } }

// $min / $max — update only if lower/higher than current
{ $min: { lowestPrice: 45 } }     // set if 45 < current value
{ $max: { highScore: 9900 } }     // set if 9900 > current value
```

```js
// $push — add to array
{ $push: { tags: "nodejs" } }

// $push with $each — add multiple
{ $push: { tags: { $each: ["nodejs", "express"] } } }

// $addToSet — add only if not exists (no duplicates)
{ $addToSet: { tags: "nodejs" } }

// $pull — remove matching value from array
{ $pull: { tags: "nodejs" } }

// $pop — remove first (-1) or last (1) element
{ $pop: { tags: 1 } }    // remove last
{ $pop: { tags: -1 } }   // remove first
```

```js
// findByIdAndUpdate
const user = await User.findByIdAndUpdate(
  userId,
  { $set: { name: "New Name" } },
  { new: true, runValidators: true }
  // new: true → return updated doc (default: old doc)
  // runValidators → validate against schema
);

// findOneAndUpdate
const user = await User.findOneAndUpdate(
  { email: req.body.email },
  { $inc: { loginCount: 1 }, $set: { lastLogin: new Date() } },
  { new: true }
);

// updateMany
const result = await User.updateMany(
  { trialExpired: true },
  { $set: { plan: 'free', isActive: false } }
);
console.log(result.modifiedCount);  // how many updated
```

```js
// Insert if not exists, update if exists
await User.findOneAndUpdate(
  { email: "user@example.com" },
  {
    $set: { name: "User" },
    $setOnInsert: { createdAt: new Date() }
  },
  { upsert: true, new: true }
);
```

```js
// PUT /users/:id — full update
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});

// PATCH /users/:id — partial update
app.patch('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});
```

```js
$set      → set field
$unset    → remove field
$inc      → increment/decrement
$push     → add to array
$pull     → remove from array
$addToSet → add to array if unique

findByIdAndUpdate(id, update, { new: true })
updateMany({ filter }, { $set: { ... } })
```

**⚡ Try It**

Run the code example from this lesson

```js
db.posts.find( { title: "Post Title 1" } )
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Update Documents" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.posts.find( { title: "Post Title 1" } )

### Update Operators

#### All Update Operators Reference

**Field Update Operators**

```js
// $set — add or overwrite fields
await Product.updateOne({ _id: id }, {
  $set: {
    name: "New Name",
    "specs.ram": "32GB",    // ← dot notation for nested
    updatedAt: new Date()
  }
});

// $unset — delete fields
await User.updateOne({ _id: id }, {
  $unset: {
    resetToken: "",      // value doesn't matter, field is deleted
    resetExpiry: ""
  }
});

// $inc — increment/decrement numbers
await Post.updateOne({ _id: id }, {
  $inc: {
    views: 1,         // views + 1
    likes: 1,
    balance: -100     // balance - 100
  }
});

// $mul — multiply
await Product.updateOne({ _id: id }, {
  $mul: { price: 0.9 }   // 10% discount
});

// $min / $max — conditional update
await Game.updateOne({ _id: id }, {
  $max: { highScore: newScore }  // only updates if newScore > current
});

// $rename — rename a field
await User.updateMany({}, {
  $rename: { "fname": "firstName", "lname": "lastName" }
});
```

**Array Update Operators**

```js
// $push — append to array
await Post.updateOne({ _id: id }, {
  $push: { comments: { user: "Alice", text: "Great post!" } }
});

// $push with modifiers
await User.updateOne({ _id: id }, {
  $push: {
    recentSearches: {
      $each: ["nodejs", "express"],   // add multiple
      $slice: -10,                     // keep last 10 only
      $position: 0                     // add at beginning
    }
  }
});

// $addToSet — add only if not in array (like a Set)
await User.updateOne({ _id: id }, {
  $addToSet: { roles: "moderator" }
});

// $pull — remove elements matching condition
await Post.updateOne({ _id: id }, {
  $pull: { tags: "draft" }
});

// Remove objects from array matching condition
await Order.updateOne({ _id: id }, {
  $pull: { items: { productId: "abc123" } }
});

// $pop — remove first or last
await User.updateOne({ _id: id }, {
  $pop: { notifications: -1 }  // remove oldest (first)
});
```

**Positional Operators**

```js
// $ — update first matching array element
await Order.updateOne(
  { _id: orderId, "items.productId": "abc" },
  { $set: { "items.$.qty": 3 } }  // update matched item's qty
);

// $[] — update all array elements
await Post.updateOne({ _id: id }, {
  $set: { "comments.$[].approved": true }  // approve all comments
});

// $[identifier] — filtered array update
await Post.updateOne(
  { _id: id },
  { $set: { "comments.$[elem].approved": true } },
  { arrayFilters: [{ "elem.userId": userId }] }
);
```

```js
// Track last 5 logins
await User.findByIdAndUpdate(userId, {
  $push: {
    loginHistory: {
      $each: [{ ip: req.ip, time: new Date() }],
      $slice: -5   // keep last 5 entries
    }
  }
});

// Like/unlike a post
const post = await Post.findById(postId);
const hasLiked = post.likedBy.includes(userId);

await Post.findByIdAndUpdate(postId, hasLiked
  ? { $pull: { likedBy: userId }, $inc: { likes: -1 } }
  : { $addToSet: { likedBy: userId }, $inc: { likes: 1 } }
);
```

```js
Field:  $set $unset $inc $mul $min $max $rename
Array:  $push $pull $addToSet $pop
Array+: $each $slice $position $[elem]
```

**⚔️ Challenge**

Apply what you learned in "Update Operators" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

### Delete Documents

```js
# mongosh

# Delete one document
db.users.deleteOne({ _id: ObjectId("64a...") })
# { acknowledged: true, deletedCount: 1 }

# Delete all matching
db.users.deleteMany({ isActive: false })
# { acknowledged: true, deletedCount: 42 }

# Delete ALL documents (keep collection)
db.users.deleteMany({})

# Find, delete, and return the document
db.users.findOneAndDelete({ email: "user@test.com" })
```

```js
// Delete by ID (most common)
const deleted = await User.findByIdAndDelete(req.params.id);
if (!deleted) return res.status(404).json({ error: 'Not found' });

// Delete one matching filter
await User.deleteOne({ email: "user@example.com" });

// Delete many
const result = await User.deleteMany({ createdAt: { $lt: cutoffDate } });
console.log(`Deleted ${result.deletedCount} old accounts`);

// Find, delete, and return
const user = await User.findOneAndDelete({ resetToken: token });
```

```js
app.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User deleted', deletedUser: user });
  } catch (err) {
    // Invalid ObjectId format
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid ID format' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

```js
// Schema with soft delete fields
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }
});

// Soft delete
async function softDelete(userId) {
  return User.findByIdAndUpdate(userId, {
    isDeleted: true,
    deletedAt: new Date()
  });
}

// Restore
async function restore(userId) {
  return User.findByIdAndUpdate(userId, {
    isDeleted: false,
    deletedAt: null
  });
}

// Always filter in queries
const users = await User.find({ isDeleted: false });
```

```js
// userSchema — auto-exclude deleted in all find queries
userSchema.pre(/^find/, function(next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

// Now User.find() automatically excludes deleted users
```

```js
// When deleting a user, also delete their posts
app.delete('/users/:id', async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    await Post.deleteMany({ author: req.params.id }, { session });
    await User.findByIdAndDelete(req.params.id, { session });

    await session.commitTransaction();
    res.json({ message: 'User and posts deleted' });
  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ error: err.message });
  } finally {
    session.endSession();
  }
});
```

```js
deleteOne({ filter })          → delete first match
deleteMany({ filter })         → delete all matches
findByIdAndDelete(id)          → delete + return doc
result.deletedCount            → how many deleted

Soft delete → isDeleted + deletedAt fields
Always use { isDeleted: false } filter
```

**⚡ Try It**

Run the code example from this lesson

```js
db.posts.deleteOne({ title: "Post Title 5" })
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Delete Documents" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.posts.deleteOne({ title: "Post Title 5" })

### Aggregation Introduction

#### What is Aggregation?

Aggregation processes documents through a **pipeline** of stages — like an assembly line transforming data.

```js
Collection → [$match] → [$group] → [$sort] → [$project] → Result

Documents
   │
   ▼
$match     ← filter (like WHERE)
   │
   ▼
$group     ← group + calculate (like GROUP BY)
   │
   ▼
$sort      ← sort results
   │
   ▼
$project   ← shape output (like SELECT)
   │
   ▼
Result
```

```js
const result = await Order.aggregate([
  { $match: { status: "completed" } },      // stage 1
  { $group: { _id: "$userId", total: { $sum: "$amount" } } }, // stage 2
  { $sort: { total: -1 } },                 // stage 3
  { $limit: 10 }                            // stage 4
]);
```

```js
// "How many products in each category?"
const stats = await Product.aggregate([
  {
    $group: {
      _id: "$category",          // group by category
      count: { $sum: 1 },        // count documents
      avgPrice: { $avg: "$price" }
    }
  },
  { $sort: { count: -1 } }
]);

// Result:
// [
//   { _id: 'Electronics', count: 45, avgPrice: 299 },
//   { _id: 'Clothing', count: 38, avgPrice: 55 },
// ]
```

```js
{
  $group: {
    _id: "$category",
    count:    { $sum: 1 },           // count documents
    total:    { $sum: "$price" },    // sum of prices
    average:  { $avg: "$price" },    // average price
    highest:  { $max: "$price" },    // max price
    lowest:   { $min: "$price" },    // min price
    names:    { $push: "$name" },    // collect all names into array
    unique:   { $addToSet: "$brand" } // unique brands
  }
}
```

#### Common Pipeline Stages

| Stage | SQL Equivalent | Description |
|-------|---------------|-------------|
| `$match` | WHERE | Filter documents |
| `$group` | GROUP BY | Group + aggregate |
| `$sort` | ORDER BY | Sort results |
| `$project` | SELECT | Shape output |
| `$limit` | LIMIT | Max documents |
| `$skip` | OFFSET | Skip documents |
| `$lookup` | JOIN | Join collections |
| `$unwind` | - | Flatten array field |
| `$count` | COUNT(*) | Count result |
| `$addFields` | - | Add new fields |

```js
// Daily revenue for last 30 days
const report = await Order.aggregate([
  {
    $match: {
      status: 'completed',
      createdAt: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) }
    }
  },
  {
    $group: {
      _id: {
        year:  { $year:  "$createdAt" },
        month: { $month: "$createdAt" },
        day:   { $dayOfMonth: "$createdAt" }
      },
      revenue:    { $sum: "$totalAmount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } }
]);
```

```js
Model.aggregate([
  { $match: { ... } },      // filter first (uses indexes)
  { $group: { _id, ... } }, // group and calculate
  { $sort: { ... } },       // sort results
  { $project: { ... } },    // shape output
  { $limit: n }             // limit
])

Always $match early to reduce pipeline data
```

**⚡ Try It**

Run the code example from this lesson

```js
db.posts.aggregate([
  // Stage 1: Only find documents that have more than 1 like
  {
    $match: { likes: { $gt: 1 } }
  },
  // Stage 2: Group documents by category and sum each categories likes
  {
    $group: { _id: "$category", totalLikes: { $sum: "$likes" } }
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Aggregation Introduction" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.posts.aggregate([

### HTTP Status Codes & Error Handling

```js
INFORMATIONAL (100-199)
├── 100 Continue
├── 101 Switching Protocols
└── 102 Processing

SUCCESS (200-299)
├── 200 OK              ← GET /users
├── 201 Created         ← POST /users
├── 202 Accepted        ← async task started
├── 204 No Content      ← DELETE success
└── 206 Partial Content ← range requests

REDIRECTION (300-399)
├── 301 Moved Permanently  ← URL changed forever
├── 302 Found              ← temporary redirect
├── 304 Not Modified       ← cached version OK
└── 307 Temporary Redirect

CLIENT ERRORS (400-499)
├── 400 Bad Request           ← malformed data
├── 401 Unauthorized          ← not logged in
├── 403 Forbidden             ← logged in, no permission
├── 404 Not Found             ← resource doesn't exist
├── 409 Conflict              ← duplicate email
├── 422 Unprocessable Entity  ← validation failed
└── 429 Too Many Requests     ← rate limited

SERVER ERRORS (500-599)
├── 500 Internal Server Error ← our code crashed
├── 502 Bad Gateway           ← upstream server error
├── 503 Service Unavailable   ← server overloaded
└── 504 Gateway Timeout       ← upstream timeout
```

```js
// ✅ Consistent error format (use this everywhere!)
{
  "error": "Short message about what went wrong",
  "details": "Optional longer explanation",
  "code": "VALIDATION_ERROR",       // Optional: custom error code
  "timestamp": "2024-01-15T10:30:00Z"
}

// Multiple errors
{
  "errors": [
    "Name is required",
    "Email must be valid"
  ]
}
```

```js
// GET /products/:id
app.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        error: 'Product not found',
        code: 'RESOURCE_NOT_FOUND'
      });
    }

    res.status(200).json(product);  // OK

  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid product ID format' });
    }
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST /products
app.post('/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);  // Created

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Product with this SKU already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(422).json({
        errors: Object.values(err.errors).map(e => e.message)
      });
    }
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// DELETE /products/:id
app.delete('/products/:id', async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.status(204).send();  // No Content — no response body
});
```

```js
// utils/errors.js
class AppError extends Error {
  constructor(message, statusCode, code = null) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;  // Known error, not a bug
  }
}

class ValidationError extends AppError {
  constructor(errors) {
    super('Validation failed', 422, 'VALIDATION_ERROR');
    this.errors = errors;
  }
}

class NotFoundError extends AppError {
  constructor(resource) {
    super(`${resource} not found`, 404, 'NOT_FOUND');
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Insufficient permissions') {
    super(message, 403, 'FORBIDDEN');
  }
}

module.exports = { AppError, ValidationError, NotFoundError, UnauthorizedError, ForbiddenError };
```

```js
const { NotFoundError } = require('../utils/errors');

app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) throw new NotFoundError('User');
    res.json(user);
  } catch (err) {
    next(err);  // Pass to global error handler
  }
});
```

```js
// server.js — LAST middleware
app.use((err, req, res, next) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error(err.stack);
  }

  // Known operational errors (our custom errors)
  if (err.isOperational) {
    const response = { error: err.message };
    if (err.errors) response.errors = err.errors;
    if (err.code) response.code = err.code;
    return res.status(err.statusCode).json(response);
  }

  // Mongoose validation
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(422).json({ error: 'Validation failed', errors });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      error: `Duplicate value for ${field}`,
      code: 'DUPLICATE_KEY'
    });
  }

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      error: `Invalid ${err.path}: ${err.value}`,
      code: 'INVALID_ID'
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token', code: 'INVALID_TOKEN' });
  }
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expired', code: 'TOKEN_EXPIRED' });
  }

  // Unknown error
  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Internal server error'
      : err.message,
    code: 'INTERNAL_ERROR'
  });
});
```

```js
// utils/catchAsync.js
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

// Instead of this:
app.get('/users', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Use this:
app.get('/users', catchAsync(async (req, res) => {
  const users = await User.find();
  res.json(users);
}));
```

```js
200 OK          → success (GET)
201 Created     → created (POST)
204 No Content  → deleted (DELETE)
400 Bad Request → invalid input
401 Unauthorized→ not logged in
403 Forbidden   → logged in, wrong role
404 Not Found   → doesn't exist
409 Conflict    → duplicate
422 Validation  → schema validation failed
429 Too Many    → rate limited
500 Internal    → server bug

✅ Always return consistent error format
✅ Use custom error classes
✅ Global error handler handles all cases
```

### JWT Authentication

#### What is JWT?

JWT (JSON Web Token) is like a **digital ID card**.
After you log in, the server gives you a token.
You show this token with every request to prove you're logged in.

```js
Login Flow:
┌─────────┐                        ┌─────────┐
│ Browser │                        │ Server  │
└────┬────┘                        └────┬────┘
     │                                  │
     │── POST /login (email/pw) ───────►│
     │                                  │ verify credentials
     │                                  │ create JWT token
     │◄── { token: "eyJ..." } ─────────│
     │                                  │
     │── GET /profile                   │
     │   Authorization: Bearer eyJ... ─►│ verify token
     │                                  │
     │◄── { user data } ───────────────│
```

```js
npm install bcryptjs jsonwebtoken
```

```js
// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role:     { type: String, enum: ['user', 'admin'], default: 'user' },
  createdAt:{ type: Date, default: Date.now }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // "Bearer TOKEN"

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;  // { id, email, role, iat, exp }
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(403).json({ error: 'Invalid token' });
  }
};
```

```js
// routes/auth.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Create user (password auto-hashed by pre-save hook)
    const user = await User.create({ name, email, password });

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});
```

```js
// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
```

```js
// routes/users.js
const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// GET /api/users/profile — protected
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/users — admin only
router.get('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  const users = await User.find().select('-password');
  res.json(users);
});

module.exports = router;
```

```js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));

app.listen(5000, () => console.log('Server on port 5000'));
```

#### Testing with Thunder Client / Postman

**Register:**

```js
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Kibria",
  "email": "kibria@example.com",
  "password": "123456"
}
```

**Login:**

```js
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "kibria@example.com",
  "password": "123456"
}

// Response includes token:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Protected Request:**

```js
GET http://localhost:5000/api/users/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

```js
1. User registers → hash password (bcrypt) → save to DB
2. User logs in → verify password → create JWT token (jwt.sign)
3. Client stores token (localStorage or cookie)
4. Client sends token in Authorization header
5. Middleware verifies token (jwt.verify) → attaches user to req
6. Routes check req.user for authorization
```

### Connecting Node.js to MongoDB

```js
npm install mongoose
```

```js
// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/myapp');
    console.log('MongoDB connected successfully ✅');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);  // Exit with failure
  }
};

module.exports = connectDB;
```

```js
// server.js
const express = require('express');
const connectDB = require('./db');

const app = express();

connectDB();  // Connect to database FIRST

app.listen(3000, () => console.log('Server running'));
```

```js
# .env
MONGO_URI=mongodb://localhost:27017/mern_quest
MONGO_URI_PROD=mongodb+srv://username:password@cluster.mongodb.net/myapp
```

```js
// db.js
require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.NODE_ENV === 'production'
    ? process.env.MONGO_URI_PROD
    : process.env.MONGO_URI;

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,  // Timeout after 5s
    });
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

```js
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to DB');
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('Mongoose disconnected on app termination');
  process.exit(0);
});
```

```js
# 1. Sign up at mongodb.com/cloud/atlas
# 2. Create a cluster (free tier)
# 3. Get connection string:
#    mongodb+srv://username:password@cluster.mongodb.net/database

# .env
MONGO_URI_ATLAS=mongodb+srv://kibria:pass123@cluster.mongodb.net/mern_quest?retryWrites=true&w=majority
```

```js
await mongoose.connect(process.env.MONGO_URI_ATLAS);
```

```js
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age cannot exceed 120']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
```

```js
const express = require('express');
const connectDB = require('./db');
const User = require('./models/User');

const app = express();
app.use(express.json());

connectDB();

// CREATE
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

// READ all
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// READ one
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// UPDATE
app.put('/users/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  res.json(user);
});

// DELETE
app.delete('/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

app.listen(3000);
```

#### Common Connection Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| `MongooseServerSelectionError` | MongoDB not running | `sudo service mongod start` |
| `Authentication failed` | Wrong username/password | Check `.env` credentials |
| `ECONNREFUSED` | Wrong host/port | Use `localhost:27017` |
| `uri parameter` missing | Missing connection string | Set `MONGO_URI` in `.env` |

```js
npm install mongoose

await mongoose.connect(uri)

// Local:  mongodb://localhost:27017/dbname
// Atlas:  mongodb+srv://user:pass@cluster.mongodb.net/dbname

connectDB() before starting server
Always use environment variables for connection strings
Listen to connection events for debugging
```

### CORS (Cross-Origin Resource Sharing)

```js
Frontend:  http://localhost:5173
Backend:   http://localhost:5000

Browser: "These are different origins! BLOCKED for security!"
```

#### What is CORS?

CORS is a security mechanism that controls which websites can call your API.

```js
Without CORS (Blocked):
┌─────────┐                    ┌─────────┐
│  React  │                    │ Express │
│  :5173  │──── FETCH ────────►│  :5000  │
└─────────┘                    └─────────┘
     │                              │
     │◄──── BLOCKED! ❌ ────────────│
     │      (CORS policy error)     │

With CORS (Allowed):
┌─────────┐                    ┌─────────┐
│  React  │                    │ Express │
│  :5173  │──── FETCH ────────►│  :5000  │
└─────────┘                    └─────────┘
     │                              │
     │◄──── RESPONSE ──────────────│
     │      (CORS headers added)    │
```

```js
npm install cors
```

```js
const express = require('express');
const cors = require('cors');

const app = express();

// Allow ANY origin (ok for development)
app.use(cors());

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(5000);
```

```js
# .env
CLIENT_URL=http://localhost:5173
# In production: CLIENT_URL=https://myapp.com
```

```js
const cors = require('cors');

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'https://myapp.com'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['X-Total-Count'],
  maxAge: 86400  // Cache preflight for 24 hours
}));
```

```js
// Public route — anyone can call
app.get('/api/public', cors(), (req, res) => {
  res.json({ message: 'Public data' });
});

// Protected route — only specific origin
app.get('/api/private', cors({ origin: 'https://admin.myapp.com' }), (req, res) => {
  res.json({ message: 'Admin only' });
});
```

```js
// Backend
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true  // Allow cookies to be sent
}));

// Set cookie
res.cookie('token', jwtToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

```js
// Frontend (React)
fetch('http://localhost:5000/api/login', {
  method: 'POST',
  credentials: 'include',  // ← MUST include this for cookies!
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

#### Preflight Requests (OPTIONS)

For non-simple requests (PUT, DELETE, custom headers), browsers send a preflight first:

```js
Browser                                    Server
   │                                          │
   │── OPTIONS /api/users ──────────────────►│  (Preflight)
   │   "Am I allowed to send DELETE?"         │
   │                                          │
   │◄── 204 No Content ──────────────────────│  (CORS headers)
   │   "Yes, you can"                         │
   │                                          │
   │── DELETE /api/users ───────────────────►│  (Actual request)
   │◄── 200 OK ──────────────────────────────│
```

> Express `cors()` middleware handles preflight automatically.

#### Troubleshooting CORS

**Error: "No 'Access-Control-Allow-Origin' header"**

```js
// Solution: Add CORS middleware BEFORE routes
app.use(cors());      // ← Must be before routes
app.get('/api/users', ...)
```

**Error: "credentials + wildcard origin conflict"**

```js
// ❌ Can't use '*' with credentials
app.use(cors({ origin: '*', credentials: true }));

// ✅ Must specify exact origin
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
```

```js
curl -H "Origin: http://localhost:5173" \
     -H "Access-Control-Request-Method: GET" \
     -X OPTIONS \
     http://localhost:5000/api/users -v
```

```js
// config/cors.js
const allowedOrigins = {
  development: ['http://localhost:5173', 'http://localhost:3000'],
  production: ['https://myapp.com', 'https://www.myapp.com']
};

const corsOptions = {
  origin: (origin, callback) => {
    const origins = allowedOrigins[process.env.NODE_ENV] || allowedOrigins.development;

    if (!origin) return callback(null, true);  // Allow curl, mobile

    if (origins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`Blocked CORS request from: ${origin}`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
};

module.exports = corsOptions;
```

```js
// server.js
const corsOptions = require('./config/cors');
app.use(cors(corsOptions));
```

```js
npm install cors

app.use(cors())                                      → Allow all
app.use(cors({ origin: 'http://localhost:5173' }))   → Allow specific

For cookies/credentials:
  backend:  credentials: true  (origin cannot be '*')
  frontend: credentials: 'include'

CORS middleware MUST come before routes!
```

### $match

#### $match — Filter Stage

`$match` filters documents — like a WHERE clause. **Always put it first** to use indexes.

```js
// Basic filter
{ $match: { status: "active" } }

// Multiple conditions
{ $match: { status: "active", age: { $gte: 18 } } }

// Use query operators
{ $match: {
  $or: [
    { role: "admin" },
    { verified: true }
  ]
}}

// Date range
{ $match: {
  createdAt: {
    $gte: new Date("2024-01-01"),
    $lt:  new Date("2024-12-31")
  }
}}
```

```js
// Find orders where discount > 20% of price
{ $match: {
  $expr: { $gt: ["$discount", { $multiply: ["$price", 0.2] }] }
}}
```

```js
const activeAdults = await User.aggregate([
  {
    $match: {
      isActive: true,
      age: { $gte: 18 },
      role: { $in: ['user', 'premium'] }
    }
  },
  { $count: "total" }
]);
```

```js
$match works exactly like find() filter
Put $match FIRST to reduce documents early
Supports all query operators: $gt $lt $in $or etc.
```

**⚡ Try It**

Run the code example from this lesson

```js
db.listingsAndReviews.aggregate([ 
  { $match : { property_type : "House" } },
  { $limit: 2 },
  { $project: {
    "name": 1,
    "bedrooms": 1,
    "price": 1
  }}
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$match" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.listingsAndReviews.aggregate([ 

### $group

```js
{
  $group: {
    _id: <expression>,      // what to group by (null = all docs)
    field: { <accumulator>: <expression> }
  }
}
```

```js
// Count users per role
await User.aggregate([
  {
    $group: {
      _id: "$role",          // group by role field
      count: { $sum: 1 }     // count each group
    }
  }
]);
// [{ _id: 'admin', count: 3 }, { _id: 'user', count: 97 }]
```

```js
// Sales per country + year
await Order.aggregate([
  {
    $group: {
      _id: {
        country: "$country",
        year: { $year: "$createdAt" }
      },
      totalSales: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  }
]);
```

```js
// Get overall stats
await Product.aggregate([
  {
    $group: {
      _id: null,                      // don't group, just aggregate
      totalProducts: { $sum: 1 },
      avgPrice: { $avg: "$price" },
      maxPrice: { $max: "$price" },
      minPrice: { $min: "$price" },
      totalValue: { $sum: { $multiply: ["$price", "$stock"] } }
    }
  }
]);
// [{ _id: null, totalProducts: 200, avgPrice: 45.5, ... }]
```

```js
{ $sum: "$amount" }        // total sum
{ $sum: 1 }                // count (add 1 per doc)
{ $avg: "$price" }         // average
{ $min: "$price" }         // minimum value
{ $max: "$price" }         // maximum value
{ $first: "$name" }        // first value in group
{ $last: "$name" }         // last value in group
{ $push: "$productName" }  // array of all values
{ $addToSet: "$tag" }      // array of unique values
```

```js
// E-commerce dashboard
const stats = await Order.aggregate([
  { $match: { status: { $in: ['completed', 'pending'] } } },
  {
    $group: {
      _id: "$status",
      count:   { $sum: 1 },
      revenue: { $sum: "$totalAmount" },
      avgOrder:{ $avg: "$totalAmount" }
    }
  },
  { $sort: { revenue: -1 } }
]);
```

```js
$group: {
  _id: "$field"          → group by this field
  _id: null              → aggregate all docs
  field: { $sum: 1 }     → count
  field: { $sum: "$f" }  → sum field
  field: { $avg: "$f" }  → average
  field: { $push: "$f" } → collect into array
}
```

**⚡ Try It**

Run the code example from this lesson

```js
db.listingsAndReviews.aggregate(
    [ { $group : { _id : "$property_type" } } ]
)
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$group" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.listingsAndReviews.aggregate(

### $sort

```js
{ $sort: { field: 1 } }    // ASC  (1)
{ $sort: { field: -1 } }   // DESC (-1)

// Multiple fields
{ $sort: { category: 1, price: -1 } }
```

```js
await Product.aggregate([
  { $group: { _id: "$category", count: { $sum: 1 } } },
  { $sort: { count: -1 } }   // most products first
]);
```

```js
await Order.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" }
    }
  },
  { $sort: { totalSpent: -1 } },  // top spenders
  { $limit: 10 }
]);
```

```js
{ $sort: { field: 1 } }   → ascending
{ $sort: { field: -1 } }  → descending
Always $sort AFTER $group, $project
```

**⚡ Try It**

Run the code example from this lesson

```js
db.listingsAndReviews.aggregate([ 
  { 
    $sort: { "accommodates": -1 } 
  },
  {
    $project: {
      "name": 1,
      "accommodates": 1
    }
  },
  {
    $limit: 5
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$sort" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.listingsAndReviews.aggregate([ 

### $project

#### $project — Shape Output Fields

Like SELECT in SQL. Include, exclude, rename, or compute new fields.

```js
// Include specific fields (1 = include)
{ $project: { name: 1, email: 1, _id: 0 } }

// Exclude specific fields (0 = exclude)
{ $project: { password: 0, __v: 0 } }
```

```js
{ $project: {
  username: "$name",       // rename name → username
  contact:  "$email",      // rename email → contact
  _id: 0
}}
```

```js
{ $project: {
  name: 1,
  // Full name from first + last
  fullName: { $concat: ["$firstName", " ", "$lastName"] },
  // Price with tax
  priceWithTax: { $multiply: ["$price", 1.2] },
  // Age from birthdate
  age: {
    $dateDiff: {
      startDate: "$birthDate",
      endDate: "$$NOW",
      unit: "year"
    }
  }
}}
```

```js
{ $project: {
  nameUpper: { $toUpper: "$name" },
  nameLower: { $toLower: "$name" },
  shortBio:  { $substr: ["$bio", 0, 100] },        // first 100 chars
  tag:       { $concat: ["#", "$category"] }
}}
```

```js
{ $project: {
  name: 1,
  status: {
    $cond: {
      if:   { $gte: ["$score", 80] },
      then: "pass",
      else: "fail"
    }
  },
  discount: {
    $ifNull: ["$discountPercent", 0]  // use 0 if field missing
  }
}}
```

```js
{ $project: { field: 1 } }          → include
{ $project: { field: 0 } }          → exclude
{ $project: { alias: "$field" } }   → rename
{ $project: { new: { $op: [...] } } } → compute
```

**⚡ Try It**

Run the code example from this lesson

```js
db.restaurants.aggregate([
  {
    $project: {
      "name": 1,
      "cuisine": 1,
      "address": 1
    }
  },
  {
    $limit: 5
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$project" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.restaurants.aggregate([

### $count

```js
// Count all active users
const result = await User.aggregate([
  { $match: { isActive: true } },
  { $count: "activeUsers" }
]);
// [{ activeUsers: 142 }]

// Count after group
const result = await Product.aggregate([
  { $group: { _id: "$category" } },
  { $count: "totalCategories" }
]);
```

```js
// For simple counts, use countDocuments (faster)
const count = await User.countDocuments({ isActive: true });

// Use $count in aggregation pipeline when you're already aggregating
```

**⚡ Try It**

Run the code example from this lesson

```js
db.restaurants.aggregate([
  {
    $match: { "cuisine": "Chinese" }
  },
  {
    $count: "totalChinese"
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$count" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.restaurants.aggregate([

### $limit

```js
{ $limit: 10 }    // keep only first 10 documents
```

```js
const page  = 2;
const limit = 10;
const skip  = (page - 1) * limit;

const products = await Product.aggregate([
  { $match: { isActive: true } },
  { $sort: { createdAt: -1 } },
  { $skip: skip },
  { $limit: limit }
]);
```

```js
// Top 5 best-selling products
await Order.aggregate([
  { $unwind: "$items" },
  {
    $group: {
      _id: "$items.productId",
      totalSold: { $sum: "$items.quantity" }
    }
  },
  { $sort: { totalSold: -1 } },
  { $limit: 5 }
]);
```

```js
Pipeline order:
$match → $sort → $skip → $limit  ✅ correct

NOT:
$match → $sort → $limit → $skip  ❌ wrong results
```

```js
{ $limit: n }   → keep first n documents
{ $skip: n }    → skip first n documents
Always sort before skip/limit for consistent pagination
```

**⚡ Try It**

Run the code example from this lesson

```js
db.movies.aggregate([ { $limit: 1 } ])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$limit" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.movies.aggregate([ { $limit: 1 } ])

### $lookup (Joins)

#### What is $lookup?

`$lookup` joins data from another collection — like SQL JOIN.

```js
Orders Collection          Users Collection
┌───────────────────┐      ┌─────────────────┐
│ _id: "o1"         │      │ _id: "u1"        │
│ userId: "u1"   ───┼──────►  name: "Kibria"  │
│ total: 150        │      │ email: "..."     │
└───────────────────┘      └─────────────────┘
```

```js
await Order.aggregate([
  {
    $lookup: {
      from: "users",          // collection to join
      localField: "userId",   // field in orders
      foreignField: "_id",    // field in users
      as: "user"              // name for joined data
    }
  }
]);

// Result:
// {
//   _id: "o1",
//   userId: "u1",
//   total: 150,
//   user: [{ _id: "u1", name: "Kibria", email: "..." }]  ← array!
// }
```

```js
await Order.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" }    // flatten [user] to user
  // Now: user.name instead of user[0].name
]);
```

```js
// orders + users + products
await Order.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "customer"
    }
  },
  { $unwind: "$customer" },
  {
    $lookup: {
      from: "products",
      localField: "productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      orderId: "$_id",
      customerName: "$customer.name",
      productName: "$product.name",
      total: 1
    }
  }
]);
```

```js
// Join with additional filter on joined collection
await User.aggregate([
  {
    $lookup: {
      from: "posts",
      let: { userId: "$_id" },    // pass variable
      pipeline: [
        { $match: { $expr: { $eq: ["$userId", "$$userId"] } } },
        { $match: { isPublished: true } },     // additional filter
        { $sort: { createdAt: -1 } },
        { $limit: 5 },
        { $project: { title: 1, createdAt: 1 } }
      ],
      as: "recentPosts"
    }
  }
]);
```

```js
populate()  → easier, runs separate queries
$lookup     → single aggregation query, more complex

For most cases → use populate()
For complex analytics/reports → use $lookup
```

```js
app.get('/orders/:id', async (req, res) => {
  const order = await Order.aggregate([
    { $match: { _id: mongoose.Types.ObjectId(req.params.id) } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "customer"
      }
    },
    { $unwind: "$customer" },
    {
      $project: {
        total: 1,
        status: 1,
        "customer.name": 1,
        "customer.email": 1
      }
    }
  ]);

  if (!order[0]) return res.status(404).json({ error: 'Not found' });
  res.json(order[0]);
});
```

```js
{
  $lookup: {
    from: "otherCollection",  // collection to join
    localField: "myField",    // my join key
    foreignField: "_id",      // their join key
    as: "resultArray"         // output field name
  }
}
// Always returns array → use $unwind to flatten
```

**⚡ Try It**

Run the code example from this lesson

```js
db.comments.aggregate([
  {
    $lookup: {
      from: "movies",
      localField: "movie_id",
      foreignField: "_id",
      as: "movie_details",
    },
  },
  {
    $limit: 1
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$lookup (Joins)" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.comments.aggregate([

### $addFields

#### $addFields — Add New Fields

Like `$project` but keeps all existing fields and adds new ones.

```js
await Product.aggregate([
  {
    $addFields: {
      priceWithTax: { $multiply: ["$price", 1.2] },
      inStock: { $gt: ["$stock", 0] },
      label: {
        $concat: ["$name", " - $", { $toString: "$price" }]
      }
    }
  }
]);
// All original fields kept + new fields added
```

```js
await User.aggregate([
  {
    $addFields: {
      membershipLevel: {
        $switch: {
          branches: [
            { case: { $gte: ["$points", 1000] }, then: "Gold" },
            { case: { $gte: ["$points", 500] },  then: "Silver" }
          ],
          default: "Bronze"
        }
      }
    }
  }
]);
```

```js
// Add computed fields to product list
const products = await Product.aggregate([
  { $match: { isActive: true } },
  {
    $addFields: {
      discountedPrice: {
        $round: [
          { $multiply: ["$price", { $subtract: [1, "$discountRate"] }] },
          2  // 2 decimal places
        ]
      },
      savings: {
        $round: [{ $multiply: ["$price", "$discountRate"] }, 2]
      }
    }
  },
  { $project: { name: 1, price: 1, discountedPrice: 1, savings: 1 } }
]);
```

# MongoDB $out

#### $out — Write Results to a Collection

`$out` saves aggregation results to a new (or existing) collection.

```js
// Generate a report and save it
await Order.aggregate([
  { $match: { status: "completed" } },
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$amount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { totalSpent: -1 } },
  { $out: "customer_stats" }    // ← save to "customer_stats" collection
]);

// Now query the saved results
const stats = await mongoose.connection.db
  .collection('customer_stats')
  .find()
  .toArray();
```

```js
$out    → replaces entire collection
$merge  → merges into collection (upsert/merge)

{ $out: "reports" }                    → replace
{ $merge: { into: "reports",
            whenMatched: "merge" } }   → merge
```

```js
$addFields → add computed fields, keep existing
$out       → save pipeline results to collection
```

**⚡ Try It**

Run the code example from this lesson

```js
db.restaurants.aggregate([
  {
    $addFields: {
      avgGrade: { $avg: "$grades.score" }
    }
  },
  {
    $project: {
      "name": 1,
      "avgGrade": 1
    }
  },
  {
    $limit: 5
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$addFields" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.restaurants.aggregate([

### $out

#### What is an Index?

Without index: MongoDB scans every document (COLLSCAN).
With index: MongoDB jumps directly to matches (IXSCAN).

```js
Without index:        With index:
[doc1]               Index Tree
[doc2]  ← scan all  email: "a@..." → doc47
[doc3]               email: "b@..." → doc12
...                  email: "k@..." → doc3
[doc100]             ↑ jump straight here!
```

```js
// Single field index
await User.collection.createIndex({ email: 1 });

// Unique index (prevent duplicates)
await User.collection.createIndex({ email: 1 }, { unique: true });

// Compound index
await Post.collection.createIndex({ userId: 1, createdAt: -1 });

// In Mongoose schema (recommended)
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, index: true },
  username: { type: String, index: true }
});

// Compound in schema
userSchema.index({ firstName: 1, lastName: 1 });
userSchema.index({ createdAt: -1 });
```

```js
// Regular
{ email: 1 }               // ascending
{ createdAt: -1 }          // descending

// Unique
{ email: 1 }, { unique: true }

// Sparse (skip null values)
{ phone: 1 }, { sparse: true }

// TTL (auto-delete after time)
{ expiresAt: 1 }, { expireAfterSeconds: 0 }
// Document deleted when expiresAt date is reached

// Text (full-text search)
{ title: "text", body: "text" }

// Wildcard
{ "$**": 1 }    // index every field
```

```js
// Sessions auto-deleted after 24 hours
const sessionSchema = new mongoose.Schema({
  userId: mongoose.Types.ObjectId,
  token:  String,
  createdAt: { type: Date, default: Date.now, index: { expires: '24h' } }
});

// Password reset tokens expire in 1 hour
const tokenSchema = new mongoose.Schema({
  token: String,
  expiresAt: Date  // set to Date.now() + 3600000
});
tokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });
```

```js
// Create text index
await Post.collection.createIndex({
  title: "text",
  body: "text",
  tags: "text"
});

// Or in schema
postSchema.index({ title: 'text', body: 'text' });
```

```js
// Basic text search
const posts = await Post.find({
  $text: { $search: "nodejs express tutorial" }
});

// With relevance score
const posts = await Post.find(
  { $text: { $search: "nodejs" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } });
// Sorts by relevance

// Phrase search (quotes)
Post.find({ $text: { $search: '"nodejs express"' } })

// Exclude word (- prefix)
Post.find({ $text: { $search: "nodejs -express" } })

// Case insensitive by default
```

```js
# mongosh
db.users.getIndexes()           # list indexes
db.users.dropIndex("email_1")   # drop specific index
db.users.dropIndexes()          # drop all (except _id)

# Check query performance
db.users.find({ email: "test@test.com" }).explain("executionStats")
# Look for: "IXSCAN" (good) vs "COLLSCAN" (bad)
```

```js
// Node.js
await User.collection.listIndexes().toArray();
await User.collection.dropIndex('email_1');
```

```js
✅ Index fields used in find(), sort(), $match
✅ Compound index order: equality → sort → range
✅ Use explain() to verify index usage
✅ TTL indexes for session/token expiry

❌ Don't index every field (slows writes)
❌ Don't create redundant indexes
❌ Avoid indexes on low-cardinality fields (boolean)
```

```js
// Schema
field: { type: String, index: true }
field: { type: String, unique: true }
schema.index({ f1: 1, f2: -1 })     // compound
schema.index({ title: 'text' })      // text search
{ expires: '1h' }                    // TTL

// Query
$text: { $search: "keywords" }       // text search
.explain()                           // debug performance
```

**⚡ Try It**

Run the code example from this lesson

```js
db.listingsAndReviews.aggregate([
  {
    $group: {
      _id: "$property_type",
      properties: {
        $push: {
          name: "$name",
          accommodates: "$accommodates",
          price: "$price",
        },
      },
    },
  },
  { $out: "properties_by_type" },
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "$out" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.listingsAndReviews.aggregate([

### Indexing & Text Search

```js
1. MongoDB Native   → database-level (JSON Schema)
2. Mongoose Schema  → application-level (recommended for Node.js)
```

```js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Required string
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 chars'],
    maxlength: [50, 'Name cannot exceed 50 chars']
  },

  // Unique email with format check
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  },

  // Number with range
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age cannot exceed 120']
  },

  // Enum (allowed values only)
  role: {
    type: String,
    enum: {
      values: ['user', 'admin', 'moderator'],
      message: 'Role must be user, admin, or moderator'
    },
    default: 'user'
  },

  // Array of strings
  tags: [{
    type: String,
    trim: true
  }],

  // Nested object
  address: {
    city:    { type: String },
    country: { type: String, default: 'Pakistan' }
  }
}, {
  timestamps: true   // auto adds createdAt + updatedAt
});
```

```js
const productSchema = new mongoose.Schema({
  price: {
    type: Number,
    validate: {
      validator: function(v) { return v > 0; },
      message: 'Price must be positive'
    }
  },

  // Async validator (DB check)
  slug: {
    type: String,
    validate: {
      isAsync: true,
      validator: async function(v) {
        const existing = await Product.findOne({ slug: v });
        return !existing || this._id.equals(existing._id);
      },
      message: 'Slug must be unique'
    }
  }
});
```

```js
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    if (err.name === 'ValidationError') {
      // Extract all validation error messages
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ errors });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Email already taken' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

```js
const userSchema = new mongoose.Schema({ ... }, {
  timestamps: true,       // createdAt + updatedAt
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual field (not stored in DB)
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Instance method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Static method
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};
```

```js
// Database-level validation (applies even outside Node.js)
await db.createCollection('products', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'price'],
      properties: {
        name:  { bsonType: 'string', minLength: 1 },
        price: { bsonType: 'number', minimum: 0 },
        email: { bsonType: 'string', pattern: '^\\S+@\\S+\\.\\S+$' }
      }
    }
  },
  validationAction: 'error'   // 'error' or 'warn'
});
```

```js
// Mongoose validation (use this)
required: [true, 'message']
minlength / maxlength
min / max
enum: ['a', 'b', 'c']
match: /regex/
default: value
unique: true

// Custom
validate: { validator: fn, message: 'msg' }

// Schema options
{ timestamps: true }   → auto createdAt/updatedAt

// Error handling
err.name === 'ValidationError'  → validation failed
err.code === 11000              → duplicate unique field
```

**⚡ Try It**

Run the code example from this lesson

```js
db.movies.aggregate([
  {
    $search: {
      index: "default", // optional unless you named your index something other than "default"
      text: {
        query: "star wars",
        path: "title"
      },
    },
  },
  {
    $project: {
      title: 1,
      year: 1,
    }
  }
])
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Indexing & Text Search" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.movies.aggregate([

### Schema Validation

```js
npm install mongoose dotenv
```

```js
# .env
MONGO_URI=mongodb://localhost:27017/myapp
# Atlas:
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/myapp
```

```js
// db/connect.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Modern mongoose doesn't need these options
      // but useful to know:
      // useNewUrlParser: true,
      // useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
```

```js
// server.js
require('dotenv').config();
const connectDB = require('./db/connect');
const app = require('./app');

connectDB().then(() => {
  app.listen(process.env.PORT || 3000, () => {
    console.log('Server started');
  });
});
```

```js
mongoose.connection.on('connected', () => console.log('DB connected'));
mongoose.connection.on('error',     (err) => console.error('DB error:', err));
mongoose.connection.on('disconnected', () => console.log('DB disconnected'));

// Graceful shutdown
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('DB connection closed');
  process.exit(0);
});
```

```js
const db1 = mongoose.createConnection('mongodb://localhost/db1');
const db2 = mongoose.createConnection('mongodb://localhost/db2');

const User    = db1.model('User', userSchema);
const Product = db2.model('Product', productSchema);
```

```js
1. mongodb.com/atlas → Create free cluster
2. Network Access → Allow 0.0.0.0/0 (or your IP)
3. Database Access → Create user + password
4. Connect → Drivers → Copy connection string

mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/myapp
```

# MongoDB Drivers

```js
npm install mongodb
```

```js
const { MongoClient } = require('mongodb');

const client = new MongoClient(process.env.MONGO_URI);

async function run() {
  await client.connect();
  const db = client.db('myapp');
  const users = db.collection('users');

  // CRUD
  await users.insertOne({ name: 'Kibria', email: 'k@example.com' });
  const all = await users.find().toArray();
  await users.updateOne({ name: 'Kibria' }, { $set: { age: 25 } });
  await users.deleteOne({ name: 'Kibria' });

  await client.close();
}
```

#### Mongoose vs Native Driver

| Feature | Mongoose | Native Driver |
|---------|----------|---------------|
| Schema validation | ✅ Built-in | ❌ Manual |
| Middleware hooks | ✅ pre/post | ❌ None |
| Populate/virtuals | ✅ Yes | ❌ No |
| Complexity | Higher | Lower |
| Best for | Apps | Scripts/tools |

```js
Mongoose:
  mongoose.connect(uri)     → connect
  mongoose.connection.on()  → events
  process.exit(1) on error  → don't start with no DB

Atlas:
  mongodb+srv://user:pass@cluster.mongodb.net/db

Use Mongoose for Express apps
Use native driver for scripts/migrations
```

**⚡ Try It**

Run the code example from this lesson

```js
db.createCollection("posts", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [ "title", "body" ],
      properties: {
        title: {
          bsonType: "string",
          description: "Title of post - Required."
        },
        body: {
          bsonType: "string",
          description: "Body of post - Required."
        },
        category: {
          bsonType: "string",
          description: "Category of post - Optional."
        },
        likes: {
          bsonType: "int",
          description: "Post like count. Must be an integer - Optional."
        },
        tags: {
          bsonType: ["string"],
          description: "Must be an array of strings - Optional."
        },
        date: {
          bsonType: "date",
          description: "Must be a date - Optional."
        }
      }
    }
  }
})
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Schema Validation" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: db.createCollection("posts", {

### Connect to MongoDB with Node

```js
// Multi-document transaction (like SQL transactions)
const session = await mongoose.startSession();

try {
  session.startTransaction();

  // Both operations succeed or both fail
  await Account.findByIdAndUpdate(
    fromId,
    { $inc: { balance: -amount } },
    { session }
  );

  await Account.findByIdAndUpdate(
    toId,
    { $inc: { balance: amount } },
    { session }
  );

  await session.commitTransaction();
  console.log('Transfer complete');
} catch (err) {
  await session.abortTransaction();
  console.error('Transfer failed, rolled back');
} finally {
  session.endSession();
}
```

```js
// Order has items array, unwind to get one doc per item
await Order.aggregate([
  { $unwind: "$items" },
  // Now each doc has one item instead of array
  {
    $group: {
      _id: "$items.productId",
      totalSold: { $sum: "$items.quantity" }
    }
  }
]);
```

```js
// Get search results + facets (filters) in one query
const result = await Product.aggregate([
  { $match: { isActive: true } },
  {
    $facet: {
      products: [
        { $sort: { price: 1 } },
        { $limit: 20 }
      ],
      byCategory: [
        { $group: { _id: "$category", count: { $sum: 1 } } }
      ],
      priceStats: [
        { $group: {
          _id: null,
          min: { $min: "$price" },
          max: { $max: "$price" },
          avg: { $avg: "$price" }
        }}
      ],
      total: [{ $count: "count" }]
    }
  }
]);

// result[0].products    → paginated products
// result[0].byCategory  → category filter counts
// result[0].priceStats  → min/max/avg price
// result[0].total       → total matching count
```

```js
// Store location as GeoJSON
const storeSchema = new mongoose.Schema({
  name: String,
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: [Number]   // [longitude, latitude]
  }
});
storeSchema.index({ location: '2dsphere' });

// Find stores within 5km
const stores = await Store.find({
  location: {
    $near: {
      $geometry: { type: 'Point', coordinates: [74.35, 31.52] },
      $maxDistance: 5000   // meters
    }
  }
});
```

```js
Transactions:  session.startTransaction() / commitTransaction()
$unwind:       flatten array field into separate documents
$facet:        run multiple sub-pipelines in one query
Geospatial:    '2dsphere' index + $near / $geoWithin
```

**⚔️ Challenge**

Apply what you learned in "Connect to MongoDB with Node" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: npm install mongodb

### MongoDB Drivers

#### Official Drivers

| Language | Package | Install |
|----------|---------|---------|
| Node.js | `mongodb` | `npm install mongodb` |
| Node.js ODM | `mongoose` | `npm install mongoose` |
| Python | `pymongo` | `pip install pymongo` |
| Java | mongodb-driver | Maven/Gradle |

```js
const { MongoClient, ObjectId } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function main() {
  await client.connect();
  const db = client.db('myapp');
  const col = db.collection('users');

  // CREATE
  const res = await col.insertOne({ name: 'Kibria', email: 'k@example.com' });
  console.log('Inserted:', res.insertedId);

  // READ
  const users = await col.find({ name: /kibria/i }).toArray();
  const one   = await col.findOne({ _id: new ObjectId(res.insertedId) });

  // UPDATE
  await col.updateOne(
    { _id: new ObjectId(res.insertedId) },
    { $set: { age: 25 } }
  );

  // DELETE
  await col.deleteOne({ _id: new ObjectId(res.insertedId) });

  await client.close();
}

main().catch(console.error);
```

```js
// Don't connect/disconnect per request — reuse connection
let db;

async function getDb() {
  if (!db) {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db('myapp');
  }
  return db;
}

// In routes
app.get('/users', async (req, res) => {
  const db = await getDb();
  const users = await db.collection('users').find().toArray();
  res.json(users);
});
```

```js
const { ObjectId } = require('mongodb');

// Create new
const id = new ObjectId();
console.log(id.toString());       // "64a1f2b3..."
console.log(id.getTimestamp());   // Date object

// Validate
ObjectId.isValid("64a1f2b3c4d5e6f7a8b9c0d1")  // true
ObjectId.isValid("invalid")                     // false

// Convert string to ObjectId (for queries)
const userId = new ObjectId(req.params.id);
await col.findOne({ _id: userId });
```

```js
try {
  await col.insertOne({ email: "test@test.com" });
} catch (err) {
  err.code === 11000          // duplicate key
  err.name === 'MongoServerError'
  err.errorLabels             // ['TransientTransactionError']
}
```

```js
mongodb   → official Node.js driver (low level)
mongoose  → ODM built on top (high level, recommended)

MongoClient.connect()       → connect
client.db('name')           → get database
db.collection('name')       → get collection
new ObjectId(string)        → create ObjectId from string
ObjectId.isValid(str)       → validate ID format
```

**⚔️ Challenge**

Apply what you learned in "MongoDB Drivers" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

---

## Module: React

### React Introduction

#### 🤔 What Problem Does React Solve?

To understand React, you first need to see *why plain JavaScript becomes a nightmare* for big UIs.

```js
┌──────────────────────────────────────────────────────────────┐
│             BUILDING A COUNTER: PLAIN JS vs REACT            │
│                                                              │
│  PLAIN JAVASCRIPT (imperative — you tell it HOW):            │
│  ┌────────────────────────────────────────────────┐          │
│  │  // HTML: <span id="count">0</span>           │          │
│  │  // HTML: <button id="btn">+</button>         │          │
│  │                                               │          │
│  │  let count = 0;                               │          │
│  │                                               │          │
│  │  document.getElementById('btn')              │          │
│  │    .addEventListener('click', () => {         │          │
│  │      count++;                                 │          │
│  │      document.getElementById('count')        │          │
│  │        .textContent = count;  // manual!      │          │
│  │    });                                        │          │
│  │                                               │          │
│  │  With 50 UI elements this becomes chaos 🤯   │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  REACT (declarative — you tell it WHAT):                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  function Counter() {                         │          │
│  │    const [count, setCount] = useState(0)      │          │
│  │    return (                                   │          │
│  │      <div>                                    │          │
│  │        <span>{count}</span>                   │          │
│  │        <button onClick={() => setCount(c+1)}> │          │
│  │          +                                    │          │
│  │        </button>                              │          │
│  │      </div>                                   │          │
│  │    )                                          │          │
│  │  }  // React handles the DOM updates!  ✅    │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

> 💡 **Declarative means:** You say "when count is 5, show the number 5" — React figures out *how* to update the screen.

#### 🧩 The Core Idea: Components

Everything in React is a **component** — a reusable piece of UI, like a LEGO brick.

```js
┌──────────────────────────────────────────────────────────────┐
│              BUILDING WITH COMPONENTS                        │
│                                                              │
│  A website is made of components nested inside each other:  │
│                                                              │
│  App                                                         │
│  ├── Navbar                                                  │
│  │   ├── Logo                                                │
│  │   ├── NavLinks                                            │
│  │   └── UserAvatar                                          │
│  ├── ProductList                                             │
│  │   ├── ProductCard                                         │
│  │   ├── ProductCard                                         │
│  │   └── ProductCard                                         │
│  └── Footer                                                  │
│      ├── FooterLinks                                         │
│      └── SocialIcons                                         │
│                                                              │
│  Each box = one component (one .jsx file)                   │
│  They're reusable: ProductCard used 3 times!                │
└──────────────────────────────────────────────────────────────┘
```

A component is just a **function that returns HTML-like code (JSX)**:

```js
// This is a complete React component!
function ProductCard() {
  return (
    <div className="card">
      <h2>Running Shoes</h2>
      <p>$49.99</p>
      <button>Add to Cart</button>
    </div>
  );
}
```

#### ⚡ The Virtual DOM: Why React Is Fast

Updating the browser's HTML (the "real DOM") is slow. React has a clever trick:

```js
┌──────────────────────────────────────────────────────────────┐
│                   THE VIRTUAL DOM TRICK                      │
│                                                              │
│  1. User clicks "Add to Cart"                                │
│       │                                                      │
│       ▼                                                      │
│  2. React updates its VIRTUAL DOM (a JavaScript copy)        │
│     ┌──────────────────────────────────────┐                 │
│     │  Old Virtual DOM:                   │                 │
│     │  <button>Add to Cart</button>       │                 │
│     │                                     │                 │
│     │  New Virtual DOM:                   │                 │
│     │  <button>Added! ✓</button>          │                 │
│     └──────────────────────────────────────┘                 │
│       │                                                      │
│       ▼                                                      │
│  3. React DIFFS: what changed?                               │
│     "Only the button text changed"                          │
│       │                                                      │
│       ▼                                                      │
│  4. React updates ONLY THAT in the real DOM                  │
│     (not the whole page — just the button text!)            │
│       │                                                      │
│       ▼                                                      │
│  5. Browser repaints ONLY changed pixels ← super fast!      │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│                   THE 5 REACT PILLARS                        │
│                                                              │
│  1. COMPONENT                                                │
│  ┌────────────────────────────────────────────────┐          │
│  │  A function that returns JSX (UI elements)    │          │
│  │  function Button() { return <button>Hi</button> } │       │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  2. JSX                                                      │
│  ┌────────────────────────────────────────────────┐          │
│  │  HTML-like syntax you write inside JS         │          │
│  │  <h1 className="title">{user.name}</h1>       │          │
│  │  Gets compiled to: React.createElement(...)   │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  3. PROPS                                                    │
│  ┌────────────────────────────────────────────────┐          │
│  │  Data you PASS INTO a component from outside  │          │
│  │  Like function arguments, but for UI          │          │
│  │  <Button color="red" label="Click me" />      │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  4. STATE                                                    │
│  ┌────────────────────────────────────────────────┐          │
│  │  Data that LIVES INSIDE a component            │          │
│  │  When it changes → component re-renders        │          │
│  │  const [count, setCount] = useState(0)         │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  5. HOOKS                                                    │
│  ┌────────────────────────────────────────────────┐          │
│  │  Built-in functions for state, effects, etc   │          │
│  │  useState, useEffect, useContext, useRef...    │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
┌──────────────────────────────────────────────────────────────┐
│               FRONTEND FRAMEWORKS COMPARED                   │
│                                                              │
│  Feature        React          Vue            Angular        │
│  ────────────────────────────────────────────────────────    │
│  Type           Library        Framework      Full Framework │
│  Made by        Meta (FB)      Community      Google         │
│  Learning       Medium         Easiest        Hardest        │
│  Flexibility    High ✅        Medium         Low (opinionated)│
│  Job market     ★★★★★          ★★★            ★★★           │
│  Bundle size    Small          Small          Large          │
│  Mobile apps    React Native   Weex           Ionic          │
│                                                              │
│  FOR THIS COURSE: We learn React.                            │
│  Reason: Most jobs, biggest ecosystem, React Native bonus    │
└──────────────────────────────────────────────────────────────┘
```

#### ⚙️ Create Your First React App (Vite — Modern Way)

**Vite** (pronounced "veet", French for "fast") is the modern way to create React apps. Much faster than the old Create React App.

```js
# Create a new React project
npm create vite@latest my-app -- --template react

# Move into the folder
cd my-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

```js
┌──────────────────────────────────────────────────────────────┐
│              WHAT HAPPENS WHEN YOU RUN npm run dev           │
│                                                              │
│  Terminal output:                                            │
│  ┌────────────────────────────────────────────────┐          │
│  │  VITE v4.x.x  ready in 200 ms                 │          │
│  │                                               │          │
│  │  ➜  Local:   http://localhost:5173/           │          │
│  │  ➜  Network: use --host to expose             │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Open http://localhost:5173 in your browser                  │
│  You should see the Vite + React welcome page! ✅            │
│                                                              │
│  ⚡ Vite is FAST — changes appear instantly (Hot Module      │
│     Replacement — no full page reload needed)                │
└──────────────────────────────────────────────────────────────┘
```

```js
my-app/
│
├── src/                      ← ALL your code goes here
│   ├── main.jsx              ← Entry point (starts React)
│   ├── App.jsx               ← Root component
│   ├── App.css               ← Root component styles
│   ├── index.css             ← Global styles
│   └── components/           ← Your reusable components
│       └── Button.jsx
│
├── public/                   ← Static assets (images, fonts)
│   └── vite.svg
│
├── index.html                ← The ONE HTML file (React is SPA!)
├── package.json
└── vite.config.js
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  HOW REACT RENDERS TO HTML                   │
│                                                              │
│  index.html:                                                 │
│  ┌────────────────────────────────────────────────┐          │
│  │  <body>                                       │          │
│  │    <div id="root"></div>  ← empty div!        │          │
│  │    <script src="main.jsx"></script>           │          │
│  │  </body>                                      │          │
│  └────────────────────────────────────────────────┘          │
│                           │                                  │
│                           ▼                                  │
│  main.jsx:                                                   │
│  ┌────────────────────────────────────────────────┐          │
│  │  ReactDOM.createRoot(                         │          │
│  │    document.getElementById('root')  ← find div│          │
│  │  ).render(<App />)  ← inject App component   │          │
│  └────────────────────────────────────────────────┘          │
│                           │                                  │
│                           ▼                                  │
│  React fills the empty <div id="root"> with ALL             │
│  your components. One page, infinite content. ✅             │
└──────────────────────────────────────────────────────────────┘
```

```js
// src/App.jsx
function App() {
  return (
    <div>
      <h1>Hello, React! 🚀</h1>
      <p>Welcome to MERN Quest — Zone 4</p>
    </div>
  );
}

export default App;
```

> ⚠️ **Important rules:**
> - Component names MUST start with a capital letter (`App`, not `app`)
> - Must return ONE root element (wrap in `<div>` or `<>` if needed)
> - Must `export default` the function

```js
┌──────────────────────────────────────────────────────────────┐
│                   REACT CHEAT SHEET                          │
│                                                              │
│  What: UI library for building web interfaces               │
│  How: Components (functions that return JSX)                 │
│  Why: Reusable, fast (Virtual DOM), huge job market          │
│                                                              │
│  5 pillars: Component, JSX, Props, State, Hooks             │
│                                                              │
│  Create project:                                             │
│    npm create vite@latest my-app -- --template react        │
│    cd my-app && npm install && npm run dev                  │
│                                                              │
│  Component template:                                         │
│    function MyComponent() {                                  │
│      return <div>Hello</div>                                 │
│    }                                                         │
│    export default MyComponent                                │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** Getting Started — Vite setup in depth, file structure, and running your app!

**⚔️ Challenge**

Apply what you learned in "React Introduction" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

### Getting Started

```js
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
# → http://localhost:5173
```

```js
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

```js
<!-- index.html -->
<body>
  <div id="root"></div>   <!-- React mounts here -->
  <script type="module" src="/src/main.jsx"></script>
</body>
```

```js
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

```js
Component files → PascalCase.jsx
  UserCard.jsx
  NavBar.jsx
  ProductList.jsx

Utility files → camelCase.js
  formatDate.js
  apiService.js
```

```js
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

```js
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

```js
npm run dev      # start dev server (hot reload)
npm run build    # production build → dist/
npm run preview  # preview production build
```

```js
Vite setup:
  npm create vite@latest app -- --template react
  npm install && npm run dev

JSX: HTML-like syntax in JS
  className not class
  {expression} for JS values
  Self-close: <Input />
  One root element or <>...</>
```

**⚔️ Challenge**

Apply what you learned in "Getting Started" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: npx create-react-app my-react-app

### Render HTML

#### JSX → HTML

React renders JSX to real HTML via the Virtual DOM.

```js
// This JSX...
function App() {
  return <h1 className="title">Hello World</h1>
}

// ...becomes this HTML:
// <h1 class="title">Hello World</h1>
```

```js
function UserInfo() {
  const name = "Kibria"
  const age  = 25
  const isAdmin = true

  return (
    <div>
      <h2>{name}</h2>                          {/* variable */}
      <p>Age: {age}</p>                         {/* variable */}
      <p>Role: {isAdmin ? 'Admin' : 'User'}</p> {/* ternary */}
      <p>Year: {new Date().getFullYear()}</p>   {/* expression */}
    </div>
  )
}
```

```js
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Mango']

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}
```

```js
const user = { name: 'Kibria', city: 'Lahore', role: 'Dev' }

return (
  <div>
    <p>Name: {user.name}</p>
    <p>City: {user.city}</p>
    <p>Role: {user.role}</p>
  </div>
)
```

```js
// Ternary
{isLoggedIn ? <Dashboard /> : <Login />}

// && (render if true)
{user && <UserCard user={user} />}
{error && <ErrorMessage message={error} />}

// if/else before return
function Greeting({ isLoggedIn }) {
  if (isLoggedIn) return <h1>Welcome back!</h1>
  return <h1>Please sign in</h1>
}
```

```js
// Style prop takes an OBJECT (camelCase properties)
<div style={{ color: 'red', fontSize: '20px', marginTop: '10px' }}>
  Styled text
</div>

// Or use a variable
const styles = {
  container: { padding: '20px', background: '#f0f0f0' },
  title:     { color: '#333', fontSize: '24px' }
}

<div style={styles.container}>
  <h1 style={styles.title}>Title</h1>
</div>
```

```js
// These render NOTHING
{null}
{undefined}
{false}
{0}        // ← careful! 0 renders as "0"

// Safe way to handle 0 count
{count > 0 && <span>{count} items</span>}
{!!count && <span>{count} items</span>}
```

```js
{variable}                  → render value
{a ? 'yes' : 'no'}         → ternary
{condition && <Component />} → conditional
.map(item => <li key={id}>) → render list
style={{ property: 'value' }} → inline styles
```

**⚔️ Challenge**

Apply what you learned in "Render HTML" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: ReactDOM.render(<p>Hello</p>, document.getElementById('root'));

### JSX

#### What is JSX?

JSX = JavaScript XML. It's syntactic sugar that compiles to `React.createElement()` calls.

```js
// JSX (what you write)
const element = <h1 className="title">Hello</h1>

// What Babel compiles it to
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello'
)
```

```js
// ✅ 1. One root element
return (
  <div>
    <h1>Title</h1>
    <p>Text</p>
  </div>
)

// ✅ Or use Fragment (no extra div in DOM)
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
)

// ✅ 2. className, not class
<div className="card">

// ✅ 3. htmlFor, not for
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// ✅ 4. Self-close tags
<img src={url} alt="" />
<input type="text" />
<br />
<hr />

// ✅ 5. JavaScript in curly braces
<p>{user.name}</p>
<p>{1 + 1}</p>
<p>{isActive ? 'Active' : 'Inactive'}</p>
```

```js
// HTML attributes → camelCase
<div tabIndex="0">          // tabindex → tabIndex
<input readOnly />          // readonly → readOnly
<input autoFocus />         // autofocus → autoFocus

// Event handlers → camelCase
<button onClick={handleClick}>
<input onChange={handleChange} />
<form onSubmit={handleSubmit}>

// Boolean attributes
<input disabled />          // disabled={true}
<input required />          // required={true}
<input disabled={false} />  // not disabled
```

```js
// Anything inside {} must be an expression (returns value)
{2 + 2}                   // ✅ 4
{user.name.toUpperCase()}  // ✅ "KIBRIA"
{arr.map(i => <li>{i}</li>)} // ✅

// Can't use statements in {}
{if (x) { ... }}           // ❌ if is a statement
{for (let i...) { ... }}   // ❌ for is a statement
```

```js
// JSX can be stored, passed, returned
const button = <button>Click</button>
const items = [1,2,3].map(n => <li key={n}>{n}</li>)

function renderTitle(text) {
  return <h1 className="title">{text}</h1>
}

// Conditional JSX
const alert = isError
  ? <div className="error">{errorMsg}</div>
  : null
```

```js
const buttonProps = {
  className: "btn btn-primary",
  disabled: false,
  type: "submit"
}

<button {...buttonProps}>Submit</button>
// Same as:
<button className="btn btn-primary" disabled={false} type="submit">Submit</button>
```

```js
return (
  <div>
    {/* This is a JSX comment */}
    <h1>Title</h1>
    {/* Multi-line
        comment */}
  </div>
)
```

```js
JSX is HTML-like syntax compiled to React.createElement()

Rules:
  One root element (or <>...</>)
  className, htmlFor (not class, for)
  Self-close empty tags
  { } for JS expressions
  camelCase event handlers (onClick, onChange)
```

**⚔️ Challenge**

Apply what you learned in "JSX" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: const myElement = <h1>I Love JSX!</h1>;

### Components

#### What is a Component?

A component is a **reusable piece of UI** — a function that returns JSX.

```js
App
├── NavBar
│   └── Logo
│   └── NavLinks
│       └── NavLink
│       └── NavLink
├── Main
│   └── ProductList
│       └── ProductCard
│       └── ProductCard
└── Footer
```

```js
// Basic
function Greeting() {
  return <h1>Hello World!</h1>
}

// Arrow function
const Greeting = () => <h1>Hello World!</h1>

// With props
function UserCard({ name, role, avatar }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <span>{role}</span>
    </div>
  )
}
```

```js
function App() {
  return (
    <div>
      <Greeting />
      <UserCard
        name="Kibria"
        role="Developer"
        avatar="/avatar.jpg"
      />
      <UserCard
        name="Ahmed"
        role="Designer"
        avatar="/avatar2.jpg"
      />
    </div>
  )
}
```

```js
// ✅ Must start with capital letter
function MyComponent() { ... }

// ❌ lowercase = HTML tag
function mycomponent() { ... }  // React treats as HTML!

// ✅ Must return JSX or null
function Empty() { return null }  // valid — renders nothing

// ✅ Pure — same props = same output
function Double({ n }) {
  return <p>{n * 2}</p>  // always same output for same n
}
```

```js
function Avatar({ src, alt }) {
  return <img className="avatar" src={src} alt={alt} />
}

function UserInfo({ user }) {
  return (
    <div className="user-info">
      <Avatar src={user.avatar} alt={user.name} />
      <div>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    </div>
  )
}

function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <UserInfo user={user} />
        </li>
      ))}
    </ul>
  )
}
```

```js
Component = function returning JSX
Capital letter name (MyComponent not mycomponent)
Reusable, composable, one responsibility
Props = data passed in
```

**⚔️ Challenge**

Apply what you learned in "Components" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: class Car extends React.Component {

### Class Components

#### What are Class Components?

The older way to write components (pre-hooks). You'll see them in legacy code.

```js
// Old way (class)           // Modern way (function)
class Counter extends        function Counter() {
  React.Component {            const [count, setCount] = useState(0)
  constructor(props) {         return (
    super(props)                 <button onClick={() => setCount(c => c+1)}>
    this.state = { count: 0 }      {count}
  }                            </button>
  render() {                   )
    return (               }
      <button onClick={() =>
        this.setState({count: this.state.count + 1})}>
        {this.state.count}
      </button>
    )
  }
}
```

```js
import React, { Component } from 'react'

class MyComponent extends Component {
  // 1. Constructor (optional)
  constructor(props) {
    super(props)   // always call super(props)!
    this.state = {
      count: 0,
      name: ''
    }
    // Bind methods (needed for event handlers)
    this.handleClick = this.handleClick.bind(this)
  }

  // 2. Lifecycle methods
  componentDidMount() {
    console.log('Component mounted')
    // Good for: API calls, subscriptions
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Count changed to', this.state.count)
    }
  }

  componentWillUnmount() {
    console.log('Cleanup here')
    // Clear timers, subscriptions
  }

  // 3. Event handlers
  handleClick() {
    this.setState(prev => ({ count: prev.count + 1 }))
    // setState is async! Use callback form to read prev state
  }

  // 4. Render (required)
  render() {
    const { count } = this.state
    const { title } = this.props

    return (
      <div>
        <h2>{title}</h2>
        <p>Count: {count}</p>
        <button onClick={this.handleClick}>Increment</button>
      </div>
    )
  }
}
```

```js
// ❌ Don't mutate state directly
this.state.count = 5

// ✅ Always use setState
this.setState({ count: 5 })

// ✅ Use callback for values based on prev state
this.setState(prev => ({ count: prev.count + 1 }))

// setState merges (not replaces)
this.state = { a: 1, b: 2 }
this.setState({ a: 10 })
// Result: { a: 10, b: 2 }  ← b preserved
```

```js
Class Method              Hook Equivalent
─────────────────────     ──────────────────────
constructor               useState
componentDidMount         useEffect(() => {}, [])
componentDidUpdate        useEffect(() => {}, [dep])
componentWillUnmount      useEffect(() => { return cleanup }, [])
```

```js
✅ Reading legacy codebases
✅ Interview questions (some companies)
✅ Error boundaries (no hook equivalent yet)

❌ New projects → always use function components + hooks
```

```js
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Error caught:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>
    }
    return this.props.children
  }
}

// Usage
<ErrorBoundary>
  <MyApp />
</ErrorBoundary>
```

```js
Class components = legacy pattern (pre-2019)
Function components + hooks = modern standard

Use class components only for:
- Error boundaries
- Working with legacy code
```

**⚔️ Challenge**

Apply what you learned in "Class Components" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: class Car extends React.Component {

### Props

#### What are Props?

Props (properties) are **read-only data** passed from parent to child component.

```js
Parent
  │
  │  name="Kibria"  age={25}
  ▼
Child
  (uses name and age)
```

```js
// Parent passes props
function App() {
  return (
    <UserCard
      name="Kibria"
      age={25}
      isAdmin={true}
      tags={['JS', 'Node']}
      address={{ city: 'Lahore' }}
      onClick={() => console.log('clicked')}
    />
  )
}

// Child receives props
function UserCard(props) {
  return <h2>{props.name} - {props.age}</h2>
}

// Destructure (cleaner)
function UserCard({ name, age, isAdmin, tags }) {
  return (
    <div>
      <h2>{name} ({age})</h2>
      {isAdmin && <span>Admin</span>}
      <ul>{tags.map(t => <li key={t}>{t}</li>)}</ul>
    </div>
  )
}
```

```js
function Button({ label = 'Submit', color = 'blue', size = 'md' }) {
  return (
    <button className={`btn btn-${color} btn-${size}`}>
      {label}
    </button>
  )
}

// Usage
<Button />                  // Submit, blue, md
<Button label="Save" />     // Save, blue, md
<Button color="red" size="lg" label="Delete" />
```

```js
// ❌ Never mutate props
function Child({ count }) {
  count = count + 1  // WRONG! Props are immutable
}

// ✅ Use state for mutable data
function Child({ initialCount }) {
  const [count, setCount] = useState(initialCount)
}
```

```js
// Build wrapper/layout components
function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children}
      </div>
    </div>
  )
}

// Usage
<Card title="My Card">
  <p>Any content goes here</p>
  <Button>Click me</Button>
</Card>
```

```js
App
 └── Parent (has user)
       └── Child (needs user, passes down)
             └── GrandChild (needs user)
```

```js
// Prop drilling — tedious for deep trees
function App() {
  const user = { name: 'Kibria' }
  return <Parent user={user} />
}
function Parent({ user }) {
  return <Child user={user} />   // just passing through
}
function Child({ user }) {
  return <GrandChild user={user} /> // just passing through
}
function GrandChild({ user }) {
  return <p>{user.name}</p>  // finally uses it
}

// Solution: useContext (see Context chapter)
```

```js
const userProps = { name: 'Kibria', role: 'Admin', avatar: '/img.jpg' }

<UserCard {...userProps} />
// Same as:
<UserCard name="Kibria" role="Admin" avatar="/img.jpg" />
```

```js
Props = read-only data from parent
{ propName = defaultValue } → default props
children → content between tags
Never mutate props
For dynamic data → use state
```

**⚔️ Challenge**

Apply what you learned in "Props" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: const myElement = <Car brand="Ford" />;

### Events

```js
// onClick
function Button() {
  function handleClick() {
    console.log('Button clicked!')
  }

  return <button onClick={handleClick}>Click Me</button>
  // Note: onClick={handleClick} NOT onClick={handleClick()}
  //                                                     ^^^
  //                              Don't call it! Pass the function
}
```

```js
function handleClick(e) {
  e.preventDefault()       // prevent default behavior
  e.stopPropagation()      // stop event bubbling
  console.log(e.target)    // the element that fired
  console.log(e.target.value) // for inputs
}

<button onClick={handleClick}>Click</button>
<input onChange={handleClick} />
```

```js
// Mouse events
<button onClick={fn}>
<div onDoubleClick={fn}>
<div onMouseEnter={fn}>
<div onMouseLeave={fn}>
<div onMouseOver={fn}>

// Keyboard events
<input onKeyDown={fn}>
<input onKeyUp={fn}>
<input onKeyPress={fn}>    // deprecated

// Form events
<input onChange={fn}>
<form onSubmit={fn}>
<input onFocus={fn}>
<input onBlur={fn}>

// Other
<img onLoad={fn}>
<img onError={fn}>
<div onScroll={fn}>
```

```js
// ❌ This calls handleDelete immediately
<button onClick={handleDelete(item.id)}>Delete</button>

// ✅ Wrap in arrow function
<button onClick={() => handleDelete(item.id)}>Delete</button>

// ✅ Or create the function
function handleDelete(id) {
  return () => {
    // delete logic
    console.log('Deleting', id)
  }
}
<button onClick={handleDelete(item.id)}>Delete</button>
```

```js
import { useState } from 'react'

function SearchBox() {
  const [query, setQuery] = useState('')

  return (
    <div>
      <input
        type="text"
        value={query}                           // controlled
        onChange={e => setQuery(e.target.value)} // update state
        placeholder="Search..."
      />
      <p>Searching for: {query}</p>
    </div>
  )
}
```

```js
function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e) {
    e.preventDefault()   // prevent page reload
    console.log({ email, password })
    // call API...
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  )
}
```

```js
// Events bubble up through the tree
<div onClick={() => console.log('div clicked')}>
  <button onClick={(e) => {
    console.log('button clicked')
    e.stopPropagation()  // stops div's handler from firing
  }}>
    Click
  </button>
</div>
```

```js
onClick={fn}              → pass function, don't call it
onClick={() => fn(arg)}   → arrow function to pass args
e.preventDefault()        → prevent default (form submit, link)
e.stopPropagation()       → stop bubbling
e.target.value            → input value
```

**⚔️ Challenge**

Apply what you learned in "Events" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: <button onClick={shoot}>Take the Shot!</button>

### Conditional Rendering

```js
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn
        ? <h1>Welcome back!</h1>
        : <h1>Please sign in</h1>
      }
    </div>
  )
}
```

```js
function Notification({ message }) {
  return (
    <div>
      {message && <div className="alert">{message}</div>}
      {/* if message is falsy → renders nothing */}
    </div>
  )
}
```

```js
function UserProfile({ user }) {
  if (!user) return <p>Loading...</p>
  if (user.error) return <p>Error: {user.error}</p>

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  )
}
```

```js
function StatusBadge({ status }) {
  const badge = {
    active:   <span className="green">Active</span>,
    pending:  <span className="yellow">Pending</span>,
    banned:   <span className="red">Banned</span>
  }

  return badge[status] || <span className="gray">Unknown</span>
}
```

```js
function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(err => { setError(err.message); setLoading(false) })
  }, [])

  if (loading) return <Spinner />
  if (error)   return <p className="error">{error}</p>
  if (products.length === 0) return <p>No products found.</p>

  return (
    <ul>
      {products.map(p => <ProductCard key={p._id} product={p} />)}
    </ul>
  )
}
```

```js
{condition ? <A /> : <B />}     → either/or
{condition && <A />}            → show or nothing
if (!data) return <Loading />   → early return
{ obj[key] }                    → object lookup
```

**⚔️ Challenge**

Apply what you learned in "Conditional Rendering" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: function MissedGoal() {

### Lists & Keys

```js
function FruitList() {
  const fruits = ['Apple', 'Banana', 'Mango', 'Kiwi']

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  )
}
```

```js
// ❌ No key — React can't track items efficiently
{items.map(item => <Item item={item} />)}

// ✅ Unique key — React knows which item is which
{items.map(item => <Item key={item.id} item={item} />)}

// ❌ Index as key (bad if list can be sorted/filtered)
{items.map((item, i) => <Item key={i} item={item} />)}

// ✅ Stable unique ID as key
{items.map(item => <Item key={item._id} item={item} />)}
```

```js
Without keys:
[A, B, C] → remove B → React re-renders ALL

With keys:
[A(1), B(2), C(3)] → remove B(2) → React only removes B ✅
```

```js
function UserList() {
  const users = [
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob',   role: 'User' },
    { id: 3, name: 'Carol', role: 'User' }
  ]

  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Role</th></tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{user.role}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
```

```js
function ActiveUsers({ users }) {
  return (
    <ul>
      {users
        .filter(user => user.isActive)
        .map(user => (
          <li key={user.id}>{user.name}</li>
        ))
      }
    </ul>
  )
}
```

```js
function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="empty">No products found.</p>
  }

  return (
    <div className="grid">
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
```

```js
function CategoryList({ categories }) {
  return (
    <div>
      {categories.map(category => (
        <div key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.items.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
```

```js
arr.map(item => <Component key={item.id} ... />)

key rules:
✅ Unique among siblings
✅ Use stable IDs (from database)
❌ Avoid array index (unless static, never reordered)
❌ Don't use random values (re-generates each render)
```

**⚔️ Challenge**

Apply what you learned in "Lists & Keys" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: function Car(props) {

### Forms

#### Controlled Components (Recommended)

State controls input value. React is the "single source of truth."

```js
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

```js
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

```js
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

```js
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

```js
// Controlled input pattern
const [value, setValue] = useState('')
<input value={value} onChange={e => setValue(e.target.value)} />

// Multi-field form
const [form, setForm] = useState({ name: '', email: '' })
onChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

// Always e.preventDefault() in onSubmit
```

**⚔️ Challenge**

Apply what you learned in "Forms" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: function MyForm() {

### React Router

```js
npm install react-router-dom
```

```js
// main.jsx
import { BrowserRouter } from 'react-router-dom'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
```

```js
// App.jsx
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Users from './pages/Users'
import UserDetail from './pages/UserDetail'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/about"     element={<About />} />
        <Route path="/users"     element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*"          element={<NotFound />} />
      </Routes>
    </>
  )
}
```

```js
import { Link, NavLink } from 'react-router-dom'

// Link — basic navigation
<Link to="/">Home</Link>
<Link to="/about">About</Link>
<Link to={`/users/${user.id}`}>View Profile</Link>

// NavLink — adds "active" class when route matches
<NavLink
  to="/dashboard"
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  Dashboard
</NavLink>
```

```js
import { useParams } from 'react-router-dom'

// Route: /users/:id
function UserDetail() {
  const { id } = useParams()

  // Fetch user with this id
  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then(r => r.json())
      .then(setUser)
  }, [id])

  return <div>{user?.name}</div>
}
```

```js
import { useSearchParams } from 'react-router-dom'

// URL: /products?category=shoes&page=2
function Products() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category')
  const page = searchParams.get('page') || 1

  function handleFilter(cat) {
    setSearchParams({ category: cat, page: 1 })
  }

  return (
    <div>
      <p>Category: {category}</p>
      <button onClick={() => handleFilter('shoes')}>Shoes</button>
    </div>
  )
}
```

```js
import { useNavigate } from 'react-router-dom'

function LoginForm() {
  const navigate = useNavigate()

  async function handleLogin() {
    // ... login logic
    navigate('/dashboard')          // go to dashboard
    navigate(-1)                    // go back
    navigate('/login', { replace: true })  // replace history entry
  }
}
```

```js
// Layout component with <Outlet />
function DashboardLayout() {
  return (
    <div>
      <Sidebar />
      <main>
        <Outlet />  {/* child route renders here */}
      </main>
    </div>
  )
}

// Routes
<Route path="/dashboard" element={<DashboardLayout />}>
  <Route index      element={<DashboardHome />} />    {/* /dashboard */}
  <Route path="profile" element={<Profile />} />      {/* /dashboard/profile */}
  <Route path="settings" element={<Settings />} />    {/* /dashboard/settings */}
</Route>
```

```js
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

// Usage
<Route path="/dashboard" element={
  <ProtectedRoute>
    <Dashboard />
  </ProtectedRoute>
} />
```

```js
<BrowserRouter>     → wrap app
<Routes><Route />   → define routes
<Link to="/">       → navigate (no page reload)
useParams()         → /users/:id → { id }
useNavigate()       → navigate('/path') programmatically
useSearchParams()   → ?key=value
<Outlet />          → nested route render point
```

**⚡ Try It**

Run the code example from this lesson

```js
npm i -D react-router-dom
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "React Router" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: npm i -D react-router-dom

### React Memo

#### What is React.memo?

`React.memo` is a HOC (Higher Order Component) that **prevents re-renders** if props haven't changed.

```js
// Without memo — re-renders every time parent re-renders
function ExpensiveChild({ data }) {
  console.log('Re-rendering!')
  return <div>{data}</div>
}

// With memo — only re-renders if `data` prop changes
const ExpensiveChild = React.memo(function({ data }) {
  console.log('Only re-renders when data changes')
  return <div>{data}</div>
})
```

```js
Use React.memo when:
✅ Component renders frequently
✅ Component is expensive to render
✅ Props don't change often

Don't use when:
❌ Component is simple/cheap
❌ Props change every render anyway
❌ Premature optimization
```

```js
const UserCard = React.memo(function({ user }) {
  return <div>{user.name} - {user.email}</div>
}, (prevProps, nextProps) => {
  // Return true to SKIP re-render (props are "equal")
  // Return false to RE-RENDER
  return prevProps.user.id === nextProps.user.id &&
         prevProps.user.name === nextProps.user.name
})
```

```js
// ❌ Even with memo, this re-renders every time!
function Parent() {
  const handleClick = () => console.log('clicked')  // new function each render!
  return <MemoChild onClick={handleClick} />
}

// ✅ Use useCallback to stabilize function reference
function Parent() {
  const handleClick = useCallback(() => console.log('clicked'), [])
  return <MemoChild onClick={handleClick} />
}
```

```js
const MyComponent = React.memo(function(props) {
  return <div>...</div>
})

// Only re-renders when props change (shallow comparison)
// Pair with useCallback for function props
```

**⚔️ Challenge**

Apply what you learned in "React Memo" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState } from "react";

### Hooks Intro

#### What are Hooks?

Hooks are **functions that let you use React features** inside function components.

```js
Before Hooks (2019):
  State → class components only
  Lifecycle → class components only

After Hooks:
  State → useState()
  Lifecycle → useEffect()
  Context → useContext()
  ...all in function components ✅
```

```js
State:
  useState      → local component state
  useReducer    → complex state logic

Side Effects:
  useEffect     → run after render (API calls, subscriptions)
  useLayoutEffect → run after DOM update (before paint)

Performance:
  useMemo       → memoize expensive calculations
  useCallback   → memoize functions

Refs:
  useRef        → access DOM / persist value without re-render

Context:
  useContext    → consume context without Consumer wrapper
```

```js
// ✅ RULE 1: Only call at TOP LEVEL
function Component() {
  const [a] = useState(0)    // ✅
  const [b] = useState('')   // ✅

  // ❌ No hooks inside conditions
  if (condition) {
    const [c] = useState(0)  // ❌ breaks hook order
  }

  // ❌ No hooks inside loops
  for (let i = 0; i < 3; i++) {
    const [d] = useState(0)  // ❌
  }
}

// ✅ RULE 2: Only call in React functions
function MyComponent() {
  const [a] = useState(0)  // ✅ in component
}

function useMyHook() {
  const [a] = useState(0)  // ✅ in custom hook
}

function regularFunction() {
  const [a] = useState(0)  // ❌ not in React context
}
```

```js
React tracks hooks by their ORDER of call.
If you skip a hook conditionally, the order breaks
and React assigns state to the wrong hook.

Always:
1. useState call 1 → state slot 1
2. useState call 2 → state slot 2
3. useEffect call 1 → effect slot 1

React depends on this order being the same every render.
```

```js
// Custom hook = function starting with "use"
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handler = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

// Use in any component
function App() {
  const { width, height } = useWindowSize()
  return <p>{width} x {height}</p>
}
```

```js
Hooks = functions to use React features in function components

Built-in: useState useEffect useContext useRef
          useMemo useCallback useReducer

Rules:
  Only at top level (not inside if/loops)
  Only in React functions or custom hooks
  Custom hooks start with "use"
```

**⚔️ Challenge**

Apply what you learned in "Hooks Intro" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import React, { useState } from "react";

### useState

#### 🤔 What Is "State"? (The Core Idea)

Before any code — understand *why* state exists.

```js
┌──────────────────────────────────────────────────────────────┐
│                  WHAT IS STATE?                              │
│                                                              │
│  State = data that can CHANGE over time in a component       │
│  When state changes → React re-renders the component         │
│                                                              │
│  Examples of state:                                          │
│  ┌────────────────────────────────────────────────┐          │
│  │  ✓ Is this dropdown open or closed?           │          │
│  │  ✓ What text is in this input field?          │          │
│  │  ✓ How many items are in the cart?            │          │
│  │  ✓ Is the data still loading?                 │          │
│  │  ✓ Is the user logged in?                     │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  NOT state (it doesn't change):                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  ✗ A user's name passed as a prop             │          │
│  │  ✗ A constant like PI = 3.14                  │          │
│  │  ✗ Config values from a file                  │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

#### 🔄 The State-Render Cycle

This is the most important mental model in React:

```js
┌──────────────────────────────────────────────────────────────┐
│                THE STATE → RENDER LOOP                       │
│                                                              │
│                    ┌─────────────┐                           │
│                    │  Component  │                           │
│                    │  renders    │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  User sees  │                           │
│                    │  the UI     │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                    User does something                        │
│                    (clicks, types...)                         │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  setState() │                           │
│                    │  is called  │                           │
│                    └──────┬──────┘                           │
│                           │                                  │
│                           ▼                                  │
│                    ┌─────────────┐                           │
│                    │  Component  │                           │
│   ◄────────────────│  re-renders │                           │
│   loop back up!    │  (new UI)   │                           │
│                    └─────────────┘                           │
│                                                              │
│  This loop keeps running for the lifetime of the component   │
└──────────────────────────────────────────────────────────────┘
```

```js
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  //     ▲       ▲          ▲
  //     │       │          └── initial value (0)
  //     │       └── setter function (call to change state)
  //     └── current value (starts at 0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  USESTATE ANATOMY                            │
│                                                              │
│  const [count, setCount] = useState(0)                       │
│                                                              │
│  ┌────────────────────────────────────────────────┐          │
│  │  useState(0)        → "start with value 0"    │          │
│  │                                               │          │
│  │  count              → the CURRENT value       │          │
│  │                        (read this in your JSX)│          │
│  │                                               │          │
│  │  setCount(newValue) → how you CHANGE it       │          │
│  │                       NEVER do count = 5!    │          │
│  │                       ALWAYS use setCount(5) │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  Why not just count = count + 1?                             │
│  → React won't know the value changed                        │
│  → The UI won't update                                       │
│  → ALWAYS use the setter function! ⚠️                        │
└──────────────────────────────────────────────────────────────┘
```

```js
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
```

```js
import { useState } from 'react'

function NameInput() {
  const [name, setName] = useState('')  // start as empty string

  function handleChange(event) {
    setName(event.target.value)  // event.target.value = what was typed
  }

  return (
    <div>
      <input
        type="text"
        value={name}           // controlled: input shows state
        onChange={handleChange}
        placeholder="Type your name..."
      />
      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  CONTROLLED INPUT FLOW                       │
│                                                              │
│  User types "K" in the input                                 │
│       │                                                      │
│       ▼                                                      │
│  onChange fires → handleChange(event) called                 │
│       │                                                      │
│       ▼                                                      │
│  setName('K') → state becomes 'K'                           │
│       │                                                      │
│       ▼                                                      │
│  Component re-renders                                        │
│       │                                                      │
│       ▼                                                      │
│  Input shows 'K', paragraph shows "Hello, K!"               │
│       │                                                      │
│  User types "i" → repeat...                                  │
└──────────────────────────────────────────────────────────────┘
```

```js
import { useState } from 'react'

function DarkMode() {
  const [isDark, setIsDark] = useState(false)

  function toggle() {
    setIsDark(prev => !prev)  // flip true→false or false→true
  }

  return (
    <div style={{ background: isDark ? '#222' : '#fff',
                  color: isDark ? '#fff' : '#000' }}>
      <p>Mode: {isDark ? 'Dark 🌙' : 'Light ☀️'}</p>
      <button onClick={toggle}>Toggle Mode</button>
    </div>
  )
}
```

```js
import { useState } from 'react'

function UserForm() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    age: 0
  })

  // Update ONE field while keeping the others
  function handleChange(event) {
    const { name, value } = event.target
    setUser(prev => ({
      ...prev,        // keep all existing fields
      [name]: value   // update only this one field
    }))
  }

  return (
    <form>
      <input name="name"  value={user.name}  onChange={handleChange} />
      <input name="email" value={user.email} onChange={handleChange} />
      <input name="age"   value={user.age}   onChange={handleChange} type="number" />
      <p>{JSON.stringify(user)}</p>
    </form>
  )
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  OBJECT STATE GOLDEN RULE                    │
│                                                              │
│  ❌ WRONG — replaces the whole object!                        │
│  ┌────────────────────────────────────────────────┐          │
│  │  setUser({ name: 'Kibria' })                  │          │
│  │  // email and age are GONE now                │          │
│  └────────────────────────────────────────────────┘          │
│                                                              │
│  ✅ CORRECT — spread to keep other fields                     │
│  ┌────────────────────────────────────────────────┐          │
│  │  setUser(prev => ({                           │          │
│  │    ...prev,           // keep email and age   │          │
│  │    name: 'Kibria'     // update only name     │          │
│  │  }))                                          │          │
│  └────────────────────────────────────────────────┘          │
└──────────────────────────────────────────────────────────────┘
```

```js
import { useState } from 'react'

function TodoList() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  function addTodo() {
    if (!input.trim()) return
    setTodos(prev => [
      ...prev,
      { id: Date.now(), text: input, done: false }
    ])
    setInput('')  // clear the input
  }

  function removeTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  function toggleDone(id) {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ))
  }

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}
              style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
            {todo.text}
            <button onClick={() => toggleDone(todo.id)}>✓</button>
            <button onClick={() => removeTodo(todo.id)}>✗</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  ARRAY STATE OPERATIONS                      │
│                                                              │
│  ADD an item:                                                │
│    setTodos(prev => [...prev, newItem])                      │
│    (spread old array, add new item at end)                   │
│                                                              │
│  REMOVE an item:                                             │
│    setTodos(prev => prev.filter(t => t.id !== id))           │
│    (keep everything except the matching id)                  │
│                                                              │
│  UPDATE an item:                                             │
│    setTodos(prev => prev.map(t =>                            │
│      t.id === id ? { ...t, done: true } : t                  │
│    ))                                                        │
│    (replace matching item, keep others)                      │
│                                                              │
│  NEVER use .push(), .splice(), or .sort() directly!          │
│  Always create a NEW array — React needs to see a new ref!   │
└──────────────────────────────────────────────────────────────┘
```

```js
// ❌ PROBLEM: count might be stale in async code
function BadCounter() {
  const [count, setCount] = useState(0)

  function addThree() {
    setCount(count + 1)  // count = 0
    setCount(count + 1)  // count = 0  (still 0!)
    setCount(count + 1)  // count = 0  (still 0!)
    // Result: count = 1 (not 3!) 😱
  }
}

// ✅ SOLUTION: Use callback form to always get latest value
function GoodCounter() {
  const [count, setCount] = useState(0)

  function addThree() {
    setCount(prev => prev + 1)  // prev = 0, result: 1
    setCount(prev => prev + 1)  // prev = 1, result: 2
    setCount(prev => prev + 1)  // prev = 2, result: 3
    // Result: count = 3 ✅
  }
}
```

```js
┌──────────────────────────────────────────────────────────────┐
│                  USESTATE CHEAT SHEET                        │
│                                                              │
│  Syntax:                                                     │
│    const [value, setValue] = useState(initialValue)          │
│                                                              │
│  Change state:                                               │
│    setValue(newValue)           → set directly               │
│    setValue(prev => prev + 1)  → based on previous (safer)  │
│                                                              │
│  Common types:                                               │
│    useState(0)       → number                               │
│    useState('')      → string                               │
│    useState(false)   → boolean                              │
│    useState({})      → object (spread to update!)           │
│    useState([])      → array (map/filter to update!)        │
│    useState(null)    → nullable                             │
│                                                              │
│  GOLDEN RULES:                                               │
│    ✓ Never mutate state directly (no state.push() etc)      │
│    ✓ Always use setter function                              │
│    ✓ Use callback form for async or batched updates          │
│    ✓ Spread objects/arrays to preserve other fields          │
└──────────────────────────────────────────────────────────────┘
```

> 🎯 **Next Level:** useEffect — run code when state changes or component mounts!

**⚡ Try It**

Run the code example from this lesson

```js
import { useState } from "react";
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "useState" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState } from "react";

### useEffect

#### What is useEffect?

`useEffect` runs side effects **after rendering** — API calls, subscriptions, timers, DOM manipulation.

```js
Component renders
      │
      ▼
DOM updated
      │
      ▼
useEffect runs ← here
```

```js
useEffect(() => {
  // side effect code
  return () => {
    // cleanup (optional)
  }
}, [dependencies])
```

```js
// 1. Runs EVERY render (no array) — usually avoid
useEffect(() => {
  console.log('Runs every render')
})

// 2. Runs ONCE on mount (empty array)
useEffect(() => {
  console.log('Runs once on mount')
  fetchData()
}, [])

// 3. Runs when dependency changes
useEffect(() => {
  console.log('Runs when userId changes')
  fetchUser(userId)
}, [userId])

// 4. Multiple dependencies
useEffect(() => {
  fetchProducts(category, page)
}, [category, page])
```

```js
function UserProfile({ userId }) {
  const [user, setUser]     = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    let cancelled = false  // prevent state update if unmounted

    async function fetchUser() {
      try {
        setLoading(true)
        const res  = await fetch(`/api/users/${userId}`)
        const data = await res.json()
        if (!cancelled) {
          setUser(data)
          setError(null)
        }
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchUser()

    return () => { cancelled = true }  // cleanup
  }, [userId])

  if (loading) return <Spinner />
  if (error)   return <p>Error: {error}</p>
  return <div>{user?.name}</div>
}
```

```js
// Timer cleanup
useEffect(() => {
  const timer = setInterval(() => {
    setCount(c => c + 1)
  }, 1000)

  return () => clearInterval(timer)  // cleanup on unmount
}, [])

// Event listener cleanup
useEffect(() => {
  const handler = () => setScrollY(window.scrollY)
  window.addEventListener('scroll', handler)
  return () => window.removeEventListener('scroll', handler)
}, [])

// WebSocket cleanup
useEffect(() => {
  const socket = io('http://localhost:3000')
  socket.on('message', handleMessage)
  return () => socket.disconnect()
}, [])
```

```js
Mount:
  render → DOM update → effect runs

Update (dependency changed):
  render → DOM update → cleanup previous effect → new effect runs

Unmount:
  cleanup runs
```

```js
// ❌ Missing dependency
function Component({ id }) {
  useEffect(() => {
    fetchData(id)   // uses id but it's not in deps!
  }, [])            // should be [id]

// ❌ Object/array as dependency (new reference each render)
useEffect(() => {
  fetchData(filter)
}, [filter])  // if filter = {} it changes every render!
// ✅ Use primitive values or useMemo
```

```js
useEffect(() => {
  // runs after render
  doSomething()

  return () => {
    // cleanup (timers, listeners, subscriptions)
    cleanup()
  }
}, [dependency])  // re-run when dependency changes

[]   → run once (mount)
[x]  → run when x changes
```

**⚔️ Challenge**

Apply what you learned in "useEffect" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState, useEffect } from "react";

### useContext

#### What is Context?

Context solves **prop drilling** — sharing data across the component tree without passing props at every level.

```js
Without context:               With context:
App (has user)                 App (has user)
 └── Layout                     └── Layout
       └── Sidebar                    └── Sidebar ← gets user directly
             └── UserMenu ← needs user
```

```js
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

```js
// main.jsx
import { AuthProvider } from './context/AuthContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <App />
  </AuthProvider>
)
```

```js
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

```js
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

```js
function ThemeButton() {
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle}>
      {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}
```

```js
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>
</AuthProvider>
```

```js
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

```js
createContext(defaultValue)       → create context
<Context.Provider value={data}>  → provide value
useContext(Context)               → consume value

Best practice:
  - Create custom hook (useAuth, useTheme)
  - Throw error if used outside provider
```

**⚔️ Challenge**

Apply what you learned in "useContext" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState } from "react";

### useRef

#### What is useRef?

`useRef` gives you a **mutable container** that persists across renders but **doesn't trigger re-renders**.

Two main uses:
1. Access DOM elements directly
2. Store values that persist without causing re-renders

```js
import { useRef } from 'react'

function SearchInput() {
  const inputRef = useRef(null)

  function focusInput() {
    inputRef.current.focus()   // direct DOM access
  }

  function clearInput() {
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  return (
    <div>
      <input ref={inputRef} type="text" placeholder="Search..." />
      <button onClick={focusInput}>Focus</button>
      <button onClick={clearInput}>Clear</button>
    </div>
  )
}
```

```js
function LoginModal() {
  const emailRef = useRef(null)

  useEffect(() => {
    emailRef.current?.focus()   // focus email input when modal opens
  }, [])

  return (
    <form>
      <input ref={emailRef} type="email" />
    </form>
  )
}
```

```js
// Track previous value
function Counter() {
  const [count, setCount] = useState(0)
  const prevCount = useRef(0)

  useEffect(() => {
    prevCount.current = count   // update after render
  })

  return (
    <p>Now: {count}, Before: {prevCount.current}</p>
  )
}

// Store timer ID
function Timer() {
  const [time, setTime] = useState(0)
  const intervalRef = useRef(null)

  function start() {
    intervalRef.current = setInterval(() => setTime(t => t + 1), 1000)
  }

  function stop() {
    clearInterval(intervalRef.current)
  }

  return (
    <div>
      <p>{time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  )
}
```

```js
useRef:
  .current changes → NO re-render
  Good for: DOM refs, timers, previous values

useState:
  setter called → triggers re-render
  Good for: values that should update the UI
```

```js
function Article() {
  const topRef     = useRef(null)
  const sectionRef = useRef(null)

  function scrollToTop() {
    topRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  function scrollToSection() {
    sectionRef.current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <div ref={topRef}><h1>Article Title</h1></div>
      {/* lots of content */}
      <div ref={sectionRef}><h2>Section 2</h2></div>

      <button onClick={scrollToTop}>↑ Back to Top</button>
      <button onClick={scrollToSection}>Go to Section 2</button>
    </div>
  )
}
```

```js
const ref = useRef(initialValue)
ref.current     → the stored value

// DOM ref
<input ref={inputRef} />
inputRef.current.focus()
inputRef.current.value

// Value ref (no re-render)
timerRef.current = setTimeout(...)
clearTimeout(timerRef.current)
```

**⚔️ Challenge**

Apply what you learned in "useRef" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState, useEffect, useRef } from "react";

### useReducer

#### What is useReducer?

Like `useState` but for **complex state logic** with multiple sub-values or complex transitions.

```js
useState:   setCount(count + 1)
useReducer: dispatch({ type: 'INCREMENT' })
                │
                ▼
            reducer(state, action) → new state
```

```js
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

```js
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

```js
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

```js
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

```js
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

**⚔️ Challenge**

Apply what you learned in "useReducer" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useReducer } from "react";

### useCallback

#### What is useCallback?

`useCallback` memoizes a **function** so it keeps the same reference between renders.

```js
// Without useCallback — new function every render
const handleClick = () => console.log('clicked')

// With useCallback — same function reference (if deps unchanged)
const handleClick = useCallback(() => {
  console.log('clicked')
}, [])   // dependencies
```

```js
// Child with React.memo — re-renders only when props change
const Button = React.memo(function({ onClick, label }) {
  console.log('Button rendered:', label)
  return <button onClick={onClick}>{label}</button>
})

// Parent WITHOUT useCallback
function Parent() {
  const [count, setCount] = useState(0)

  // ❌ New function every render → Button re-renders every time
  const handleSave = () => console.log('save')

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Button onClick={handleSave} label="Save" />
    </>
  )
}

// Parent WITH useCallback
function Parent() {
  const [count, setCount] = useState(0)

  // ✅ Same function reference → Button does NOT re-render
  const handleSave = useCallback(() => {
    console.log('save')
  }, [])   // no deps → never changes

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(c => c + 1)}>+</button>
      <Button onClick={handleSave} label="Save" />
    </>
  )
}
```

```js
function UserList({ userId }) {
  const [users, setUsers] = useState([])

  // Re-creates only when userId changes
  const fetchUsers = useCallback(async () => {
    const res  = await fetch(`/api/users?manager=${userId}`)
    const data = await res.json()
    setUsers(data)
  }, [userId])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])  // fetchUsers is stable unless userId changes
}
```

```js
const fn = useCallback(() => {
  // function body
}, [dependencies])

Use with:
  React.memo components receiving function props
  Functions passed to useEffect as dependency
```

**⚔️ Challenge**

Apply what you learned in "useCallback" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState } from "react";

### useMemo

#### What is useMemo?

`useMemo` memoizes the **result of a calculation** — only re-runs when dependencies change.

```js
// Without useMemo — recalculates every render
const filtered = products.filter(p => p.price < 100)

// With useMemo — only recalculates when products or maxPrice changes
const filtered = useMemo(
  () => products.filter(p => p.price < maxPrice),
  [products, maxPrice]
)
```

```js
import { useState, useMemo } from 'react'

function ProductList({ products }) {
  const [search, setSearch]   = useState('')
  const [sortBy, setSortBy]   = useState('name')

  // Only re-runs when products, search, or sortBy changes
  const processedProducts = useMemo(() => {
    console.log('Computing filtered + sorted products...')
    return products
      .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => a[sortBy] > b[sortBy] ? 1 : -1)
  }, [products, search, sortBy])

  return (
    <div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search..."
      />
      <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="name">Name</option>
        <option value="price">Price</option>
      </select>
      {processedProducts.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
```

```js
// Fibonacci — expensive for large n
function App() {
  const [n, setN] = useState(1)
  const [darkMode, setDarkMode] = useState(false)

  // ❌ Without useMemo — re-calculates on every state change
  const fib = calculateFibonacci(n)

  // ✅ With useMemo — only re-calculates when n changes
  const fib = useMemo(() => calculateFibonacci(n), [n])

  return (
    <div className={darkMode ? 'dark' : ''}>
      <p>fib({n}) = {fib}</p>
      <input type="number" value={n} onChange={e => setN(+e.target.value)} />
      <button onClick={() => setDarkMode(d => !d)}>Toggle Dark</button>
      {/* Without memo, fib recalculates when dark mode toggles — wasteful! */}
    </div>
  )
}
```

```js
// Context/child components get new object reference every render:
// ❌ Causes re-renders even if data is the same
const contextValue = { user, permissions: ['read', 'write'] }

// ✅ Stable reference — only changes when user changes
const contextValue = useMemo(
  () => ({ user, permissions: ['read', 'write'] }),
  [user]
)
```

```js
useCallback(fn, deps)   → memoize a FUNCTION
useMemo(() => val, deps) → memoize a VALUE

// These are equivalent:
useCallback(fn, deps)
useMemo(() => fn, deps)
```

```js
✅ Use useMemo for:
  Expensive calculations (filtering, sorting large lists)
  Stable object/array references passed to React.memo children
  Context values

❌ Don't use for:
  Simple calculations (a + b)
  Values used rarely
  Premature optimization

Rule of thumb:
  Only add useMemo if you can measure a performance problem
```

```js
const value = useMemo(() => {
  return expensiveCalculation(a, b)
}, [a, b])

// Recalculates only when a or b changes
// Returns cached value otherwise
```

**⚔️ Challenge**

Apply what you learned in "useMemo" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState } from "react";

### Full Stack CRUD Integration

#### What You're Building

A complete **Task Manager** app with full CRUD (Create, Read, Update, Delete).

```js
┌─────────────────────────────────────────────────────────────────┐
│                  FULL STACK ARCHITECTURE                        │
│                                                                 │
│   React App (Port 5173)          Express API (Port 5000)        │
│  ┌─────────────────────┐        ┌─────────────────────────┐    │
│  │  TaskList Component │        │  GET    /api/tasks       │    │
│  │                     │───────►│  POST   /api/tasks       │    │
│  │                     │◄───────│  PUT    /api/tasks/:id   │    │
│  │  fetch() + CORS     │        │  DELETE /api/tasks/:id   │    │
│  └─────────────────────┘        └───────────┬─────────────┘    │
│                                             │ Mongoose          │
│                                             ▼                   │
│                                    ┌─────────────┐             │
│                                    │   MongoDB   │             │
│                                    │  Port 27017 │             │
│                                    └─────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

```js
mern-task-manager/
├── backend/
│   ├── .env
│   ├── server.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── controllers/
│   │   └── taskController.js
│   └── middleware/
│       └── errorHandler.js
│
└── frontend/
    ├── .env
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── components/
    │   │   ├── TaskList.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── TaskItem.jsx
    │   └── services/
    │       └── api.js
    └── package.json
```

# STEP 1: Backend Setup

```js
mkdir mern-task-manager
cd mern-task-manager
mkdir backend && cd backend
npm init -y
npm install express mongoose cors dotenv
npm install -D nodemon
```

```js
# backend/.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
NODE_ENV=development
```

```js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters']
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
```

```js
const Task = require('../models/Task');

// GET all tasks
const getTasks = async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
};

// GET single task
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

// CREATE task
const createTask = async (req, res) => {
  const { title, description, priority } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const task = await Task.create({ title, description, priority });
  res.status(201).json(task);
};

// UPDATE task
const updateTask = async (req, res) => {
  const { title, description, completed, priority } = req.body;

  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.title       = title       ?? task.title;
  task.description = description ?? task.description;
  task.completed   = completed   ?? task.completed;
  task.priority    = priority    ?? task.priority;

  const updated = await task.save();
  res.json(updated);
};

// DELETE task
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ message: 'Task deleted successfully' });
};

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
```

```js
const express = require('express');
const router = express.Router();
const {
  getTasks, getTaskById, createTask, updateTask, deleteTask
} = require('../controllers/taskController');

router.route('/').get(getTasks).post(createTask);
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
```

```js
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate field value' });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  res.status(500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;
```

```js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── MIDDLEWARE ──────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── DATABASE ────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// ─── ROUTES ──────────────────────────────────────────────
app.use('/api/tasks', taskRoutes);

// ─── 404 ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// ─── ERROR HANDLER (must be last) ────────────────────────
app.use(errorHandler);

// ─── START ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

```js
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

```js
cd backend
npm run dev

# Expected output:
# ✅ MongoDB connected
# 🚀 Server running on http://localhost:5000
```

# STEP 2: Frontend Setup

```js
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

```js
# frontend/.env
VITE_API_URL=http://localhost:5000/api
```

```js
const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }
  return response.json();
}

export const api = {
  getTasks: async () => {
    const res = await fetch(`${API_URL}/tasks`);
    return handleResponse(res);
  },

  createTask: async (task) => {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
    return handleResponse(res);
  },

  updateTask: async (id, updates) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return handleResponse(res);
  },

  deleteTask: async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  }
};
```

```js
import { useState } from 'react';

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const priorityColors = { low: '#22c55e', medium: '#eab308', high: '#ef4444' };

  const handleToggleComplete = async () => {
    await onUpdate(task._id, { completed: !task.completed });
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;
    await onUpdate(task._id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Task title"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Description (optional)"
        />
        <div className="task-actions">
          <button onClick={handleSaveEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-check">
        <input type="checkbox" checked={task.completed} onChange={handleToggleComplete} />
      </div>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-meta">
          <span className="priority-badge" style={{ backgroundColor: priorityColors[task.priority] }}>
            {task.priority}
          </span>
          <span className="task-date">
            {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
        <button onClick={() => onDelete(task._id)}>🗑️ Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
```

```js
import { useState } from 'react';

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onAdd({ title, description, priority });
      setTitle('');
      setDescription('');
      setPriority('medium');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isSubmitting}
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isSubmitting}
        rows="2"
      />
      <div className="form-row">
        <select value={priority} onChange={(e) => setPriority(e.target.value)} disabled={isSubmitting}>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : '+ Add Task'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
```

```js
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => { loadTasks(); }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTask(newTask) {
    try {
      const created = await api.createTask(newTask);
      setTasks(prev => [created, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdateTask(id, updates) {
    try {
      const updated = await api.updateTask(id, updates);
      setTasks(prev => prev.map(task => task._id === id ? updated : task));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteTask(id) {
    if (!confirm('Delete this task?')) return;
    try {
      await api.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-container">
      <h1>📋 Task Manager</h1>

      {error && <div className="error">{error}</div>}

      <TaskForm onAdd={handleAddTask} />

      <div className="task-stats">
        <span>📊 {stats.total} total</span>
        <span>✅ {stats.completed} done</span>
        <span>⏳ {stats.active} pending</span>
      </div>

      <div className="filter-buttons">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? 'active' : ''}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one above!</p>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TaskList;
```

```js
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <div className="app">
      <TaskList />
    </div>
  );
}

export default App;
```

```js
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f5f5f5;
  color: #333;
}

.app { max-width: 800px; margin: 0 auto; padding: 2rem; }

.task-container {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

h1 { font-size: 2rem; margin-bottom: 1.5rem; color: #1a1a2e; }

/* Task Form */
.task-form { margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid #e0e0e0; }

.task-form input[type="text"],
.task-form textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 12px;
}

.form-row { display: flex; gap: 12px; }

.form-row select {
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
}

.form-row button {
  padding: 12px 24px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.form-row button:hover { background: #4338ca; }

/* Stats */
.task-stats { display: flex; gap: 1.5rem; margin-bottom: 1rem; font-size: 0.9rem; color: #666; }

/* Filter Buttons */
.filter-buttons { display: flex; gap: 8px; margin-bottom: 1.5rem; }

.filter-buttons button {
  padding: 8px 16px;
  background: #f0f0f0;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.filter-buttons button.active { background: #4f46e5; color: white; }

/* Task Items */
.task-list { display: flex; flex-direction: column; gap: 12px; }

.task-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 1rem;
  background: #fafafa;
  border-radius: 12px;
  transition: background 0.2s;
}

.task-item:hover { background: #f0f0f0; }

.task-item.completed .task-content h3 { text-decoration: line-through; color: #999; }

.task-check input { width: 20px; height: 20px; cursor: pointer; }

.task-content { flex: 1; }
.task-content h3 { font-size: 1rem; margin-bottom: 4px; }
.task-content p { font-size: 0.85rem; color: #666; margin-bottom: 8px; }

.task-meta { display: flex; gap: 12px; align-items: center; }

.priority-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
}

.task-date { font-size: 0.7rem; color: #999; }

.task-actions { display: flex; gap: 8px; }

.task-actions button {
  padding: 4px 8px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
  color: #666;
}

.task-item.editing { flex-direction: column; }

.task-item.editing input,
.task-item.editing textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.error { background: #fee2e2; color: #dc2626; padding: 12px; border-radius: 8px; margin-bottom: 1rem; }

.loading { text-align: center; padding: 2rem; color: #666; }

.empty-state { text-align: center; color: #999; padding: 2rem; }
```

```js
cd frontend
npm run dev

# Expected:
# ➜ Local: http://localhost:5173/
```

# STEP 3: Testing the Full Stack

```js
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

#### 3.2 Test the App

1. Open http://localhost:5173
2. Add a new task
3. Mark a task as complete
4. Edit a task title
5. Delete a task
6. Use All / Active / Completed filters

```js
1. User types "Learn MERN Stack" → clicks Add Task
2. React sends → POST http://localhost:5000/api/tasks
3. Express saves → MongoDB
4. Express returns → created task with _id
5. React adds task → state updates → UI re-renders
6. No page reload needed!
```

# STEP 4: Common Issues & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| CORS policy blocked | CORS not configured | Add `app.use(cors(...))` in backend |
| ECONNREFUSED 27017 | MongoDB not running | `sudo service mongod start` |
| CastError for id | Invalid ObjectId passed | Validate `_id` is 24-char hex |
| VITE_API_URL undefined | Wrong env var prefix | Must start with `VITE_`, then restart dev server |

```js
┌─────────────────────────────────────────────────────────────┐
│                  FULL STACK COMPLETE! ✅                     │
│                                                             │
│   React (5173)  →  Express (5000)  →  MongoDB (27017)      │
│                                                             │
│   ✓ REST API with Express                                   │
│   ✓ MongoDB schema with Mongoose                           │
│   ✓ React components + useState + useEffect                │
│   ✓ Fetching data from React to Express                    │
│   ✓ CORS configuration                                     │
│   ✓ Full CRUD operations                                   │
│   ✓ Environment variables                                  │
│                                                             │
│   You now have a WORKING full-stack MERN app! 🎉           │
└─────────────────────────────────────────────────────────────┘
```

### Custom Hooks

#### What are Custom Hooks?

Custom hooks let you **extract and reuse stateful logic** across components. Any function starting with `use` that calls other hooks.

```js
Without custom hooks:          With custom hooks:
─────────────────────          ──────────────────
Copy-paste useEffect           useFetch('/api/users')
in every component             ← one line!
```

```js
// hooks/useFetch.js
import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(data => {
        if (!cancelled) { setData(data); setLoading(false) }
      })
      .catch(err => {
        if (!cancelled) { setError(err.message); setLoading(false) }
      })

    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

export default useFetch
```

```js
// Usage — any component
function Users() {
  const { data: users, loading, error } = useFetch('/api/users')

  if (loading) return <Spinner />
  if (error)   return <p>Error: {error}</p>
  return <UserList users={users} />
}
```

```js
// hooks/useLocalStorage.js
import { useState, useEffect } from 'react'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
```

```js
// Usage — works like useState but persists to localStorage
function Settings() {
  const [theme, setTheme]   = useLocalStorage('theme', 'light')
  const [lang, setLang]     = useLocalStorage('language', 'en')

  return (
    <div>
      <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
        Toggle theme ({theme})
      </button>
    </div>
  )
}
```

```js
// hooks/useDebounce.js
import { useState, useEffect } from 'react'

function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
```

```js
function SearchBar() {
  const [query, setQuery]       = useState('')
  const debouncedQuery          = useDebounce(query, 400)
  const { data: results }       = useFetch(
    debouncedQuery ? `/api/search?q=${debouncedQuery}` : null
  )

  // Only fetches 400ms after user stops typing
  return (
    <input
      value={query}
      onChange={e => setQuery(e.target.value)}
      placeholder="Search..."
    />
  )
}
```

```js
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  const toggle = useCallback(() => setValue(v => !v), [])
  return [value, toggle]
}

// Usage
function Modal() {
  const [isOpen, toggleModal] = useToggle(false)
  return (
    <>
      <button onClick={toggleModal}>Open</button>
      {isOpen && <div className="modal">...</div>}
    </>
  )
}
```

```js
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handler = () => setSize({
      width: window.innerWidth,
      height: window.innerHeight
    })
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return size
}

// Usage
function ResponsiveComponent() {
  const { width } = useWindowSize()
  return <p>{width < 768 ? 'Mobile' : 'Desktop'}</p>
}
```

```js
✅ Name must start with "use"
✅ Can use other hooks inside
✅ Can return anything (value, array, object)
✅ Separate logic from UI
❌ Can't be called inside conditions/loops
```

```js
Custom hook = function starting with "use" that uses hooks

Common custom hooks:
  useFetch(url)         → data fetching
  useLocalStorage(key)  → persistent state
  useDebounce(value)    → delayed value
  useToggle()           → boolean toggle
  useWindowSize()       → window dimensions
  useForm(initial)      → form state + validation
  useAuth()             → authentication state
```

**⚔️ Challenge**

Apply what you learned in "Custom Hooks" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: import { useState, useEffect } from "react";

### CSS Styling

```js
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

```js
import './Button.css'

function Button({ label, variant = 'primary', size }) {
  return (
    <button className={`btn btn-${variant} ${size ? `btn-${size}` : ''}`}>
      {label}
    </button>
  )
}
```

```js
/* Button.module.css */
.btn {
  padding: 10px 20px;
  border-radius: 6px;
}
.primary { background: #4f46e5; color: white; }
.danger  { background: #dc2626; color: white; }
```

```js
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

```js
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

```js
npm install clsx
```

```js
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

```js
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

```js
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

```js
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

```js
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

#### Style Comparison

| Method | Scoped | Dynamic | DX |
|--------|--------|---------|-----|
| CSS file | ❌ | ❌ | Simple |
| CSS Modules | ✅ | Medium | Good |
| Inline styles | ✅ | ✅ | Limited |
| Tailwind | ✅ | ✅ | Fastest |
| styled-components | ✅ | ✅ | Complex |

```js
CSS file      → global, simple projects
CSS Modules   → scoped, medium projects
Inline styles → dynamic, one-off
Tailwind      → utility-first, most popular now
clsx          → conditional class names
```

**⚔️ Challenge**

Apply what you learned in "CSS Styling" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: class MyHeader extends React.Component {

### Sass Styling

#### What is Sass?

Sass is a CSS preprocessor that adds variables, nesting, mixins, functions, and more.

```js
Sass (.scss) → compiled → CSS
```

```js
npm install sass
# That's it — Vite and CRA auto-compile .scss files
```

```js
/* variables.scss */
$primary:    #4f46e5;
$danger:     #dc2626;
$text-dark:  #1f2937;
$text-light: #9ca3af;
$radius-sm:  4px;
$radius-md:  8px;
$radius-lg:  16px;
$shadow:     0 4px 6px rgba(0, 0, 0, 0.1);

$breakpoint-sm: 640px;
$breakpoint-md: 768px;
$breakpoint-lg: 1024px;
```

```js
/* Button.scss */
@import './variables';

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: $radius-md;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;

  /* Nesting — BEM style */
  &:hover     { opacity: 0.9; transform: translateY(-1px); }
  &:active    { transform: translateY(0); }
  &:disabled  { opacity: 0.5; cursor: not-allowed; }

  /* Modifier classes */
  &--primary  { background: $primary; color: white; }
  &--danger   { background: $danger; color: white; }
  &--outline  {
    background: transparent;
    border: 2px solid $primary;
    color: $primary;
    &:hover { background: $primary; color: white; }
  }

  /* Size variants */
  &--sm { padding: 6px 12px; font-size: 0.875rem; }
  &--lg { padding: 14px 28px; font-size: 1.125rem; }
}
```

```js
/* _mixins.scss */

// Flexbox center
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

// Responsive breakpoint
@mixin respond-to($breakpoint) {
  @if $breakpoint == sm {
    @media (max-width: 640px) { @content; }
  } @else if $breakpoint == md {
    @media (max-width: 768px) { @content; }
  } @else if $breakpoint == lg {
    @media (max-width: 1024px) { @content; }
  }
}

// Truncate text
@mixin truncate($lines: 1) {
  @if $lines == 1 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  } @else {
    display: -webkit-box;
    -webkit-line-clamp: $lines;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}
```

```js
/* Card.scss */
@import './mixins';
@import './variables';

.card {
  background: white;
  border-radius: $radius-lg;
  box-shadow: $shadow;
  padding: 1.5rem;

  &__title {
    font-size: 1.25rem;
    font-weight: 700;
    color: $text-dark;
    @include truncate(2);
  }

  &__body {
    color: $text-light;
    margin-top: 0.5rem;
  }

  &__footer {
    @include flex-center;
    margin-top: 1rem;
    gap: 0.5rem;
  }

  @include respond-to(md) {
    padding: 1rem;
  }
}
```

```js
// Card.jsx
import './Card.scss'

function Card({ title, description, actions }) {
  return (
    <div className="card">
      <h3 className="card__title">{title}</h3>
      <p className="card__body">{description}</p>
      {actions && (
        <div className="card__footer">
          {actions}
        </div>
      )}
    </div>
  )
}
```

```js
/* Card.module.scss */
$primary: #4f46e5;

.card {
  background: white;
  border-radius: 12px;

  .title {
    color: $primary;
    font-weight: 700;
  }
}
```

```js
import styles from './Card.module.scss'

function Card({ title }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
    </div>
  )
}
```

```js
// Sass variables — compile time
$primary: #4f46e5;
.btn { background: $primary; }

// CSS variables — runtime (can change in JS!)
:root { --primary: #4f46e5; }
.btn { background: var(--primary); }

// Best: use both
$primary: #4f46e5;
:root { --primary: #{$primary}; }
```

```js
src/
├── styles/
│   ├── _variables.scss   ← $vars
│   ├── _mixins.scss      ← @mixin
│   ├── _reset.scss       ← base styles
│   └── main.scss         ← imports all
├── components/
│   ├── Button.scss
│   └── Card.module.scss
```

```js
npm install sass

# Features:
$variable          → reusable values
&:hover &--primary → nesting
@mixin + @include  → reusable blocks
@import '_file'    → split into partials
.module.scss       → scoped styles
```

**⚔️ Challenge**

Apply what you learned in "Sass Styling" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: C:\Users\Your Name>npm install node-sass

### Component Lifecycle

```js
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

```js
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

```js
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

```js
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

```js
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

```js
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

```js
1. Parent re-renders
2. Child receives new props
3. Child re-renders
4. DOM updates
5. Cleanup of previous effects
6. New effects run
```

```js
Mount:    useEffect(() => { setup; return cleanup }, [])
Update:   useEffect(() => { run }, [dependency])
Unmount:  return () => { cleanup() }  inside useEffect

Always return cleanup for:
  - Event listeners    → removeEventListener
  - Timers             → clearInterval / clearTimeout
  - Subscriptions      → disconnect / unsubscribe
  - Fetch requests     → abort / cancel
```

**⚔️ Challenge**

Apply what you learned in "Component Lifecycle" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: class Header extends React.Component {

### ES6 in React

#### Why ES6 Matters for React

React code is written almost entirely in ES6+ syntax. Understanding these patterns is essential.

```js
// Regular function
function greet(name) { return `Hello, ${name}!` }

// Arrow function
const greet = (name) => `Hello, ${name}!`

// In React components
const Button = ({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
)

// Event handlers
<button onClick={() => setCount(c => c + 1)}>+</button>
<input onChange={e => setName(e.target.value)} />

// In .map()
{users.map(user => <UserCard key={user.id} user={user} />)}
```

```js
const name = 'Kibria'
const role = 'Developer'

// String interpolation
<h2>{`Hello, ${name}!`}</h2>
<p>{`You are a ${role}`}</p>

// Dynamic className
<div className={`card ${isActive ? 'card--active' : ''}`}>

// Multi-line
const query = `
  SELECT * FROM users
  WHERE id = ${userId}
`
```

```js
// Object destructuring in props
function UserCard({ name, email, role = 'user' }) {
  return <div>{name} - {email} ({role})</div>
}

// Array destructuring (useState!)
const [count, setCount] = useState(0)
const [user, setUser]   = useState(null)

// Nested destructuring
const { address: { city, country } } = user

// In useEffect
useEffect(() => {
  const { data, error } = apiResponse
}, [apiResponse])

// Rename while destructuring
const { name: username, id: userId } = user
```

```js
// Spread props
const buttonProps = { className: 'btn', type: 'submit' }
<button {...buttonProps}>Submit</button>

// Copy + modify object (state updates)
setUser(prev => ({ ...prev, name: 'New Name' }))

// Copy + add to array
setItems(prev => [...prev, newItem])

// Merge arrays
const all = [...arr1, ...arr2]

// Clone object
const copy = { ...original, modified: true }
```

```js
// Without optional chaining (verbose)
const city = user && user.address && user.address.city

// With optional chaining
const city = user?.address?.city

// In JSX
<p>{user?.profile?.bio || 'No bio yet'}</p>

// With methods
user?.getName?.()

// With arrays
const first = items?.[0]?.name
```

```js
// ?? returns right side only if left is null/undefined
// (unlike || which also triggers on 0, '', false)

const name    = user.name  ?? 'Anonymous'
const count   = data.count ?? 0           // 0 is valid!
const display = value      ?? 'Default'

// vs logical OR (can be buggy with falsy values)
const count = data.count || 0   // ❌ returns 0 if count is 0 anyway...
```

```js
// && renders if truthy
{isLoggedIn && <Dashboard />}
{error && <ErrorMessage msg={error} />}
{items.length > 0 && <ItemList items={items} />}

// || fallback
{user.name || 'Guest'}
{description || 'No description provided.'}
```

```js
// .map() — transform every item
{products.map(p => <ProductCard key={p.id} product={p} />)}

// .filter() — keep matching items
{users.filter(u => u.isActive).map(u => <UserRow user={u} />)}

// .find() — get first match
const user = users.find(u => u.id === targetId)

// .some() — any match?
const hasAdmin = users.some(u => u.role === 'admin')

// .every() — all match?
const allValid = fields.every(f => f.trim().length > 0)

// .reduce() — accumulate
const total = cart.reduce((sum, item) => sum + item.price, 0)

// .sort() — returns new sorted array
const sorted = [...products].sort((a, b) => a.price - b.price)
// Note: always spread before sort (sort mutates original)
```

```js
Arrow functions    → const fn = (args) => value
Destructuring      → const { a, b } = obj
Spread             → { ...obj, key: val } / [...arr, item]
Optional chaining  → user?.address?.city
Nullish coalescing → value ?? 'default'
Template literals  → `Hello, ${name}`
Array methods      → .map() .filter() .find() .reduce()
```

**⚔️ Challenge**

Apply what you learned in "ES6 in React" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Review the lesson content

### Arrow Functions

```js
// No parameters
const greet = () => 'Hello!'

// One parameter (parens optional)
const double = n => n * 2
const double = (n) => n * 2

// Multiple parameters
const add = (a, b) => a + b

// Expression body (implicit return)
const square = x => x * x

// Block body (explicit return needed)
const greet = name => {
  const msg = `Hello, ${name}!`
  return msg
}

// Return object (wrap in parens)
const getUser = id => ({ id, name: 'User' + id })
//                     ↑ parens prevent {} being read as block
```

```js
// Function component
const Greeting = () => <h1>Hello!</h1>
const Greeting = ({ name }) => <h1>Hello, {name}!</h1>

// Multi-line JSX (wrap in parens)
const Card = ({ title, body }) => (
  <div className="card">
    <h2>{title}</h2>
    <p>{body}</p>
  </div>
)
```

```js
function App() {
  // Stored handler
  const handleClick = () => console.log('clicked')

  // Inline handler
  return (
    <div>
      <button onClick={handleClick}>Click 1</button>
      <button onClick={() => console.log('inline')}>Click 2</button>
      <button onClick={() => doSomething(id)}>With arg</button>
    </div>
  )
}
```

```js
// this binding difference (matters in class components)
class Timer extends React.Component {
  // ❌ Regular method — 'this' is undefined in event handler
  handleClick() {
    this.setState({ ... })  // Error: this is undefined
  }

  // ✅ Arrow function — 'this' is always the class instance
  handleClick = () => {
    this.setState({ ... })  // works!
  }
}

// In function components — doesn't matter (no 'this')
function App() {
  const handleClick = () => { ... }  // fine
  function handleClick() { ... }     // also fine
}
```

```js
// Map with arrow function
{items.map(item => <li key={item.id}>{item.name}</li>)}

// Filter + map chained
{items
  .filter(item => item.active)
  .map(item => <Item key={item.id} item={item} />)
}

// Passing handlers down
function List({ items, onDelete }) {
  return items.map(item => (
    <div key={item.id}>
      {item.name}
      <button onClick={() => onDelete(item.id)}>Delete</button>
      {/* ↑ arrow wraps onDelete to pass item.id */}
    </div>
  ))
}
```

```js
// Arrow function variations
() => value              // no params, expression
x => x * 2              // one param
(x, y) => x + y         // multiple params
x => ({ key: value })   // return object
x => { ... return val } // block body

// React uses
const Comp = (props) => <jsx />
const handler = () => setState(...)
.map(item => <Comp key={item.id} />)
onClick={() => fn(arg)}
```

**⚡ Try It**

Run the code example from this lesson

```js
hello = function() {
  return "Hello World!";
}
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Arrow Functions" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: hello = function() {

### ES6 Classes

```js
class Animal {
  constructor(name, sound) {
    this.name  = name
    this.sound = sound
  }

  speak() {
    return `${this.name} says ${this.sound}!`
  }

  static create(name, sound) {
    return new Animal(name, sound)
  }
}

const dog = new Animal('Rex', 'woof')
dog.speak()         // Rex says woof!
Animal.create(...)  // static method
```

```js
class Dog extends Animal {
  constructor(name) {
    super(name, 'woof')   // call parent constructor
    this.tricks = []
  }

  learn(trick) {
    this.tricks.push(trick)
  }

  speak() {
    return `${super.speak()} (a dog)`  // call parent method
  }
}

const dog = new Dog('Buddy')
dog.speak()         // Buddy says woof! (a dog)
dog.learn('sit')
```

```js
class Counter extends React.Component {
  // Class field (modern syntax)
  state = { count: 0 }

  // Arrow function class field — 'this' always bound
  increment = () => {
    this.setState(prev => ({ count: prev.count + 1 }))
  }

  decrement = () => {
    this.setState(prev => ({ count: prev.count - 1 }))
  }

  render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.increment}>+</button>
        <button onClick={this.decrement}>-</button>
      </div>
    )
  }
}
```

```js
class Temperature {
  #celsius   // private field

  constructor(celsius) {
    this.#celsius = celsius
  }

  get fahrenheit() {
    return this.#celsius * 9/5 + 32
  }

  set fahrenheit(f) {
    this.#celsius = (f - 32) * 5/9
  }

  get celsius() { return this.#celsius }
  set celsius(c) { this.#celsius = c }
}

const temp = new Temperature(25)
temp.fahrenheit         // 77
temp.fahrenheit = 100
temp.celsius            // 37.7...
```

```js
class BankAccount {
  #balance = 0

  deposit(amount) {
    if (amount <= 0) throw new Error('Invalid amount')
    this.#balance += amount
  }

  get balance() { return this.#balance }
}

const account = new BankAccount()
account.deposit(100)
account.balance      // 100
account.#balance     // ❌ SyntaxError — private!
```

```js
Class Components:
  ✅ Error boundaries (unique use case)
  ✅ Legacy codebase compatibility
  ❌ More verbose
  ❌ 'this' binding issues

Function Components:
  ✅ Simpler, less code
  ✅ Hooks (useState, useEffect...)
  ✅ Easier to test
  ✅ Modern React standard

→ Always use function components for new code
```

```js
class Name extends Parent {
  #privateField = value         // private
  publicField = value           // public class field

  constructor(args) {
    super(args)                 // required if extending
  }

  method() { ... }
  arrowMethod = () => { ... }  // 'this' always bound
  static staticMethod() { ... }

  get prop() { return this.#val }
  set prop(v) { this.#val = v }
}

new Name(args)      → create instance
instance.method()   → call method
Name.staticMethod() → call static
```

**⚡ Try It**

Run the code example from this lesson

```js
class Car {
  constructor(name) {
    this.brand = name;
  }
}
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "ES6 Classes" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: class Car {

### Destructuring

```js
// Basic
const user = { name: 'Kibria', age: 25, city: 'Lahore' }
const { name, age, city } = user

// With defaults
const { name, role = 'user', isAdmin = false } = user

// Rename
const { name: username, id: userId } = user

// Nested
const { address: { city, country } } = user
const { profile: { bio = 'No bio' } } = user
```

```js
// ❌ Without destructuring — verbose
function UserCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <span>{props.role}</span>
    </div>
  )
}

// ✅ With destructuring — clean
function UserCard({ name, email, role = 'user' }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
      <span>{role}</span>
    </div>
  )
}

// Nested props
function ProductCard({ product: { name, price, image, specs: { weight } } }) {
  return <div>{name} - ${price}</div>
}
```

```js
// useState always uses array destructuring
const [count, setCount]     = useState(0)
const [user, setUser]       = useState(null)
const [loading, setLoading] = useState(true)

// Skip elements with commas
const [first, , third] = [1, 2, 3]   // first=1, third=3

// Rest element
const [head, ...tail] = [1, 2, 3, 4]  // head=1, tail=[2,3,4]
```

```js
// Objects in .map()
{users.map(({ id, name, email }) => (
  <tr key={id}>
    <td>{name}</td>
    <td>{email}</td>
  </tr>
))}

// With index
{items.map(({ id, text }, index) => (
  <li key={id}>{index + 1}. {text}</li>
))}
```

```js
// Custom hook returns object
function useAuth() {
  const [user, setUser] = useState(null)
  return { user, setUser, isLoggedIn: !!user }
}

const { user, isLoggedIn } = useAuth()

// Or as array
function useToggle(init = false) {
  const [on, setOn] = useState(init)
  return [on, () => setOn(v => !v)]
}

const [isOpen, toggle] = useToggle()
```

```js
const [{ count, name, loading }, dispatch] = useReducer(reducer, {
  count: 0,
  name: '',
  loading: false
})
// Direct access to all state fields
```

```js
// Multiple hooks with same names
const { data: userData,    loading: userLoading    } = useFetch('/api/user')
const { data: productData, loading: productLoading } = useFetch('/api/products')
```

```js
// Props
function Comp({ name, age = 25, role: userRole }) { ... }

// State
const [value, setValue] = useState(init)

// Object
const { a, b, c = default } = obj
const { x: renamed } = obj
const { nested: { deep } } = obj

// Array
const [first, second, ...rest] = arr
```

**⚡ Try It**

Run the code example from this lesson

```js
const vehicles = ['mustang', 'f-150', 'expedition'];

// old way
const car = vehicles[0];
const truck = vehicles[1];
const suv = vehicles[2];
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Destructuring" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: const vehicles = ['mustang', 'f-150', 'expedition'];

### Spread Operator

#### What is the Spread Operator?

`...` expands arrays or objects into individual elements/properties.

```js
// Copy object
const original = { a: 1, b: 2 }
const copy = { ...original }              // { a: 1, b: 2 }

// Copy + override
const updated = { ...original, b: 99 }   // { a: 1, b: 99 }

// Merge objects
const defaults = { color: 'blue', size: 'md' }
const custom   = { color: 'red', rounded: true }
const merged   = { ...defaults, ...custom }
// { color: 'red', size: 'md', rounded: true }
// Later keys win ↑
```

```js
// ✅ Object state update — spread preserves other fields
function UserForm() {
  const [user, setUser] = useState({ name: '', email: '', city: '' })

  const handleChange = e => {
    setUser(prev => ({
      ...prev,                    // keep name, email, city
      [e.target.name]: e.target.value  // update one field
    }))
  }

  return (
    <form>
      <input name="name"  value={user.name}  onChange={handleChange} />
      <input name="email" value={user.email} onChange={handleChange} />
      <input name="city"  value={user.city}  onChange={handleChange} />
    </form>
  )
}
```

```js
const [items, setItems] = useState([])

// Add item
setItems(prev => [...prev, newItem])

// Prepend item
setItems(prev => [newItem, ...prev])

// Update item
setItems(prev => prev.map(item =>
  item.id === id ? { ...item, done: true } : item
))

// Remove item
setItems(prev => prev.filter(item => item.id !== id))

// Merge arrays
setItems(prev => [...prev, ...newItems])
```

```js
// Pass all props of an object to a component
const buttonProps = {
  type: 'submit',
  disabled: loading,
  className: 'btn btn-primary'
}

<button {...buttonProps}>Submit</button>
// Same as:
<button type="submit" disabled={loading} className="btn btn-primary">Submit</button>

// Pass through unknown props (forwarding)
function Input({ label, error, ...inputProps }) {
  return (
    <div>
      <label>{label}</label>
      <input {...inputProps} />   {/* forwards: type, value, onChange... */}
      {error && <p>{error}</p>}
    </div>
  )
}

<Input
  label="Email"
  error={errors.email}
  type="email"
  value={email}
  onChange={handleChange}
/>
```

```js
// Collect remaining props
function Card({ title, className, ...rest }) {
  return (
    <div className={`card ${className}`} {...rest}>
      <h2>{title}</h2>
    </div>
  )
}

// rest = any other props passed (onClick, style, id, etc.)
<Card title="Hello" className="featured" onClick={fn} id="main" />
```

```js
const args = [1, 2, 3]
Math.max(...args)      // same as Math.max(1, 2, 3)

const parts = ['World', '!']
console.log('Hello', ...parts)   // Hello World !
```

```js
// Objects
{ ...obj }                    → copy
{ ...obj, key: val }          → copy + override
{ ...obj1, ...obj2 }          → merge

// Arrays
[...arr]                      → copy
[...arr, item]                → add to end
[item, ...arr]                → add to start

// Props
<Comp {...props} />           → spread all props
function Comp({ a, ...rest }) → collect remaining props

// State updates (most important)
setUser(prev => ({ ...prev, name: newName }))
setItems(prev => [...prev, newItem])
```

**⚡ Try It**

Run the code example from this lesson

```js
const numbersOne = ;
const numbersTwo = ;
const numbersCombined = [...numbersOne, ...numbersTwo];
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Spread Operator" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: const numbersOne = ;

### ES6 Modules

```js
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

```js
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

```js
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

```js
// components/index.js — re-export everything
export { default as Button }   from './Button/Button'
export { default as Input }    from './Input/Input'
export { default as Modal }    from './Modal/Modal'
export { default as Spinner }  from './Spinner/Spinner'
```

```js
// Without barrel — many imports
import Button  from '../components/Button/Button'
import Input   from '../components/Input/Input'
import Modal   from '../components/Modal/Modal'

// With barrel — clean single import
import { Button, Input, Modal } from '../components'
```

```js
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

```js
// With alias — clean imports anywhere in project
import { Button } from '@components'
import { useFetch } from '@hooks'
import { formatDate } from '@/utils/helpers'

// Without alias — relative paths get messy
import { Button } from '../../../components'
```

```js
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

**⚡ Try It**

Run the code example from this lesson

```js
export const name = "Jesse"
export const age = 40
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "ES6 Modules" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: export const name = "Jesse"

### Ternary Operator

```js
condition ? valueIfTrue : valueIfFalse
```

```js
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

```js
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

```js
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

```js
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

```js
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

```js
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

**⚡ Try It**

Run the code example from this lesson

```js
if (authenticated) {
  renderApp();
} else {
  renderLogin();
}
```

**Hints:**
- Re-read the explanation above
- Look at the code comments for clues

**⚔️ Challenge**

Apply what you learned in "Ternary Operator" — write the key pattern from memory.

```js
// Start typing here...
```

**Hints:**
- Look back at the first code example in this lesson
- Key idea: if (authenticated) {

