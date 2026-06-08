// Runs in a separate child process — fully isolated from the main server
const vm = require('vm');

const BLOCKED = /import\s*\(|__proto__|constructor|globalThis|Buffer|process|require|module|exports|eval|Function/;

process.on('message', ({ code }) => {
  if (BLOCKED.test(code)) {
    process.send({ type: 'error', error: 'Restricted code detected' });
    process.exit(0);
  }

  const sandbox = Object.create(null);
  sandbox.console = {
    log: (...args) => process.stdout.write(
      args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') + '\n'
    ),
    error: (...args) => process.stderr.write(
      args.map(a => String(a)).join(' ') + '\n'
    ),
  };
  // Expose read-only process info but no setTimeout/setInterval
  sandbox.process = Object.freeze({ version: process.version, platform: process.platform, arch: process.arch });

  try {
    vm.runInNewContext(code, sandbox, { timeout: 2500, microtaskMode: 'afterEvaluate' });
    process.send({ type: 'done' });
  } catch (err) {
    process.send({ type: 'error', error: `Error: ${err.message}` });
  }
  process.exit(0);
});
