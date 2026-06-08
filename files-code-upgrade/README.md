# Project 1: CLI Todo App — Node.js Only

## What You'll Build

A command-line todo app that saves tasks to a JSON file.

```
$ node todo.js add "Learn Node.js"
✅ Added: Learn Node.js

$ node todo.js list
📋 Your tasks:
  ○ 1. Learn Node.js

$ node todo.js done 1
✅ Completed: Learn Node.js

$ node todo.js list
📋 Your tasks:
  ✓ 1. Learn Node.js
```

## Skills Used
- Node.js `fs` module (file system)
- `process.argv` for command-line arguments
- JSON parsing and stringifying
- No npm packages needed!

---

## Complete Code (todo.js)

```js
// todo.js
const fs = require('fs');
const path = require('path');

const TODO_FILE = path.join(__dirname, 'todos.json');

// Load todos from file
function loadTodos() {
  try {
    return JSON.parse(fs.readFileSync(TODO_FILE, 'utf8'));
  } catch {
    return [];
  }
}

// Save todos to file
function saveTodos(todos) {
  fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 2));
}

// Add a new todo
function addTodo(task) {
  const todos = loadTodos();
  const newTodo = { id: Date.now(), task, completed: false };
  todos.push(newTodo);
  saveTodos(todos);
  console.log(`✅ Added: ${task}`);
}

// List all todos
function listTodos() {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log('📭 No tasks. Add one with: node todo.js add "Your task"');
    return;
  }
  console.log('\n📋 Your tasks:');
  todos.forEach(todo => {
    const status = todo.completed ? '✓' : '○';
    console.log(`  ${status} ${todo.id}. ${todo.task}`);
  });
  console.log('');
}

// Mark todo as completed
function completeTodo(id) {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === parseInt(id));
  if (!todo) {
    console.log(`❌ Task ${id} not found`);
    return;
  }
  todo.completed = true;
  saveTodos(todos);
  console.log(`✅ Completed: ${todo.task}`);
}

// Delete a todo
function deleteTodo(id) {
  let todos = loadTodos();
  const todo = todos.find(t => t.id === parseInt(id));
  if (!todo) {
    console.log(`❌ Task ${id} not found`);
    return;
  }
  todos = todos.filter(t => t.id !== parseInt(id));
  saveTodos(todos);
  console.log(`🗑️ Deleted: ${todo.task}`);
}

// ─── Main: parse command line ───────────────────────────────
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'add':
    if (!arg) console.log('Usage: node todo.js add "Your task"');
    else addTodo(arg);
    break;
  case 'list':
    listTodos();
    break;
  case 'done':
    if (!arg) console.log('Usage: node todo.js done <id>');
    else completeTodo(arg);
    break;
  case 'delete':
    if (!arg) console.log('Usage: node todo.js delete <id>');
    else deleteTodo(arg);
    break;
  default:
    console.log(`
📚 Todo CLI App Usage:
  node todo.js add "task"    → Add a new task
  node todo.js list          → Show all tasks
  node todo.js done <id>     → Mark task as complete
  node todo.js delete <id>   → Delete a task
    `);
}
```

---

## Run It

```bash
node todo.js add "Buy groceries"
node todo.js add "Learn MERN"
node todo.js add "Build full-stack app"
node todo.js list
node todo.js done 1
node todo.js list
node todo.js delete 2
node todo.js list
```

---

## How It Works

```
process.argv = ['node', 'todo.js', 'add', 'Buy groceries']
                  [0]      [1]       [2]        [3]
                                  command       arg
```

The `todos.json` file is created automatically:
```json
[
  {
    "id": 1718000000000,
    "task": "Buy groceries",
    "completed": false
  }
]
```
