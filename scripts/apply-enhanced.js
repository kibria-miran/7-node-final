// Updates only the lessons that have enhanced MD files in mern-quest-enhanced.
// Preserves all other lessons unchanged.

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');
const ENHANCED = path.join(BASE, 'mern-quest-enhanced', 'mern-quest-enhanced');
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
    const isAscii = /[│┌┐└┘├┤┬┴┼─═╔╗╚╝║▶►◄←→↑↓①②③④⑤⑥⑦⑧⑨▼]/.test(text);
    sections.push(isAscii
      ? { type: 'diagram', caption: currentHeading || '', content: text }
      : { type: 'read', heading: currentHeading, content: text }
    );
    currentHeading = '';
    currentContent = [];
  }

  function flushCode() {
    if (!codeLines.length) return;
    sections.push({ type: 'code', language: codeLang || 'js', caption: currentHeading || '', code: codeLines.join('\n') });
    codeLines = []; codeLang = ''; currentHeading = '';
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    // Skip title and zone label lines
    if (i === 0 && /^# /.test(line)) continue;
    if (i <= 3 && /^### 🗺️/.test(line)) continue;

    if (!inCode && line.startsWith('```')) {
      flushContent(); inCode = true; codeLang = line.slice(3).trim(); continue;
    }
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

// Map each enhanced file to its data file and order
const ENHANCED_MAP = [
  { file: 'zone1-node/01-nodejs-introduction.md', dataFile: 'lessons.json',          order: 1 },
  { file: 'zone1-node/02-nodejs-get-started.md',  dataFile: 'lessons.json',          order: 2 },
  { file: 'zone1-node/03-nodejs-modules.md',       dataFile: 'lessons.json',          order: 3 },
  { file: 'zone2-express/01-expressjs-introduction.md', dataFile: 'express-lessons.json', order: 1 },
  { file: 'zone3-mongodb/01-mongodb-get-started.md',    dataFile: 'mongodb-lessons.json', order: 1 },
  { file: 'zone4-react/01-react-introduction.md',  dataFile: 'react-lessons.json',   order: 1 },
  { file: 'zone4-react/15-usestate.md',            dataFile: 'react-lessons.json',   order: 15 },
];

// Group by dataFile
const byDataFile = {};
for (const entry of ENHANCED_MAP) {
  if (!byDataFile[entry.dataFile]) byDataFile[entry.dataFile] = [];
  byDataFile[entry.dataFile].push(entry);
}

for (const [dataFile, entries] of Object.entries(byDataFile)) {
  const jsonPath = path.join(DATA, dataFile);
  const lessons = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

  for (const { file, order } of entries) {
    const mdPath = path.join(ENHANCED, file);
    if (!fs.existsSync(mdPath)) { console.warn('Missing:', file); continue; }

    const lessonIdx = lessons.findIndex(l => l.order === order);
    if (lessonIdx === -1) { console.warn(`No lesson order ${order} in ${dataFile}`); continue; }

    const base = lessons[lessonIdx];
    const newSections = parseMd(fs.readFileSync(mdPath, 'utf-8'));
    const exercises = base.sections.filter(s => s.type === 'tryit' || s.type === 'challenge');

    lessons[lessonIdx] = { ...base, sections: [...newSections, ...exercises] };
    console.log(`✓ ${dataFile} order ${order}: ${base.title} (${newSections.length} sections + ${exercises.length} exercises)`);
  }

  fs.writeFileSync(jsonPath, JSON.stringify(lessons, null, 2), 'utf-8');
}

console.log('\nDone.');
