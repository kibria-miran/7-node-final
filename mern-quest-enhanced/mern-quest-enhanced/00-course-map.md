# 🗺️ MERN Quest — Course Map
### The Complete Beginner's Guide to the MERN Stack

---

## 🌍 The Big Picture: What You're Building Toward

By the end of this course, you'll be able to build a **full-stack web application** — the kind that companies hire developers for.

```
┌──────────────────────────────────────────────────────────────────────┐
│                   WHAT A FULL MERN APP LOOKS LIKE                    │
│                                                                      │
│                         THE INTERNET                                 │
│                                                                      │
│  ┌─────────────────────┐             ┌──────────────────────────┐   │
│  │    USER'S BROWSER   │             │       YOUR SERVER        │   │
│  │                     │             │                          │   │
│  │  ┌───────────────┐  │             │  ┌────────────────────┐  │   │
│  │  │               │  │  HTTP/JSON  │  │   Node.js +        │  │   │
│  │  │  React App    │◄─┼─────────────┼─►│   Express.js       │  │   │
│  │  │               │  │             │  │   (Your API)       │  │   │
│  │  │  (what users  │  │             │  └────────┬───────────┘  │   │
│  │  │   see and     │  │             │           │              │   │
│  │  │   interact    │  │             │           │ MongoDB       │   │
│  │  │   with)       │  │             │  ┌────────▼───────────┐  │   │
│  │  │               │  │             │  │   MongoDB          │  │   │
│  │  └───────────────┘  │             │  │   (Your Database)  │  │   │
│  │                     │             │  └────────────────────┘  │   │
│  └─────────────────────┘             └──────────────────────────┘   │
│                                                                      │
│  ZONE 4: React           ZONE 1-3: Node + Express + MongoDB         │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 🗺️ The 4 Zones (Worlds)

```
┌──────────────────────────────────────────────────────────────────────┐
│                         MERN QUEST MAP                               │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  🌿 ZONE 1: NODE.JS  (Levels 1–42)                          │    │
│  │  "The Foundation"                                            │    │
│  │  Learn the engine that runs everything                       │    │
│  │                                                              │    │
│  │  Topics: Modules · HTTP · File System · Events · npm         │    │
│  │          MySQL · MongoDB · Email · File Upload               │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                             │                                        │
│                             ▼                                        │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  🛤️ ZONE 2: EXPRESS.JS  (Levels 1–9)                        │    │
│  │  "The Highway"                                               │    │
│  │  Build APIs that your React app talks to                     │    │
│  │                                                              │    │
│  │  Topics: Server · Routing · Middleware · File Upload · Email │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                             │                                        │
│                             ▼                                        │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  🗄️ ZONE 3: MONGODB  (Levels 1–23)                          │    │
│  │  "The Vault"                                                 │    │
│  │  Store and query your data with MongoDB & Mongoose           │    │
│  │                                                              │    │
│  │  Topics: Collections · CRUD · Aggregation · Indexing         │    │
│  │          Schema Validation · Joins · Advanced Queries        │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                             │                                        │
│                             ▼                                        │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │  🎨 ZONE 4: REACT  (Levels 1–32)                            │    │
│  │  "The Storefront"                                            │    │
│  │  Build the beautiful UI that users interact with             │    │
│  │                                                              │    │
│  │  Topics: Components · JSX · Props · State · Hooks           │    │
│  │          Router · Forms · Context · Styling · ES6+           │    │
│  └──────────────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 📍 Zone 1 — Node.js Levels

```
  Level  Title                         Topic
  ─────────────────────────────────────────────────────────
   01    Introduction                  What is Node.js?
   02    Get Started                   Install, REPL, first file
   03    Modules                       require/exports, file splitting
   04    HTTP Module                   Build server from scratch
   05    URL Module                    Parse URLs and query strings
   06    npm                           Packages, package.json
   07    Events                        EventEmitter pattern
   08    File System                   Read, write, delete files
   09    Upload Files                  Handle file uploads
   10    Send Email                    Send emails from Node
   11    MySQL (intro)                 Connect to MySQL
   12    MySQL Create Database         Create DBs in MySQL
   13    MySQL Create Table            Design tables
   14    MySQL Insert                  INSERT INTO
   15    MySQL Select                  SELECT FROM
   16    MySQL Where                   Filtering with WHERE
   17    MySQL Order By                Sort results
   18    MySQL Delete                  DELETE rows
   19    MySQL Drop Table              Remove tables
   20    MySQL Update                  UPDATE rows
   21    MySQL Limit                   LIMIT results
   22    MySQL Join                    JOIN tables
   23    MongoDB (intro)               What is MongoDB?
   24    MongoDB Create Database       use command
   25    Create Collection             db.createCollection()
   26    Insert Documents              insertOne, insertMany
   27    Find Documents                find(), findOne()
   28    Query Documents               Filters and conditions
   29    Sort Documents                sort()
   30    Delete Documents              deleteOne, deleteMany
   31    Drop Collection               drop()
   32    Update Documents              updateOne, updateMany
   33    MongoDB Limit                 limit()
   34    MongoDB Join                  $lookup, populate
   35    Raspberry Pi (intro)          Pi + Node.js
   36–42  Raspberry Pi GPIO             Hardware control
```

---

## 📍 Zone 2 — Express.js Levels

```
  Level  Title                         Topic
  ─────────────────────────────────────────────────────────
   01    Express Introduction          What is Express?
   02    Creating HTTP Server          app.listen, static files
   03    URL Module & Routing          req.params, req.query
   04    Node Modules & Require        Project structure
   05    npm Package Manager           Dependencies
   06    File System Module            Serve files
   07    Uploading Files               Multer middleware
   08    Events & EventEmitter         Server events
   09    Sending Email                 Nodemailer
```

---

## 📍 Zone 3 — MongoDB Levels

```
  Level  Title                         Topic
  ─────────────────────────────────────────────────────────
   01    Get Started                   Install, shell, compass
   02    Create a Database             use command
   03    Create a Collection           createCollection()
   04    Insert Documents              insertOne, insertMany
   05    Find Documents                find(), findOne()
   06    Query Operators               $gt, $lt, $in, $or
   07    Update Documents              updateOne, $set
   08    Update Operators              $inc, $push, $unset
   09    Delete Documents              deleteOne, deleteMany
   10    Aggregation Intro             pipeline concept
   11    $match                        filter in pipeline
   12    $group                        group and aggregate
   13    $sort                         sort in pipeline
   14    $project                      select fields
   15    $count                        count documents
   16    $limit                        limit results
   17    $lookup (Joins)               join collections
   18    $addFields / $out             add fields, output
   19    Indexing & Text Search        create indexes
   20    Schema Validation             enforce data rules
   21    Connect Node.js Drivers       native driver
   22    Advanced Queries              complex filtering
   23    MongoDB Drivers               connect with Mongoose
```

---

## 📍 Zone 4 — React Levels

```
  Level  Title                         Topic
  ─────────────────────────────────────────────────────────
   01    Introduction                  What is React?
   02    Getting Started               Vite setup
   03    Render HTML                   ReactDOM, index.html
   04    JSX                           JSX rules and syntax
   05    Components                    Function components
   06    Class Components              Legacy class syntax
   07    Props                         Pass data between components
   08    Events                        onClick, onChange
   09    Conditional Rendering         if/ternary in JSX
   10    Lists & Keys                  .map() and key prop
   11    Forms                         Controlled inputs
   12    React Router                  Multi-page navigation
   13    React.memo                    Prevent re-renders
   14    Hooks Intro                   What are hooks?
   15    useState                      Local state
   16    useEffect                     Side effects
   17    useContext                    Global state
   18    useRef                        DOM refs & persisted values
   19    useReducer                    Complex state logic
   20    useCallback                   Memoize functions
   21    useMemo                       Memoize calculations
   22    Custom Hooks                  Build your own hook
   23    CSS Styling                   Module CSS, inline
   24    SASS Styling                  SCSS in React
   25    Component Lifecycle           Mount, update, unmount
   26    ES6 in React                  Modern JS features
   27    Arrow Functions               => syntax
   28    ES6 Classes                   class keyword
   29    Destructuring                 { }, [ ] patterns
   30    Spread Operator               ... usage
   31    ES6 Modules                   import/export
   32    Ternary Operator              ? : shorthand
```

---

## 🎯 Recommended Learning Path

```
┌──────────────────────────────────────────────────────────────┐
│                   SUGGESTED SEQUENCE                         │
│                                                              │
│  Week 1-2:  Zone 1 Levels 01-10  (Node.js basics)           │
│  Week 3:    Zone 2 Levels 01-05  (Express basics)           │
│  Week 4:    Zone 3 Levels 01-09  (MongoDB CRUD)             │
│  Week 5:    Zone 3 Levels 10-23  (Advanced MongoDB)         │
│  Week 6-7:  Zone 4 Levels 01-12  (React basics)             │
│  Week 8:    Zone 4 Levels 13-22  (React Hooks)              │
│  Week 9:    Zone 4 Levels 23-32  (Advanced React + ES6)     │
│  Week 10:   Zone 1 Levels 11-22  (MySQL — optional)         │
│                                                              │
│  ⭐ After this course: Build a full MERN CRUD app           │
│     (Blog / Todo / E-commerce) using all 4 zones            │
└──────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tools You'll Need

```
┌──────────────────────────────────────────────────────────────┐
│                   REQUIRED TOOLS                             │
│                                                              │
│  Code Editor:                                                │
│  → VS Code (free): code.visualstudio.com                    │
│                                                              │
│  Runtimes:                                                   │
│  → Node.js v18+: nodejs.org                                 │
│  → MongoDB: mongodb.com/try/download/community              │
│                                                              │
│  VS Code Extensions (install these!):                        │
│  → ESLint          (catch code errors)                      │
│  → Prettier        (auto-format code)                       │
│  → ES7+ Snippets   (React shortcuts)                        │
│  → Thunder Client  (test your API)                          │
│  → MongoDB for VS Code (browse your DB)                     │
│                                                              │
│  Browser:                                                    │
│  → Chrome with React DevTools extension                     │
└──────────────────────────────────────────────────────────────┘
```

---

> 🚀 **Ready?** Start with Zone 1, Level 1: `01-nodejs-introduction.md`
