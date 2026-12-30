/* स्वाध्याय — search: spelling-tolerant word matching plus "see also" word families (books/words.json).
   Pure functions, shared by the app (browser) and tools/ (Node). Nothing here is pre-built: it works on
   whatever text it is given, so adding a book never needs an index to be rebuilt. */
const SEARCH = (() => {
'use strict';

/* ---------- spelling normalisation ----------
   Applied to both the text and the query, so these all meet: शान्ति/शांति, ज़/ज, दुःख/दुख/दु:ख, नाम-जप/नाम जप.
   normMap also returns, for each output character, its index in the input (to cut snippets from the original). */
const DEV_CONS = /[\u0915-\u0939\u0958-\u095F]/, DEV = /[\u0900-\u097F]/;
const NUKTA_ONE = '\u0958\u0959\u095A\u095B\u095C\u095D\u095E\u095F', NUKTA_PLAIN = 'कखगजडढफय';
const DROP = '\u093C\u200C\u200D\u093D\u0970\u0903';               // ़ ZWNJ ZWJ ऽ ॰ ः
const SPACE = /[-‐–—\s]/;
// fast form, for whole books
const norm = s => s.replace(/([\u0900-\u097F]):(?=[\u0900-\u097F])/g, '$1')
  .replace(/[ङञणनम]\u094D(?=[\u0915-\u0939\u0958-\u095F])/g, '\u0902')
  .replace(/[\u093C\u200C\u200D\u093D\u0970\u0903]/g, '').replace(/\u0901/g, '\u0902')
  .replace(/[-‐–—\s]+/g, ' ').toLowerCase()
  .replace(/[\u0958-\u095F]/g, c => NUKTA_PLAIN[NUKTA_ONE.indexOf(c)]).trim();
// the same, character by character, remembering where each output character came from (for snippets)
function normMap(s) {
  const out = [], map = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === ':' && DEV.test(s[i - 1] || '') && DEV.test(s[i + 1] || '')) continue;
    if ('ङञणनम'.includes(c) && s[i + 1] === '\u094D' && DEV_CONS.test(s[i + 2] || '')) { out.push('\u0902'); map.push(i); i++; continue; }
    if (DROP.includes(c)) continue;
    let o = c === '\u0901' ? '\u0902' : SPACE.test(c) ? ' ' : c.toLowerCase();
    const k = NUKTA_ONE.indexOf(o); if (k >= 0) o = NUKTA_PLAIN[k];
    if (o === ' ' && out[out.length - 1] === ' ') continue;
    out.push(o); map.push(i);
  }
  return { t: out.join(''), map };
}

/* ---------- query → terms ---------- */
const STOP = new Set('का की के को में से ने पर है हैं था थी थे तो भी ही और या व क्या कैसे कैसा करें करे करना क्यों कब कहाँ कौन एक यह वह इस उस जो नहीं न मैं हम आप मेरा मेरी मेरे अपना अपने अपनी लिए साथ तथा'.split(' ').map(norm));
const L = '\\u0900-\\u0963\\u0966-\\u097F\\w';               // letters (danda ।॥ and spaces are not)
const SUFFIX = '(?:ों|ओं|ो|ी|े)?(?:को|का|की|के|से|में|ने|पर|ही|भी)?';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// short words (मन, नाम, जप, धन) must be the whole word, allowing only case endings; longer ones match as a
// word-start, so क्रोध also finds क्रोधी, क्रोधित
const termRe = w => w.length <= 3 ? `${esc(w)}${SUFFIX}(?![${L}])` : esc(w);
const groupRe = ws => ws.length ? new RegExp(`(?<![${L}])(?:${ws.map(termRe).sort((a, b) => b.length - a.length).join('|')})`, 'g') : null;

/* words.json: { families: [[word, word, …], …], ask: [query, …] }. One hop only: a word brings in its own
   families' words, never the families of those words. */
function familyIndex(words) {
  const fams = [], show = new Map();        // show: normalised → as written in words.json (for display)
  for (const f of (words && words.families) || []) { fams.push([...new Set(f.map(w => { const n = norm(w); if (!show.has(n)) show.set(n, w); return n; }).filter(Boolean))]); }
  return { fams, show };
}
function relatedOf(fi, w) {
  const out = new Set();
  for (const f of fi.fams) if (f.some(x => x === w || (x.length >= 4 && w.startsWith(x)) || (w.length >= 4 && x.startsWith(w)))) f.forEach(x => out.add(x));
  out.delete(w);
  return [...out];
}
/* A query becomes: the whole phrase; its content words, each with its relatives. */
function prepare(query, fi) {
  const q = norm(query);
  const toks = q.split(' ').filter(w => w && !STOP.has(w));
  const whole = relatedOf(fi, q);                         // a family can hold a phrase: "मन नहीं लगता"
  const terms = (toks.length ? toks : [q]).map(w => {
    const rel = relatedOf(fi, w).filter(x => x !== w);
    return { w, direct: groupRe([w]), related: groupRe(rel), rel };
  });
  return { q, terms, phrase: q.includes(' ') ? groupRe([q]) : null, wholeRel: whole.length ? groupRe(whole) : null, wholeWords: whole };
}

/* ---------- matching ----------
   doc = { text: normalised blocks joined by "\n", starts: [offset of each block] }; returns, per block that
   matches every term (directly or through a relative): { i, kind: 'exact'|'words'|'related', at, len } in
   normalised offsets. 'exact' = the whole phrase; 'words' = all words as typed; 'related' = some only via relatives. */
function makeDoc(blocks) {
  const parts = [], starts = []; let off = 0;
  for (const b of blocks) { const t = norm(b); starts.push(off); parts.push(t); off += t.length + 1; }
  return { text: parts.join('\n'), starts };
}
function blockAt(starts, pos) { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= pos) lo = m; else hi = m - 1; } return lo; }
function hits(doc, re) {
  const out = new Map(); if (!re) return out;
  re.lastIndex = 0;
  for (const m of doc.text.matchAll(re)) { const b = blockAt(doc.starts, m.index); if (!out.has(b)) out.set(b, { at: m.index - doc.starts[b], len: m[0].length }); }
  return out;
}
function match(doc, P) {
  const res = new Map();
  const rank = { exact: 3, words: 2, related: 1 };
  const add = (b, kind, h, nd = 0) => { const r = res.get(b); if (!r || rank[kind] > rank[r.kind] || (kind === r.kind && nd > r.nd)) res.set(b, { i: b, kind, at: h.at, len: h.len, nd }); };
  if (P.phrase) hits(doc, P.phrase).forEach((h, b) => add(b, 'exact', h));
  if (P.wholeRel) hits(doc, P.wholeRel).forEach((h, b) => add(b, 'related', h));
  const per = P.terms.map(t => ({ d: hits(doc, t.direct), r: hits(doc, t.related) }));
  if (per.length) {
    const first = per[0], cand = new Set([...first.d.keys(), ...first.r.keys()]);
    for (const b of cand) {
      let all = true, nd = 0, h0 = null, hr = null;
      for (const p of per) {
        const d = p.d.get(b), r = p.r.get(b);
        if (!d && !r) { all = false; break; }
        if (d) nd++; else if (!hr) hr = r;
        if (!h0) h0 = d || r;
      }
      // a related hit is shown at the relative word, so the reader sees why it came up
      if (all) add(b, nd === per.length ? (P.terms.length === 1 && !P.phrase ? 'exact' : 'words') : 'related', nd === per.length ? h0 : hr, nd);
    }
  }
  // best first: whole phrase, all words as typed, then relatives — those with more typed words first
  return [...res.values()].sort((a, b) => rank[b.kind] - rank[a.kind] || b.nd - a.nd || a.i - b.i);
}

/* a snippet of the original block around a normalised hit, with the matched original words */
function origRange(orig, at, len) {
  const { t, map } = normMap(orig);
  const lead = (t.match(/^ */) || [''])[0].length;     // norm() trims a leading space; normMap does not
  const s = map[at + lead] ?? 0;
  let e = (map[at + lead + len - 1] ?? s) + 1;
  while (e < orig.length && /[\u0900-\u0963\u0966-\u097F]/.test(orig[e])) e++;   // to the word's end: क्रोध|ी would split a letter from its vowel sign
  return [s, e];
}
function snippet(orig, at, len, pad = 60) {
  const [s, e] = origRange(orig, at, len);
  let a = Math.max(0, s - pad), z = Math.min(orig.length, e + pad + 20);
  while (a > 0 && a > s - pad - 25 && !/\s/.test(orig[a - 1])) a--;                  // start and end on whole words
  while (z < orig.length && z < e + pad + 45 && !/\s/.test(orig[z])) z++;
  return { pre: (a > 0 ? '…' : '') + orig.slice(a, s), hit: orig.slice(s, e), post: orig.slice(e, z) + (z < orig.length ? '…' : '') };
}

return { norm, normMap, origRange, prepare, familyIndex, relatedOf, makeDoc, match, snippet };
})();
if (typeof module !== 'undefined') module.exports = SEARCH;
