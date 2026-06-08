const fs = require('fs/promises');

async function safeWriteJson(filePath, data) {
  const tempPath = filePath + '.tmp';
  await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  await fs.rename(tempPath, filePath);
}

async function readJson(filePath, defaultValue = []) {
  try {
    return JSON.parse(await fs.readFile(filePath, 'utf-8'));
  } catch (err) {
    if (err.code === 'ENOENT') return defaultValue;
    throw err;
  }
}

module.exports = { safeWriteJson, readJson };
