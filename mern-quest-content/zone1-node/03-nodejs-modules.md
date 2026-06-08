# Node.js Modules

## What is a Module?

A module is just a **JS file**. Instead of one giant file, you split code into reusable pieces.

```
app.js
  │
  ├── require('./math')     ← your own module
  ├── require('fs')         ← built-in module
  └── require('express')    ← npm module
```

## CommonJS (CJS) — Default in Node.js

```js
// math.js  ← EXPORTING
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }

module.exports = { add, subtract };
```

```js
// app.js  ← IMPORTING
const math = require('./math');

console.log(math.add(5, 3));       // 8
console.log(math.subtract(5, 3));  // 2
```

## Export Patterns

```js
// Pattern 1: export object
module.exports = { add, subtract };

// Pattern 2: export single function
module.exports = function greet(name) {
  return `Hello, ${name}!`;
};

// Pattern 3: export class
module.exports = class User {
  constructor(name) { this.name = name; }
};

// Pattern 4: add to exports one by one
exports.add = (a, b) => a + b;
exports.subtract = (a, b) => a - b;
```

## ES Modules (ESM) — Modern Style

```json
// package.json — add this to use ESM
{ "type": "module" }
```

```js
// math.mjs or with "type":"module"
export function add(a, b) { return a + b; }
export default function greet(name) { return `Hi ${name}`; }
```

```js
// app.js
import { add } from './math.js';
import greet from './math.js';
```

## CJS vs ESM

| Feature | CommonJS | ES Modules |
|---------|----------|------------|
| Syntax | `require()` | `import` |
| Loading | Synchronous | Asynchronous |
| Default in Node | ✅ | needs config |
| Browser support | ❌ | ✅ |

## Built-in Modules (no install needed)

```js
const fs = require('fs');         // file system
const path = require('path');     // file paths
const http = require('http');     // http server
const os = require('os');         // operating system
const crypto = require('crypto'); // encryption
const events = require('events'); // event emitter
```

```js
// os module example
const os = require('os');
console.log(os.platform());   // linux / win32
console.log(os.cpus().length); // number of CPU cores
console.log(os.freemem());    // free memory in bytes
```

## Module Resolution Order

```
require('something')
        │
        ▼
1. Is it a core module? (fs, http...)  → load it
        │ no
        ▼
2. Does path start with ./ or ../? → load that file
        │ no
        ▼
3. Look in node_modules/ folder
        │
        ▼
4. Not found → throw Error
```

## Module Caching

```js
// modules are cached after first require
const a = require('./config');
const b = require('./config');
// a === b → true (same object, loaded once)
```

```
First require('./config')  → load file, cache it
Second require('./config') → return from cache ⚡
```

## Practical Example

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
const log = (msg) => console.log(`[LOG] ${msg}`);
const error = (msg) => console.error(`[ERROR] ${msg}`);
module.exports = { log, error };

// app.js
const logger = require('./utils/logger');
logger.log('App started');
logger.error('Something broke');
```

## Summary

```
module.exports = { ... }   ← export
require('./file')           ← import your file
require('fs')               ← import built-in
require('express')          ← import from npm
```
