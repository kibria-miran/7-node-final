# Node.js Modules
### 🗺️ Zone 1 — Level 3 of 42

---

## 📦 What Is a Module? (The Real-World Explanation)

Imagine you're building a car. You don't weld the engine, doors, wheels, and dashboard all in one giant piece — you **build them separately** and bolt them together.

Modules are exactly that for code.

```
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

---

## 🔌 Three Types of Modules

```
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

---

## 📤 Exporting: Sharing Code from a File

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

```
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

---

## 📥 Importing: Using Code from Another File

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

---

## 🎭 Four Export Patterns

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

---

## 🆕 Modern Style: ES Modules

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

```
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

---

## 🔍 How Node Finds a Module: Resolution Order

When you write `require('something')`, here's how Node.js decides what to load:

```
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

---

## ⚡ Module Caching (Why require is Fast)

```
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

---

## 🏗️ Practical Example: A Real Project Structure

```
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

---

## 📝 Summary

```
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
