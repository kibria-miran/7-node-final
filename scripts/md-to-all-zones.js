#!/usr/bin/env node
// Converts mern-quest-content zone MD files into all 4 data JSON files.
// Matches by order number. Preserves id, chapter, xpReward, tryit, challenge.

const fs = require('fs');
const path = require('path');

const BASE = path.join(__dirname, '..');
const CONTENT = path.join(BASE, 'mern-quest-content');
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
    const isAscii = /[│┌┐└┘├┤┬┴┼─═╔╗╚╝║▶►◄←→↑↓①②③④⑤⑥⑦⑧⑨]/.test(text);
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
    codeLines = [];
    codeLang = '';
    currentHeading = '';
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (i === 0 && /^# /.test(line)) continue; // skip title

    if (!inCode && line.startsWith('```')) {
      flushContent();
      inCode = true;
      codeLang = line.slice(3).trim();
      continue;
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

  return sections.filter(s =>
    s.type === 'code' ? s.code.trim() : s.content?.trim()
  );
}

const ZONES = [
  { dir: 'zone1-node',    dataFile: 'lessons.json' },
  { dir: 'zone2-express', dataFile: 'express-lessons.json' },
  { dir: 'zone3-mongodb', dataFile: 'mongodb-lessons.json' },
  { dir: 'zone4-react',   dataFile: 'react-lessons.json' },
];

for (const { dir, dataFile } of ZONES) {
  const mdDir = path.join(CONTENT, dir);
  const jsonPath = path.join(DATA, dataFile);

  const existing = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  const byOrder = {};
  existing.forEach(l => { byOrder[l.order] = l; });

  // Get sorted MD files
  const mdFiles = fs.readdirSync(mdDir)
    .filter(f => f.endsWith('.md'))
    .sort();

  let updatedCount = 0;

  for (const mdFile of mdFiles) {
    const order = parseInt(mdFile.split('-')[0], 10);
    const base = byOrder[order];
    if (!base) { console.warn(`  [${dir}] No lesson for order ${order} (${mdFile})`); continue; }

    const mdText = fs.readFileSync(path.join(mdDir, mdFile), 'utf-8');
    const newSections = parseMd(mdText);
    const exercises = base.sections.filter(s => s.type === 'tryit' || s.type === 'challenge');

    byOrder[order] = { ...base, sections: [...newSections, ...exercises] };
    updatedCount++;
  }

  const result = Object.values(byOrder).sort((a, b) => a.order - b.order);
  fs.writeFileSync(jsonPath, JSON.stringify(result, null, 2), 'utf-8');
  console.log(`✓ ${dataFile}: ${updatedCount}/${existing.length} lessons updated from ${dir}`);
}

console.log('\nDone.');
