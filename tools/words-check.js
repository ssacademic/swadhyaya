// node tools/words-check.js — how often each word of books/words.json occurs in all books.
// 0 = dead entry (remove or fix spelling); very large counts may be a too-broad or two-meaning word.
const S = require('../search.js'), B = require('../book.js'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '../books/'), W = JSON.parse(fs.readFileSync(dir + 'words.json', 'utf8'));
const blocks = fs.readdirSync(dir).filter(f => f.endsWith('.md')).flatMap(f => fs.readFileSync(dir + f, 'utf8').split(/\n\s*\n/).map(B.plain));
const doc = S.makeDoc(blocks), fi = S.familyIndex({});
for (const f of W.families) console.log(f.map(w => { const P = S.prepare(w, fi); return `${w}:${S.match(doc, { ...P, terms: P.terms.length > 1 ? [] : P.terms }).length}`; }).join('  '));
