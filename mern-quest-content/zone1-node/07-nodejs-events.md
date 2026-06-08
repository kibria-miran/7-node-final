# Node.js Events

## What is the Event System?

Node.js is **event-driven**. Things happen, events fire, listeners respond.

```
EventEmitter
     │
     ├── .on('event', callback)    ← subscribe
     ├── .emit('event', data)      ← trigger
     └── .off('event', callback)   ← unsubscribe

Real world analogy:
  YouTube Subscribe button = .on()
  YouTuber uploads video   = .emit()
  You get notified         = callback runs
```

## Basic EventEmitter

```js
const EventEmitter = require('events');

// Create emitter
const emitter = new EventEmitter();

// Listen for 'greet' event
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Trigger 'greet' event
emitter.emit('greet', 'Kibria');
// Hello, Kibria!

emitter.emit('greet', 'Ahmed');
// Hello, Ahmed!
```

## Multiple Listeners

```js
const emitter = new EventEmitter();

emitter.on('data', (val) => console.log('Listener 1:', val));
emitter.on('data', (val) => console.log('Listener 2:', val));
emitter.on('data', (val) => console.log('Listener 3:', val));

emitter.emit('data', 42);
// Listener 1: 42
// Listener 2: 42
// Listener 3: 42
```

## once() — Fire Only One Time

```js
const emitter = new EventEmitter();

emitter.once('connect', () => {
  console.log('Connected! (only fires once)');
});

emitter.emit('connect');  // Connected!
emitter.emit('connect');  // nothing happens
```

## Remove Listeners

```js
const emitter = new EventEmitter();

function handler(data) {
  console.log('Got:', data);
}

emitter.on('message', handler);
emitter.emit('message', 'hello');   // Got: hello

emitter.off('message', handler);    // remove it
emitter.emit('message', 'bye');     // nothing
```

## Extend EventEmitter (Real Pattern)

```js
const EventEmitter = require('events');

class Logger extends EventEmitter {
  log(message) {
    console.log(`[LOG] ${message}`);
    this.emit('logged', { message, time: new Date() });
  }
}

const logger = new Logger();

// Listen to the custom event
logger.on('logged', (data) => {
  console.log('Event recorded:', data.message);
});

logger.log('User signed in');
// [LOG] User signed in
// Event recorded: User signed in
```

## Event Flow Diagram

```
logger.log('User signed in')
            │
            ▼
    console.log('[LOG]...')
            │
            ▼
    this.emit('logged', data)
            │
     ┌──────┴──────┐
     ▼             ▼
listener1()    listener2()   ← all run
```

## Error Events (Special)

```js
const emitter = new EventEmitter();

// Always handle 'error' event or Node will crash!
emitter.on('error', (err) => {
  console.error('Caught error:', err.message);
});

emitter.emit('error', new Error('Something broke'));
// Caught error: Something broke
```

```
⚠️  If you emit('error') with no listener → Node.js CRASHES
✅  Always add emitter.on('error', handler)
```

## Built-in Event Emitters

Many Node.js objects extend EventEmitter:

```js
const fs = require('fs');
const http = require('http');

// HTTP server events
const server = http.createServer();
server.on('request', (req, res) => { ... });
server.on('close', () => console.log('Server closed'));

// Stream events
const readStream = fs.createReadStream('file.txt');
readStream.on('data', chunk => console.log(chunk));
readStream.on('end', () => console.log('Done!'));
readStream.on('error', err => console.error(err));
```

## Event Names Convention

```js
// Use camelCase or kebab-case strings
emitter.on('userLoggedIn', handler);
emitter.on('data-received', handler);

// Use constants to avoid typos
const EVENTS = {
  USER_LOGIN: 'userLoggedIn',
  DATA_RECEIVED: 'dataReceived'
};

emitter.on(EVENTS.USER_LOGIN, handler);
emitter.emit(EVENTS.USER_LOGIN, userData);
```

## Max Listeners Warning

```js
// Default max listeners = 10
// Adding more triggers a warning

// Increase the limit if needed
emitter.setMaxListeners(20);

// Or set globally
EventEmitter.defaultMaxListeners = 20;
```

## Summary

```
const EventEmitter = require('events');
const e = new EventEmitter();

e.on('event', callback)      → listen (multiple times)
e.once('event', callback)    → listen (one time only)
e.emit('event', data)        → fire the event
e.off('event', callback)     → remove listener
e.on('error', handler)       → always handle errors!
```
