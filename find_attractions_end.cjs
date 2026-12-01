const fs = require('fs');
const content = fs.readFileSync('content/editorial-overrides.json', 'utf8');
const attractionsStart = content.indexOf('"attractions": [');
console.log('Attractions starts at:', attractionsStart);
let depth = 0;
let inString = false;
let escape = false;
let endPos = -1;
for (let i = attractionsStart; i < content.length; i++) {
  const c = content[i];
  if (escape) { escape = false; continue; }
  if (c === '\\' && inString) { escape = true; continue; }
  if (c === '"' && !escape) { inString = !inString; continue; }
  if (!inString) {
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') {
      depth--;
      if (depth === 0) { endPos = i; break; }
    }
  }
}
console.log('Attractions ends at:', endPos);
console.log('Context around end:', content.substring(endPos - 50, endPos + 50));