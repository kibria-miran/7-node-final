# NPM – Package Manager (Express Context)

## Essential Express Packages

```bash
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

## package.json for a Full API

```json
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

## .env File

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/myapp
JWT_SECRET=supersecretkey123
NODE_ENV=development
```

## Quick Setup Script

```bash
mkdir my-api && cd my-api
npm init -y
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon morgan
touch server.js .env .gitignore
echo "node_modules\n.env" > .gitignore
```

## Summary

```
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
npm install -D nodemon morgan

npm run dev    → nodemon (development)
npm start      → node (production)
```
