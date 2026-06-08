const express = require('express');
const router = express.Router();
const { fork } = require('child_process');
const path = require('path');

const BLOCKED = /import\s*\(|__proto__|constructor|globalThis|Buffer|process|require|module|exports|eval|Function/;

router.post('/', (req, res) => {
  const { code } = req.body;
  if (!code || typeof code !== 'string') return res.status(400).json({ error: 'No code provided' });
  if (code.length > 5000) return res.status(400).json({ error: 'Code too long' });
  if (BLOCKED.test(code)) return res.status(400).json({ error: 'Restricted code detected' });

  const worker = fork(path.join(__dirname, '../utils/sandbox-worker.js'), [], {
    silent: true,
    timeout: 3000,
  });

  let output = '';
  let settled = false;

  const finish = (result, success) => {
    if (settled) return;
    settled = true;
    try { worker.kill(); } catch (_) {}
    res.json({ output: result, success });
  };

  worker.stdout.on('data', d => { output += d.toString(); });
  worker.stderr.on('data', d => { output += d.toString(); });

  worker.on('message', msg => {
    if (msg.type === 'done') finish(output.trim() || '(no output)', true);
    if (msg.type === 'error') finish(msg.error, false);
  });

  worker.on('error', err => finish(`Error: ${err.message}`, false));

  const timer = setTimeout(() => finish('Error: Execution timed out (3s)', false), 3000);
  worker.on('exit', () => clearTimeout(timer));

  worker.send({ code });
});

module.exports = router;
