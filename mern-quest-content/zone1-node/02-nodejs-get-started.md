# Node.js Get Started

## Install Node.js

```bash
# Check if already installed
node --version   # v18.x.x
npm --version    # 9.x.x

# Install via NVM (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

## Run Your First File

```js
// app.js
console.log('MERN Quest started!');
```

```bash
node app.js
# MERN Quest started!
```

## Node.js REPL (Interactive Shell)

```bash
node          # opens REPL
> 2 + 2       # 4
> 'hello'.toUpperCase()  # 'HELLO'
> .exit       # quit
```

```
Terminal
  │
  ▼
$ node
> █   ◄── type JS here, runs instantly
```

## Project Setup

```bash
mkdir my-project
cd my-project
npm init -y          # creates package.json
touch index.js       # entry point
```

**package.json** — your project's ID card:

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  }
}
```

## Run with npm script

```bash
npm start       # runs: node index.js
npm run dev     # runs: nodemon index.js
```

## Install Nodemon (Auto-restart)

```bash
npm install -g nodemon

nodemon index.js
# [nodemon] watching: *.*
# [nodemon] restarting due to changes...
```

```
You save file
     │
     ▼
nodemon detects change
     │
     ▼
Restarts Node automatically ✅
```

## File Structure Convention

```
my-project/
├── index.js          ← entry point
├── package.json      ← project config
├── package-lock.json ← locked versions
├── node_modules/     ← installed packages
└── .gitignore        ← ignore node_modules
```

**.gitignore:**
```
node_modules/
.env
```

## Process Arguments

```js
// node app.js hello world
const args = process.argv;
console.log(args);
// ['node', '/path/app.js', 'hello', 'world']

const name = process.argv[2];
console.log(`Hello, ${name}!`);
```

```bash
node app.js Kibria
# Hello, Kibria!
```

## Summary

```
Install Node → npm init → write index.js → node index.js
                                         ↑
                               use nodemon for auto-restart
```
