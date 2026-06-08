# Environment Variables & dotenv

## The Problem: Hardcoded Secrets

```js
// ❌ NEVER DO THIS - Your secret is now public!
const DB_PASSWORD = "MySecretPassword123";
const API_KEY = "sk_live_abc123def456";
```

If you commit this code to GitHub, anyone can see your passwords and API keys.
Bots will find them and hack your account within minutes.

---

## The Solution: Environment Variables + .env file

```
Your Project/
├── .env              ← NOT committed to git (contains secrets)
├── .gitignore        ← lists .env
├── config.js         ← reads from .env
└── app.js
```

---

## Step 1: Install dotenv

```bash
npm install dotenv
```

---

## Step 2: Create .env file

```bash
# .env
PORT=5000
MONGO_URI=mongodb://localhost:27017/myapp
JWT_SECRET=SuperSecretKeyChangeThis123!
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
NODE_ENV=development
```

---

## Step 3: Add .env to .gitignore

```bash
# .gitignore
node_modules/
.env
.DS_Store
```

---

## Step 4: Load and use env variables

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

---

## Real-World .env Example (Full Stack App)

```bash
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

---

## Accessing in React (Vite)

```bash
# .env (must start with VITE_)
VITE_API_URL=http://localhost:5000
VITE_MAPBOX_TOKEN=pk.abc123...
```

```jsx
// In React component
const apiUrl = import.meta.env.VITE_API_URL;
const mapToken = import.meta.env.VITE_MAPBOX_TOKEN;

fetch(`${apiUrl}/users`)
```

---

## Common Mistakes

```js
// ❌ Wrong order — dotenv must be FIRST
const express = require('express');
require('dotenv').config();  // Too late!

// ✅ Correct — dotenv first
require('dotenv').config();
const express = require('express');
```

```bash
# ❌ Spaces in .env values
JWT_SECRET=my secret   # WRONG — space causes bug
JWT_SECRET=mysecret    # CORRECT

# ❌ Quotes in .env
PORT="5000"   # WRONG — becomes string "5000"
PORT=5000     # CORRECT
```

> After changing `.env`, always **restart your Node server!**

---

## Summary

```
npm install dotenv
require('dotenv').config()
process.env.YOUR_VAR
Add .env to .gitignore
Restart server after .env changes

NEVER commit .env to GitHub!
```
