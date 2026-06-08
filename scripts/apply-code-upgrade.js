// Inserts new lessons from files-code-upgrade into the appropriate data JSON files.
// Shifts orders of subsequent lessons to make room.

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');
const UPGRADE = path.join(BASE, 'files-code-upgrade');
const DATA = path.join(BASE, 'data');

function parseMd(mdText) {
  const sections = [];
  const lines = mdText.split('\n');
  let currentHeading = '';
  let currentContent = [];
  let inCode = false;
  let codeLang = '';
  let codeLines = [];

  function flushContent() {
    const text = currentContent.join('\n').trim();
    if (!text) { currentHeading = ''; currentContent = []; return; }
    const isAscii = /[│┌┐└┘├┤┬┴┼─═╔╗╚╝║▶►◄←→↑↓▼▲]/.test(text);
    sections.push(isAscii
      ? { type: 'diagram', caption: currentHeading || '', content: text }
      : { type: 'read', heading: currentHeading, content: text }
    );
    currentHeading = ''; currentContent = [];
  }

  function flushCode() {
    if (!codeLines.length) return;
    sections.push({ type: 'code', language: codeLang || 'js', caption: currentHeading || '', code: codeLines.join('\n') });
    codeLines = []; codeLang = ''; currentHeading = '';
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && /^# /.test(line)) continue;
    if (!inCode && line.startsWith('```')) { flushContent(); inCode = true; codeLang = line.slice(3).trim(); continue; }
    if (inCode && line.startsWith('```')) { flushCode(); inCode = false; continue; }
    if (inCode) { codeLines.push(line); continue; }
    if (line.trim() === '---') { flushContent(); continue; }
    if (line.startsWith('## ')) { flushContent(); currentHeading = line.slice(3).trim(); continue; }
    if (line.startsWith('### ')) { currentContent.push('**' + line.slice(4).trim() + '**'); continue; }
    currentContent.push(line);
  }
  flushContent();
  if (inCode) flushCode();
  return sections.filter(s => s.type === 'code' ? s.code.trim() : s.content?.trim());
}

// New lessons to insert: insertAfter = insert after this order number (null = append)
const NEW_LESSONS = [
  {
    file: '06-express-middleware.md',
    dataFile: 'express-lessons.json',
    insertAfter: 6,
    id: 'lesson_express_middleware',
    title: 'Express Middleware',
    chapter: 'Zone 2: Express.js',
    xpReward: 50,
  },
  {
    file: '06-environment-variables-dotenv.md',
    dataFile: 'express-lessons.json',
    insertAfter: 6.5, // after middleware
    id: 'lesson_express_dotenv',
    title: 'Environment Variables & dotenv',
    chapter: 'Zone 2: Express.js',
    xpReward: 40,
  },
  {
    file: '10-http-status-codes-errors.md',
    dataFile: 'mongodb-lessons.json',
    insertAfter: 10,
    id: 'lesson_mongo_http_errors',
    title: 'HTTP Status Codes & Error Handling',
    chapter: 'Zone 3: MongoDB',
    xpReward: 50,
  },
  {
    file: '11-cors-cross-origin.md',
    dataFile: 'mongodb-lessons.json',
    insertAfter: 11,
    id: 'lesson_mongo_cors',
    title: 'CORS (Cross-Origin Resource Sharing)',
    chapter: 'Zone 3: MongoDB',
    xpReward: 40,
  },
  {
    file: '11-jwt-authentication-complete.md',
    dataFile: 'mongodb-lessons.json',
    insertAfter: 11.5,
    id: 'lesson_mongo_jwt',
    title: 'JWT Authentication',
    chapter: 'Zone 3: MongoDB',
    xpReward: 80,
  },
  {
    file: '12-connect-node-mongodb.md',
    dataFile: 'mongodb-lessons.json',
    insertAfter: 12,
    id: 'lesson_mongo_connect_node',
    title: 'Connecting Node.js to MongoDB',
    chapter: 'Zone 3: MongoDB',
    xpReward: 60,
  },
  {
    file: '21-full-stack-integration-crud.md',
    dataFile: 'react-lessons.json',
    insertAfter: 21,
    id: 'lesson_react_fullstack_crud',
    title: 'Full Stack CRUD Integration',
    chapter: 'Zone 4: React',
    xpReward: 120,
  },
];

// Group by dataFile
const byDataFile = {};
for (const entry of NEW_LESSONS) {
  if (!byDataFile[entry.dataFile]) byDataFile[entry.dataFile] = [];
  byDataFile[entry.dataFile].push(entry);
}

for (const [dataFile, entries] of Object.entries(byDataFile)) {
  const jsonPath = path.join(DATA, dataFile);
  let lessons = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  // Sort entries by insertAfter so we process in order
  entries.sort((a, b) => a.insertAfter - b.insertAfter);

  for (const entry of entries) {
    const mdPath = path.join(UPGRADE, entry.file);
    if (!fs.existsSync(mdPath)) { console.warn('Missing:', entry.file); continue; }

    const sections = parseMd(fs.readFileSync(mdPath, 'utf-8'));

    // Check if lesson with this id already exists (idempotent)
    if (lessons.find(l => l.id === entry.id)) {
      console.log(`⚠  Already exists, updating: ${entry.id}`);
      const idx = lessons.findIndex(l => l.id === entry.id);
      lessons[idx] = { ...lessons[idx], sections };
      continue;
    }

    // Find insert position: after the lesson with order = floor(insertAfter)
    const afterOrder = Math.floor(entry.insertAfter);
    const insertIdx = lessons.findIndex(l => l.order === afterOrder);
    const newOrder = insertIdx === -1 ? lessons.length + 1 : lessons[insertIdx].order + 1;

    // Shift all subsequent lesson orders up by 1
    lessons = lessons.map(l => l.order >= newOrder ? { ...l, order: l.order + 1 } : l);

    const newLesson = {
      id: entry.id,
      order: newOrder,
      chapter: entry.chapter,
      sourceFile: entry.file.replace('.md', '.html'),
      title: entry.title,
      xpReward: entry.xpReward,
      sections,
    };

    // Insert at correct position
    const pos = lessons.findIndex(l => l.order > newOrder);
    if (pos === -1) lessons.push(newLesson);
    else lessons.splice(pos, 0, newLesson);

    console.log(`✓ Inserted [${dataFile}] order ${newOrder}: ${entry.title} (${sections.length} sections)`);
  }

  lessons.sort((a, b) => a.order - b.order);
  fs.writeFileSync(jsonPath, JSON.stringify(lessons, null, 2), 'utf-8');
  console.log(`  → ${dataFile} now has ${lessons.length} lessons`);
}

console.log('\nDone.');
