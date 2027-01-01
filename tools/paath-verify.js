// node tools/paath-verify.js books/paath/hafta-NN.md — every quoted paragraph must occur verbatim in the credited book

const S = require('../search.js'), B = require('../book.js'), fs = require('fs');
const dir = require('path').join(__dirname, '../books/') + '/', lib = JSON.parse(fs.readFileSync(dir + 'books.json', 'utf8')), L = Array.isArray(lib) ? lib : lib.books;
const bySlug = Object.fromEntries(L.map(b => [b.title, b])), cache = {};
const text = b => cache[b.slug] || (cache[b.slug] = S.norm(B.plain(fs.readFileSync(dir + b.file, 'utf8'))));
let quote = [], paras = [], ok = 0, bad = 0, words = 0; const lines = fs.readFileSync(process.argv[2], 'utf8').split('\n');
for (const ln of lines) {
  if (ln.startsWith('>')) { const t = ln.replace(/^>\s?/, ''); if (t.trim()) quote.push(t); else if (quote.length) { paras.push(quote.join(' ')); quote = []; } continue; }
  if (quote.length) { paras.push(quote.join(' ')); quote = []; }
  const m = ln.match(/^— (?:\[([^\]›]+?)(?: › [^\]]*)?\]\(.*\)|(.+))$/);
  if (m && paras.length) { m[1] = (m[1] || m[2]); const b = bySlug[m[1].trim()]; if (!b) { console.log('UNKNOWN BOOK', m[1]); bad++; paras = []; continue; }
    for (const p of paras) for (const seg of p.split('…').map(s => S.norm(B.plain(s))).filter(Boolean)) {
      if (text(b).includes(seg)) ok++; else { bad++; console.log('NOT FOUND in', m[1] + ':', seg.slice(0, 90)); } }
    paras = []; }
}
for (const ln of lines) if (!ln.startsWith('#') && !ln.startsWith('—')) words += ln.split(/\s+/).filter(Boolean).length;
console.log(`${process.argv[2].split('/').pop()}: ${ok} quoted paragraphs verified, ${bad} problems · ~${words} words`);
