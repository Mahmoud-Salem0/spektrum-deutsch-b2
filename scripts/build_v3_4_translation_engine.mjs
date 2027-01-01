import fs from 'node:fs';
import path from 'node:path';
import { CORE_LEXICON } from './core_lexicon_v34.mjs';

const INDEX_PATH = path.resolve('index.html');
let html = fs.readFileSync(INDEX_PATH, 'utf8');

// 1. Parse and enrich DATA.lemmaDict + DATA.meta.version
const dataMatch = html.match(/const DATA = (\{[\s\S]*?\});\n/);
if (!dataMatch) throw new Error('Could not locate const DATA = {...}; in index.html');
const DATA = JSON.parse(dataMatch[1]);

const existingDict = DATA.lemmaDict || {};
let addedCount = 0;
for (const [k, v] of Object.entries(CORE_LEXICON)) {
  const lk = k.toLowerCase();
  if (!existingDict[lk]) {
    existingDict[lk] = v;
    addedCount++;
  } else if (!existingDict[lk].note && v.note) {
    existingDict[lk].note = v.note;
  }
}
DATA.lemmaDict = existingDict;
DATA.meta = DATA.meta || {};
DATA.meta.version = '3.4.0';
DATA.meta.translationEngine = {
  version: '3.4.0',
  curatedLemmaCount: Object.keys(existingDict).length,
  supportsPhrasesAndSentences: true,
  desktopSmartPopover: true,
  mobileBottomSheet: true,
};

html = html.replace(dataMatch[0], `const DATA = ${JSON.stringify(DATA)};\n`);

// 2. Update visible version markers to v3.4.0
html = html.replace(/Mastery Studio · v3\.3(\.1)?<\/title>/, 'Mastery Studio · v3.4.0</title>');
html = html.replace(/Mastery Studio \(v3\.3(\.1)?\)">/, 'Mastery Studio (v3.4.0)">');
html = html.replace(/Komplett · Kapitel 1–12 · <strong>v3\.3(\.1)?<\/strong>/, 'Komplett · Kapitel 1–12 · <strong>v3.4.0</strong>');
html = html.replace(/>v3\.3(\.1)?<\/span><\/h1>/, '>v3.4.0</span></h1>');
html = html.replace(/<span class="pill" style="font-size:11px;opacity:0\.85;">v3\.3(\.1)?<\/span>/, '<span class="pill" style="font-size:11px;opacity:0.85;">v3.4.0</span>');

// 3. Inject v3.4.0 Popover & Selection Tooltip CSS right before </style>
const v34Css = `
/* === v3.4.0 Smart Desktop Popover, Selection Tooltip & Enhanced Word/Sentence Translation === */
.w-tok {
  cursor: pointer;
  border-radius: 4px;
  padding: 0 1px;
  transition: background-color 0.14s ease, color 0.14s ease;
}
.w-tok:hover, .w-tok:focus-visible {
  background: rgba(29, 78, 216, 0.12);
  color: var(--accent);
  outline: none;
}
[data-theme="dark"] .w-tok:hover, [data-theme="dark"] .w-tok:focus-visible {
  background: rgba(96, 165, 250, 0.18);
}
.word-popover {
  position: fixed;
  z-index: 90;
  width: min(440px, calc(100vw - 24px));
  max-height: min(74vh, 560px);
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22), 0 4px 14px rgba(15, 23, 42, 0.08);
  padding: 16px 18px;
  display: none;
  animation: popFadeIn 0.14s ease-out;
}
[data-theme="dark"] .word-popover {
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.14);
}
.word-popover.open { display: block; }
@keyframes popFadeIn {
  from { opacity: 0; transform: translateY(4px) scale(0.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.sel-tooltip {
  position: fixed;
  z-index: 92;
  display: none;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 999px;
  background: #0f172a;
  color: #f8fafc;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.32);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
}
.sel-tooltip.open { display: inline-flex; }
.sel-tooltip button {
  background: transparent;
  color: #f8fafc;
  border: none;
  border-radius: 999px;
  padding: 5px 10px;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  min-height: 30px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.sel-tooltip button:hover { background: rgba(255, 255, 255, 0.14); }
.sel-tooltip .sel-primary { background: #2563eb; color: #fff; }
.sel-tooltip .sel-primary:hover { background: #1d4ed8; }
.tr-meaning-box {
  margin-top: 10px;
  padding: 11px 13px;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tr-note-box {
  margin-top: 8px;
  padding: 9px 12px;
  border-radius: 10px;
  background: rgba(29, 78, 216, 0.06);
  border-left: 3px solid var(--accent);
  font-size: 12.5px;
  line-height: 1.5;
}
[data-theme="dark"] .tr-note-box {
  background: rgba(96, 165, 250, 0.1);
}
.tr-breakdown-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}
.tr-word-chip {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding: 6px 9px;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  font-size: 12px;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s, background 0.15s;
}
.tr-word-chip:hover { border-color: var(--accent); background: var(--surface); }
.tr-gram-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 9px;
  border-radius: 8px;
  font-size: 12px;
  background: rgba(15, 118, 110, 0.1);
  color: var(--emerald);
  border: 1px solid rgba(15, 118, 110, 0.25);
  margin: 4px 4px 0 0;
}
.btn-explain-sent {
  padding: 3px 7px !important;
  min-height: 28px !important;
  font-size: 11.5px !important;
  border-radius: 8px !important;
}
@media print {
  .word-popover, .sel-tooltip { display: none !important; }
}
`;

if (!html.includes('.word-popover {')) {
  html = html.replace('</style>', v34Css + '\n</style>');
}

// 4. Add #wordPopover and #selTooltip containers right after #sheetBackdrop
const sheetAnchor = '<div class="sheet-backdrop" id="sheetBackdrop">';
if (!html.includes('id="wordPopover"')) {
  const popoverHtml = `
<div id="wordPopover" class="word-popover no-print" role="dialog" aria-modal="false" aria-label="Wort- und Satzübersetzung"></div>
<div id="selTooltip" class="sel-tooltip no-print" role="toolbar" aria-label="Auswahl übersetzen">
  <button type="button" class="sel-primary" id="btnSelExplain">🌐 Übersetzen &amp; Erklären</button>
  <button type="button" id="btnSelSpeak" title="Auswahl vorlesen">🔊</button>
</div>
`;
  html = html.replace(sheetAnchor, popoverHtml + sheetAnchor);
}

// 5. Enhance Verb & Redemittel views so German sentences are interactive with renderDE() + inline explain button
html = html.replace(
  '<div style="margin-top:8px;font-size:13px;color:var(--text-muted);">${esc(v.ex)}</div>',
  '<div style="margin-top:8px;font-size:13px;color:var(--text-muted);" data-sentence="${esc(v.ex)}">${renderDE(v.ex)} <button class="btn btn-sm btn-explain-sent" data-explain-sentence="${esc(v.ex)}" title="Satz übersetzen &amp; grammatisch erklären">🌐 Satz</button></div>'
);
html = html.replace(
  '<div style="font-size:15px;font-weight:700;">${renderDE(r.de)}</div>',
  '<div style="font-size:15px;font-weight:700;" data-sentence="${esc(r.de)}">${renderDE(r.de)} <button class="btn btn-sm btn-explain-sent" data-explain-sentence="${esc(r.de)}" title="Ausdruck &amp; Satzstruktur erklären">🌐</button></div>'
);

// 6. Replace lookupWord() with the full v3.4.0 TRANSLATE_ENGINE + Desktop Smart Popover + Phrase/Sentence Support
const oldLookupStart = html.indexOf('function lookupWord(rawWord) {');
const oldLookupEnd = html.indexOf('function toggleBookmark(item) {');
if (oldLookupStart === -1 || oldLookupEnd === -1) {
  throw new Error('Could not find lookupWord() block boundaries');
}

const newTranslationEngine = `
// === v3.4.0 Unified Trilingual Translation, Contextual Explanation & Interactive Pop-Up Engine ===
const TRANSLATE_ENGINE = (() => {
  const lemmaMap = new Map();
  const verbIndex = new Map();
  const vocabHeadIndex = new Map();
  const sentenceCorpus = [];

  function norm(s) {
    return String(s || "").toLowerCase().replace(/[„“"«»()\\[\\].,;:!?…—–]/g, " ").replace(/\\s+/g, " ").trim();
  }

  function cleanHeadword(de) {
    return String(de || "")
      .replace(/^(der|die|das|ein|eine|sich|etwas|jemandem|jemanden|jdn\\.?|jdm\\.?)\\s+/i, "")
      .split(/[,/()]/)[0]
      .trim();
  }

  // 1. Index DATA.lemmaDict
  Object.entries(DATA.lemmaDict || {}).forEach(([k, v]) => {
    lemmaMap.set(k.toLowerCase(), { ...v, source: "B2-Kernlexikon" });
  });

  // 2. Index DATA.verbs (100 B2 verbs with Rektion/Kasus/da-wo)
  (DATA.verbs || []).forEach(v => {
    const raw = String(v.verb || "");
    const inf = raw.replace(/^sich\\s+/i, "").split(/\\s+/)[0].toLowerCase().replace(/[^a-zäöüß]/g, "");
    if (inf) {
      verbIndex.set(inf, v);
      if (!lemmaMap.has(inf)) {
        lemmaMap.set(inf, {
          lemma: raw,
          pos: "Verb (" + (v.kase || "B2") + ")",
          en: v.en || "",
          ar: v.ar || "",
          note: "Rektion: " + raw + (v.dawo ? " · Pronominaladverb: " + v.dawo : "") + (v.person ? " · Frage: " + v.person : ""),
          ex: v.ex || "",
          ch: v.ch,
          source: "Verben & Rektion · Kap. " + v.ch
        });
      }
    }
    if (v.ex) {
      sentenceCorpus.push({ de: v.ex, en: v.en || "", ar: v.ar || "", ch: v.ch, src: "Verb-Beispiel · Kap. " + v.ch, normDe: norm(v.ex), extra: raw + " (" + (v.kase || "") + ")" });
    }
  });

  // 3. Index DATA.vocab (1,142 entries + contextual sentences)
  (DATA.vocab || []).forEach(v => {
    const head = cleanHeadword(v.de);
    const firstWord = head.split(/\\s+/)[0].toLowerCase().replace(/[^a-zäöüß]/g, "");
    if (firstWord && head.split(/\\s+/).length <= 2) {
      if (!vocabHeadIndex.has(firstWord)) vocabHeadIndex.set(firstWord, v);
    }
    sentenceCorpus.push({ de: v.de, en: v.en || "", ar: v.ar || "", ch: v.ch, src: "Wortschatz · Kap. " + v.ch, normDe: norm(v.de), topic: v.topic || "" });
    if (v.exDe) {
      sentenceCorpus.push({ de: v.exDe, en: v.exEn || "", ar: v.exAr || "", ch: v.ch, src: v.exSrc || ("B2-Beispiel · Kap. " + v.ch), normDe: norm(v.exDe), topic: v.topic || "" });
    }
  });

  // 4. Index DATA.redemittel (32 B2 speaking/writing expressions)
  (DATA.redemittel || []).forEach(r => {
    sentenceCorpus.push({ de: r.de, en: r.en || "", ar: r.ar || "", ch: r.ch, src: "Redemittel (" + (r.stage || r.cat || "B2") + ") · Kap. " + r.ch, normDe: norm(r.de) });
  });

  // 5. Index DATA.grammar (36 modules + all 61+ trilingual examples)
  (DATA.grammar || []).forEach(g => {
    (g.examples || []).forEach(ex => {
      if (ex && ex.de) {
        sentenceCorpus.push({ de: ex.de, en: ex.en || "", ar: ex.ar || "", ch: g.chapter, src: "Grammatik (" + g.title + ") · Kap. " + g.chapter, normDe: norm(ex.de), gramId: g.id, gramFormula: g.formula || "" });
      }
    });
  });

  // 6. Index DATA.chapters
  (DATA.chapters || []).forEach(c => {
    sentenceCorpus.push({ de: c.title, en: c.en || "", ar: c.ar || "", ch: c.id, src: "Kapitel " + c.id + " Titel", normDe: norm(c.title) });
  });

  const SEP_PREFIXES = ["zurück", "weiter", "zusammen", "vorbei", "heraus", "herein", "hinaus", "hinein", "durch", "unter", "über", "nach", "fest", "frei", "teil", "voll", "auf", "aus", "bei", "ein", "hin", "her", "los", "mit", "vor", "weg", "ab", "an", "um", "zu"];

  function generateMorphCandidates(lw) {
    const out = [lw];
    const add = (w) => { if (w && w.length >= 2 && !out.includes(w)) out.push(w); };

    // Basic inflections (noun/adj/verb endings)
    const strips = ["enden", "ender", "endes", "ende", "test", "ten", "tet", "est", "end", "ern", "eln", "en", "er", "es", "em", "st", "te", "e", "n", "s", "t"];
    for (const suf of strips) {
      if (lw.endsWith(suf) && lw.length - suf.length >= 3) {
        const stem = lw.slice(0, -suf.length);
        add(stem);
        add(stem + "en");
        add(stem + "n");
        add(stem + "e");
      }
    }

    // Past participle: ge-...-t / ge-...-en
    if (lw.startsWith("ge") && lw.length >= 5) {
      const inner = lw.slice(2);
      if (inner.endsWith("et")) add(inner.slice(0, -2) + "en");
      if (inner.endsWith("t")) add(inner.slice(0, -1) + "en");
      if (inner.endsWith("en")) add(inner);
    }

    // Separable prefix Partizip II: abgelehnt -> ablehnen, eingehalten -> einhalten
    for (const pref of SEP_PREFIXES) {
      if (lw.startsWith(pref + "ge") && lw.length > pref.length + 4) {
        const rest = lw.slice(pref.length + 2);
        if (rest.endsWith("et")) add(pref + rest.slice(0, -2) + "en");
        if (rest.endsWith("t")) add(pref + rest.slice(0, -1) + "en");
        if (rest.endsWith("en")) add(pref + rest);
      }
    }

    // Umlaut plural/comparative recovery: Wünsche -> Wunsch, Sätze -> Satz
    const deUmlaut = lw.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
    if (deUmlaut !== lw) {
      add(deUmlaut);
      for (const suf of ["en", "er", "e", "n", "s"]) {
        if (deUmlaut.endsWith(suf) && deUmlaut.length - suf.length >= 3) add(deUmlaut.slice(0, -suf.length));
      }
    }
    return out;
  }

  function guessMorphology(rawWord) {
    const lw = rawWord.toLowerCase();
    const isCap = /^[A-ZÄÖÜ]/.test(rawWord);
    if (/(ung|heit|keit|schaft|tion|sion|ität|anz|enz|ik)$/.test(lw)) {
      return { pos: "Nomen (die, f.)", note: "Nomen auf -ung/-heit/-keit/-schaft/-tion/-ität sind im Deutschen immer feminin (die)." };
    }
    if (/(chen|lein|ment|tum|um)$/.test(lw)) {
      return { pos: "Nomen (das, n.)", note: "Nomen auf -chen/-lein/-ment sind im Deutschen in der Regel Neutrum (das)." };
    }
    if (/(ismus|ling|or|ist)$/.test(lw) && isCap) {
      return { pos: "Nomen (der, m.)", note: "Nomen auf -ismus/-ling/-or/-ist sind in der Regel maskulin (der)." };
    }
    if (lw.endsWith("ieren") || lw.endsWith("iert")) {
      return { pos: "Verb (-ieren)", note: "Verben auf -ieren bilden das Partizip II ohne «ge-» (z. B. informiert, studiert)." };
    }
    if (/(bar|lich|ig|isch|los|voll|sam|haft)$/.test(lw) && !isCap) {
      return { pos: "Adjektiv", note: "Typisches deutsches Adjektivsuffix (-bar/-lich/-ig/-isch/-los/-voll)." };
    }
    if (isCap) return { pos: "Nomen / Satzanfang", note: "Großgeschriebenes Wort (Nomen oder Satzanfang)." };
    return { pos: "Deutsches Wort", note: "Klicke auf Duden / DWDS / LEO / Almaany unten für die vollständige Wörterbuch-Prüfung." };
  }

  function splitCompound(lw) {
    if (lw.length < 8) return null;
    for (let i = 4; i <= lw.length - 4; i++) {
      const leftRaw = lw.slice(0, i);
      const right = lw.slice(i);
      const leftClean = leftRaw.endsWith("s") && leftRaw.length >= 5 && lemmaMap.has(leftRaw.slice(0, -1))
        ? leftRaw.slice(0, -1)
        : (leftRaw.endsWith("n") && leftRaw.length >= 5 && lemmaMap.has(leftRaw.slice(0, -1)) ? leftRaw.slice(0, -1) : leftRaw);
      const lHit = lemmaMap.get(leftClean) || vocabHeadIndex.get(leftClean);
      const rHit = lemmaMap.get(right) || vocabHeadIndex.get(right);
      if (lHit && rHit) {
        return { left: leftClean, lHit, right, rHit };
      }
    }
    return null;
  }

  function resolveWord(rawWord) {
    const clean = String(rawWord || "").replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g, "");
    if (!clean) return null;
    const lw = clean.toLowerCase();
    const cands = generateMorphCandidates(lw);

    let direct = null;
    let matchedVia = "exact";
    for (const c of cands) {
      if (lemmaMap.has(c)) {
        direct = lemmaMap.get(c);
        matchedVia = c === lw ? "exact" : "lemma (" + c + ")";
        break;
      }
    }
    let verbHit = null;
    for (const c of cands) {
      if (verbIndex.has(c)) { verbHit = verbIndex.get(c); break; }
    }
    let vocabDirect = null;
    if (!direct) {
      for (const c of cands) {
        if (vocabHeadIndex.has(c)) {
          vocabDirect = vocabHeadIndex.get(c);
          matchedVia = "wortschatz (" + c + ")";
          break;
        }
      }
    }

    // Collect relevant Spektrum B2 vocabulary & expression matches
    const vocabMatches = (DATA.vocab || []).filter(v => {
      const vd = v.de.toLowerCase();
      return vd.includes(lw) || (cands[1] && cands[1].length >= 4 && vd.includes(cands[1]));
    }).slice(0, 4);

    const compound = (!direct && !vocabDirect) ? splitCompound(lw) : null;
    const morph = guessMorphology(clean);

    return {
      clean,
      lw,
      direct,
      verbHit,
      vocabDirect,
      vocabMatches,
      compound,
      morph,
      matchedVia
    };
  }

  function detectB2GrammarFeatures(text) {
    const t = String(text || "");
    const lt = t.toLowerCase();
    const features = [];
    const subMatch = lt.match(/\\b(dass|weil|obwohl|obgleich|während|bevor|nachdem|sobald|solange|indem|damit|sodass|falls|sofern|wenn|ob)\\b/);
    if (subMatch) {
      features.push({ label: "Nebensatz («" + subMatch[1] + "» → Verb am Ende)", detail: "Die Subjunktion «" + subMatch[1] + "» leitet einen Nebensatz ein; das konjugierte Verb steht am Satzende." });
    }
    if (/\\b(wird|werden|wurde|wurden|worden)\\b/.test(lt) && /\\b([a-zäöüß]*ge[a-zäöüß]+(t|en)|[a-zäöüß]+iert)\\b/.test(lt)) {
      features.push({ label: "Vorgangspassiv (werden + Partizip II)", detail: "Handlung steht im Vordergrund; Agens optional mit «von + Dat.» oder «durch + Akk.»." });
    }
    if (/\\b(würde|würden|wäre|wären|hätte|hätten|könnte|könnten|sollte|sollten|müsste|müssten)\\b/.test(lt)) {
      features.push({ label: "Konjunktiv II", detail: "Drückt irreale Bedingungen, Wünsche, Vermutungen oder höfliche Empfehlungen aus." });
    }
    const genPrep = lt.match(/\\b(wegen|trotz|aufgrund|während|anhand|innerhalb|außerhalb|statt|anstatt)\\b/);
    if (genPrep) {
      features.push({ label: "Genitiv-Präposition («" + genPrep[1] + "» + Gen.)", detail: "B2-Nominalstil: «" + genPrep[1] + "» verlangt standardsprachlich den Genitiv." });
    }
    if (/\\bsich\\b/.test(lt)) {
      features.push({ label: "Reflexivstruktur («sich»)", detail: "Reflexivpronomen im Akkusativ oder Dativ (prüfe Verbrektion)." });
    }
    if (/\\b(um|ohne|anstatt|statt)\\b[\\s\\S]{1,60}\\bzu\\b\\s+[a-zäöüß]+en\\b/.test(lt)) {
      features.push({ label: "Infinitivsatz mit «zu»", detail: "Infinitivkonstruktion am Satzende (bei gleichem Subjekt im Haupt- und Nebensatz)." });
    }
    return features;
  }

  function analyzePhraseOrSentence(rawText) {
    const clean = String(rawText || "").replace(/\\s+/g, " ").trim();
    const nq = norm(clean);
    if (!nq) return null;

    // 1. Exact or substring match in verified trilingual corpus
    let exactMatch = sentenceCorpus.find(item => item.normDe === nq);
    if (!exactMatch && nq.length >= 10) {
      exactMatch = sentenceCorpus.find(item => item.normDe.includes(nq) || nq.includes(item.normDe));
    }

    // 2. Word-by-word grounded breakdown
    const rawTokens = clean.match(/[A-Za-zÄÖÜäöüß]+/g) || [];
    const seen = new Set();
    const breakdown = [];
    for (const tok of rawTokens) {
      const lw = tok.toLowerCase();
      if (seen.has(lw)) continue;
      seen.add(lw);
      const res = resolveWord(tok);
      const en = res.direct?.en || res.vocabDirect?.en || res.verbHit?.en || (res.compound ? (res.compound.lHit.en + " + " + res.compound.rHit.en) : "");
      const ar = res.direct?.ar || res.vocabDirect?.ar || res.verbHit?.ar || (res.compound ? (res.compound.lHit.ar + " + " + res.compound.rHit.ar) : "");
      const pos = res.direct?.pos || (res.verbHit ? "Verb (" + res.verbHit.kase + ")" : res.morph.pos);
      breakdown.push({ word: tok, en, ar, pos, resolved: Boolean(en || ar) });
    }

    const grammarFeatures = detectB2GrammarFeatures(clean);
    const resolvedCount = breakdown.filter(b => b.resolved).length;

    return {
      clean,
      exactMatch,
      breakdown,
      resolvedCount,
      totalUnique: breakdown.length,
      grammarFeatures
    };
  }

  return { resolveWord, analyzePhraseOrSentence, detectB2GrammarFeatures, lemmaCount: lemmaMap.size };
})();

function speakDESlow(text) {
  if (!("speechSynthesis" in window)) { showToast("Audio-Wiedergabe wird in diesem Browser nicht unterstützt."); return; }
  const clean = String(text || "").trim();
  if (!clean) return;
  const prevSlow = state.slowAudio;
  state.slowAudio = true;
  speakDE(clean, false);
  state.slowAudio = prevSlow;
}

function closePopover() {
  const pop = document.getElementById("wordPopover");
  if (pop) pop.classList.remove("open");
}

function hideSelectionTooltip() {
  const tip = document.getElementById("selTooltip");
  if (tip) tip.classList.remove("open");
}

function openTranslationPopup(html, anchorRect) {
  hideSelectionTooltip();
  const isDesktop = window.innerWidth >= 768;
  const pop = document.getElementById("wordPopover");
  if (isDesktop && pop && anchorRect) {
    closeSheet();
    pop.innerHTML = html;
    pop.classList.add("open");
    // Smart viewport positioning: prefer below anchor, flip above if needed, clamp horizontally
    const popW = Math.min(440, window.innerWidth - 24);
    const popH = Math.min(pop.scrollHeight || 380, Math.min(window.innerHeight * 0.74, 560));
    let left = anchorRect.left + (anchorRect.width / 2) - (popW / 2);
    left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
    let top = anchorRect.bottom + 10;
    if (top + popH > window.innerHeight - 12) {
      top = Math.max(12, anchorRect.top - popH - 10);
    }
    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
    pop.scrollTop = 0;
  } else {
    closePopover();
    openSheet(html);
  }
}

function extractContextSentence(el) {
  if (!el || !el.closest) return "";
  const explicit = el.closest("[data-sentence]");
  if (explicit && explicit.dataset.sentence) return explicit.dataset.sentence.trim();
  const block = el.closest("p, li, td, .ex-item, .card, .gram-card, .tutor-msg, .fc-face");
  if (!block) return "";
  const txt = (block.innerText || block.textContent || "").replace(/\\s+/g, " ").trim();
  return (txt.length >= 12 && txt.length <= 360) ? txt : "";
}

function buildExternalRefButtons(queryText) {
  const qEnc = encodeURIComponent(queryText);
  return \`
    <div style="margin-top:12px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Verifizierte Fachreferenzen (DE · EN · AR)</div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
      <a class="btn btn-sm" href="https://www.duden.de/suchen/dudenonline/\${qEnc}" target="_blank" rel="noopener">Duden ↗</a>
      <a class="btn btn-sm" href="https://www.dwds.de/wb/\${qEnc}" target="_blank" rel="noopener">DWDS ↗</a>
      <a class="btn btn-sm" href="https://grammis.ids-mannheim.de/suche?q=\${qEnc}" target="_blank" rel="noopener">IDS Grammis ↗</a>
      <a class="btn btn-sm" href="https://dict.leo.org/englisch-deutsch/\${qEnc}" target="_blank" rel="noopener">LEO ↗</a>
      <a class="btn btn-sm" href="https://www.linguee.de/deutsch-englisch/search?query=\${qEnc}" target="_blank" rel="noopener">Linguee ↗</a>
      <a class="btn btn-sm" href="https://de.pons.com/%C3%BCbersetzung/deutsch-arabisch/\${qEnc}" target="_blank" rel="noopener">PONS AR ↗</a>
      <a class="btn btn-sm" href="https://www.almaany.com/ar/dict/ar-de/\${qEnc}/" target="_blank" rel="noopener">Almaany ↗</a>
      <a class="btn btn-sm" href="https://www.arabdict.com/en/deutsch-arabisch/\${qEnc}" target="_blank" rel="noopener">Arabdict ↗</a>
    </div>\`;
}

function lookupWord(rawWord, opts = {}) {
  if (examState.active && !examState.submitted) return;
  const res = TRANSLATE_ENGINE.resolveWord(rawWord);
  if (!res) return;

  const { clean, direct, verbHit, vocabDirect, vocabMatches, compound, morph, matchedVia } = res;
  const grundform = direct?.lemma || verbHit?.verb || vocabDirect?.de || clean;
  const posLabel = direct?.pos || (verbHit ? "Verb (" + (verbHit.kase || "B2") + ")" : morph.pos);
  const enText = direct?.en || vocabDirect?.en || verbHit?.en || "";
  const arText = direct?.ar || vocabDirect?.ar || verbHit?.ar || "";
  const noteText = direct?.note || (verbHit ? ("Rektion: " + verbHit.verb + (verbHit.dawo ? " · " + verbHit.dawo : "")) : morph.note);
  const isBm = state.bookmarks.some(b => b.de === clean);
  const ctxSent = opts.contextSentence || "";

  let body = \`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
      <div style="min-width:0;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span style="font-size:20px;font-weight:800;line-height:1.2;">\${esc(clean)}</span>
          <span class="pill pill-blue" style="font-size:11px;">\${esc(posLabel)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">Grundform: <strong>\${esc(grundform)}</strong>\${matchedVia && matchedVia !== "exact" ? " · " + esc(matchedVia) : ""}</div>
      </div>
      <div style="display:flex;gap:5px;flex-shrink:0;">
        <button class="btn btn-sm" data-speak="\${esc(clean)}" title="Normal (1.0x) hören">🔊</button>
        <button class="btn btn-sm" data-speak-slow="\${esc(clean)}" title="Langsam (0.75x) hören">🐢</button>
        <button class="btn btn-sm" data-bm-word="\${esc(clean)}" data-bm-en="\${esc(enText || (vocabMatches[0]?.en || ''))}" data-bm-ar="\${esc(arText || (vocabMatches[0]?.ar || ''))}" title="In Merkliste speichern">\${isBm ? "★" : "☆"}</button>
        <button class="btn btn-sm" data-close-popup="1" aria-label="Schließen">✕</button>
      </div>
    </div>\`;

  if (enText || arText) {
    body += \`<div class="tr-meaning-box">
      \${enText ? \`<div><strong>English:</strong> \${esc(enText)}</div>\` : ""}
      \${(arText && !state.hideArabic) ? \`<div><strong>العربية:</strong> <span class="ar" dir="rtl">\${esc(arText)}</span></div>\` : ""}
    </div>\`;
  } else if (compound) {
    body += \`<div class="tr-meaning-box">
      <div style="font-size:12px;font-weight:700;color:var(--accent);">Kompositum-Zerlegung (verifizierte Bestandteile):</div>
      <div><strong>\${esc(compound.left)}</strong> (\${esc(compound.lHit.en || "")} \${compound.lHit.ar && !state.hideArabic ? '· <span class="ar" dir="rtl">' + esc(compound.lHit.ar) + '</span>' : ''}) + <strong>\${esc(compound.right)}</strong> (\${esc(compound.rHit.en || "")} \${compound.rHit.ar && !state.hideArabic ? '· <span class="ar" dir="rtl">' + esc(compound.rHit.ar) + '</span>' : ''})</div>
    </div>\`;
  } else if (!vocabMatches.length) {
    body += \`<div class="tr-meaning-box" style="font-size:12.5px;color:var(--text-muted);">
      Dieses Wort ist nicht im kompakten Offline-Lexikon hinterlegt. Um ungenaue Übersetzungen zu vermeiden, öffne direkt <strong>Duden</strong>, <strong>DWDS</strong>, <strong>LEO</strong> oder <strong>Almaany</strong> unten.
    </div>\`;
  }

  if (noteText) {
    body += \`<div class="tr-note-box"><strong>Kontext &amp; Grammatik:</strong> \${esc(noteText)}</div>\`;
  }

  if (verbHit) {
    body += \`<div style="margin-top:10px;padding:9px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);font-size:12.5px;">
      <div><span class="pill pill-blue">Kap. \${verbHit.ch}</span> <strong>\${esc(verbHit.verb)}</strong> · <span class="pill pill-green">\${esc(verbHit.kase)}</span></div>
      \${verbHit.dawo ? \`<div style="margin-top:4px;color:var(--text-muted);">da-/wo-Form: <strong>\${esc(verbHit.dawo)}</strong> · Frage: \${esc(verbHit.person || "")}</div>\` : ""}
      \${verbHit.ex ? \`<div style="margin-top:6px;display:flex;align-items:flex-start;gap:6px;"><button class="btn btn-icon btn-sm" data-speak="\${esc(verbHit.ex)}" title="Beispiel hören">🔊</button><span>\${esc(verbHit.ex)}</span></div>\` : ""}
    </div>\`;
  }

  if (vocabMatches.length) {
    body += \`<div style="margin-top:12px;font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Fundstellen in Spektrum Deutsch B2 (Kap. 1–12)</div>\`;
    vocabMatches.forEach(m => {
      body += \`<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:12.5px;">
        <span class="pill pill-blue">Kap. \${m.ch}</span> <strong>\${esc(m.de)}</strong>
        <div style="color:var(--text-muted);margin-top:2px;">\${esc(m.en)} \${(m.ar && !state.hideArabic) ? '· <span class="ar" dir="rtl">' + esc(m.ar) + '</span>' : ''}</div>
        \${m.exDe ? \`<div style="margin-top:5px;padding:6px 8px;border-radius:8px;background:var(--surface-2);font-size:12px;">
          <button class="btn btn-icon btn-sm" style="margin-right:4px;" data-speak="\${esc(m.exDe)}" title="Beispiel hören">🔊</button>
          <span>\${esc(m.exDe)}</span>
          \${m.exEn ? \`<div style="color:var(--text-muted);margin-top:3px;">\${esc(m.exEn)}</div>\` : ""}
          \${(m.exAr && !state.hideArabic) ? \`<div class="ar-block" dir="rtl" style="margin-top:2px;font-size:12px;color:var(--text-muted);">\${esc(m.exAr)}</div>\` : ""}
        </div>\` : ''}
      </div>\`;
    });
  }

  if (ctxSent && ctxSent.split(/\\s+/).length >= 3) {
    body += \`<div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface-2);border:1px dashed var(--border);">
      <span style="font-size:12px;color:var(--text-muted);">Satzkontext erkannt</span>
      <button class="btn btn-sm btn-primary" data-explain-sentence="\${esc(ctxSent)}">🌐 Ganzen Satz erklären</button>
    </div>\`;
  }

  body += buildExternalRefButtons(grundform.split(/[\\s,/()]/)[0] || clean);
  openTranslationPopup(body, opts.anchorRect || null);
}

function lookupPhraseOrSentence(rawText, opts = {}) {
  if (examState.active && !examState.submitted) return;
  const analysis = TRANSLATE_ENGINE.analyzePhraseOrSentence(rawText);
  if (!analysis) return;

  // If only 1 word was selected, route to lookupWord directly
  if (analysis.totalUnique <= 1 && analysis.clean.split(/\\s+/).length === 1) {
    lookupWord(analysis.clean, opts);
    return;
  }

  const { clean, exactMatch, breakdown, resolvedCount, totalUnique, grammarFeatures } = analysis;
  const qEnc = encodeURIComponent(clean);

  let body = \`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
      <div style="min-width:0;">
        <span class="pill pill-blue" style="font-size:11px;">Satz- &amp; Phrasen-Analyse</span>
        <div style="font-size:15px;font-weight:700;margin-top:6px;line-height:1.45;">\${esc(clean)}</div>
      </div>
      <div style="display:flex;gap:5px;flex-shrink:0;">
        <button class="btn btn-sm" data-speak="\${esc(clean)}" title="Normal (1.0x) vorlesen">🔊</button>
        <button class="btn btn-sm" data-speak-slow="\${esc(clean)}" title="Langsam (0.75x) vorlesen">🐢</button>
        <button class="btn btn-sm" data-close-popup="1" aria-label="Schließen">✕</button>
      </div>
    </div>\`;

  if (exactMatch && (exactMatch.en || exactMatch.ar)) {
    body += \`<div class="tr-meaning-box">
      <div style="font-size:11px;font-weight:700;color:var(--emerald);text-transform:uppercase;">Verifizierte Übersetzung · \${esc(exactMatch.src)}</div>
      \${exactMatch.en ? \`<div><strong>English:</strong> \${esc(exactMatch.en)}</div>\` : ""}
      \${(exactMatch.ar && !state.hideArabic) ? \`<div><strong>العربية:</strong> <span class="ar" dir="rtl">\${esc(exactMatch.ar)}</span></div>\` : ""}
      \${exactMatch.gramFormula ? \`<div style="font-size:12px;color:var(--text-muted);margin-top:2px;"><strong>Strukturformel:</strong> \${esc(exactMatch.gramFormula)}</div>\` : ""}
    </div>\`;
  } else {
    body += \`<div class="tr-meaning-box" style="font-size:12.5px;">
      <div><strong>Wort-für-Wort-Kontext (\${resolvedCount}/\${totalUnique} Wörter verifiziert):</strong></div>
      <div style="color:var(--text-muted);font-size:12px;">Klicke auf ein beliebiges Wort unten für Details, Grammatik und Beispiele — oder öffne Linguee / PONS für eine freie Satzprüfung.</div>
    </div>\`;
  }

  if (grammarFeatures.length) {
    body += \`<div style="margin-top:10px;">
      <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Erkannte B2-Grammatik im Satz</div>
      <div>\${grammarFeatures.map(f => \`<div class="tr-note-box" style="margin-top:6px;"><strong>\${esc(f.label)}:</strong> \${esc(f.detail)}</div>\`).join("")}</div>
    </div>\`;
  }

  if (breakdown.length) {
    body += \`<div style="margin-top:10px;">
      <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Wort-Aufschlüsselung (klickbar)</div>
      <div class="tr-breakdown-grid">
        \${breakdown.slice(0, 18).map(b => \`
          <button type="button" class="tr-word-chip" data-chip-word="\${esc(b.word)}">
            <strong>\${esc(b.word)}</strong>
            \${b.en ? \`<span style="color:var(--text-muted);font-size:11px;">\${esc(b.en.slice(0, 34))}</span>\` : \`<span style="color:var(--text-muted);font-size:11px;">\${esc(b.pos)}</span>\`}
            \${(b.ar && !state.hideArabic) ? \`<span class="ar" dir="rtl" style="font-size:11.5px;color:var(--accent);">\${esc(b.ar.slice(0, 32))}</span>\` : ""}
          </button>
        \`).join("")}
      </div>
    </div>\`;
  }

  body += \`
    <div style="margin-top:12px;font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Externe Phrasen- &amp; Satz-Referenzen</div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px;">
      <a class="btn btn-sm" href="https://www.linguee.de/deutsch-englisch/search?query=\${qEnc}" target="_blank" rel="noopener">Linguee EN ↗</a>
      <a class="btn btn-sm" href="https://de.pons.com/%C3%BCbersetzung/deutsch-arabisch/\${qEnc}" target="_blank" rel="noopener">PONS AR ↗</a>
      <a class="btn btn-sm" href="https://www.almaany.com/ar/dict/ar-de/\${qEnc}/" target="_blank" rel="noopener">Almaany AR ↗</a>
      <a class="btn btn-sm" href="https://www.dwds.de/wb/\${qEnc}" target="_blank" rel="noopener">DWDS ↗</a>
    </div>\`;

  openTranslationPopup(body, opts.anchorRect || null);
}

// Mouse & Touch Text-Selection Trigger for Phrases & Complete Sentences
let _lastSelectedPhrase = "";
let _lastSelectionRect = null;
function checkTextSelectionForPopup() {
  if (examState.active && !examState.submitted) { hideSelectionTooltip(); return; }
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.isCollapsed) { hideSelectionTooltip(); return; }
  const txt = sel.toString().replace(/\\s+/g, " ").trim();
  if (!txt || txt.length < 3 || txt.length > 320 || !/[A-Za-zÄÖÜäöüß]{2,}/.test(txt)) { hideSelectionTooltip(); return; }
  const anchorNode = sel.anchorNode;
  const container = anchorNode ? (anchorNode.nodeType === 1 ? anchorNode : anchorNode.parentElement) : null;
  if (!container || !container.closest || !container.closest("#appView")) { hideSelectionTooltip(); return; }
  if (container.closest("input, textarea, select")) { hideSelectionTooltip(); return; }

  const range = sel.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  if (!rect || (rect.width === 0 && rect.height === 0)) { hideSelectionTooltip(); return; }

  _lastSelectedPhrase = txt;
  _lastSelectionRect = rect;
  const tip = document.getElementById("selTooltip");
  if (!tip) return;
  tip.classList.add("open");
  const tw = tip.offsetWidth || 210;
  const left = Math.max(10, Math.min(rect.left + rect.width / 2 - tw / 2, window.innerWidth - tw - 10));
  const top = rect.top > 56 ? rect.top - 44 : rect.bottom + 8;
  tip.style.left = Math.round(left) + "px";
  tip.style.top = Math.round(top) + "px";
}
document.addEventListener("mouseup", () => setTimeout(checkTextSelectionForPopup, 20));
document.addEventListener("touchend", () => setTimeout(checkTextSelectionForPopup, 80));
document.addEventListener("selectionchange", () => {
  const sel = window.getSelection ? window.getSelection() : null;
  if (!sel || sel.isCollapsed) hideSelectionTooltip();
});

`;

html = html.slice(0, oldLookupStart) + newTranslationEngine + html.slice(oldLookupEnd);

// 7. Wire up new click handlers (wTok with context + anchorRect, chipWord, explainSentence, speakSlow, selTooltip, closePopup, outside click & Escape)
const oldWtokHandler = 'const wTok = t.closest(".w-tok"); if (wTok) { lookupWord(wTok.dataset.word); return; }';
const newWtokHandler = `if (t.closest("[data-close-popup]")) { closePopover(); closeSheet(); return; }
  if (t.id === "btnSelExplain" || t.closest("#btnSelExplain")) {
    if (_lastSelectedPhrase) lookupPhraseOrSentence(_lastSelectedPhrase, { anchorRect: _lastSelectionRect });
    return;
  }
  if (t.id === "btnSelSpeak" || t.closest("#btnSelSpeak")) {
    if (_lastSelectedPhrase) speakDE(_lastSelectedPhrase, false);
    hideSelectionTooltip();
    return;
  }
  const spSlow = t.closest("[data-speak-slow]"); if (spSlow) { speakDESlow(spSlow.dataset.speakSlow); return; }
  const expSent = t.closest("[data-explain-sentence]"); if (expSent) {
    lookupPhraseOrSentence(expSent.dataset.explainSentence, { anchorRect: expSent.getBoundingClientRect() });
    return;
  }
  const chipW = t.closest("[data-chip-word]"); if (chipW) {
    const pop = document.getElementById("wordPopover");
    lookupWord(chipW.dataset.chipWord, { anchorRect: pop && pop.classList.contains("open") ? pop.getBoundingClientRect() : chipW.getBoundingClientRect() });
    return;
  }
  const wTok = t.closest(".w-tok"); if (wTok) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (sel && !sel.isCollapsed && sel.toString().trim().length >= 3) return;
    lookupWord(wTok.dataset.word, { anchorRect: wTok.getBoundingClientRect(), contextSentence: extractContextSentence(wTok) });
    return;
  }
  // Close desktop popover if clicking outside it
  const popEl = document.getElementById("wordPopover");
  if (popEl && popEl.classList.contains("open") && !t.closest("#wordPopover") && !t.closest("#selTooltip")) {
    closePopover();
  }`;

if (!html.includes(oldWtokHandler)) throw new Error('Could not find old wTok handler');
html = html.replace(oldWtokHandler, newWtokHandler);

html = html.replace(
  'else if (e.key === "Escape") closeSheet();',
  'else if (e.key === "Escape") { closeSheet(); closePopover(); hideSelectionTooltip(); }'
);

fs.writeFileSync(INDEX_PATH, html, 'utf8');
console.log(`Built v3.4.0 successfully! Added ${addedCount} curated B2 core entries (total lemmaDict=${Object.keys(DATA.lemmaDict).length}), html len=${html.length}`);
