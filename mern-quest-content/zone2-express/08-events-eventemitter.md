# Events & EventEmitter in Express

## Custom Event System for Your App

```js
const EventEmitter = require('events');

// Global app event bus
const appEvents = new EventEmitter();
module.exports = appEvents;
```

## Real Use Case — Decouple Side Effects

```js
// Without events (tightly coupled)
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  await sendWelcomeEmail(user.email);   // ← tightly coupled
  await updateAnalytics('new_user');     // ← tightly coupled
  res.status(201).json(user);
});

// With events (loosely coupled)
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  appEvents.emit('user:created', user);  // fire and forget
  res.status(201).json(user);
});

// Separate listeners — don't block the response
appEvents.on('user:created', async (user) => {
  await sendWelcomeEmail(user.email);
});

appEvents.on('user:created', async (user) => {
  await updateAnalytics('new_user');
});
```

## Event Flow

```
POST /users
     │
     ▼
Create user in DB
     │
     ▼
emit('user:created', user)
     │
   ┌─┴─────────────────┐
   ▼                   ▼
Send email         Log analytics
(async)            (async)
     │
     ▼
res.json(user)  ← already returned!
```

## Logging with Events

```js
const appEvents = require('./events');

// Central logger listener
appEvents.on('log', ({ level, message }) => {
  const time = new Date().toISOString();
  console.log(`[${time}] [${level.toUpperCase()}] ${message}`);
});

// Emit from anywhere
appEvents.emit('log', { level: 'info', message: 'User logged in' });
appEvents.emit('log', { level: 'error', message: 'DB connection failed' });
```

## Socket.io — Real-Time Events

```bash
npm install socket.io
```

```js
const http = require('http');
const { Server } = require('socket.io');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: 'http://localhost:3000' }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('message', (data) => {
    io.emit('message', data);  // broadcast to all
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

server.listen(3000);
```

## Summary

```
EventEmitter           → decouple side effects
appEvents.emit(event)  → fire event
appEvents.on(event)    → listen to event
socket.io              → real-time browser events
```
