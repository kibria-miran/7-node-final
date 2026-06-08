# Full Stack CRUD Integration: React + Express + MongoDB

## What You're Building

A complete **Task Manager** app with full CRUD (Create, Read, Update, Delete).

```
┌─────────────────────────────────────────────────────────────────┐
│                  FULL STACK ARCHITECTURE                        │
│                                                                 │
│   React App (Port 5173)          Express API (Port 5000)        │
│  ┌─────────────────────┐        ┌─────────────────────────┐    │
│  │  TaskList Component │        │  GET    /api/tasks       │    │
│  │                     │───────►│  POST   /api/tasks       │    │
│  │                     │◄───────│  PUT    /api/tasks/:id   │    │
│  │  fetch() + CORS     │        │  DELETE /api/tasks/:id   │    │
│  └─────────────────────┘        └───────────┬─────────────┘    │
│                                             │ Mongoose          │
│                                             ▼                   │
│                                    ┌─────────────┐             │
│                                    │   MongoDB   │             │
│                                    │  Port 27017 │             │
│                                    └─────────────┘             │
└─────────────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
mern-task-manager/
├── backend/
│   ├── .env
│   ├── server.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── controllers/
│   │   └── taskController.js
│   └── middleware/
│       └── errorHandler.js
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
    │   └── services/
    │       └── api.js
    └── package.json
```

---

# STEP 1: Backend Setup

## 1.1 Initialize Backend

```bash
mkdir mern-task-manager
cd mern-task-manager
mkdir backend && cd backend
npm init -y
npm install express mongoose cors dotenv
npm install -D nodemon
```

## 1.2 Environment Variables

```bash
# backend/.env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
NODE_ENV=development
```

## 1.3 Task Model (models/Task.js)

```js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters']
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
```

## 1.4 Task Controller (controllers/taskController.js)

```js
const Task = require('../models/Task');

// GET all tasks
const getTasks = async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
};

// GET single task
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

// CREATE task
const createTask = async (req, res) => {
  const { title, description, priority } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const task = await Task.create({ title, description, priority });
  res.status(201).json(task);
};

// UPDATE task
const updateTask = async (req, res) => {
  const { title, description, completed, priority } = req.body;

  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.title       = title       ?? task.title;
  task.description = description ?? task.description;
  task.completed   = completed   ?? task.completed;
  task.priority    = priority    ?? task.priority;

  const updated = await task.save();
  res.json(updated);
};

// DELETE task
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json({ message: 'Task deleted successfully' });
};

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };
```

## 1.5 Task Routes (routes/tasks.js)

```js
const express = require('express');
const router = express.Router();
const {
  getTasks, getTaskById, createTask, updateTask, deleteTask
} = require('../controllers/taskController');

router.route('/').get(getTasks).post(createTask);
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
```

## 1.6 Error Handler Middleware (middleware/errorHandler.js)

```js
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate field value' });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  res.status(500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;
```

## 1.7 Server Entry Point (server.js)

```js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── MIDDLEWARE ──────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── DATABASE ────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// ─── ROUTES ──────────────────────────────────────────────
app.use('/api/tasks', taskRoutes);

// ─── 404 ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// ─── ERROR HANDLER (must be last) ────────────────────────
app.use(errorHandler);

// ─── START ───────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

## 1.8 Backend package.json scripts

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

## 1.9 Start Backend

```bash
cd backend
npm run dev

# Expected output:
# ✅ MongoDB connected
# 🚀 Server running on http://localhost:5000
```

---

# STEP 2: Frontend Setup

## 2.1 Create React App with Vite

```bash
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
```

## 2.2 Environment Variables

```bash
# frontend/.env
VITE_API_URL=http://localhost:5000/api
```

## 2.3 API Service (src/services/api.js)

```js
const API_URL = import.meta.env.VITE_API_URL;

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }
  return response.json();
}

export const api = {
  getTasks: async () => {
    const res = await fetch(`${API_URL}/tasks`);
    return handleResponse(res);
  },

  createTask: async (task) => {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    });
    return handleResponse(res);
  },

  updateTask: async (id, updates) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    return handleResponse(res);
  },

  deleteTask: async (id) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  }
};
```

## 2.4 TaskItem Component (src/components/TaskItem.jsx)

```jsx
import { useState } from 'react';

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const priorityColors = { low: '#22c55e', medium: '#eab308', high: '#ef4444' };

  const handleToggleComplete = async () => {
    await onUpdate(task._id, { completed: !task.completed });
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;
    await onUpdate(task._id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          placeholder="Task title"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          placeholder="Description (optional)"
        />
        <div className="task-actions">
          <button onClick={handleSaveEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-check">
        <input type="checkbox" checked={task.completed} onChange={handleToggleComplete} />
      </div>

      <div className="task-content">
        <h3>{task.title}</h3>
        {task.description && <p>{task.description}</p>}
        <div className="task-meta">
          <span className="priority-badge" style={{ backgroundColor: priorityColors[task.priority] }}>
            {task.priority}
          </span>
          <span className="task-date">
            {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
        <button onClick={() => onDelete(task._id)}>🗑️ Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
```

## 2.5 TaskForm Component (src/components/TaskForm.jsx)

```jsx
import { useState } from 'react';

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await onAdd({ title, description, priority });
      setTitle('');
      setDescription('');
      setPriority('medium');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isSubmitting}
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isSubmitting}
        rows="2"
      />
      <div className="form-row">
        <select value={priority} onChange={(e) => setPriority(e.target.value)} disabled={isSubmitting}>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : '+ Add Task'}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
```

## 2.6 TaskList Component (src/components/TaskList.jsx)

```jsx
import { useState, useEffect } from 'react';
import { api } from '../services/api';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => { loadTasks(); }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      const data = await api.getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddTask(newTask) {
    try {
      const created = await api.createTask(newTask);
      setTasks(prev => [created, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdateTask(id, updates) {
    try {
      const updated = await api.updateTask(id, updates);
      setTasks(prev => prev.map(task => task._id === id ? updated : task));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteTask(id) {
    if (!confirm('Delete this task?')) return;
    try {
      await api.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-container">
      <h1>📋 Task Manager</h1>

      {error && <div className="error">{error}</div>}

      <TaskForm onAdd={handleAddTask} />

      <div className="task-stats">
        <span>📊 {stats.total} total</span>
        <span>✅ {stats.completed} done</span>
        <span>⏳ {stats.active} pending</span>
      </div>

      <div className="filter-buttons">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? 'active' : ''}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-state">No tasks yet. Add one above!</p>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default TaskList;
```

## 2.7 App Component (src/App.jsx)

```jsx
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <div className="app">
      <TaskList />
    </div>
  );
}

export default App;
```

## 2.8 Styles (src/App.css)

```css
* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f5f5f5;
  color: #333;
}

.app { max-width: 800px; margin: 0 auto; padding: 2rem; }

.task-container {
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

h1 { font-size: 2rem; margin-bottom: 1.5rem; color: #1a1a2e; }

/* Task Form */
.task-form { margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid #e0e0e0; }

.task-form input[type="text"],
.task-form textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 12px;
}

.form-row { display: flex; gap: 12px; }

.form-row select {
  flex: 1;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
}

.form-row button {
  padding: 12px 24px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.form-row button:hover { background: #4338ca; }

/* Stats */
.task-stats { display: flex; gap: 1.5rem; margin-bottom: 1rem; font-size: 0.9rem; color: #666; }

/* Filter Buttons */
.filter-buttons { display: flex; gap: 8px; margin-bottom: 1.5rem; }

.filter-buttons button {
  padding: 8px 16px;
  background: #f0f0f0;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}

.filter-buttons button.active { background: #4f46e5; color: white; }

/* Task Items */
.task-list { display: flex; flex-direction: column; gap: 12px; }

.task-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 1rem;
  background: #fafafa;
  border-radius: 12px;
  transition: background 0.2s;
}

.task-item:hover { background: #f0f0f0; }

.task-item.completed .task-content h3 { text-decoration: line-through; color: #999; }

.task-check input { width: 20px; height: 20px; cursor: pointer; }

.task-content { flex: 1; }
.task-content h3 { font-size: 1rem; margin-bottom: 4px; }
.task-content p { font-size: 0.85rem; color: #666; margin-bottom: 8px; }

.task-meta { display: flex; gap: 12px; align-items: center; }

.priority-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.7rem;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
}

.task-date { font-size: 0.7rem; color: #999; }

.task-actions { display: flex; gap: 8px; }

.task-actions button {
  padding: 4px 8px;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
  color: #666;
}

.task-item.editing { flex-direction: column; }

.task-item.editing input,
.task-item.editing textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.error { background: #fee2e2; color: #dc2626; padding: 12px; border-radius: 8px; margin-bottom: 1rem; }

.loading { text-align: center; padding: 2rem; color: #666; }

.empty-state { text-align: center; color: #999; padding: 2rem; }
```

## 2.9 Start Frontend

```bash
cd frontend
npm run dev

# Expected:
# ➜ Local: http://localhost:5173/
```

---

# STEP 3: Testing the Full Stack

## 3.1 Start Both Servers

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

## 3.2 Test the App

1. Open http://localhost:5173
2. Add a new task
3. Mark a task as complete
4. Edit a task title
5. Delete a task
6. Use All / Active / Completed filters

## 3.3 Expected Data Flow

```
1. User types "Learn MERN Stack" → clicks Add Task
2. React sends → POST http://localhost:5000/api/tasks
3. Express saves → MongoDB
4. Express returns → created task with _id
5. React adds task → state updates → UI re-renders
6. No page reload needed!
```

---

# STEP 4: Common Issues & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| CORS policy blocked | CORS not configured | Add `app.use(cors(...))` in backend |
| ECONNREFUSED 27017 | MongoDB not running | `sudo service mongod start` |
| CastError for id | Invalid ObjectId passed | Validate `_id` is 24-char hex |
| VITE_API_URL undefined | Wrong env var prefix | Must start with `VITE_`, then restart dev server |

---

## Summary

```
┌─────────────────────────────────────────────────────────────┐
│                  FULL STACK COMPLETE! ✅                     │
│                                                             │
│   React (5173)  →  Express (5000)  →  MongoDB (27017)      │
│                                                             │
│   ✓ REST API with Express                                   │
│   ✓ MongoDB schema with Mongoose                           │
│   ✓ React components + useState + useEffect                │
│   ✓ Fetching data from React to Express                    │
│   ✓ CORS configuration                                     │
│   ✓ Full CRUD operations                                   │
│   ✓ Environment variables                                  │
│                                                             │
│   You now have a WORKING full-stack MERN app! 🎉           │
└─────────────────────────────────────────────────────────────┘
```
