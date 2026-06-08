# Node.js NPM

## What is NPM?

**NPM** = Node Package Manager. It's a tool to install, manage, and share JavaScript packages.

```
npmjs.com
    │
    │  npm install express
    ▼
node_modules/
    express/
    └── index.js   ← ready to use
```

## Core Commands

```bash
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

## package.json Explained

```json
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

```
dependencies    → needed in production
devDependencies → only needed during development
```

## Version Numbers Explained

```
"express": "^4.18.2"
             │  │ │
             │  │ └── patch (bug fixes)
             │  └──── minor (new features, safe)
             └─────── major (breaking changes)

^ = accept minor and patch updates
~ = accept patch updates only
* = accept any version (risky!)
```

## Dependencies vs DevDependencies

```
dependencies (npm i pkg)
├── express        ← runs in production
├── mongoose       ← runs in production
└── dotenv         ← runs in production

devDependencies (npm i -D pkg)
├── nodemon        ← only for development
├── jest           ← only for testing
└── eslint         ← only for linting
```

## package-lock.json

```
package.json       → "I want express ~4.x"
package-lock.json  → "I installed express 4.18.2 exactly"
```

> Always commit `package-lock.json` — it ensures everyone installs **same versions**.

## node_modules

```
node_modules/
├── express/
├── body-parser/   ← express's dependency
└── accepts/       ← body-parser's dependency
```

- Never edit `node_modules/`
- Always add to `.gitignore`
- Recreate with `npm install` (reads package.json)

## NPM Scripts

```json
"scripts": {
  "start":   "node index.js",
  "dev":     "nodemon index.js",
  "build":   "webpack --config webpack.config.js",
  "test":    "jest --coverage",
  "lint":    "eslint .",
  "clean":   "rm -rf dist"
}
```

```bash
npm run dev      # runs nodemon index.js
npm start        # shortcut for "start" script
npm test         # shortcut for "test" script
npm run build    # any other script needs "run"
```

## Useful Packages to Know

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

## NPX — Run Without Installing

```bash
npx create-react-app my-app   # run without global install
npx nodemon index.js          # run locally installed tool
```

## Environment Variables with dotenv

```bash
npm install dotenv
```

```bash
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

## Summary

```
npm init -y              → create package.json
npm install express      → install + add to dependencies
npm install -D nodemon   → devDependency
npm run dev              → run script
npm install              → restore node_modules from package.json
```
