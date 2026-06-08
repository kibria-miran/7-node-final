# Node.js Raspberry Pi GPIO

> Hardware-specific chapter. Key concepts carry over from chapter 35.

## RGB LED Control

```js
const Gpio = require('onoff').Gpio;

const red   = new Gpio(17, 'out');
const green = new Gpio(27, 'out');
const blue  = new Gpio(22, 'out');

function setColor(r, g, b) {
  red.writeSync(r);
  green.writeSync(g);
  blue.writeSync(b);
}

setColor(1, 0, 0);  // Red
setColor(0, 1, 0);  // Green
setColor(0, 0, 1);  // Blue
setColor(1, 1, 0);  // Yellow
setColor(1, 0, 1);  // Magenta
```

## Flowing LEDs

```js
const Gpio = require('onoff').Gpio;
const pins = [4, 17, 27, 22, 10];
const leds = pins.map(pin => new Gpio(pin, 'out'));

let i = 0;
setInterval(() => {
  leds.forEach(led => led.writeSync(0));  // all off
  leds[i % leds.length].writeSync(1);     // one on
  i++;
}, 200);
```

## WebSocket LED Control

```js
const { Server } = require('socket.io');
const io = new Server(httpServer);
const led = new Gpio(4, 'out');

io.on('connection', socket => {
  // Browser sends 'led' event with true/false
  socket.on('led', (state) => {
    led.writeSync(state ? 1 : 0);
    io.emit('led-state', state);  // broadcast to all
  });
});
```

## Browser Frontend

```html
<button onclick="toggle(true)">ON</button>
<button onclick="toggle(false)">OFF</button>
<script src="/socket.io/socket.io.js"></script>
<script>
  const socket = io();
  function toggle(state) {
    socket.emit('led', state);
  }
  socket.on('led-state', state => {
    document.body.style.background = state ? 'yellow' : 'gray';
  });
</script>
```

## Summary

```
RGB LED   → 3 GPIO pins (R, G, B)
Flowing   → array of LEDs, one ON at a time
WebSocket → real-time browser ↔ hardware control
```
