# MongoDB Get Started
### 🗺️ Zone 3 — Level 1 of 23

---

## 🗃️ What Is a Database? (Start from Zero)

A database is just an **organized way to store and find data permanently**.

Without a database, your data disappears when the server restarts — it's only in memory (RAM).

```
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

---

## 📊 SQL vs NoSQL: Two Ways to Store Data

There are two main *types* of databases. You need to understand both:

```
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

---

## 🗺️ The MongoDB Vocabulary

```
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

---

## 📄 What a Document Looks Like

A document is just a JSON object. MongoDB adds an automatic `_id` field:

```json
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

```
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

---

## 🚀 Install & Start MongoDB

```bash
# Ubuntu / WSL
sudo apt-get install -y mongodb-org

# Start the MongoDB service (must be running for DB to work)
sudo service mongod start

# Check it's running
sudo service mongod status
# ● mongod.service - MongoDB Database Server
#    Active: active (running) ✅
```

```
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

---

## 🖥️ The MongoDB Shell: Talk to Your Database

The MongoDB shell is a command-line tool to interact with your database directly:

```bash
mongosh    # open the shell (modern version)
```

```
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

---

## 🖼️ MongoDB Compass: GUI Alternative

If you prefer clicking over typing, **MongoDB Compass** is a desktop app to visually browse your data:

```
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

---

## 🔗 Connecting from Node.js (Preview)

You'll do this properly in Zone 3 later, but here's the big picture:

```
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

---

## 📝 Summary

```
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
