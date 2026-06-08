#!/usr/bin/env node
/**
 * Converts files/*.md into data/lessons.json entries.
 * Merges with existing lessons — matches by order (file number).
 * Preserves existing lesson id, chapter, xpReward, tryit, challenge sections.
 */

const fs = require('fs');
const path = require('path');

const FILES_DIR = path.join(__dirname, '../files');
const DATA_FILE = path.join(__dirname, '../data/lessons.json');

// Map MD file number → existing lesson id/chapter from current lessons.json
const existing = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

// Build a map: order → existing lesson metadata
const byOrder = {};
existing.forEach(l => { byOrder[l.order] = l; });

function parseMd(mdText) {
  const sections = [];
  // Split on --- dividers and ## headings
  const lines = mdText.split('\n');
  let currentHeading = '';
  let currentContent = [];
  let inCode = false;
  let codeLang = '';
  let codeLines = [];

  function flushContent() {
    const text = currentContent.join('\n').trim();
    if (!text) return;
    // Detect if it's a diagram (ASCII art — contains box-drawing chars or lots of spaces)
    const isAsciiArt = /[│┌┐└┘├┤┬┴┼─═╔╗╚╝║▶►◄←→↑↓①②③④⑤]/.test(text) ||
                       /^\s{4,}/.test(text.split('\n')[0]);
    if (isAsciiArt || (currentHeading === '' && text.includes('\n') && /^\s/.test(text))) {
      sections.push({ type: 'diagram', caption: currentHeading || '', content: text });
    } else {
      sections.push({ type: 'read', heading: currentHeading, content: text });
    }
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

    // Skip the title line (# 01 — ...)
    if (i === 0 && /^# \d+/.test(line)) continue;

    if (!inCode && line.startsWith('```')) {
      flushContent();
      inCode = true;
      codeLang = line.slice(3).trim();
      continue;
    }

    if (inCode && line.startsWith('```')) {
      flushCode();
      inCode = false;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    // Section divider
    if (line.trim() === '---') {
      flushContent();
      continue;
    }

    // Heading
    if (line.startsWith('## ')) {
      flushContent();
      currentHeading = line.slice(3).trim();
      continue;
    }

    // Sub-heading (###) — treat as bold text in content
    if (line.startsWith('### ')) {
      currentContent.push('**' + line.slice(4).trim() + '**');
      continue;
    }

    currentContent.push(line);
  }

  flushContent();
  if (inCode) flushCode();

  // Remove trailing empty read sections
  return sections.filter(s => {
    if (s.type === 'read') return s.content.trim().length > 0;
    if (s.type === 'code') return s.code.trim().length > 0;
    return true;
  });
}

// MD file → lesson order mapping
const MD_FILES = [
  { file: '01-nodejs-introduction.md',  order: 1  },
  { file: '02-nodejs-get-started.md',   order: 2  },
  { file: '03-nodejs-modules.md',       order: 3  },
  { file: '04-nodejs-http-module.md',   order: 4  },
  { file: '05-nodejs-url-module.md',    order: 5  },
  { file: '06-nodejs-npm.md',           order: 6  },
  { file: '07-nodejs-events.md',        order: 7  },
  { file: '08-nodejs-file-system.md',   order: 8  },
  { file: '09-nodejs-upload-files.md',  order: 9  },
  { file: '10-nodejs-send-email.md',    order: 10 },
];

const updated = [];

for (const { file, order } of MD_FILES) {
  const mdPath = path.join(FILES_DIR, file);
  if (!fs.existsSync(mdPath)) { console.warn('Missing:', file); continue; }

  const mdText = fs.readFileSync(mdPath, 'utf-8');
  const newSections = parseMd(mdText);

  const base = byOrder[order];
  if (!base) { console.warn('No existing lesson for order', order); continue; }

  // Keep existing tryit/challenge sections (they have exercises)
  const exercises = base.sections.filter(s => s.type === 'tryit' || s.type === 'challenge');

  // Build merged lesson: md content sections + exercises at end
  const merged = {
    ...base,
    sections: [...newSections, ...exercises],
  };

  updated.push(merged);
  console.log(`✓ Updated lesson ${order}: ${base.title} (${newSections.length} content + ${exercises.length} exercise sections)`);
}

// Keep lessons not covered by MD files unchanged
for (const lesson of existing) {
  if (!updated.find(u => u.id === lesson.id)) {
    updated.push(lesson);
  }
}

// Sort by order
updated.sort((a, b) => a.order - b.order);

fs.writeFileSync(DATA_FILE, JSON.stringify(updated, null, 2), 'utf-8');
console.log(`\nDone. ${updated.length} total lessons written to data/lessons.json`);
