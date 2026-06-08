#!/usr/bin/env node
/**
 * Adds intro, tryit, challenge, and summary sections to all chapters
 * that are missing them. Based on chapter id + existing code content.
 */
const fs = require('fs');
const path = require('path');

// ─── Per-chapter overrides ────────────────────────────────────────────────────
// For chapters where we can generate meaningful runnable tryit/challenge content.
// Key = chapter id, value = { tryit?, challenge?, intro?, summary? }
const OVERRIDES = {

  // ── Node.js ──────────────────────────────────────────────────────────────────
  lesson_intro: {
    intro: { heading: 'What You\'ll Learn', content: 'In this chapter you\'ll understand what Node.js is, why it was created, and how it differs from browser JavaScript. Estimated time: 5 minutes.' },
    tryit: { instruction: 'Print "Hello from Node.js!" to the console', starterCode: '// Use console.log() to print a greeting\n', hints: ['console.log() works the same as in the browser'], expectedOutput: 'Hello from Node.js!', checkStrategy: 'strict', checkValue: 'Hello from Node.js!' },
    challenge: { description: 'Print your name and the current year on two separate lines.', starterCode: '// Print two lines\n', hints: ['Use two console.log() calls', 'new Date().getFullYear() gives the current year'], solution: 'console.log("Kibria");\nconsole.log(new Date().getFullYear());', checkStrategy: 'any', checkValue: '' },
    summary: { content: 'Node.js runs JavaScript on the server. It is asynchronous and non-blocking, meaning it can handle many requests without waiting. It uses an event loop instead of threads.' },
  },

  lesson_getstarted: {
    intro: { heading: 'What You\'ll Learn', content: 'How to create a basic HTTP server with Node.js and respond to browser requests. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Run this HTTP server and see "Hello World!" in the output', starterCode: 'const http = require(\'http\');\n\nhttp.createServer(function(req, res) {\n  res.write(\'Hello World!\');\n  res.end();\n}).listen(8080);\n\nconsole.log(\'Server running\');', hints: ['The server emits a console.log — that\'s the output we check', 'res.write() sets the response body'], expectedOutput: 'Server running', checkStrategy: 'strict', checkValue: 'Server running' },
    challenge: { description: 'Create an HTTP server that logs "My server is alive" when started.', starterCode: 'const http = require(\'http\');\n\n// Create and start the server\n', hints: ['Use http.createServer()', '.listen(8080) starts it', 'Use console.log() after .listen()'], solution: 'const http = require(\'http\');\nhttp.createServer((req,res)=>{ res.end(); }).listen(8080);\nconsole.log(\'My server is alive\');', checkStrategy: 'strict', checkValue: 'My server is alive' },
    summary: { content: 'require(\'http\') loads Node\'s built-in HTTP module. createServer() defines what to do per request. .listen(port) starts the server. req = incoming request, res = outgoing response.' },
  },

  lesson_modules: {
    intro: { heading: 'What You\'ll Learn', content: 'What modules are, how to load built-in modules with require(), and how to create your own. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Load the built-in "os" module and print the platform name', starterCode: 'const os = require(\'os\');\n\nconsole.log(os.platform());\n', hints: ['os.platform() returns e.g. "linux" or "win32"'], expectedOutput: '', checkStrategy: 'any', checkValue: '' },
    challenge: { description: 'Use the built-in "path" module to print the file extension of "index.html".', starterCode: 'const path = require(\'path\');\n\n// Print the extension of "index.html"\n', hints: ['path.extname() returns the extension', 'path.extname("index.html") returns ".html"'], solution: 'const path = require(\'path\');\nconsole.log(path.extname(\'index.html\'));', checkStrategy: 'strict', checkValue: '.html' },
    summary: { content: 'Modules are reusable code files. Node has built-in modules (http, fs, path, os) you load with require(). You can also create your own by assigning to module.exports.' },
  },

  lesson_http: {
    intro: { heading: 'What You\'ll Learn', content: 'How Node\'s HTTP module works, how to read the request URL, and how to send different responses. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Create a server that responds with your name', starterCode: 'const http = require(\'http\');\n\nhttp.createServer(function(req, res) {\n  res.write(\'My name is Node\');\n  res.end();\n}).listen(8080);\nconsole.log(\'ready\');', hints: ['Change the res.write() text', 'The console.log is what we check'], expectedOutput: 'ready', checkStrategy: 'strict', checkValue: 'ready' },
    challenge: { description: 'Make a server that logs "HTTP server started on 8080".', starterCode: 'const http = require(\'http\');\n// Create server and log the message\n', hints: ['Use console.log after .listen()'], solution: 'const http = require(\'http\');\nhttp.createServer((req,res)=>res.end()).listen(8080);\nconsole.log(\'HTTP server started on 8080\');', checkStrategy: 'strict', checkValue: 'HTTP server started on 8080' },
    summary: { content: 'The HTTP module lets you create servers and clients. Use res.writeHead() to set status codes and headers. req.url gives you the request path so you can route responses.' },
  },

  lesson_npm: {
    intro: { heading: 'What You\'ll Learn', content: 'What NPM is, how to install packages, and how to use a third-party module in code. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Use the built-in string method to convert text to uppercase (no package needed)', starterCode: 'const text = "hello from node";\nconsole.log(text.toUpperCase());\n', hints: ['String.toUpperCase() does the job without any npm package'], expectedOutput: 'HELLO FROM NODE', checkStrategy: 'strict', checkValue: 'HELLO FROM NODE' },
    challenge: { description: 'Print the version of Node.js currently running.', starterCode: '// Print the Node.js version\n', hints: ['process.version holds the current Node version', 'Use console.log(process.version)'], solution: 'console.log(process.version);', checkStrategy: 'any', checkValue: '' },
    summary: { content: 'NPM is Node\'s package manager. "npm install <name>" downloads a package into node_modules. package.json tracks your dependencies. require() loads installed packages just like built-ins.' },
  },

  lesson_uploadfiles: {
    intro: { heading: 'What You\'ll Learn', content: 'How to handle multipart file uploads in Node.js using the Formidable package. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Print the keys of a simulated form object', starterCode: 'const form = { username: "hero", file: "avatar.png" };\nObject.keys(form).forEach(k => console.log(k));\n', hints: ['Object.keys() returns an array of property names'], expectedOutput: 'username\nfile', checkStrategy: 'strict', checkValue: 'username\nfile' },
    challenge: { description: 'Given a filename "photo.jpg", print just the file extension.', starterCode: 'const filename = "photo.jpg";\n// Print the extension (e.g. ".jpg")\n', hints: ['filename.split(".") gives you the parts', 'Or use require("path").extname()'], solution: 'const path = require("path");\nconsole.log(path.extname("photo.jpg"));', checkStrategy: 'strict', checkValue: '.jpg' },
    summary: { content: 'File uploads use multipart/form-data encoding. The Formidable package parses this format and gives you access to uploaded files via form.parse(). Always validate file types before saving.' },
  },

  lesson_email: {
    intro: { heading: 'What You\'ll Learn', content: 'How to send emails from a Node.js app using the Nodemailer package. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Build a mail options object and print the recipient', starterCode: 'const mailOptions = {\n  from: "sender@example.com",\n  to: "recipient@example.com",\n  subject: "Hello",\n  text: "This is a test"\n};\nconsole.log(mailOptions.to);\n', hints: ['mailOptions is just a plain JS object', 'Access properties with dot notation'], expectedOutput: 'recipient@example.com', checkStrategy: 'strict', checkValue: 'recipient@example.com' },
    challenge: { description: 'Create a mail options object and print its subject line.', starterCode: 'const mailOptions = {\n  from: "a@a.com",\n  to: "b@b.com",\n  subject: "Quest Complete",\n  text: "You won!"\n};\n// Print the subject\n', hints: ['mailOptions.subject'], solution: 'const mailOptions = { from:"a@a.com", to:"b@b.com", subject:"Quest Complete", text:"You won!" };\nconsole.log(mailOptions.subject);', checkStrategy: 'strict', checkValue: 'Quest Complete' },
    summary: { content: 'Nodemailer is the standard Node.js email library. You create a transporter with your SMTP credentials, then call transporter.sendMail(options, callback). Never hardcode real credentials — use environment variables.' },
  },

  lesson_mongo_intro: {
    intro: { heading: 'What You\'ll Learn', content: 'What MongoDB is, how it differs from SQL, and how to install the Node.js MongoDB driver. Estimated time: 5 minutes.' },
    tryit: { instruction: 'Print a MongoDB-style document object', starterCode: 'const doc = { name: "Alice", age: 25, city: "Dhaka" };\nconsole.log(doc.name);\n', hints: ['MongoDB documents are just JavaScript objects'], expectedOutput: 'Alice', checkStrategy: 'strict', checkValue: 'Alice' },
    challenge: { description: 'Create a MongoDB-style document for a user and print their city.', starterCode: 'const user = {\n  name: "Bob",\n  age: 30,\n  city: "Chittagong"\n};\n// Print the city\n', hints: ['user.city'], solution: 'const user = { name:"Bob", age:30, city:"Chittagong" };\nconsole.log(user.city);', checkStrategy: 'strict', checkValue: 'Chittagong' },
    summary: { content: 'MongoDB stores data as JSON-like documents in collections (like tables). There is no fixed schema — each document can have different fields. The Node.js driver lets you query and update from your server code.' },
  },

  // ── Express (all 9 chapters missing tryit/challenge) ─────────────────────────
  lesson_express_intro: {
    intro: { heading: 'What You\'ll Learn', content: 'What Express.js is and why it is used. How it sits on top of Node\'s http module. Estimated time: 5 minutes.' },
    tryit: { instruction: 'Simulate an Express-style route handler and print the response', starterCode: '// Simulate a simple Express handler\nconst req = { url: "/hello", method: "GET" };\nconst res = { send: (msg) => console.log(msg) };\n\nfunction handler(req, res) {\n  res.send("Hello from Express!");\n}\n\nhandler(req, res);\n', hints: ['res.send() is Express\'s response method', 'Call the handler function at the bottom'], expectedOutput: 'Hello from Express!', checkStrategy: 'strict', checkValue: 'Hello from Express!' },
    challenge: { description: 'Write a handler function that calls res.send() with "Express is running".', starterCode: 'const res = { send: (msg) => console.log(msg) };\n\nfunction myHandler(res) {\n  // call res.send with "Express is running"\n}\n\nmyHandler(res);\n', hints: ['res.send("Express is running")'], solution: 'const res = { send: (msg) => console.log(msg) };\nfunction myHandler(res) { res.send("Express is running"); }\nmyHandler(res);', checkStrategy: 'strict', checkValue: 'Express is running' },
    summary: { content: 'Express.js is a minimal web framework for Node.js. It adds routing (app.get, app.post), middleware support, and a cleaner API on top of the raw http module. It is the most popular Node.js framework.' },
  },

  lesson_express_http: {
    intro: { heading: 'What You\'ll Learn', content: 'How to handle HTTP requests in Express: routing, request/response objects, and sending different content types. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Simulate reading req.url and print a route response', starterCode: 'const req = { url: "/about", method: "GET" };\nconst res = { send: (m) => console.log(m) };\n\nif (req.url === "/about") {\n  res.send("About page");\n} else {\n  res.send("Home page");\n}\n', hints: ['The if/else checks req.url', 'Change req.url to "/" to see the other branch'], expectedOutput: 'About page', checkStrategy: 'strict', checkValue: 'About page' },
    challenge: { description: 'Print "POST request received" if req.method is "POST".', starterCode: 'const req = { url: "/submit", method: "POST" };\nconst res = { send: (m) => console.log(m) };\n\n// Check req.method and respond\n', hints: ['Use if (req.method === "POST")'], solution: 'const req = { url:"/submit", method:"POST" };\nconst res = { send:(m)=>console.log(m) };\nif (req.method === "POST") res.send("POST request received");', checkStrategy: 'strict', checkValue: 'POST request received' },
    summary: { content: 'In Express, app.get(path, handler) and app.post(path, handler) define routes. The req object has .url, .method, .params, .body. The res object has .send(), .json(), .status(), .redirect().' },
  },

  lesson_express_url: {
    intro: { heading: 'What You\'ll Learn', content: 'How to parse URL query strings and route parameters in Express. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Parse a URL query string and print a value', starterCode: 'const url = require("url");\nconst addr = "http://localhost:3000/search?q=nodejs&page=2";\nconst q = url.parse(addr, true);\nconsole.log(q.query.q);\n', hints: ['url.parse(addr, true).query gives you the query as an object'], expectedOutput: 'nodejs', checkStrategy: 'strict', checkValue: 'nodejs' },
    challenge: { description: 'From the URL "http://localhost:3000/user?name=Kibria", print the name query param.', starterCode: 'const url = require("url");\nconst addr = "http://localhost:3000/user?name=Kibria";\n// Parse and print the name\n', hints: ['url.parse(addr, true).query.name'], solution: 'const url = require("url");\nconst addr = "http://localhost:3000/user?name=Kibria";\nconsole.log(url.parse(addr, true).query.name);', checkStrategy: 'strict', checkValue: 'Kibria' },
    summary: { content: 'In Express, req.query gives you URL query parameters (?key=value). req.params gives route parameters (:id). url.parse() from Node\'s built-in url module also works for manual parsing.' },
  },

  lesson_express_modules: {
    intro: { heading: 'What You\'ll Learn', content: 'How modules work in an Express project and how to split code into separate files. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Simulate a module export and import', starterCode: '// Simulating module.exports\nconst greet = (name) => `Hello, ${name}!`;\n\n// Simulate require\nconst greeting = greet;\nconsole.log(greeting("Express"));\n', hints: ['module.exports exposes functions to other files', 'require() imports them'], expectedOutput: 'Hello, Express!', checkStrategy: 'strict', checkValue: 'Hello, Express!' },
    challenge: { description: 'Create a function add(a, b) and print add(3, 4).', starterCode: '// Define add and print the result\n', hints: ['function add(a, b) { return a + b; }', 'console.log(add(3, 4))'], solution: 'function add(a,b){return a+b;}\nconsole.log(add(3,4));', checkStrategy: 'strict', checkValue: '7' },
    summary: { content: 'Express apps are split into router files, middleware files, and model files. Use module.exports to expose functions and require() to import them. This keeps your codebase organized as it grows.' },
  },

  lesson_express_npm: {
    intro: { heading: 'What You\'ll Learn', content: 'How to use NPM packages inside an Express app, and how package.json manages dependencies. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Print the keys of a simulated package.json', starterCode: 'const pkg = {\n  name: "my-express-app",\n  version: "1.0.0",\n  dependencies: { express: "^4.18.0" }\n};\nconsole.log(Object.keys(pkg).join(", "));\n', hints: ['Object.keys() returns an array of the top-level keys'], expectedOutput: 'name, version, dependencies', checkStrategy: 'strict', checkValue: 'name, version, dependencies' },
    challenge: { description: 'Print the express version from the dependencies object above.', starterCode: 'const deps = { express: "^4.18.0", cors: "^2.8.5" };\n// Print the express version string\n', hints: ['deps.express'], solution: 'const deps = { express:"^4.18.0", cors:"^2.8.5" };\nconsole.log(deps.express);', checkStrategy: 'strict', checkValue: '^4.18.0' },
    summary: { content: 'package.json is your project\'s manifest. It lists dependencies (needed in production) and devDependencies (only for development). "npm install" reads it and installs everything. "npm install --save <pkg>" adds a new entry.' },
  },

  lesson_express_fs: {
    intro: { heading: 'What You\'ll Learn', content: 'How to use Node\'s fs module inside an Express app to read and write files. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Simulate reading a file and printing its content', starterCode: '// Simulate fs.readFile result\nconst fileContent = "Hello from file!";\nconsole.log(fileContent.toString());\n', hints: ['fs.readFile gives you a Buffer — call .toString() to get text'], expectedOutput: 'Hello from file!', checkStrategy: 'strict', checkValue: 'Hello from file!' },
    challenge: { description: 'Simulate appending to a file by joining two strings and printing the result.', starterCode: 'const existing = "Line 1\\n";\nconst newLine = "Line 2\\n";\n// Print them joined together\n', hints: ['Use existing + newLine or template literals'], solution: 'const existing = "Line 1\\n";\nconst newLine = "Line 2\\n";\nconsole.log(existing + newLine);', checkStrategy: 'includes', checkValue: 'Line 1' },
    summary: { content: 'The fs module lets Express apps read configs, serve static files, and write logs. Always use async versions (fs.readFile, not fs.readFileSync) inside Express routes to avoid blocking the event loop.' },
  },

  lesson_express_upload: {
    intro: { heading: 'What You\'ll Learn', content: 'How to handle file uploads in Express using middleware like Multer or Formidable. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Simulate a file upload object and print the filename', starterCode: 'const uploadedFile = {\n  name: "profile.png",\n  size: 24000,\n  type: "image/png"\n};\nconsole.log(uploadedFile.name);\n', hints: ['Access uploadedFile.name'], expectedOutput: 'profile.png', checkStrategy: 'strict', checkValue: 'profile.png' },
    challenge: { description: 'Print "File accepted" if the file type starts with "image/", otherwise "File rejected".', starterCode: 'const file = { name: "photo.jpg", type: "image/jpeg" };\n// Print "File accepted" or "File rejected"\n', hints: ['file.type.startsWith("image/")'], solution: 'const file = { name:"photo.jpg", type:"image/jpeg" };\nconsole.log(file.type.startsWith("image/") ? "File accepted" : "File rejected");', checkStrategy: 'strict', checkValue: 'File accepted' },
    summary: { content: 'File uploads in Express require a multipart parser. Multer is the most popular choice. Always validate file type and size, set a destination folder, and never trust the client-provided filename.' },
  },

  lesson_express_events: {
    intro: { heading: 'What You\'ll Learn', content: 'How Node\'s EventEmitter works and how you can use custom events in an Express app. Estimated time: 10 minutes.' },
    tryit: { instruction: 'Create an EventEmitter, listen for an event, and emit it', starterCode: 'const EventEmitter = require("events");\nconst emitter = new EventEmitter();\n\nemitter.on("greet", (name) => {\n  console.log("Hello, " + name + "!");\n});\n\nemitter.emit("greet", "World");\n', hints: ['.on(event, fn) registers a listener', '.emit(event, ...args) fires it'], expectedOutput: 'Hello, World!', checkStrategy: 'strict', checkValue: 'Hello, World!' },
    challenge: { description: 'Create an event called "done" that prints "Task complete" when emitted.', starterCode: 'const EventEmitter = require("events");\nconst emitter = new EventEmitter();\n\n// Register "done" event and emit it\n', hints: ['emitter.on("done", fn)', 'emitter.emit("done")'], solution: 'const EventEmitter = require("events");\nconst em = new EventEmitter();\nem.on("done", () => console.log("Task complete"));\nem.emit("done");', checkStrategy: 'strict', checkValue: 'Task complete' },
    summary: { content: 'EventEmitter is the backbone of Node.js. .on() registers a listener. .emit() fires it. .once() fires only once. .off() removes a listener. In Express, request and response objects are event emitters.' },
  },

  lesson_express_email: {
    intro: { heading: 'What You\'ll Learn', content: 'How to send emails from an Express app using Nodemailer, and how to keep credentials secure with environment variables. Estimated time: 8 minutes.' },
    tryit: { instruction: 'Build and log a mail options object', starterCode: 'const mail = {\n  from: "app@mernquest.com",\n  to: "user@example.com",\n  subject: "Welcome!",\n  text: "Thanks for joining MERN Quest."\n};\nconsole.log(mail.subject);\n', hints: ['mail.subject gives you the subject line'], expectedOutput: 'Welcome!', checkStrategy: 'strict', checkValue: 'Welcome!' },
    challenge: { description: 'Print the recipient from a mail options object where to is "hero@quest.com".', starterCode: 'const mail = { from:"app@app.com", to:"hero@quest.com", subject:"Hi", text:"Hello" };\n// Print the recipient\n', hints: ['mail.to'], solution: 'const mail = { from:"app@app.com", to:"hero@quest.com", subject:"Hi", text:"Hello" };\nconsole.log(mail.to);', checkStrategy: 'strict', checkValue: 'hero@quest.com' },
    summary: { content: 'Nodemailer needs a transporter (SMTP config) and a mail options object. Store credentials in .env, not in code. Use OAuth2 or app passwords for Gmail. Always handle the sendMail callback error.' },
  },
};

// ─── Generic generator for chapters without specific overrides ────────────────
function makeTryit(ch) {
  const code = (ch.sections || []).find(s => s.type === 'code');
  if (!code || !code.code) return null;
  // Only generate if code is actually runnable in vm (no shell commands)
  if (/^[A-Z]:\\|npm install|npx |<|>/.test(code.code.trim())) return null;
  return {
    type: 'tryit',
    instruction: 'Run the code example from this lesson',
    starterCode: code.code,
    hints: ['Re-read the explanation above', 'Look at the code comments for clues'],
    expectedOutput: '',
    checkStrategy: 'any',
    checkValue: '',
  };
}

function makeChallenge(ch) {
  const code = (ch.sections || []).find(s => s.type === 'code');
  const desc = ch.title ? `Apply what you learned in "${ch.title}" — write the key pattern from memory.` : 'Write the key code pattern from this lesson from memory.';
  return {
    type: 'challenge',
    title: 'LESSON CHALLENGE',
    description: desc,
    starterCode: '// Start typing here...\n',
    hints: [
      'Look back at the first code example in this lesson',
      code ? `Key idea: ${code.code.split('\n')[0]}` : 'Review the lesson content',
    ],
    solution: code ? code.code : '',
    checkStrategy: 'any',
    checkValue: '',
    xpBonus: 20,
  };
}

function makeIntro(ch) {
  return {
    type: 'read',
    heading: 'What You\'ll Learn',
    content: `In this chapter: "${ch.title}". You will understand the core concepts, see working code examples, and practice with hands-on exercises. Estimated time: 10 minutes.`,
  };
}

function makeSummary(ch) {
  const readSections = (ch.sections || []).filter(s => s.type === 'read' && s.heading && s.heading !== 'What You\'ll Learn');
  const topics = readSections.slice(0, 3).map(s => s.heading).filter(Boolean);
  return {
    type: 'note',
    content: `Chapter Summary — ${ch.title}:\n${topics.length ? topics.map(t => '• ' + t).join('\n') : '• Key concepts covered above.'}\n\nKeep going — next chapter continues the quest!`,
  };
}

// ─── Process all files ────────────────────────────────────────────────────────
const DATA_DIR = path.join(__dirname, '../data');
const FILES = ['lessons.json', 'express-lessons.json', 'mongodb-lessons.json', 'react-lessons.json'];
const SKIP_PREFIXES = ['lesson_bonus_']; // hardware chapters — skip

let totalModified = 0;

FILES.forEach(file => {
  const filePath = path.join(DATA_DIR, file);
  const raw = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(raw);
  const chapters = Array.isArray(data) ? data : Object.values(data).flat();

  let modified = 0;

  chapters.forEach(ch => {
    if (SKIP_PREFIXES.some(p => ch.id && ch.id.startsWith(p))) return;

    const override = OVERRIDES[ch.id];
    const sections = ch.sections || [];
    const hasTryit = sections.some(s => s.type === 'tryit');
    const hasChallenge = sections.some(s => s.type === 'challenge');
    const hasIntro = sections.some(s => s.type === 'read' && s.heading === 'What You\'ll Learn');
    const hasSummary = sections.some(s => s.type === 'note' && s.content && s.content.includes('Chapter Summary'));

    let changed = false;

    // Add intro as first section
    if (!hasIntro) {
      const intro = override?.intro ? { type: 'read', ...override.intro } : makeIntro(ch);
      sections.unshift(intro);
      changed = true;
    }

    // Add tryit before last section
    if (!hasTryit) {
      const tryit = override?.tryit ? { type: 'tryit', ...override.tryit } : makeTryit(ch);
      if (tryit) {
        const insertAt = Math.max(sections.length - 1, 1);
        sections.splice(insertAt, 0, tryit);
        changed = true;
      }
    }

    // Add challenge before last section
    if (!hasChallenge) {
      const challengeData = override?.challenge;
      const challenge = challengeData ? { type: 'challenge', title: 'LESSON CHALLENGE', ...challengeData } : makeChallenge(ch);
      const insertAt = Math.max(sections.length - 1, 1);
      sections.splice(insertAt, 0, challenge);
      changed = true;
    }

    // Add summary as last section
    if (!hasSummary) {
      const summaryData = override?.summary;
      const summary = summaryData ? { type: 'note', ...summaryData } : makeSummary(ch);
      sections.push(summary);
      changed = true;
    }

    if (changed) {
      ch.sections = sections;
      modified++;
    }
  });

  fs.writeFileSync(filePath, JSON.stringify(chapters, null, 2));
  console.log(`✓ ${file} — ${modified} chapters updated`);
  totalModified += modified;
});

console.log(`\nDone. ${totalModified} chapters updated across all modules.`);
