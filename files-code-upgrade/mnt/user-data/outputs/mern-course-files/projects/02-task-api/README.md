# Project 2: Task API — Express + MongoDB

## What You'll Build

A complete REST API for task management with MongoDB.

```
GET    /api/tasks       → get all tasks
POST   /api/tasks       → create a task
GET    /api/tasks/:id   → get one task
PUT    /api/tasks/:id   → update a task
DELETE /api/tasks/:id   → delete a task
```

## Skills Used
- Express.js routing
- MongoDB with Mongoose
- CRUD operations
- Environment variables
- CORS

---

## 1. Setup

```bash
mkdir task-api && cd task-api
npm init -y
npm install express mongoose dotenv cors
npm install -D nodemon
```

---

## 2. package.json scripts

```json
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}
```

---

## 3. Environment (.env)

```bash
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskdb
```

---

## 4. Task Model (models/Task.js)

```js
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  completed:   { type: Boolean, default: false },
  priority:    { type: String, enum: ['low', 'medium', 'high'], default: 'medium' }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
```

---

## 5. Server (server.js)

```js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('DB error:', err));

// ─── ROUTES ──────────────────────────────────────────────

// GET all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single task
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create task
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    if (!title) return res.status(400).json({ error: 'Title required' });

    const task = await Task.create({ title, description, priority });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server on http://localhost:${process.env.PORT}`);
});
```

---

## 6. Test with cURL

```bash
# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn MERN","priority":"high"}'

# Get all tasks
curl http://localhost:5000/api/tasks

# Update task (replace :id with actual MongoDB _id)
curl -X PUT http://localhost:5000/api/tasks/:id \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete task
curl -X DELETE http://localhost:5000/api/tasks/:id
```

---

## 7. Run It

```bash
# Terminal 1: Start MongoDB
sudo service mongod start

# Terminal 2: Start API
npm run dev

# Open Thunder Client / Postman:
# http://localhost:5000/api/tasks
```

---

## Project Structure

```
task-api/
├── .env
├── server.js
├── models/
│   └── Task.js
└── package.json
```
