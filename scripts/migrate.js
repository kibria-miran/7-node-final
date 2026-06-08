require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Chapter = require('../server/models/Chapter');

function assignZone(lessonId, title, mod) {
  const t = (lessonId + ' ' + title).toLowerCase();

  if (mod === 'express') {
    if (t.match(/intro|get.?start|install|http|url/)) return { zone: 'The Gate',       zoneNum: 1, emoji: '🚪' };
    if (t.match(/module|require|npm|package/))         return { zone: 'The Module Mine', zoneNum: 2, emoji: '⛏️' };
    if (t.match(/file|upload|fs/))                     return { zone: 'The File Vault',  zoneNum: 3, emoji: '🗂️' };
    if (t.match(/event|emit/))                         return { zone: 'The Event Loop',  zoneNum: 4, emoji: '🔄' };
    return { zone: 'The Summit', zoneNum: 5, emoji: '🏔️' };
  }

  if (mod === 'mongodb') {
    if (t.match(/get.?start|intro|install/))           return { zone: 'The Entry Cave',     zoneNum: 1, emoji: '🦇' };
    if (t.match(/create|insert|find|query|update|delete|crud/)) return { zone: 'The CRUD Dungeon', zoneNum: 2, emoji: '⚔️' };
    if (t.match(/aggregat|match|group|sort|project|count|limit|lookup|addfields|out/))
                                                       return { zone: 'The Pipeline',        zoneNum: 3, emoji: '🔧' };
    return { zone: 'The Atlas', zoneNum: 4, emoji: '🗺️' };
  }

  if (mod === 'react') {
    if (t.match(/intro|get.?start|render|jsx/))        return { zone: 'The JSX Forest',     zoneNum: 1, emoji: '🌿' };
    if (t.match(/component|class|props|event|condit|list/)) return { zone: 'The Component Forge', zoneNum: 2, emoji: '🔨' };
    if (t.match(/form|router|memo|hook|state|effect|context|ref|reducer|callback|custom/))
                                                       return { zone: 'The Hook Realm',      zoneNum: 3, emoji: '🪝' };
    if (t.match(/css|sass|style/))                     return { zone: 'The Style Shrine',    zoneNum: 4, emoji: '🎨' };
    return { zone: 'The ES6 Summit', zoneNum: 5, emoji: '🏔️' };
  }

  // nodejs
  if (t.match(/intro|get.?start|install|run|what.is/))  return { zone: 'The Node Forest',  zoneNum: 1, emoji: '🌲' };
  if (t.match(/module|require|export|npm|package/))      return { zone: 'The Module Mine',  zoneNum: 2, emoji: '⛏️' };
  if (t.match(/http|url|event|emit|file|fs|path|os|util/)) return { zone: 'The Core Dungeon', zoneNum: 3, emoji: '🏚️' };
  if (t.match(/express|route|middleware|request|response|rest/)) return { zone: 'The Express Forge', zoneNum: 4, emoji: '⚔️' };
  if (t.match(/mysql|mongo|database|db|query|connect/))  return { zone: 'The Data Vault',   zoneNum: 5, emoji: '🧊' };
  if (t.match(/email|upload|auth|deploy|process/))       return { zone: 'The Summit',       zoneNum: 6, emoji: '🏔️' };
  return { zone: 'The Node Forest', zoneNum: 1, emoji: '🌲' };
}

const MODULES = [
  { name: 'nodejs',   file: 'lessons.json' },
  { name: 'express',  file: 'express-lessons.json' },
  { name: 'mongodb',  file: 'mongodb-lessons.json' },
  { name: 'react',    file: 'react-lessons.json' },
];

async function migrate() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ Connected to MongoDB');

    await Chapter.deleteMany({});
    console.log('✓ Cleared existing chapters');

    let total = 0;

    for (const mod of MODULES) {
      const filePath = path.join(__dirname, '../data', mod.file);
      if (!require('fs').existsSync(filePath)) {
        console.log(`  SKIP ${mod.file} (not found)`);
        continue;
      }
      const lessons = JSON.parse(fs.readFileSync(filePath, 'utf8'));

      const chapters = lessons.map(lesson => {
        const zoneInfo = assignZone(lesson.id, lesson.title, mod.name);
        // Prefix id with module name to avoid collisions across modules
        const uniqueId = mod.name === 'nodejs' ? lesson.id : `${mod.name}_${lesson.id}`;
        return {
          id:        uniqueId,
          title:     lesson.title,
          slug:      uniqueId.replace(/^lesson_/, ''),
          module:    mod.name,
          zone:      zoneInfo.zone,
          zoneNum:   zoneInfo.zoneNum,
          zoneEmoji: zoneInfo.emoji,
          order:     lesson.order,
          xpReward:  lesson.xpReward || 50,
          sections:  lesson.sections
        };
      });

      await Chapter.insertMany(chapters);
      console.log(`✓ [${mod.name}] ${chapters.length} chapters`);
      total += chapters.length;
    }

    console.log(`\n✅ Migrated ${total} total chapters`);
    mongoose.disconnect();
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

migrate();
