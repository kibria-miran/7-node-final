const path = require('path');
const { readJson, safeWriteJson } = require('./fileHelper');

const DATA_DIR = path.join(__dirname, '../../data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');

const MODULE_FILES = {
  nodejs:  'lessons.json',
  express: 'express-lessons.json',
  mongodb: 'mongodb-lessons.json',
  react:   'react-lessons.json',
};

const MODULE_ZONES = {
  nodejs:  { zone: 'The Terminal',  zoneNum: 1, zoneEmoji: '💻' },
  express: { zone: 'The Gateway',   zoneNum: 2, zoneEmoji: '🚪' },
  mongodb: { zone: 'The Vault',     zoneNum: 3, zoneEmoji: '🗄️' },
  react:   { zone: 'The Interface', zoneNum: 4, zoneEmoji: '⚛️' },
};

let cachedChapters = null;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
let cacheTimestamp = 0;
const writeQueues = new Map();

async function runExclusive(filePath, task) {
  if (!writeQueues.has(filePath)) writeQueues.set(filePath, Promise.resolve());
  const next = writeQueues.get(filePath).then(() => task());
  writeQueues.set(filePath, next.catch(() => {}));
  return next;
}

async function getChapters(mod = 'nodejs') {
  if (!cachedChapters || (Date.now() - cacheTimestamp) > CACHE_TTL_MS) {
    const all = [];
    for (const [m, file] of Object.entries(MODULE_FILES)) {
      const chapters = await readJson(path.join(DATA_DIR, file), []);
      const zone = MODULE_ZONES[m];
      all.push(...chapters.map(ch => ({
        ...ch,
        zone: ch.zone || zone.zone,
        zoneNum: ch.zoneNum || zone.zoneNum,
        zoneEmoji: ch.zoneEmoji || zone.zoneEmoji,
        module: m,
      })));
    }
    cachedChapters = all;
    cacheTimestamp = Date.now();
  }
  if (mod === 'all') return cachedChapters;
  return cachedChapters.filter(ch => ch.module === mod);
}

async function getChapterById(id) {
  return (await getChapters('all')).find(ch => ch.id === id) || null;
}

async function loadUsers()            { return readJson(USERS_FILE, []); }
async function saveUsersRaw(users)    { return safeWriteJson(USERS_FILE, users); }
async function loadProgress()         { return readJson(PROGRESS_FILE, []); }
async function saveProgressRaw(prog)  { return safeWriteJson(PROGRESS_FILE, prog); }

async function getUserById(id) {
  return (await loadUsers()).find(u => u._id === id) || null;
}

module.exports = {
  getChapters, getChapterById,
  loadUsers, saveUsersRaw,
  loadProgress, saveProgressRaw,
  getUserById, runExclusive,
  USERS_FILE, PROGRESS_FILE,
};
