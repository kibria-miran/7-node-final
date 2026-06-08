# Node.js and Raspberry Pi

> This chapter covers running Node.js on Raspberry Pi hardware (IoT). For MERN web dev, this is bonus content.

## Setup Node.js on Raspberry Pi

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version
npm install onoff  # GPIO library
```

## GPIO Pin Layout

```
Raspberry Pi 4 GPIO Header (top view)
 3.3V  [1] [2]  5V
GPIO2  [3] [4]  5V
GPIO3  [5] [6]  GND
GPIO4  [7] [8]  GPIO14
  GND  [9] [10] GPIO15
...
```

## Blink LED (Hello World of Hardware)

```js
const Gpio = require('onoff').Gpio;
const LED = new Gpio(4, 'out');  // GPIO4 = pin 7

let state = 0;
const blink = setInterval(() => {
  state = state ^ 1;             // toggle 0/1
  LED.writeSync(state);
  console.log('LED:', state ? '💡 ON' : '⚫ OFF');
}, 1000);

// Clean up on Ctrl+C
process.on('SIGINT', () => {
  clearInterval(blink);
  LED.writeSync(0);
  LED.unexport();
  process.exit();
});
```

## Read Button Input

```js
const button = new Gpio(17, 'in', 'both', { debounceTimeout: 10 });

button.watch((err, value) => {
  if (err) throw err;
  console.log(`Button ${value === 1 ? 'PRESSED' : 'RELEASED'}`);
});
```

## HTTP Server Controlling GPIO

```js
const http = require('http');
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');

const server = http.createServer((req, res) => {
  if (req.url === '/on') {
    led.writeSync(1);
    res.end('LED ON');
  } else if (req.url === '/off') {
    led.writeSync(0);
    res.end('LED OFF');
  } else {
    res.end('Visit /on or /off');
  }
});

server.listen(3000, () => console.log('Control at :3000'));
```

## Summary

```
onoff library   → GPIO control
Gpio(pin, 'out') → output mode (control LED)
Gpio(pin, 'in')  → input mode (read button)
writeSync(1)     → HIGH / ON
writeSync(0)     → LOW / OFF
```
