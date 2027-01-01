// node tools/paath-link.js books/paath/hafta-NN.md — rewrites each source line "— ग्रन्थ" as a link to the exact अंश and paragraph:
//   — [ग्रन्थ › अंश-शीर्षक](#/read/<slug>/<अंश>/f/<first words of the quote>)
// Re-runnable: an existing link line is recomputed. Fails loudly if a quote is not found.
const S = require('../search.js'), B = require('../book.js'), fs = require('fs');
const dir = require('path').join(__dirname, '../books/') + '/', lib = JSON.parse(fs.readFileSync(dir + 'books.json', 'utf8')), L = Array.isArray(lib) ? lib : lib.books;
const byTitle = Object.fromEntries(L.map(b => [b.title, b])), cache = {};
const units = b => cache[b.slug] || (cache[b.slug] = B.parseBook(fs.readFileSync(dir + b.file, 'utf8'), {}).units.map(u => ({ title: u.title, part: u.part, piece: u.piece, pieces: u.pieces, n: S.norm(B.plain(u.md.replace(/^#+\s*/gm, ''))) })));
const file = process.argv[2], lines = fs.readFileSync(file, 'utf8').split('\n'); let paras = [], cur = [], bad = 0, n = 0;
for (let k = 0; k < lines.length; k++) {
  const ln = lines[k];
  if (ln.startsWith('>')) { const t = ln.replace(/^>\s?/, ''); if (t.trim()) cur.push(t); else if (cur.length) { paras.push(cur.join(' ')); cur = []; } continue; }
  if (cur.length) { paras.push(cur.join(' ')); cur = []; }
  const m = ln.match(/^— (?:\[([^\]›]+?)(?: › [^\]]*)?\]\(.*\)|(.+))$/);
  if (!m || !paras.length) continue;
  const title = (m[1] || m[2]).trim(), b = byTitle[title];
  if (!b) { console.log('UNKNOWN BOOK:', title); bad++; paras = []; continue; }
  const first = B.plain(paras[0].split('…')[0]).trim(), key = S.norm(first), us = units(b);
  let ui = us.findIndex(u => u.n.includes(key));
  // the quote may be a chapter's own title: then link to the start of that chapter
  const asTitle = ui < 0 ? us.findIndex(u => S.norm(B.plain(u.title)) === key || S.norm(B.plain(u.title)).startsWith(key)) : -1;
  if (ui < 0 && asTitle >= 0) { lines[k] = `— [${title}](#/read/${b.slug}/${asTitle})`; n++; paras = []; continue; }
  if (ui < 0) { console.log('NOT FOUND:', title, first.slice(0, 60)); bad++; paras = []; continue; }
  const u = us[ui], label = (u.part ? u.part + ' › ' : '') + u.title + (u.pieces ? ` ${u.piece}/${u.pieces}` : '');
  lines[k] = `— [${title}](#/read/${b.slug}/${ui}/f/${encodeURIComponent(first.slice(0, 40))})`; n++; paras = [];
}
fs.writeFileSync(file, lines.join('\n'));
console.log(`${file.split('/').pop()}: ${n} sources linked, ${bad} problems`);
