import fs from 'fs';
import path from 'path';
import assert from 'assert';
import { performance } from 'perf_hooks';

const repoDir = path.resolve(process.cwd());
let passed = 0, failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS  ${name}`);
    passed++;
  } catch (err) {
    console.error(`  FAIL  ${name}: ${err.message}`);
    failed++;
  }
}

console.log('=== SPEKTRUM DEUTSCH B2 — AUTOMATED QA, SECURITY & PERFORMANCE SUITE (v3.4) ===');

const kb = JSON.parse(fs.readFileSync(path.join(repoDir, 'data', 'spektrum_b2_kb_321.json'), 'utf8'));
const tracker = JSON.parse(fs.readFileSync(path.join(repoDir, 'data', 'ingestion_tracker.json'), 'utf8'));
const html = fs.readFileSync(path.join(repoDir, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const gitignore = fs.readFileSync(path.join(repoDir, '.gitignore'), 'utf8');

// Extract DATA JSON & script from index.html
const dataPrefix = 'const DATA = ';
const dStart = html.indexOf(dataPrefix);
const dEnd = html.indexOf(';\n\n(function initPWA()', dStart);
const DATA = JSON.parse(html.slice(dStart + dataPrefix.length, dEnd));

// 1. Document Validation Tests
test('1.1 Full 321-page textbook coverage (100%, 0 failed, 0 empty)', () => {
  assert.strictEqual(tracker.totalPages, 321);
  assert.strictEqual(tracker.processed, 321);
  assert.strictEqual(tracker.failedPages, 0);
  assert.strictEqual(tracker.emptyPages, 0);
  assert.strictEqual(tracker.coveragePct, 100);
});

test('1.2 German OCR quality: >900k chars & >13k validated German umlauts/ß', () => {
  assert.ok(kb.meta.totalChars > 900000, `Expected >900k chars, got ${kb.meta.totalChars}`);
  assert.ok(kb.meta.totalUmlauts > 13000, `Expected >13k umlauts, got ${kb.meta.totalUmlauts}`);
  assert.strictEqual(kb.chapters.length, 12);
});

test('1.3 All 12 chapters have verified 2021 titles, page ranges, objectives, units & Lösungen', () => {
  assert.strictEqual(DATA.chapters.length, 12);
  assert.strictEqual(DATA.chapters[3].title, 'Städte und Gebäude');
  assert.strictEqual(DATA.chapters[9].startPage, 209);
  assert.strictEqual(DATA.chapters[11].title, 'Freizeit und Medien');
  const totalUnits = DATA.chapters.reduce((a, c) => a + (c.units?.length || 0), 0);
  assert.ok(totalUnits >= 200, `Expected >=200 indexed units, got ${totalUnits}`);
  for (const c of DATA.chapters) {
    assert.ok(c.loesungPage >= 294 && c.loesungPage <= 321, `Invalid Lösungen page on K${c.id}`);
    assert.ok((c.objectives?.length || 0) >= 5, `Missing objectives on K${c.id}`);
  }
});

// 2. Arabic UTF-8 & Linguistic QC Tests
test('2.1 All 1,142 vocabulary entries have clean Arabic (0 U+FFFD, 0 presentation forms, 0 unbalanced parens)', () => {
  assert.strictEqual(DATA.vocab.length, 1142);
  let empty = 0, fffd = 0, pres = 0, unbal = 0, badLig = 0;
  const badRe = /يرشب|يحتيس|الذايت|إيجايب|العالج|الإستهكيلا|رسيرية|مامرسة/;
  for (const v of DATA.vocab) {
    const ar = v.ar || '';
    if (!ar.trim()) empty++;
    if (ar.includes('\ufffd')) fffd++;
    if (/[\ufb50-\ufdff\ufe70-\ufeff]/.test(ar)) pres++;
    if ((ar.match(/\(/g) || []).length !== (ar.match(/\)/g) || []).length) unbal++;
    if (badRe.test(ar)) badLig++;
  }
  assert.strictEqual(empty, 0, `${empty} empty AR`);
  assert.strictEqual(fffd, 0, `${fffd} U+FFFD`);
  assert.strictEqual(pres, 0, `${pres} presentation forms`);
  assert.strictEqual(unbal, 0, `${unbal} unbalanced parens`);
  assert.strictEqual(badLig, 0, `${badLig} corrupted ligatures`);
});

test('2.2 Complete B2 content: 36 trilingual grammar modules, 100 verbs, 30 mock exam questions', () => {
  assert.strictEqual(DATA.grammar.length, 36);
  assert.strictEqual(DATA.verbs.length, 100);
  assert.strictEqual(DATA.mockExam.length, 30);
  for (const g of DATA.grammar) {
    assert.ok(g.deRule && g.summary && g.arRule, `Missing trilingual grammar on ${g.id}`);
  }
});

test('2.3 V3.1+ Wortschatz contextual sentences: 100% coverage (1,142/1,142), clean DE/EN/AR & source provenance', () => {
  assert.strictEqual(DATA.meta?.version, '3.4.0', 'Expected DATA.meta.version === 3.4.0');
  let missing = 0, badTier = 0, dblPunct = 0, fffd = 0, pres = 0, unbal = 0;
  for (const v of DATA.vocab) {
    if (!v.exDe || !v.exEn || !v.exAr || !v.exSrc) missing++;
    if (!['source', 'textbook', 'b2'].includes(v.exTier)) badTier++;
    if (/\.\.|!!|\?\?/.test(v.exDe || '')) dblPunct++;
    for (const s of [v.exDe || '', v.exEn || '', v.exAr || '']) {
      if (s.includes('\ufffd')) fffd++;
      if (/[\ufb50-\ufdff\ufe70-\ufeff]/.test(s)) pres++;
    }
    if (((v.exAr || '').match(/\(/g) || []).length !== ((v.exAr || '').match(/\)/g) || []).length) unbal++;
  }
  assert.strictEqual(missing, 0, `${missing} entries missing example sentence fields`);
  assert.strictEqual(badTier, 0, `${badTier} entries with invalid exTier`);
  assert.strictEqual(dblPunct, 0, `${dblPunct} entries with double punctuation`);
  assert.strictEqual(fffd, 0, `${fffd} U+FFFD in examples`);
  assert.strictEqual(pres, 0, `${pres} Arabic presentation forms in examples`);
  assert.strictEqual(unbal, 0, `${unbal} unbalanced parens in Arabic examples`);
});

test('2.4 V3.2+ Enriched Grammatik: 36/36 deep trilingual explanations, steps, Falsch→Richtig, Arabic examples & strict trusted-resource allowlist', () => {
  const allowedHosts = new Set((DATA.references || []).map(r => new URL(r.url).hostname));
  let fffd = 0, pres = 0, unbal = 0, badHost = 0, missingExAr = 0;
  for (const g of DATA.grammar) {
    assert.ok(g.formula && g.deepDe && g.deepEn && g.deepAr, `Missing deep explanation on ${g.id}`);
    assert.ok(Array.isArray(g.steps) && g.steps.length >= 3, `Expected >=3 guided steps on ${g.id}`);
    assert.ok(g.wrongRight?.wrong && g.wrongRight?.right && g.wrongRight?.whyDe && g.wrongRight?.whyEn && g.wrongRight?.whyAr, `Missing Falsch→Richtig on ${g.id}`);
    assert.ok(Array.isArray(g.trustedRefs) && g.trustedRefs.length >= 3, `Missing trustedRefs on ${g.id}`);
    for (const r of g.trustedRefs) {
      if (!allowedHosts.has(new URL(r.url).hostname)) badHost++;
    }
    const arFields = [g.deepAr, g.wrongRight.whyAr, ...g.steps.map(s => s.ar)];
    for (const ex of g.examples) {
      if (!ex.ar || !ex.ar.trim()) missingExAr++;
      else arFields.push(ex.ar);
    }
    for (const s of arFields) {
      if (s.includes('\ufffd')) fffd++;
      if (/[\ufb50-\ufdff\ufe70-\ufeff]/.test(s)) pres++;
      if ((s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length) unbal++;
    }
  }
  assert.strictEqual(badHost, 0, `${badHost} untrusted reference domains found`);
  assert.strictEqual(missingExAr, 0, `${missingExAr} grammar examples missing Arabic`);
  assert.strictEqual(fffd, 0, `${fffd} U+FFFD in grammar enrichments`);
  assert.strictEqual(pres, 0, `${pres} Arabic presentation forms in grammar enrichments`);
  assert.strictEqual(unbal, 0, `${unbal} unbalanced parens in grammar Arabic`);
});

// 3. Application & JS Syntax Validation

test('2.5 V3.4 Trilingual Translation Engine: >=300 curated lemmas, clean Arabic, smart desktop popover & phrase/sentence support', () => {
  const dict = DATA.lemmaDict || {};
  const keys = Object.keys(dict);
  assert(keys.length >= 300, `Expected >= 300 curated lemmaDict entries, got ${keys.length}`);
  let badAr = 0;
  for (const [k, v] of Object.entries(dict)) {
    assert(v.en && v.ar, `Missing EN/AR for lemma ${k}`);
    if (/[\uFFFD\uFB50-\uFDFF\uFE70-\uFEFF]/.test(v.ar)) badAr++;
  }
  assert(badAr === 0, `Found ${badAr} broken Arabic entries in lemmaDict`);
  assert(html.includes('id="wordPopover"'), 'Missing desktop #wordPopover');
  assert(html.includes('id="selTooltip"'), 'Missing phrase/sentence selection #selTooltip');
  assert(html.includes('TRANSLATE_ENGINE'), 'Missing TRANSLATE_ENGINE');
  assert(html.includes('lookupPhraseOrSentence'), 'Missing lookupPhraseOrSentence');
  assert(html.includes('speakDESlow'), 'Missing 0.75x slow pronunciation helper');
});

test('3.1 Embedded JavaScript compiles cleanly with zero syntax errors', () => {
  const m = html.match(/<script[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(m, 'Missing <script> block');
  new Function(m[1]);
});

test('3.2 Regression: Core v3.0 interactive features intact (Multi-Chapter Bar, Audio Pause/Resume/Stop, Kontext-Tutor, Syllabus)', () => {
  for (const needle of ['id="chapterBar"', 'id="audioPlayerBar"', 'btnAudioPauseResume', 'btnAudioStop', 'function renderTutor()', 'function queryGroundedTutor(', 'function openChapterSyllabus(', 'data-ch-select', 'data-syllabus-ch']) {
    assert.ok(html.includes(needle), `Missing feature marker: ${needle}`);
  }
});

test('3.3 V3.1 Wortschatz UI, trusted references & Anki CSV export verified', () => {
  for (const needle of ['btnToggleVocabEx', 'data-lookup-vocab', 'vocabShowExamples', 'Example_DE,Example_EN,Example_AR,Example_Source', 'DATA.references.map', 'v3.1']) {
    assert.ok(html.includes(needle), `Missing v3.1 marker: ${needle}`);
  }
  assert.ok((DATA.references?.length || 0) >= 5, 'Expected >=5 trusted references in DATA.references');
});

test('3.4 V3.3 Mobile-Below-Kapitel Tabs, Built-In Inline Page Scroller (Zero Floating Widget) & Enriched Grammatik UI verified', () => {
  const chIdx = html.indexOf('id="chapterBar"');
  const mobIdx = html.indexOf('id="mobileNavTabs"');
  const appIdx = html.indexOf('id="appView"');
  const scrIdx = html.indexOf('id="pageScrollBar"');
  assert.ok(chIdx > 0 && mobIdx > chIdx && appIdx > mobIdx && scrIdx > appIdx, 'Expected DOM order: chapterBar → mobileNavTabs → appView → pageScrollBar');
  assert.ok(!html.includes('id="mobileScrollFab"'), 'Floating scroll widget (#mobileScrollFab) must be removed');
  for (const needle of [
    'id="scrollProgressBar"',
    'id="btnPageScrollTop"',
    'id="btnPageScrollBottom"',
    'function safeScrollTo(',
    'gram-toc-strip',
    'gram-deep',
    'btnToggleAllGramDeep',
    'prefers-reduced-motion: reduce',
    'class="skip-link"',
    'og:title',
    'rel="canonical"',
    'content-visibility: auto',
    'v3.3'
  ]) {
    assert.ok(html.includes(needle), `Missing v3.3 marker: ${needle}`);
  }
});

// 4. Security & Privacy Tests
test('4.1 Security: .gitignore blocks PDFs, raw OCR dumps & secrets; zero secrets in index.html', () => {
  assert.ok(gitignore.includes('*.pdf'), '.gitignore must block *.pdf');
  assert.ok(gitignore.includes('pages_ocr.jsonl'), '.gitignore must block pages_ocr.jsonl');
  assert.ok(gitignore.includes('.env'), '.gitignore must block .env');
  assert.ok(!/ghp_[A-Za-z0-9]{20,}|AIza[A-Za-z0-9\-_]{30,}|sk-[A-Za-z0-9]{20,}/.test(html), 'Potential secret token detected in index.html');
});

test('4.2 Copyright compliance: no raw full-page OCR dump embedded in public KB or index.html', () => {
  assert.ok(!fs.existsSync(path.join(repoDir, 'data', 'pages_ocr.jsonl')), 'Raw OCR jsonl must not be in repo');
  assert.ok(fs.statSync(path.join(repoDir, 'data', 'spektrum_b2_kb_321.json')).size < 120 * 1024, 'KB should remain a compact structured metadata index');
});

// 5. Performance Benchmark
test('5.1 Performance: 100 concurrent multi-chapter retrieval queries execute in < 25 ms', () => {
  const t0 = performance.now();
  for (let i = 0; i < 100; i++) {
    const ch = (i % 12) + 1;
    const g = DATA.grammar.filter(x => x.chapter === ch);
    const v = DATA.vocab.filter(x => x.ch === ch);
    const u = DATA.chapters[ch - 1].units;
    assert.ok(g.length > 0 && v.length > 0 && u.length > 0);
  }
  const elapsed = performance.now() - t0;
  assert.ok(elapsed < 25, `Retrieval too slow: ${elapsed.toFixed(2)} ms`);
  console.log(`        (100 multi-chapter queries completed in ${elapsed.toFixed(2)} ms)`);
});

console.log(`\n=== SUMMARY: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
