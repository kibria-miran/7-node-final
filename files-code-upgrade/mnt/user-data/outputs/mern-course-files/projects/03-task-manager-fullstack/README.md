# Project 3: Full Stack Task Manager — React + Express + MongoDB

## What You'll Build

A complete task management app with:
- React frontend (Vite)
- Express backend API
- MongoDB database
- Full CRUD operations

```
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

---

## Project Structure

```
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

---

## Step 1: Backend

> **Use Project 2** (task-api) as your backend. Copy that folder as `backend/`.

Or build fresh:
```bash
mkdir task-manager && cd task-manager
mkdir backend && cd backend
npm init -y
npm install express mongoose cors dotenv
npm install -D nodemon
```

See `projects/02-task-api/README.md` for the full backend code.

---

## Step 2: Frontend

```bash
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

**frontend/.env**
```bash
VITE_API_URL=http://localhost:5000/api
```

---

## Step 3: Run the Full App

```bash
# Terminal 1 — Backend
cd backend && npm run dev
# ✅ MongoDB connected
# 🚀 Server on http://localhost:5000

# Terminal 2 — Frontend
cd frontend && npm run dev
# ➜ Local: http://localhost:5173/
```

Open http://localhost:5173 in your browser.

---

## Full Source Code

> All frontend source code is in `21-full-stack-integration-crud.md` — the capstone lesson file. Copy the components from there into this project's `src/` folder.

**Files to copy from `21-full-stack-integration-crud.md`:**
- `src/services/api.js`
- `src/components/TaskItem.jsx`
- `src/components/TaskForm.jsx`
- `src/components/TaskList.jsx`
- `src/App.jsx`
- `src/App.css`

---

## Data Flow

```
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

---

## What You Learned

```
Zone 1 (Node.js)  → JavaScript runtime, modules, npm
Zone 2 (Express)  → HTTP server, routes, middleware, env vars
Zone 3 (MongoDB)  → Database, Mongoose, CRUD, schemas
Zone 4 (React)    → Components, state, hooks, fetch

All 4 zones working together = MERN Stack Developer! 🚀
```
