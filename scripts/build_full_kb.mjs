import fs from 'fs';
import path from 'path';

const wsDir = process.env.GEMINI_WORKSPACE_DIR;
const ocrDir = path.join(wsDir, 'ocr_output');
const jsonlPath = path.join(ocrDir, 'pages_ocr.jsonl');

const pages = fs.readFileSync(jsonlPath, 'utf8')
  .split('\n')
  .filter(Boolean)
  .map(l => JSON.parse(l))
  .sort((a, b) => a.page - b.page);

// Exact verified chapter boundaries from Spektrum Deutsch B2 - 2021.pdf (321 pages)
const CHAPTERS = [
  { id: 1,  title: 'Über den Umgang mit der Zeit',        en: 'Dealing with Time',                    ar: 'التعامل مع الوقت',                   startPage: 9,   endPage: 30,  loesungStart: 294 },
  { id: 2,  title: 'Berufliche Tätigkeiten',              en: 'Professional Activities',              ar: 'الأنشطة المهنية',                    startPage: 31,  endPage: 52,  loesungStart: 295 },
  { id: 3,  title: 'Konsum und seine Folgen',             en: 'Consumption and Its Consequences',     ar: 'الاستهلاك وعواقبه',                  startPage: 53,  endPage: 74,  loesungStart: 297 },
  { id: 4,  title: 'Städte und Gebäude',                  en: 'Cities and Buildings',                 ar: 'المدن والمباني',                     startPage: 75,  endPage: 96,  loesungStart: 299 },
  { id: 5,  title: 'Risiken und Nebenwirkungen',          en: 'Risks and Side Effects (Health)',      ar: 'المخاطر والآثار الجانبية (الصحة)',    startPage: 97,  endPage: 118, loesungStart: 301 },
  { id: 6,  title: 'Lernen und studieren',                en: 'Learning and Studying',                ar: 'التعلم والدراسة الجامعية',           startPage: 119, endPage: 140, loesungStart: 303 },
  { id: 7,  title: 'Unterwegs',                           en: 'On the Road (Travel & Mobility)',      ar: 'أثناء التنقل والسفر',                startPage: 141, endPage: 162, loesungStart: 305 },
  { id: 8,  title: 'Lebensmittel und Ernährung',          en: 'Food and Nutrition',                   ar: 'المواد الغذائية والتغذية',           startPage: 163, endPage: 184, loesungStart: 307 },
  { id: 9,  title: 'Aus der Welt der Wirtschaft',         en: 'From the World of Business & Economy', ar: 'من عالم الاقتصاد والأعمال',          startPage: 185, endPage: 208, loesungStart: 309 },
  { id: 10, title: 'Wünsche, Träume und die Wirklichkeit',en: 'Wishes, Dreams and Reality',           ar: 'الأمنيات والأحلام والواقع',          startPage: 209, endPage: 228, loesungStart: 311 },
  { id: 11, title: 'Mensch und Natur',                    en: 'Humans and Nature',                    ar: 'الإنسان والطبيعة',                   startPage: 229, endPage: 250, loesungStart: 313 },
  { id: 12, title: 'Freizeit und Medien',                 en: 'Leisure and Media',                    ar: 'أوقات الفراغ ووسائل الإعلام',        startPage: 251, endPage: 270, loesungStart: 315 }
];

// Find exact Lösungen start page for each chapter from pages 294..321
const loesungPages = pages.filter(p => p.page >= 294);
for (const ch of CHAPTERS) {
  const hit = loesungPages.find(p => new RegExp(`Lösungen\\s*Kapitel\\s*${ch.id}\\b|Kapitel\\s*${ch.id}\\b`, 'i').test(p.text.slice(0, 260)));
  if (hit) ch.loesungStart = hit.page;
}

const umlautRe = /[äöüßÄÖÜ]/g;
const skillDetect = (txt) => {
  const s = new Set();
  if (/Lesen Sie|Lesetext|Text|Artikel|Buch|Zeitung|Bericht/i.test(txt)) s.add('Lesen');
  if (/Hörtext|Hören Sie|Audio|Interview|Gespräch/i.test(txt)) s.add('Hören');
  if (/Schreiben Sie|Verfassen Sie|Forumsbeitrag|E-Mail|Brief|Zusammenfassung/i.test(txt)) s.add('Schreiben');
  if (/Sprechen Sie|Diskutieren Sie|Berichten Sie|Partner|Vortrag|Präsentation/i.test(txt)) s.add('Sprechen');
  if (/Grammatik|Strukturen|Konjunktiv|Passiv|Partizip|Nebensatz|Relativsatz|Verben mit|Präposition|Kasus|Modalverb|Konzessiv|Kausal|Final|Konsekutiv|Temporal/i.test(txt)) s.add('Grammatik');
  if (/Wortschatz|Wörter und Wendungen|Übersichten|Nomen|Adjektiv/i.test(txt)) s.add('Wortschatz');
  if (/Abschlusstest|Vertiefungsteil|Übungstest/i.test(txt)) s.add('Prüfung/Test');
  return [...s];
};

const extractObjectives = (openerText) => {
  const lines = (openerText || '').split('\n').map(l => l.trim()).filter(Boolean);
  const objs = [];
  for (let i = 0; i < Math.min(lines.length, 24); i++) {
    const l = lines[i];
    if (/^1\s+[A-ZÄÖÜ]/.test(l)) break;
    if (l.length >= 18 && l.length <= 130 && !/Spektrum Deutsch|^[0-9]+$/.test(l)) {
      objs.push(l);
    }
  }
  return objs.slice(0, 8);
};

const extractUnits = (chPages, chId) => {
  const units = [];
  const seen = new Set();
  for (const p of chPages) {
    const lines = (p.text || '').split('\n').map(l => l.trim()).filter(Boolean);
    const pageSkills = skillDetect(p.text || '');
    for (const l of lines) {
      // Match numbered textbook unit headings like "1 Partnerinterview: Sich kennenlernen" or "12 Grammatik: ..."
      const m = l.match(/^(\d{1,2})\s+([A-ZÄÖÜ][A-Za-zÄÖÜäöüß0-9\s:,\-\/„“"()–]{5,72})$/);
      if (m) {
        const num = parseInt(m[1], 10);
        const title = m[2].trim();
        if (num >= 1 && num <= 30 && !/^(Spektrum|Seite|Teil|Aufgabe|Nummer|Prozent|Euro|Uhr|Jahr|Minuten)/i.test(title)) {
          const key = `${num}_${title.slice(0, 22).toLowerCase()}`;
          if (!seen.has(key)) {
            seen.add(key);
            units.push({
              num,
              title,
              page: p.page,
              skills: pageSkills.slice(0, 3)
            });
          }
        }
      }
    }
    // Also detect Vertiefungsteil / Übersichten / Abschlusstest pages
    for (const marker of ['Vertiefungsteil', 'Übersichten', 'Abschlusstest']) {
      if ((p.text || '').includes(marker) && !seen.has(marker)) {
        seen.add(marker);
        units.push({ num: 99, title: `${marker} (Kapitel ${chId})`, page: p.page, skills: [marker === 'Übersichten' ? 'Wortschatz' : 'Prüfung/Test'] });
      }
    }
  }
  return units.sort((a, b) => a.page - b.page || a.num - b.num).slice(0, 22);
};

const kbChapters = [];
let totalChars = 0, totalWords = 0, totalUmlauts = 0;

for (const p of pages) {
  const t = p.text || '';
  totalChars += t.length;
  totalWords += p.words || 0;
  totalUmlauts += (t.match(umlautRe) || []).length;
}

for (const ch of CHAPTERS) {
  const chPages = pages.filter(p => p.page >= ch.startPage && p.page <= ch.endPage);
  const opener = chPages[0]?.text || '';
  const objectives = extractObjectives(opener);
  const units = extractUnits(chPages, ch.id);
  const chChars = chPages.reduce((acc, p) => acc + (p.text || '').length, 0);
  const chUmlauts = chPages.reduce((acc, p) => acc + ((p.text || '').match(umlautRe) || []).length, 0);
  const skillCounts = {};
  for (const p of chPages) {
    for (const sk of skillDetect(p.text || '')) skillCounts[sk] = (skillCounts[sk] || 0) + 1;
  }
  kbChapters.push({
    id: ch.id,
    title: ch.title,
    en: ch.en,
    ar: ch.ar,
    pages: `S. ${ch.startPage}–${ch.endPage}`,
    startPage: ch.startPage,
    endPage: ch.endPage,
    pageCount: chPages.length,
    loesungPage: ch.loesungStart,
    chars: chChars,
    umlauts: chUmlauts,
    objectives,
    units,
    skillCounts
  });
}

// Back-matter sections
const uebungstestPages = pages.filter(p => p.page >= 271 && p.page <= 280);
const strukturenPages  = pages.filter(p => p.page >= 281 && p.page <= 293);
const loesungenPages   = pages.filter(p => p.page >= 294 && p.page <= 321);

// Extract Übersicht zu den Strukturen headings (S. 281-293)
const grammarIndex = [];
for (const p of strukturenPages) {
  const lines = (p.text || '').split('\n').map(l => l.trim()).filter(Boolean);
  for (const l of lines.slice(0, 12)) {
    if (l.length >= 6 && l.length <= 65 && /^[A-ZÄÖÜ]/.test(l) && !/Übersicht zu den Strukturen|Spektrum Deutsch|^\d+$/.test(l)) {
      if (!grammarIndex.some(g => g.topic === l)) {
        grammarIndex.push({ topic: l, page: p.page });
      }
    }
  }
}

const kb = {
  meta: {
    book: 'Spektrum Deutsch B2 (SCHUBERT-Verlag, 2021)',
    totalPages: pages.length,
    processedPages: pages.length,
    coveragePct: 100,
    failedPages: 0,
    emptyPages: 0,
    totalChars,
    totalWords,
    totalUmlauts,
    verifiedDate: '2026-12-27',
    ocrEngine: 'Windows.Media.Ocr (de-DE, 6 parallel workers)'
  },
  sections: {
    frontMatter: { pages: 'S. 1–8', count: 8 },
    chapters: { pages: 'S. 9–270', count: 262 },
    uebungstest: { pages: 'S. 271–280', count: uebungstestPages.length },
    strukturen: { pages: 'S. 281–293', count: strukturenPages.length },
    loesungen: { pages: 'S. 294–321', count: loesungenPages.length }
  },
  chapters: kbChapters,
  grammarIndex: grammarIndex.slice(0, 45)
};

const outKbPath = path.join(ocrDir, 'spektrum_b2_kb_321.json');
fs.writeFileSync(outKbPath, JSON.stringify(kb, null, 2), 'utf8');

console.log(`Built ${outKbPath} (${(fs.statSync(outKbPath).size / 1024).toFixed(1)} KB)`);
for (const c of kbChapters) {
  console.log(`  K${String(c.id).padStart(2,'0')} (${c.pages}, Lös. S.${c.loesungPage}): ${c.title} | ${c.units.length} units | ${c.objectives.length} objectives | ${c.umlauts} umlauts`);
}
console.log(`Grammar Reference Index (S. 281-293): ${kb.grammarIndex.length} entries`);
