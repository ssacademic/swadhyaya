# Handover: स्वाध्याय (Svadhyay), a devotional reading app

Paste this whole file as the first message of a new chat, and attach the files listed under **Attach**. Then add your request at the end.

---

## Who I am and what this is

I digitise old Hindi spiritual books (OCR → edited Markdown) and publish them in **स्वाध्याय**, a quiet, habit-forming reading app for devotees, hosted free on **GitHub Pages** (Android Chrome, installable as an app). Plain HTML/CSS/JS, **no build step, no dependencies, no server**; all personal data stays in the reader's browser (localStorage).

This chat has two jobs:
1. **App development:** improve features, polish, fix bugs.
2. **Book transformation:** turn a new book (`.docx`/`.md`) into the app's format, choose its वचन (sayings), tag them to the shared themes, and add it.

## How I like to work

- **Functional first, minimal.** Quality, correctness and meaning come before looks. No feature creep; polish what exists. Offer the lighter version first.
- **Save tokens:** no unnecessary work, no long recaps. Test what you change, but don't redo what's done.
- **Fidelity:** never change the saint's meaning; footnote any change to meaning-bearing words.
- Interface in Hindi by default (English switch exists); numbers as **1 2 3**, never १ २ ३.
- When you change files, tell me **exactly which files to upload** (I upload through the GitHub website) and **bump `VERSION` in `sw.js`** so phones refresh.
- Send me the full zip when many files change.

## Attach

| For | Attach |
|---|---|
| App work, or adding a book with testing (recommended) | **`svadhyay.zip`** (the whole repository, ~1.8 MB) |
| Only preparing a book (no app changes, smaller chat) | **`svadhyay-book-pack.zip`** (guide, prompts, tools, `book.js`, `books.json`, `themes.json`, one example वचन file) |
| A new book | the book's **`.docx`** (or `.md`), in addition to one of the above |
| A bug | a screenshot + what you tapped |

## Current state (1 Jan 2027, `sw.js` VERSION `svadhyay-v44`)

**Shelves (fixed order, `SHELF_ORDER` in app.js):** सन्त-वाणी (a saint's own words) → शास्त्र और टीका (a text with its meaning) → वेदान्त (Advaita works: tripura + the 4 आलू वाले बाबा books, in reading order वेदान्त रहस्य → पंचकोश विवेक → महावाक्य → वेदान्त दीपिका → त्रिपुरारहस्य; order within a shelf = order in books.json) → साधना और जीवन (guidance for daily life). Unknown categories go after these.

**Books (23):**

| slug | type | sittings | वचन | notes |
|---|---|---|---|---|
| `udiya-baba-upadesh` | उपदेश (`ranges: true`): parts → chapters → प्रश्नोत्तर + numbered sayings | 71 | 937 (auto, all numbered sayings; could be curated to the best ~250) | |
| `swarg-ka-viman` | दृष्टान्त-कथा: 325 short teachings, headings are sayings | 80 (packed) | 279 (headings that are sayings + closing lessons where the heading is only a title; topics from the book's own विषय-संकेत) | |
| `ramakrishna-vachanamrit-1` | संवाद (dialogue diary) | 96 | 95 (hand-picked; each runs to the end of its thought) | `voice: श्रीरामकृष्ण` |
| `ramakrishna-vachanamrit-2` | संवाद (dialogue diary) | 77 | 86 (hand-picked from 216 candidates; every one read in full) | `voice: श्रीरामकृष्ण`; converted from .docx with `pandoc -t gfm --wrap=none`, no parser changes needed |
| `vaikunth-dham-ke-amrit-phal` | उपदेश: 482 numbered sayings (from slates) + 26 प्रश्नोत्तर | 15 | 259 (hand-picked from all 482 + Q&A, each read in full; left out: पद, quotations, भावार्थ, anecdotes, words to one person, food/medicine remedies, repeats) | Awadhi-flavoured speech kept by the editor; converted with pandoc, then `## वचनामृत/प्रश्नोत्तर/शब्द-सूची` raised to `#` |
| `tripura-rahasya` | शास्त्र: 22 chapters of Hindi translation (॥ N॥) + विशेष notes; **its own Sanskrit removed on request** (299 śloka groups, chapter colophons, भूमिका quotes, the all-Sanskrit आत्मपरिचयः); quotations from other texts (गीता, तुलसी, देव्यथर्वशीर्ष …) kept; original with Sanskrit not in the repo | 42 | 140 (from the 1,192 translation paragraphs: 833 left after dropping narration were all read; kept the self-contained teachings of दत्तात्रेय, हेमलेखा, जनक, the Devi, हेमाङ्गद) | `category: वेदान्त` (moved 30 Dec; progress unaffected); ~9 h |
| `bhavarog-ki-ramban-dava` | साधना: पोद्दारजी's essays (दस 'सकार', numbered rules) | 23 | 88 (39 numbered maxims + 49 prose sentences; left out dated women's-conduct list, health rules, list-dependent items) | |
| `tulsi-dohawali` (title “तुलसी दोहावली”; other दोहावलियाँ may come) | शास्त्र: 573 दोहे, each with भावार्थ | 23 (दोहा-सूची stays one sitting) | 147 (doha's 2 lines + full भावार्थ as one 3-line वचन; left out narrative, astrology, women/caste dohe) | |
| `charpat-panjarika` | शास्त्र: भज गोविन्दं, 16 verses + सुरतटिनी; अर्थ, समश्लोकी पद्य, विवेचन, दृष्टान्त | 34 | 120 (15 अर्थ + 105 from 519 विवेचन sentences; left out the नारी-देह chapter and story parts) | its little Sanskrit (19 verse blocks) kept: it *is* the famous text |

| `mani-ratna-mala` | शास्त्र: शंकराचार्य's प्रश्नोत्तरी, 32 पद्य; मूल, अर्थ, छप्पय, विवेचन (शंका-समाधान), दृष्टान्त | 66 | 288 (88 question–answer pairs from the अर्थ, one pair per वचन + 200 from 767 विवेचन sentences; left out the women-related pairs and stories) | `# प्रस्तावना` lowered to `##` so it is not a part label over all chapters; Sanskrit kept |
| `dincharya` | साधना: सान्याल's daily routine (सन्ध्या, ध्यान, जप, योग, भक्ति, आहार, संयम) + परिशिष्ट स्तोत्रावली/पद्यावली | 40 | 141 (author's prose only, before परिशिष्ट; left out stotras, pads, Gita lines in Krishna's voice, married-life and food-prohibition parts) | `# … पर सम्मतियाँ` lowered to `##` for the same reason; Sanskrit kept |

| `gita-saral-padyanuvad` | शास्त्र: all 700 ślokas, Sanskrit + Hindi पद्य (तर्ज़ राधेश्याम), ज्ञान प्रकाश 1949; title “गीता — सरल पद्यानुवाद” (short for the cover) | 27 (one per chapter + front matter) | 113 (Krishna's teaching ślokas chosen by chapter.verse; each वचन = the Hindi verse lines) | Sanskrit kept |
| `bhartrihari-shatak-traya` | शास्त्र: नीति · शृंगार · वैराग्य, Sanskrit + Hindi अर्थ | 35 (parts = the three शतक) | 118 (one śloka's full अर्थ each, from नीति and वैराग्य only; शृंगार, statecraft, fate-despair, satire and women-related verses left out) | Sanskrit kept |

| `gitabhavan-doha-sangrah` | सन्त-वाणी: 407 dohas (कबीर, तुलसी, नारायण स्वामी, दयाबाई, नानक …) + सरलार्थ (by the editor) + गंगा श्लोक | 16 | 248 (doha + सरलार्थ; a source line “— रामचरितमानस …” between them is skipped, each line checked on its own; Ramayana story dohas, women/caste and harsh ones left out) | |

| `shri-anurag-ras` | सन्त-वाणी: नारायण स्वामी, 184 दोहे + सरलार्थ | 8 | 120 (doha + सरलार्थ; kings-list, women, harsh and most beauty-description dohe left out) | same editor/layout as गीताभवन |
| `naasket-lila` | साधना: चरणदासजी, नचिकेता कथा (verse + group भावार्थ) | 23 | 14 (teaching dohe only, 2 lines; story, hells and rebirth-as-animal dohe left out) | |
| `radheshyam-bhaktmal` | साधना: 12 भक्त-चरित, राधेश्याम तर्ज़ | 37 | 48 (couplets that teach on their own; 2927 couplets, mostly story) | each story's short `## प्रार्थना/मंगलाचरण` moved under the next `##` heading as `###`, so no 9-word sittings |
| `gitatattvalok` | शास्त्र: उड़िया बाबाजी की गीता-व्याख्या | 77 | 153 (his own commentary/answers, picked in two rounds — the second read the sentences an over-strict word filter had dropped; “उत्तर —/व्याख्या —” label stripped from the card; technical Vedanta, caste talk left out) | Sanskrit kept |
| `bhaktisagar` | सन्त-वाणी: चरणदासजी, 16 ग्रन्थ | 97 (+ पद्य-सूची) | 103 (verse of up to 6 lines + its own भावार्थ from भक्ति/कर्म/गुरु/मन texts; yoga, स्वरोदय, उपनिषद्, ब्रज-लीला texts give no वचन) | `# श्री भक्तिसागर` heading removed (it only made a redundant part label); title page says “निजी उपयोग के लिए” |
| `vedant-rahasya` | वेदान्त, आलू वाले बाबा: 6 प्रकरण + दृष्टान्त-सूची | 21 | 28 (all 92 sentence candidates read) | `# प्रस्तावना` lowered to `##`; 15 दृष्टान्त anchors added |
| `panchkosh-vivek` | वेदान्त: शरीर/कोश/अवस्था विवेक, संवाद | 36 | 28 (461 read; mostly technical, low yield) | `# गुरु-स्तुति` lowered; 21 anchors |
| `mahavakya` | वेदान्त: जीव, ईश्वर, तत्त्वमसि, सात भूमिका, मुक्ति | 33 | 30 (479 read) | `# प्रस्तावना` lowered; शान्ति-पाठ folded as `###` into प्रस्तावना; 25 anchors |
| `vedant-dipika` | वेदान्त: 24 प्रश्नोत्तर | 47 | 39 (652 read) | `# मंगल` folded as `###`; its दृष्टान्त-सूची has no links |

**All 8 books from 28 Dec and 5 from 30 Dec are in.** भक्त-कथा books sit on साधना और जीवन (a 2-book shelf would be thin). Sanskrit kept in verse/reference books (user, 28 Dec).


**Themes:** 10 shared themes in `books/themes.json`, each with sub-topics (e.g. भक्ति और प्रेम → भक्ति, प्रेम, भक्त, कृपा, व्याकुलता, जगन्माता).

**Live preview:** a Claude artifact “स्वाध्याय” (single-page version built from the same files; can't download files or work offline).

## Files

| File | Role |
|---|---|
| `index.html` | shell; loads `book.js` then `app.js` |
| `book.js` | **reading a book** (pure functions, also used by Node tools): Markdown subset → HTML, chapters, sittings, packing, labels, footnotes, anchors, `parseVachans`, `speechText` |
| `app.js` | everything else: views, routing, storage, listening, i18n |
| `style.css` | themes (old paper / light / night), all styles |
| `sw.js` | offline cache (stale-while-revalidate). **Bump `VERSION` on every app change** |
| `manifest.webmanifest`, `icon-*.png`, `icon.svg` | install as app (`id: ./svadhyay-app`, scope `./`) |
| `books/books.json` | catalogue |
| `books/themes.json` | shared वचन themes → topics |
| `books/<slug>.md` | the book |
| `books/<slug>.vachan.md` | its वचन |
| `books/layout-legacy.json` | sitting layouts before the 2 Nov re-split; used once by `migrateLayout` to move old progress (keep it) |
| `prompts/0-guide.md` | **the full guide**: book types, how the app reads a file, वचन rules, problems |
| `prompts/1-book-to-markdown.md` | prompt: OCR → app Markdown |
| `prompts/2-vachan-chunna.md` | prompt: choose and tag वचन |
| `tools/make-audio.js` | per-sitting text / MP3 (edge-tts) for background listening |
| `tools/vachan-candidates.py` | finds वचन candidates in a dialogue book's main speaker's lines and runs each to the end of its thought, stopping before a name or a line to the listener (review by hand) |
| `tools/check-vachans.py` | **eval for वचन files**: flags labels, titles, list items, too short, dangling, context-dependent, names, not word-for-word, duplicates; exit 1 if any (mark reviewed ones `जाँच: ठीक`) |
| `tools/fix-footnote-labels.py` | finds label lines (`शिक्षा N`…) joined onto a footnote, moves them back, and reports missing/out-of-order labels; `--dry` to only report |
| `tools/smoke-test.js` | 20-step user walkthrough with screenshots (Playwright) |
| `README.md` | hosting, adding books, features |

## App map (routes, all `#/…`)

- `#/` **आज**: daily वचन (from all books, by date) · recall card (a saved item ≥3 days old: shows the first words, tap to reveal) · continue card · today's practice ring + 7 dots + weekly streak (a week counts with 3+ reading days; tap for 8-week chart) · shelves (≤4 books: list; more: “पढ़ रहे हैं” + one shelf per category; one-book categories share one shelf named after them, e.g. “दृष्टान्त-कथा · शास्त्र”; “और ग्रन्थ” only past three; library chips always show real categories)
- `#/library[/category]`: grid, category/saint chips, search, sort
- `#/book/<slug>`: cover, progress, rounds (“2 बार पूर्ण”, next round with undo), वचन button, search, contents in one hierarchy: part label (accent) › chapter/sitting (bold) › its parts or pieces (regular, indented); packed sittings fold out; thin progress line only on half-read sittings, reset progress (confirm + undo)
- `#/read/<slug>/<n>[/a/<anchor>|/f/<text>]`: reader. Tap a paragraph → सहेजें / सुनें / चित्र / भेजें (or कॉपी). Select words → हाइलाइट व सहेजें. Saved = yellow; the book's chosen वचन = faint margin line + “❁ वचन” label. Footnotes in a sheet; cross-refs jump. End: मनन (one-line reflection), next sitting.
- `#/vachan`: वचनामृत: सभी / बिना क्रम (fixed shuffle) / per book / per theme (fold-out sub-topics; sub-topics <5 hidden)
- `#/deck/<id>`: one वचन at a time (`all`, `mix`, `b:<slug>`, `th:<theme>`, `t:<topic>`, `saved`); swipe; remembers place; rounds; “आरम्भ से” with undo
- `#/saved`: tabs सहेजे वचन / मनन; search, newest/oldest, per book, paging, one-by-one deck, remove with undo
- `#/find/<slug>/<text>[/<chapter>]`: opens where a वचन is in the book
- `#/check/<slug>`: quality report for a new book

**Listening:** pausing the device voice keeps an inaudible 40 Hz loop playing for 15 min (Android drops the session and sleeps the page if nothing plays), so the notification shows ⏸ and that button toggles; its title says “⏸ रुका है”. A sitting heard to the end is marked read; listening counts toward the daily goal. Debug box: open with `?debug`. **Chrome on Android stops the device voice whenever the page is hidden (screen off) and won't start it while hidden** (Chromium TtsController `stop_speaking_when_hidden_`); Firefox keeps speaking. The app holds the place, shows “स्क्रीन चालू करें — वहीं से आगे सुनें” in the notification and continues when the screen is back. Real screen-off listening on Chrome needs recordings (`tools/make-audio.js`).

Older notes: device Hindi voice (Web Speech) sentence-chunked (~220 chars) with follow-scroll; or recorded MP3s if `books.json` has `audio`. Player bar: ⏾ sleep timer (15/30/60/end of sitting), speed (5 steps), pause, stop; folds to a small button after 4 s. Media Session: notification + headset (play/pause; ⏩⏪ = paragraph or ±15 s; next/prev = sitting). A 20 s silent loop keeps the session alive (Chrome ignores media <5 s). Continues into the next sitting.

**Settings (⚙):** language हिन्दी/English (interface only; content marked `lang="hi"` is never translated; dictionaries `EXACT`/`PHRASES` in `app.js`), colours, typeface (Tiro / Noto), 5 sizes, daily goal, reminder time → Google Calendar / .ics, speed, voice, backup/restore.

**Storage keys (`sv:` prefix):** `settings, days, last, pos, done:<slug>, rounds:<slug>, units:<slug>, opened, saved, notes, vpos, vseen, vseed`.

## Book formats (short; details in `prompts/0-guide.md`)

- `#` part / front matter · `##` chapter · `###`/`####` sub-sections. Text before the first heading and `विषय-सूची`-type sections are ignored.
- Chapters > 3,000 words split into equal parts of ~2,000 words at the nearest heading / `**प्रश्न` / `**N.**` (paragraph as last resort); a part with 10+ chapters under 700 words is **packed**.
- Label line before a heading (`अध्याय 2`, `शिक्षा 12`, …) = chapter number.
- `**प्रश्न —**`, `**उत्तर —**`, `**N.**`, `**नाम —**` / `**नाम** (…) **—**` (dialogue), verse lines ending in two spaces, `— source`, `भावार्थ —`, `[^n]` footnotes, `<span id>` + `[…](#id)`.
- **वचन file:** blocks of `> text` + `विषय: a, b` (+ optional `अध्याय:`); **no `---` front matter** (GitHub Pages hides such files); notes as `<!-- -->`. Text must be word-for-word for “प्रसंग” and margin marks.

## How to add a book (what worked)

1. `pandoc book.docx -t gfm --wrap=none -o books/<slug>.md`
2. Inspect: headings (`grep -n '^#'`), sizes per chapter, dialogue format, numbered sayings, a subject index. Decide the **type** (see guide).
2b. `python3 tools/fix-footnote-labels.py books/<slug>.md --dry` (labels and footnotes intact).
3. Parse check: `node -e "const b=require('./book.js'),fs=require('fs');const bk=b.parseBook(fs.readFileSync('books/<slug>.md','utf8'),{});console.log(bk.units.length, bk.words)"`; adjust `book.js` only if a new pattern needs it (keep earlier books' sittings unchanged: saved progress is keyed by sitting number).
4. वचन: numbered sayings → automatic; short-teaching headings → script; dialogue → `tools/vachan-candidates.py` then **choose by hand**, and make each वचन run to the end of its thought (whole simile/parable, up to ~900 characters), stopping before a sentence that names or addresses someone present; with a subject index → use it for topics. Tag only with `themes.json` topics; extend the list only when 20+ वचन need a new topic.
4b. **Run `python3 tools/check-vachans.py <slug>` and read every flagged वचन**, plus a random 20 of the rest. Do not ship until it reports 0 flagged.
5. Add the `books.json` entry (`slug, file, title, author, speaker, [voice], category, about, color, vachans`).
6. Test: serve locally (`python3 -m http.server 8765`), Playwright on `#/check/<slug>`, a reader page, the book's deck + “प्रसंग”, then `tools/smoke-test.js`. Look at a couple of screenshots.
7. Bump `VERSION` in `sw.js`, rebuild the preview, zip, and tell me which files to upload.

## Attribution

Every वचन (card, daily वचन, image, copy/share, media notification) is credited to the **book title** (“— श्रीरामकृष्णवचनामृत, प्रथम भाग”), never to a person: saints often quote scriptures or other saints. `speaker` in books.json is for reference only.

## Review lessons (2 Nov)

- Automatic extraction must not cap at a fixed number of sentences: it cut “मुझे तो सिर्फ़ दूध चाहिए।” before its point. Extend forward to the end of the thought.
- Splitting by a running word count left tiny leftovers and over-split dialogue books; the balanced rule (decide the number of parts, cut nearest each equal share) fixed it.
- CSS selectors for contents rows must target direct children only (`.toc li.chap > a`), or nested rows inherit bold.
- After any change to splitting or a book file, check `#/check/<slug>`, the contents of every book (screenshot), and scan वचन files for context-dependent openings (उसी प्रकार, इस प्रकार, किन्तु, यही…).

## Review lessons (6 Nov)

- स्वर्ग का विमान's वचन were made by a script (every teaching heading = a saying) and shipped without anyone reading them: 24 were titles, story names or list items. Fixed (17 replaced with the teaching's closing lesson, 4 removed, 3 kept after review → 279). Lesson: generated वचन always go through `tools/check-vachans.py` and a human read.

## Review lessons (7 Nov)

- For भाग 2 the checker passed everything, yet a full read still caught 4 endings that ran into a new story, another person's view or a remark to someone present, 4 that read oddly cold, and many keyword tags that matched a word but not the meaning. **Read every chosen वचन to its last sentence, and tag by meaning.** (Now in prompt 2's self-check.)

## Review lessons (8 Nov)

- A book that is *all* sayings still needs choosing: of 482, about half were anecdotes, quoted पद, words to one devotee, remedies or near-repeats (the same “मन ड्राइवर है” saying appears 5 times). Pick the clearest instance once.
- `check-vachans.py` now knows Awadhi/subjunctive verb endings (मिले, करै, पावै, जाय), which it used to flag as titles.
- Contents now show “वचन 74–121” for parts made of numbered sayings (label only, sittings unchanged); `**प्रार्थना N —**` is styled like a question.

## Review lessons (13 Nov)

- Footnotes in all books are complete (every reference has its definition, and the app shows each in full). But in स्वर्ग का विमान, 8 teaching labels (`शिक्षा 141`, 161, 197, 216, 254, 272, 307, 317) had been joined onto the end of footnote definitions, so those teachings had no number and 8 packed sittings had a sentence instead of “शिक्षा a–b” as their title. Found in the old chat, fixed here with its `tools/fix-footnote-labels.py`. A check that a footnote *exists and opens* does not catch this; check that no definition ends in a label, and that label numbers are complete and in order.
- A śloka book needs its own split rule: a cut between two translation paragraphs leaves ślokas in one sitting and part of their meaning in the next. `book.js` now cuts only at the start of a śloka group in chapters with 8+ translation paragraphs ending `॥ N॥`. The first attempt (gate: 8+ numbered verses) also caught उड़िया बाबा's chapter of दोहे and would have moved its sittings — always diff every book's sittings after touching the splitter.
- In a translated scripture, a वचन is a sentence of the translation, never the commentator's explanation; strip the verse number and a leading address. The checker caught a “फिर …” opening; a scan for वह/यह openings caught one more it missed.
- Removing a book's Sanskrit: its own ślokas are the verse blocks numbered ॥ N॥; quotations from other texts carry a source line (— गीता 12.2) — keep those. All footnote definitions sit at the end of the file, after the last section, so never cut “everything after a heading”; drop only the definitions of footnotes that lived inside removed ślokas, then check refs = definitions.
- Without ślokas, a translation-only chapter is cut at the first translation paragraph after a note (विशेष), else at any translation paragraph. Verse numbers (॥ 40॥) are no longer spoken (`unNumber` in book.js, used by listening and make-audio).
- Since 5 books, home shows category shelves, not a list: `tools/smoke-test.js` now clicks any `#/book/` link.

## Lessons (28 Dec, 3 books + shelves)
- `ranges: true` in books.json: only then the header shows “वचन N–M” (udiya, vaikunth). Essays with numbered lists would otherwise get wrong labels.
- A chapter whose title ends in `सूची` is never split (reference list, nobody reads it through).
- Doha books: a वचन can be several `>` lines (doha + `भावार्थ — …`); the card shows line breaks.
- Real Devanagari word counts need a Python token count; `wc -w` is wrong in this locale.

- A short `#` section (<200 words) right before `##` chapters becomes a *part label* over all of them. For a front-matter section (प्रस्तावना, सम्मतियाँ), lower it to `##`.
- Name a book after its author when other books with the same title may come (`tulsi-dohawali`, title “तुलसी दोहावली”).

- Verse books: a वचन can be just the verse lines (one `>` line each). `/home/claude/work/tools/build_vachans_ml.py` takes list text with ` ⏎ ` between lines.

- `LABEL` in book.js now also knows भाग / पद्य / श्लोक: such a line right before a heading becomes the chapter's kicker instead of a stray last line of the sitting before (fixed तुलसी दोहावली, चर्पट पंजरिका, मणिरत्नमाला; sittings unchanged).

## 29 Dec fixes (v34)
- **Highlight**: `markRange(root, text)` matches over the whole sitting ignoring every space/line break and wraps each text node's share in its own `mark.hl`, so a selection across a doha's `<br>` or several paragraphs is shown. The selected text keeps `<br>` as `\n`.
- **% पढ़ा** = words (≈ minutes) of finished sittings ÷ the book's words: `readPct()`, word list kept as `uw:<slug>` in localStorage (falls back to the sitting count until the book is opened once).
- **Device voice**: chunks are spoken one at a time (next on `onend`), not all queued; Android dropped a word at each join. One failed chunk is skipped; 3 failures in a row → stop + toast to check the phone's TTS.
- **Verse style**: `p.verse` (dohe, ślokas, padya) = deep magenta `--verse` (#7a1d4c; dark #e7a3c6), Noto Serif Devanagari 600 (Tiro has no bold). Headings keep the rust `--accent`.
- smoke-test.js now has a stand-in speech engine (headless Chrome has no voices).

- `LABEL` also knows ग्रन्थ (भक्तिसागर's “ग्रन्थ 1…16”).
- Reusable: `/home/claude/work/tools/build_doha_vachans.py book dohas.txt picks out slug note` (doha + meaning cards); `/home/claude/work/dohas.py` extracts them.

- **Lesson (30 Dec):** the topic list only *labels* वचन; it never limits them. What does limit them is the candidate extraction (word filters, length caps, “2-line doha only”). Keep extraction wide and let reading do the choosing; a mechanical filter silently drops good lines (गीतातत्त्वालोक went 114 → 153, भक्तिसागर 65 → 103 after widening).

## 30 Dec (v37, 4 वेदान्त books)

- New shelf वेदान्त in `SHELF_ORDER` after शास्त्र और टीका.
- **दृष्टान्त-सूची links:** the docx conversion gave links like `#दषटनत-…` / `#drishtant01` pointing at pandoc auto-ids that the app does not know (it only knows `id="…"` spans). Fix: put `<span id="<same id>" class="anchor"></span>` at the start of the first paragraph after each `### दृष्टान्त — …` heading. Match by **exact** title; a loose match let chapter links (“आत्मा”, “जीव”) grab दृष्टान्त headings. `#/check/<slug>` lists broken links.

## Search (v38)

- **Where:** search icon in the top bar → `#/search/<words>` (all वचन + all books); the book page's own box (`#/book/<slug>/<words>` pre-fills it). One engine for both: `search.js` (pure, wrapped in `SEARCH`, also loads in Node).
- **Nothing pre-built.** A book is normalised the first time it is searched (all 23 books ≈ 0.4 s in Node). The first search fetches every book not yet opened (≈ 26 MB of text, less over the wire; message “ग्रन्थ लोड हो रहे हैं…”); the browser keeps them, so later searches are instant and work offline. A book that fails to load (offline) is skipped and counted in a note. So adding a book needs no index step.
- **Spelling** (`norm`): ़ dropped, ँ→ं, न्त-type clusters→ं, ः and दु:ख colon dropped, hyphens/dashes = space, one-codepoint nukta letters → plain. Applied to text and query alike. `normMap` is the same character by character (for snippets/links); a test over all 62k paragraphs showed 0 differences — keep them in step if either changes.
- **Matching:** words of ≤ 3 characters (मन, नाम, जप, धन) match only as whole words plus case endings; longer ones as word-starts (क्रोध → क्रोधी, क्रोधित). Stop-words (का, में, क्या, कैसे, नहीं…) dropped; every remaining word must be in the same paragraph. Results: exact phrase → all words as typed → “सम्बन्धित शब्दों से” (some word matched only through its family), with the family words listed.
- **`books/words.json`:** `families` (one line = words that bring each other in; **one hop only**) and `ask` (the suggested-question chips). Never put two-meaning words in a family (काम, नाम, राग, मद, अर्थ, काल, होनी, भ्रम, संगति — the last is गीता-तत्त्वालोक’s verse-link label). `node tools/words-check.js` prints how often each word occurs (0 = dead; huge = check). When adding a book with new vocabulary, extend families; nothing else to do.
- Links from results open the reader with `/f/<40 chars from the hit>`, so the exact paragraph flashes; the highlight is widened to the whole word (a mark ending mid-word splits a letter from its vowel sign).

## Working principle (from the user, 31 Dec)

Rules support the purpose; break one when doing so serves the purpose better. (E.g. a weekly read may end with a reflection, a practice, both, or neither — whatever the material gives; never by alternation.)

## Weekly reads — हफ़्ते के पाठ (in the app since v41; listen/search/share v42)

**Files:** `books/paath/naksha.txt` (52-week map: `# section`, `## week | festival`, `- angle | search words`), `books/paath/hafta-NN.md` (written weeks), `books/paath/index.json` (built by `node tools/paath-index.js` — run after adding a week), `prompts/paath/saal-ke-paath-naksha.md` (readable map + decision log). Tools: `tools/paath-link.js`, `tools/paath-verify.js`, `tools/paath-index.js`.

**Written:** हफ़्ते 1–9 (… · दुःख — कैसे सहें? · मन का स्वभाव · मन को साधना · शिव — योगी, भोले, राम के भक्त), 10–13 (v43: इन्द्रियाँ और संयम · शरीर — साधना का साधन · काम और क्रोध · लोभ, मोह और धन), 14–17 (अहंकार और दम्भ · श्रीराम — मर्यादा · वाणी और सत्य · दया और क्षमा), 18–21 (विनय · सेवा और दान · गृहस्थ और सम्बन्ध · धर्म और कर्तव्य — section III done), 33 (व्याकुलता), 46 (मैं कौन हूँ?). 22–25 (साधना का आरम्भ · नाम-जप · भजन और कीर्तन · प्रार्थना). 26–29 (ध्यान · पूजा, तीर्थ, व्रत · साधना की बाधाएँ · गुरु — section IV done). 30–32, 34 (भक्ति क्या है · भक्तों के जीवन से · प्रेम · कृपा; wk 33 got a one-line ‘अगले हफ़्ते’ preview added). 35–38 (श्रीकृष्ण — लीला और प्रेम · कर्म में भक्ति · शरणागति और प्रभु-इच्छा [frog story used] · विश्वास और निर्भयता). 39–42 (माँ — जगन्माता · संतोष और कृतज्ञता · वैराग्य · त्याग). 43–45, 47 (माया · कर्म और प्रारब्ध · मृत्यु · विवेक; wk 46 got an ‘अगले हफ़्ते: … विवेक’ line). Book title is exactly ‘नासकेत लीला’ (no suffix). Avoided: RK’s line naming ‘राजा भर्तृहरि’ as reborn a deer (skipped with … in wk 45). 48–52 (ईश्वर · ईश्वर-दर्शन · जीवन्मुक्त · अनेक मार्ग, एक लक्ष्य · शान्ति और आनन्द). **All 52 written (v44).** wk 52 ends by pointing back to wk 1 instead of an ‘अगले हफ़्ते’ line. Full test at v44: 660/668 links land; the 8 flagged are known artefacts (NO FLASH wk 6, 25; footnote-number WRONG PARA wk 10, 11×2, 21, 42, 50). Each week stays its own file (small, cached separately, fixes touch one file); an optional later extra is a script that joins all weeks into one document for print/PDF — not built. wk 42 Gita 2.71 ‘WRONG PARA’ = footnote artefact (‘बेलाग111’), link lands right. Note: vachans.json sometimes carries a सरलार्थ that is NOT in the book (e.g. गीताभवन doha 313) — paath-verify catches it; quote only what the book has. Gita 18.66 used (wk 37), 9.22/9.26/9.27/2.47 used (wks 32, 36, 37). Dropped from wk 35 on purpose: Tulsi’s गुंजा doha (it is about intrinsic worth, not Krishna’s love of small gifts). Saved, unused: RK tiger-cub-among-goats story (vol 1, ‘बकरियों के एक झुण्ड में बाघिन’) — good for a ज्ञान/स्वरूप week; frog story still for wk 37. `paath-link.js` now also runs `plain()` on the quote (so `\[बस\]` at the start of a quote links). Avoided on purpose: udiya’s line contrasting bhakti with ‘आर्यसमाजी’ (sectarian), and his kirtan line about separate groups by caste. Caution: `cand.js`/`c2.sh` output is cut at a set width — always print the full vachan (`node -e` on vachans.json) or grep the book before quoting the end of a passage; never complete a truncated line from memory. “NO FLASH” on a link without `/f/` = the quote is itself a chapter heading (wk 6, wk 25) — expected. Batch size: 4 weeks (agreed with the user), ending on section boundaries where possible. RK ‘सब मत उसी के रास्ते’ passages (जल/वाटर/पानी etc.) are saved for the later week with that angle. Year done; any later fix to a week needs a `sw.js` bump. Also used: RK snake ‘फुफकार’ story (wk 17), Hanuman ‘अंश/दास/तुम्हीं मैं’ (wk 15), the cat-and-camel ज्ञान-अहंकार story (wk 14). `paath-verify.js` now runs `plain()` on quotes too (so `\[` in a quote matches the book). Already used, don’t repeat: Gita 2.62–63 (wk 10), 3.37 & 16.21 (wks 12–13), the rich man’s maid (wk 4), धन की तीन गतियाँ (wk 13). Link test `/tmp/lk4.js`: “WRONG PARA” on a verse with a footnote number in it (e.g. Gita 2.58 “जिमि107”) is a test artefact — the link lands right. Saved for 37 (शरणागति और प्रभु-इच्छा): Ramakrishna’s frog story (रामकृष्णवचनामृत 2, “राम स्वयं मुझे मार रहे हैं”).

**App:** card “इस हफ़्ते का पाठ” on आज (week = day-of-year ÷ 7, capped at 52); `#/paath` lists all 52 by section (unwritten ones faded, current marked, ✎ if the reader wrote reflections); `#/paath/N` renders the md in the reader’s typography with prev/next. Every written week stays open, past or future. Source lines (`p.src`) sit small, faded and indented under each quote, showing only the book name; the link opens the exact paragraph. At the bottom, **आपके विचार** — a textarea saved (and editable) in the `notes` store under key `paath:N`, so it also appears in संग्रह › मनन (links back to the week). `book.js inline()`: links starting `#/` are real app links (not in-book anchors). **v42:** सुनें button in the top bar reads the week aloud with the reader’s voice engine (`readables()` skips `.paath p.src`; page article has `id="chapter"`); “यह पाठ किसी को भेजें” uses `navigator.share`, else copies the link; search (`paathDocs()`) adds a “हफ़्ते के पाठों में” section (exact hits only) linking to the week.

**Writing a week:**
1. Candidates: वचन by topic/words, then full-book passages for famous images not among the वचन. Read each passage whole before choosing.
2. Shape: 5–6 min (≈ 750–900 words). Opening lines preview the parts; connecting lines in everyday Hindi (साल, हफ़्ता); they preview or draw threads together — never preach, never reconcile doctrines in our voice, never speak for “all saints/ग्रन्थ” from one book, never describe a quote as saying more than it does. No disclaimer line. Ends with **इस हफ़्ते** — सोचने के लिए and/or करने के लिए (whatever the material gives), then a one-line preview of next week.
3. `node tools/paath-link.js books/paath/hafta-NN.md` (a quote that is a chapter’s own title links to that chapter’s start, without `/f/`) then `node tools/paath-verify.js …` → 0 problems (every quoted paragraph verbatim in the credited book; credit the book title, never a person).
4. Fidelity pass on own lines; trim if > ~900 words (drop quotes that repeat a point).
5. `node tools/paath-index.js`; browser-test the links (all 95 so far land on the right paragraph with the quote on screen — the reader’s `f` mode scrolls to the words themselves inside long paragraphs via `textRect`).
- Leave out passages on caste, Brahmin dress, women’s conduct and similar period-bound rules; they are in the books but never a week’s material. If a good verse carries such a line inside it (e.g. a list of “untrustworthy things” that includes women), quote only the sentences before it.
- Check what a verse actually means before placing it: “देवता एक ही हो, विष्णु हों या शिव” is about one-pointed devotion, not the unity of forms.
- If an angle in the map has no real material (e.g. नीलकण्ठ), drop it and update `naksha.txt` (then `paath-index.js`).

## Known issues / decisions

- **GitHub Pages + `---` front matter** hid the वचन files: fixed (comments instead; app falls back to numbered sayings if a file fails).
- **Android install** showed “already installed / couldn't open”; it also happened with an older app, so it's on the phone side (Chrome/WebAPK after an update). Advice given: restart, update Chrome/WebView/Play services, uninstall leftover “स्वाध्याय” (bottom of the app list), clear site data, Install app. Manifest now has PNG icons and its own `id`.
- Browser speech stops when the screen locks on iPhone; recordings (`tools/make-audio.js`) are the reliable background option.
- Progress is keyed by sitting number; when sittings change, `migrateLayout` (app.js) moves read marks, notes, place and saved links using each sitting's opening words (`layout:<slug>` in storage; `books/layout-legacy.json` holds the pre-Nov-2 layouts).
- Research behind habit features: weekly streak (Silverman & Barasch 2023), recall before reveal (Rowland 2014), reading-time intention (Gollwitzer & Sheeran 2006), habit ≈ 66 days, a missed day doesn't matter (Lally).

## Ideas not done yet (only if asked)

Search across all books · a share link that opens a specific वचन · a gentle “book finished” recap of saved items · curating उड़िया बाबा's 938 वचन down to the best ~250 · large-text high-contrast mode · moving backup/restore to the संग्रह page.

---

**My request:**
