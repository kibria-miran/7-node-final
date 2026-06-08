#!/usr/bin/env node
// Cleans HTML entities and scraper noise from all lesson JSON files
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../data');

function decodeEntities(str) {
  if (typeof str !== 'string') return str;
  // Remove known scraper artifacts (ad slot text)
  str = str.replace(/main_leaderboard[^\]]*\]/g, '');
  str = str.replace(/\[\d[\d,\s]+\]/g, '');
  // Decode common HTML entities
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#10094;/g, '‹')
    .replace(/&#10095;/g, '›')
    .replace(/&nbsp;/g, ' ');
}

function cleanValue(val) {
  if (typeof val === 'string') return decodeEntities(val);
  if (Array.isArray(val)) return val.map(cleanValue);
  if (val && typeof val === 'object') return cleanObj(val);
  return val;
}

function cleanObj(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = cleanValue(v);
  return out;
}

const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));
for (const file of files) {
  const filePath = path.join(DATA_DIR, file);
  const raw = fs.readFileSync(filePath, 'utf8');
  let data;
  try { data = JSON.parse(raw); } catch (e) { console.error(`Skipping ${file}: parse error`); continue; }
  const cleaned = cleanValue(data);
  fs.writeFileSync(filePath, JSON.stringify(cleaned, null, 2));
  console.log(`✓ Cleaned ${file}`);
}
