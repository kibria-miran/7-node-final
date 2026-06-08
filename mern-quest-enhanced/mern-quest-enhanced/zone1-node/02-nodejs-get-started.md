# Node.js Get Started
### 🗺️ Zone 1 — Level 2 of 42

---

## 🖥️ Step 1: Install Node.js

Think of installing Node.js like installing an app on your phone — you only do it once, then it's ready forever.

```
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

### Install with NVM (Linux / Mac / WSL):

```bash
# Download and install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart your terminal, then:
nvm install 18       # install Node.js version 18
nvm use 18           # use version 18
```

### ✅ Verify It Works

```bash
node --version   # should print: v18.x.x
npm --version    # should print: 9.x.x
```

```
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

---

## 🎮 The Node.js REPL: JavaScript Playground

REPL stands for **Read-Eval-Print Loop**. It's like a calculator for JavaScript — type something, press Enter, see the result instantly.

```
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

---

## 📁 Setting Up Your First Project

Every Node.js project lives in its own folder. Think of a folder as a lunchbox — it holds everything that project needs.

```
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

---

## 📋 Understanding package.json

This file is your project's **ID card**. Every project has one.

```json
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

```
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

---

## 🔄 Nodemon: Auto-Restart on Save

Without nodemon, every time you change your code you must stop Node and start it again.  
Nodemon watches your files and **restarts automatically** when you save.

```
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

```bash
# Install globally (once, ever)
npm install -g nodemon

# Use it instead of "node"
nodemon index.js
# [nodemon] watching: *.*
# [nodemon] restarting due to changes...
# [nodemon] clean exit
```

---

## 🗂️ Standard Project File Structure

```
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

```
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

---

## 📥 Command Line Arguments

You can pass information to your Node.js program when you run it:

```js
// greet.js
const name = process.argv[2];    // 3rd argument (0=node, 1=filename)
const greeting = process.argv[3] || 'Hello'; // optional, default 'Hello'

console.log(`${greeting}, ${name}!`);
```

```bash
node greet.js Kibria Hello
# Hello, Kibria!

node greet.js Ahmed "Assalamu Alaikum"
# Assalamu Alaikum, Ahmed!
```

```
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

---

## 📝 Summary

```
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
