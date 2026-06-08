# Node.js URL Module

## What is the URL Module?

The `url` module parses and constructs URLs — breaking them into parts you can work with.

```
https://example.com:3000/users?name=kibria&age=25#section
  │         │        │     │         │              │
protocol  hostname  port  path    query           hash
```

## Two Approaches

### 1. WHATWG URL API (Modern — Recommended)

```js
const myURL = new URL('https://example.com:3000/users?name=kibria&age=25');

console.log(myURL.protocol);  // https:
console.log(myURL.hostname);  // example.com
console.log(myURL.port);      // 3000
console.log(myURL.pathname);  // /users
console.log(myURL.search);    // ?name=kibria&age=25
console.log(myURL.hash);      // #section
```

### 2. Legacy `url` Module

```js
const url = require('url');
const parsed = url.parse('https://example.com/users?name=kibria');

console.log(parsed.pathname); // /users
console.log(parsed.query);    // name=kibria (string)
```

## URLSearchParams — Work with Query Strings

```js
const myURL = new URL('https://site.com/search?q=node&page=2&sort=asc');

const params = myURL.searchParams;

// Get a value
console.log(params.get('q'));      // node
console.log(params.get('page'));   // 2

// Check if exists
console.log(params.has('sort'));   // true

// Loop all params
params.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});
// q: node
// page: 2
// sort: asc
```

## Modify URL Parts

```js
const myURL = new URL('https://example.com/page');

// Add/change query params
myURL.searchParams.set('theme', 'dark');
myURL.searchParams.append('lang', 'en');

console.log(myURL.href);
// https://example.com/page?theme=dark&lang=en

// Delete a param
myURL.searchParams.delete('theme');
console.log(myURL.href);
// https://example.com/page?lang=en
```

## URL in HTTP Server (Practical)

```js
const http = require('http');

const server = http.createServer((req, res) => {
  // Construct full URL (req.url is just the path)
  const baseURL = `http://${req.headers.host}`;
  const myURL = new URL(req.url, baseURL);

  const pathname = myURL.pathname;
  const name = myURL.searchParams.get('name');

  if (pathname === '/greet') {
    res.end(`Hello, ${name || 'stranger'}!`);
  } else {
    res.end('Home');
  }
});

server.listen(3000);
```

```bash
# Visit: http://localhost:3000/greet?name=Kibria
# Output: Hello, Kibria!
```

## URL Parts Reference

```
┌─────────────────────────────────────────────────────────┐
│  https://user:pass@sub.example.com:8080/path?q=1#hash   │
│  ─────   ─────────  ───────────── ────  ──── ──── ─────  │
│  proto   auth        hostname     port  path query hash  │
└─────────────────────────────────────────────────────────┘
```

```js
const u = new URL('https://user:pass@sub.example.com:8080/path?q=1#hash');

u.protocol  // 'https:'
u.username  // 'user'
u.password  // 'pass'
u.hostname  // 'sub.example.com'
u.port      // '8080'
u.pathname  // '/path'
u.search    // '?q=1'
u.hash      // '#hash'
u.origin    // 'https://sub.example.com:8080'
u.href      // full URL string
```

## Build a URL from Parts

```js
const myURL = new URL('https://example.com');
myURL.pathname = '/products';
myURL.searchParams.set('category', 'shoes');
myURL.searchParams.set('page', '1');

console.log(myURL.toString());
// https://example.com/products?category=shoes&page=1
```

## `path` Module (Bonus — File Paths)

```js
const path = require('path');

path.join('/users', 'kibria', 'file.txt')  // /users/kibria/file.txt
path.resolve('folder', 'file.txt')         // absolute path
path.basename('/users/kibria/file.txt')    // file.txt
path.extname('file.txt')                   // .txt
path.dirname('/users/kibria/file.txt')     // /users/kibria
```

## Summary

```
new URL(string)             → parse a URL
url.searchParams.get(key)   → read query param
url.searchParams.set(k, v)  → set query param
url.toString()              → back to string

path.join()    → safe path combining
path.resolve() → absolute path
```
