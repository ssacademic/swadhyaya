// node tools/paath-index.js — builds books/paath/index.json (the list page) from books/paath/naksha.txt
// and the hafta-NN.md files that exist. Run after adding or editing a week.
const fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../books/paath/');
const weeks = []; let sec = '';
for (const line of fs.readFileSync(dir + 'naksha.txt', 'utf8').split('\n')) {
  if (line.startsWith('# ')) sec = line.slice(2).replace(/^[IVX]+\.\s*/, '');
  else if (line.startsWith('## ')) { const [t, fest] = line.slice(3).split(' | '); const n = weeks.length + 1, f = `hafta-${String(n).padStart(2, '0')}.md`;
    const w = { n, t: t.trim(), sec }; if (fest) w.fest = fest.trim(); if (fs.existsSync(dir + f)) w.has = 1; weeks.push(w); }
}
fs.writeFileSync(dir + 'index.json', JSON.stringify(weeks, null, 0).replace(/},{/g, '},\n{') + '\n');
console.log(`${weeks.length} weeks, ${weeks.filter(w => w.has).length} written`);
