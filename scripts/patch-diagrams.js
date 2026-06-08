#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const PHP_NODE_DIAGRAM = {
  type: 'diagram',
  caption: 'PHP/ASP vs Node.js — How They Handle Requests',
  content: `PHP or ASP  (Blocking — one task at a time)
─────────────────────────────────────────────────────
  Browser → Request 1 → [READ FILE ████████] → Response
  Browser → Request 2 →         [waiting...]
  Browser → Request 3 →                  [waiting...]

  Each request blocks the thread until the file is ready.
  More requests = more threads = more memory.


Node.js  (Non-Blocking — async event loop)
─────────────────────────────────────────────────────
  Browser → Request 1 → [start read]─────────────→ Response 1
  Browser → Request 2 →   [start read]──────────→ Response 2
  Browser → Request 3 →     [start read]────────→ Response 3

  Node starts all reads immediately and moves on.
  When a file is ready, a callback fires the response.
  ONE thread handles ALL requests — no waiting, no blocking.`,
  note: 'This is why Node.js is fast and memory-efficient for I/O-heavy apps like web servers and APIs.',
};

const RASPI_NOTE = {
  type: 'note',
  content: '📌 Circuit diagrams for this section are available at:\nhttps://www.raspberrypi.org/documentation/\n\nThe wiring layouts reference the GPIO pins on a Raspberry Pi 3 and standard breadboard connections.',
};

// ── Patch lessons.json ────────────────────────────────────────────────────────
const lessonsPath = path.join(__dirname, '../data/lessons.json');
const lessons = JSON.parse(fs.readFileSync(lessonsPath, 'utf8'));
const arr = Array.isArray(lessons) ? lessons : Object.values(lessons).flat();

arr.forEach(ch => {
  if (ch.id === 'lesson_intro') {
    // Find the "Why Node.js?" read section and split it around the diagram references
    ch.sections = ch.sections.map(s => {
      if (s.type !== 'read' || !s.content) return s;
      if (!s.content.includes('Here is how PHP')) return s;

      // Split content: before the PHP line, the diagram goes in the middle, then the rest
      const parts = s.content.split(/Here is how PHP[^:]*:/i);
      const before = parts[0].trim();
      const after = (parts[1] || '').replace(/Here is how Node\.js[^:]*:/i, '').trim();

      // Return the read section with cleaned content, diagram inserted after via separate section
      s.content = before + (after ? '\n\n' + after : '');
      return s;
    });

    // Insert diagram right after the "Why Node.js?" read section
    const introIdx = ch.sections.findIndex(s => s.type === 'read' && s.content && s.content.includes('eliminates the waiting'));
    const insertAt = introIdx >= 0 ? introIdx + 1 : 1;
    // Avoid duplicates
    if (!ch.sections.some(s => s.type === 'diagram')) {
      ch.sections.splice(insertAt, 0, PHP_NODE_DIAGRAM);
    }
  }

  // Raspberry Pi chapters — replace dangling "illustration below" text
  if (ch.id && ch.id.startsWith('lesson_bonus_raspberrypi')) {
    ch.sections = ch.sections.map(s => {
      if (s.type !== 'read' || !s.content) return s;
      if (s.content.match(/illustration|diagram|figure/i) && !s.content.includes('raspberrypi.org')) {
        // Remove dangling "In the illustration below we hav..." sentences
        s.content = s.content
          .replace(/In the illustration below[^.]*\./gi, '')
          .replace(/This is an illustration[^.]*\./gi, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
      }
      return s;
    });

    // Add circuit diagram note to sections that reference building a circuit
    ch.sections = ch.sections.flatMap(s => {
      if (s.type === 'read' && s.heading === 'Building the Circuit' && !ch.sections.some(x => x.type === 'note' && x.content && x.content.includes('raspberrypi.org'))) {
        return [s, RASPI_NOTE];
      }
      return [s];
    });
  }
});

fs.writeFileSync(lessonsPath, JSON.stringify(arr, null, 2));
console.log('✓ Diagrams patched in lessons.json');
