#!/usr/bin/env node
// Replace `var` with `const` in all code/starterCode/solution fields in lesson JSON files.
// Uses a simple heuristic: if the same variable is reassigned in the same snippet, use let.
const fs = require('fs');
const path = require('path');
const DATA_DIR = path.join(__dirname, '../data');

function upgradeVar(code) {
  if (!code || typeof code !== 'string') return code;
  // Find all var declarations and the variable names
  const lines = code.split('\n');
  // Count how many times each var name appears on left-hand side of assignment
  const varNames = [];
  lines.forEach(line => {
    const m = line.match(/^\s*var\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/);
    if (m) varNames.push(m[1]);
  });
  // Check if a varName is reassigned (appears again as "name =")
  return lines.map(line => {
    const m = line.match(/^(\s*)var\s+([a-zA-Z_$][a-zA-Z0-9_$]*)(.*)/);
    if (!m) return line;
    const [, indent, name, rest] = m;
    // Count reassignments: "name =" not preceded by var/const/let
    const reassigned = code.split('\n').filter(l => {
      return new RegExp(`(?<!var |const |let )\\b${name}\\s*=`).test(l) &&
             !l.match(new RegExp(`(var|const|let)\\s+${name}`));
    }).length > 0;
    const keyword = reassigned ? 'let' : 'const';
    return `${indent}${keyword} ${name}${rest}`;
  }).join('\n');
}

function processValue(val) {
  if (typeof val === 'string') return upgradeVar(val);
  if (Array.isArray(val)) return val.map(processValue);
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      // Only upgrade code-like fields
      if (['code', 'starterCode', 'solution'].includes(k)) {
        out[k] = upgradeVar(v);
      } else {
        out[k] = processValue(v);
      }
    }
    return out;
  }
  return val;
}

const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('.json'));
files.forEach(file => {
  const fp = path.join(DATA_DIR, file);
  const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
  const upgraded = processValue(data);
  fs.writeFileSync(fp, JSON.stringify(upgraded, null, 2));
  console.log(`✓ ${file}`);
});
