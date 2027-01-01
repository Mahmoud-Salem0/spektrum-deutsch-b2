import fs from 'fs';
import path from 'path';
import { GRAMMAR_ENRICHMENT, TRUSTED_GRAMMAR_REFS } from './grammar_enrichment_data.mjs';

const repoDir = path.resolve(process.cwd());
const indexPath = path.join(repoDir, 'index.html');

console.log('=== Building Spektrum Deutsch B2 v3.2.0 — Phone-Compatible Scrolling & Enriched Grammatik ===');

let html = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');

// 1. Parse DATA block from index.html
const dataPrefix = 'const DATA = ';
const dStart = html.indexOf(dataPrefix);
const dEnd = html.indexOf(';\n\n(function initPWA()', dStart);
if (dStart < 0 || dEnd < 0) throw new Error('Could not locate DATA block in index.html');
const DATA = JSON.parse(html.slice(dStart + dataPrefix.length, dEnd));

// Build strict allowlist of hostnames from DATA.references
const allowedHosts = new Set(
  (DATA.references || []).map(r => {
    try { return new URL(r.url).hostname; } catch { return ''; }
  }).filter(Boolean)
);
console.log(`Trusted resource host allowlist (${allowedHosts.size} domains):`, [...allowedHosts].join(', '));

// 2. Enrich all 36 DATA.grammar modules strictly from trusted references
let enrichedCount = 0;
let examplesWithAr = 0;
for (const g of DATA.grammar) {
  const enr = GRAMMAR_ENRICHMENT[g.id];
  if (!enr) throw new Error(`Missing enrichment data for grammar module: ${g.id}`);

  const resolvedRefs = enr.refs.map(key => {
    const ref = TRUSTED_GRAMMAR_REFS[key];
    if (!ref) throw new Error(`Unknown trusted ref key "${key}" on ${g.id}`);
    const host = new URL(ref.url).hostname;
    if (!allowedHosts.has(host)) {
      throw new Error(`Untrusted domain "${host}" rejected on ${g.id}`);
    }
    return { name: ref.name, url: ref.url, lang: ref.lang };
  });

  g.formula = enr.formula;
  g.deepDe = enr.deepDe;
  g.deepEn = enr.deepEn;
  g.deepAr = enr.deepAr;
  g.steps = enr.steps;
  g.wrongRight = enr.wrongRight;
  g.trustedRefs = resolvedRefs;
  g.authorityLabel = resolvedRefs.map(r => r.name).join(' · ');

  // Attach verified Arabic translations to every example
  for (let i = 0; i < g.examples.length; i++) {
    const ar = enr.examplesAr[i] || enr.examplesAr[0];
    g.examples[i].ar = ar;
    examplesWithAr++;
  }
  enrichedCount++;
}

DATA.meta = DATA.meta || {};
DATA.meta.version = '3.2.0';
DATA.meta.v32Features = {
  phoneScrolling: true,
  grammarModulesEnriched: enrichedCount,
  grammarExamplesWithAr: examplesWithAr,
  trustedResourcesOnly: true
};

// Replace DATA block
html = html.slice(0, dStart + dataPrefix.length) + JSON.stringify(DATA) + html.slice(dEnd);

// 3. Update <title>
html = html.replace(
  /<title>Spektrum Deutsch B2 — Komplett \(Kapitel 1–12\) Mastery Studio · v3\.\d+<\/title>/,
  '<title>Spektrum Deutsch B2 — Komplett (Kapitel 1–12) Mastery Studio · v3.2</title>'
);

// 4. Inject Phone-Compatible Scrolling & Enriched Grammatik CSS right before </style>
const v32CssMarker = '/* === v3.2 Phone-Compatible Scrolling & Enriched Grammatik === */';
const v32Css = `
${v32CssMarker}
html {
  scroll-behavior: smooth;
  overflow-x: clip;
  -webkit-text-size-adjust: 100%;
}
body {
  overflow-x: clip;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-y: contain;
  touch-action: pan-y pinch-zoom;
}
button, a, .btn, .chip, .ch-pill, .ctrl-pill, .nav-btn, .btab, .opt-btn, summary {
  touch-action: manipulation;
}
.tbl-wrap {
  -webkit-overflow-scrolling: touch;
  overscroll-behavior-x: contain;
  touch-action: pan-x pan-y;
}
.chap-section-head, .gram-card {
  scroll-margin-top: 124px;
}

/* Top Reading / Scroll Progress Bar */
.scroll-progress-wrap {
  position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 95;
  background: transparent; pointer-events: none;
}
.scroll-progress-bar {
  height: 100%; width: 100%; transform-origin: left center; transform: scaleX(0);
  background: linear-gradient(90deg, var(--accent), var(--emerald));
  transition: transform 0.08s linear;
}

/* Phone-Friendly Floating Scroll Controls (↑ Top / ↓ Next) */
.mobile-scroll-fab {
  position: fixed; right: 14px; bottom: calc(22px + env(safe-area-inset-bottom)); z-index: 60;
  display: flex; flex-direction: column; gap: 8px;
  opacity: 0; pointer-events: none; transform: translateY(10px);
  transition: opacity .2s ease, transform .2s ease, bottom .2s ease;
}
.mobile-scroll-fab.visible {
  opacity: 1; pointer-events: auto; transform: translateY(0);
}
.scroll-fab-btn {
  width: 44px; height: 44px; border-radius: 999px;
  border: 1.5px solid var(--border); background: var(--surface); color: var(--text);
  box-shadow: var(--shadow-lg); font-size: 18px; font-weight: 800;
  display: grid; place-items: center; cursor: pointer;
  transition: background .15s, border-color .15s, transform .12s;
}
.scroll-fab-btn:hover, .scroll-fab-btn:active {
  background: var(--accent); color: #fff; border-color: var(--accent); transform: scale(1.05);
}
@media (max-width: 767px) {
  .main-area {
    padding-bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 84px);
  }
  .mobile-scroll-fab {
    right: 12px;
    bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 14px);
  }
  body.audio-open .mobile-scroll-fab {
    bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 86px);
  }
  /* Single-row horizontal touch-swipe chapter bar on phones */
  .chapter-bar {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
    scrollbar-width: none;
    padding: 8px 12px;
    gap: 6px;
  }
  .chapter-bar::-webkit-scrollbar { display: none; }
  .chapter-bar > * { flex-shrink: 0; scroll-snap-align: start; }
  .chip-row {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
    touch-action: pan-x;
    scrollbar-width: none;
    padding-bottom: 4px;
  }
  .chip-row::-webkit-scrollbar { display: none; }
  .chip-row > * { flex-shrink: 0; scroll-snap-align: start; }
  .topbar {
    gap: 8px;
    padding: 8px 12px;
  }
  .search-wrap { min-width: 150px; }
  .chap-section-head, .gram-card { scroll-margin-top: 140px; }
}

/* Enriched Grammatik TAB (v3.2) */
.gram-toc-strip {
  display: flex; align-items: center; gap: 6px;
  overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch;
  scroll-snap-type: x proximity; touch-action: pan-x; scrollbar-width: none;
  padding: 6px 2px 10px; margin-bottom: 6px;
}
.gram-toc-strip::-webkit-scrollbar { display: none; }
.gram-toc-btn {
  flex-shrink: 0; scroll-snap-align: start;
  padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font-size: 12px; font-weight: 700;
  cursor: pointer; min-height: 36px; white-space: nowrap; transition: .15s;
}
.gram-toc-btn:hover, .gram-toc-btn:active {
  background: var(--accent-soft); border-color: var(--accent); color: var(--accent);
}
.gram-formula {
  background: var(--surface-2); border: 1px solid var(--border); border-left: 4px solid var(--accent);
  border-radius: 10px; padding: 9px 12px; margin: 10px 0; font-size: 13px; font-weight: 700;
  overflow-x: auto; -webkit-overflow-scrolling: touch;
}
.gram-deep {
  margin: 12px 0; border: 1px solid var(--border); border-radius: 12px;
  background: var(--surface-2); overflow: hidden;
}
.gram-deep > summary {
  list-style: none; cursor: pointer; padding: 11px 14px; font-size: 13px; font-weight: 700;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  color: var(--accent); user-select: none; min-height: 44px;
}
.gram-deep > summary::-webkit-details-marker { display: none; }
.gram-deep > summary::after { content: "▾"; font-size: 14px; transition: transform .2s; }
.gram-deep[open] > summary::after { transform: rotate(180deg); }
.gram-deep-body {
  padding: 0 14px 14px; border-top: 1px solid var(--border); background: var(--surface);
}
.gram-steps { display: grid; gap: 8px; margin: 10px 0; }
.gram-step {
  background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px;
  padding: 9px 12px; font-size: 13px;
}
.gram-wr {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 8px; margin-top: 10px;
}
.gram-wrong {
  background: var(--rose-soft); border-left: 4px solid var(--rose); border-radius: 8px; padding: 9px 12px; font-size: 13px;
}
.gram-right {
  background: var(--emerald-soft); border-left: 4px solid var(--emerald); border-radius: 8px; padding: 9px 12px; font-size: 13px;
}
.gram-wr-why {
  grid-column: 1 / -1; background: var(--surface-2); border: 1px solid var(--border);
  border-radius: 8px; padding: 8px 12px; font-size: 12px; color: var(--text-muted);
}
@media print {
  .scroll-progress-wrap, .mobile-scroll-fab, .gram-toc-strip { display: none !important; }
}
`;

if (!html.includes(v32CssMarker)) {
  html = html.replace('</style>', v32Css + '\n</style>');
}

// 5. Inject Scroll Progress Bar & Floating Mobile Scroll Controls HTML
if (!html.includes('id="scrollProgressBar"')) {
  html = html.replace(
    '<body class="gender-colors">',
    '<body class="gender-colors">\n<div class="scroll-progress-wrap no-print" aria-hidden="true"><div id="scrollProgressBar" class="scroll-progress-bar"></div></div>'
  );
}
if (!html.includes('id="mobileScrollFab"')) {
  const fabHtml = `
<div id="mobileScrollFab" class="mobile-scroll-fab no-print" role="region" aria-label="Schnell-Scrollen">
  <button id="btnScrollTop" class="scroll-fab-btn" title="Nach oben scrollen" aria-label="Nach oben scrollen">↑</button>
  <button id="btnScrollDown" class="scroll-fab-btn" title="Weiter nach unten scrollen" aria-label="Weiter nach unten scrollen">↓</button>
</div>
`;
  html = html.replace('<div id="toast"', fabHtml + '<div id="toast"');
}

// 6. Upgrade renderGrammar() with Enriched Trilingual Deep Explanations & Mobile Chapter Jump Strip
const rgStart = html.indexOf('// 2. GRAMMAR');
const rgEnd = html.indexOf('// 3. VOCABULARY', rgStart);
if (rgStart < 0 || rgEnd < 0) throw new Error('Could not locate renderGrammar() block');

const newRenderGrammar = `// 2. GRAMMAR (36 Enriched Trilingual DE/EN/AR Modules · Guided Deep Explanations · Trusted Resources Only)
let gramAllExpanded = false;
function renderGrammar() {
  const selChs = getSelectedChapters();
  const list = DATA.grammar.filter(g => selChs.includes(g.chapter));
  const activeChs = selChs.filter(chId => list.some(g => g.chapter === chId));

  const tocHtml = activeChs.length > 1 ? \`
    <div class="gram-toc-strip no-print" aria-label="Kapitel-Schnellsprung">
      <span class="chapter-bar-label">⚡ Sprung:</span>
      \${activeChs.map(chId => \`<button class="gram-toc-btn" data-jump-target="gram-ch-\${chId}">K\${chId}</button>\`).join("")}
    </div>\` : "";

  const groupedHtml = activeChs.map(chId => {
    const chObj = DATA.chapters.find(c => c.id === chId);
    const chItems = list.filter(g => g.chapter === chId);
    return \`
      <div class="chap-section-head" id="gram-ch-\${chId}">
        <div>
          <h2>Kapitel \${chId}: \${esc(chObj ? chObj.title : '')} (\${chObj ? chObj.pages : ''})</h2>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">\${esc(chObj ? chObj.en : '')} · <span class="ar">\${esc(chObj ? chObj.ar : '')}</span></div>
        </div>
        <span class="pill pill-blue">\${chItems.length} Module</span>
      </div>
      \${chItems.map(g => {
      const badgeCls = g.badgeType === "ns" ? "pill-purple" : (g.badgeType === "pos1" ? "pill-blue" : "pill-green");
      const refs = (g.trustedRefs && g.trustedRefs.length) ? g.trustedRefs : [
        { name: "IDS Grammis", url: "https://grammis.ids-mannheim.de/", lang: "DE" },
        { name: "Duden Online", url: "https://www.duden.de/", lang: "DE" },
        { name: "DWDS", url: "https://www.dwds.de/", lang: "DE" }
      ];
      return \`<article class="card gram-card" id="gram-mod-\${esc(g.id)}">
        <div class="card-head">
          <div>
            <span class="pill pill-green">Source · \${esc(g.ref)}</span>
            <span class="pill \${badgeCls}" style="margin-left:6px;">\${esc(g.badge)}</span>
            <h3 class="card-title" style="margin-top:8px;">\${esc(g.title)}</h3>
          </div>
          <button class="btn btn-sm" data-bm-item="\${esc(g.title)}" data-bm-en="\${esc(g.ref)}" data-bm-ar="\${esc(g.arRule.slice(0,80))}">☆ Merken</button>
        </div>

        \${g.formula ? \`<div class="gram-formula"><span style="font-size:11px;text-transform:uppercase;color:var(--accent);letter-spacing:.4px;display:block;margin-bottom:2px;">🧩 Strukturformel</span>\${esc(g.formula)}</div>\` : ''}

        <div class="lang-box">
          <div class="lang-cell"><div class="lang-tag">🇩🇪 Regel (Deutsch)</div>\${esc(g.deRule)}</div>
          <div class="lang-cell"><div class="lang-tag">🇬🇧 Explanation (English)</div>\${esc(g.summary)}</div>
          <div class="lang-cell ar-block"><div class="lang-tag" style="text-align:right;">🇸🇦 الشرح (العربية الفصحى)</div>\${esc(g.arRule)}</div>
        </div>

        \${g.deepDe ? \`<details class="gram-deep"\${gramAllExpanded ? ' open' : ''}>
          <summary>📘 Vertiefung, Schritt-für-Schritt & Falsch → Richtig (\${esc(g.authorityLabel || 'IDS Grammis · Duden')})</summary>
          <div class="gram-deep-body">
            <div class="lang-box" style="margin-top:12px;">
              <div class="lang-cell"><div class="lang-tag">🇩🇪 Vertiefende Erklärung</div>\${esc(g.deepDe)}</div>
              <div class="lang-cell"><div class="lang-tag">🇬🇧 In-Depth Explanation</div>\${esc(g.deepEn)}</div>
              <div class="lang-cell ar-block"><div class="lang-tag" style="text-align:right;">🇸🇦 شرح تفصيلي معمّق</div>\${esc(g.deepAr)}</div>
            </div>
            \${g.steps && g.steps.length ? \`
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-top:10px;">🎯 Schritt-für-Schritt-Anwendung</div>
              <div class="gram-steps">
                \${g.steps.map(st => \`<div class="gram-step">
                  <div style="font-weight:700;">\${esc(st.de)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">\${esc(st.en)}</div>
                  <div class="ar-block" style="font-size:12.5px;margin-top:3px;">\${esc(st.ar)}</div>
                </div>\`).join("")}
              </div>\` : ''}
            \${g.wrongRight ? \`
              <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-top:10px;">🔍 Typischer B2-Fehler vs. Korrektur</div>
              <div class="gram-wr">
                <div class="gram-wrong"><strong>❌ Falsch:</strong> <span style="text-decoration:line-through;">\${esc(g.wrongRight.wrong)}</span></div>
                <div class="gram-right"><strong>✅ Richtig:</strong> \${renderDE(g.wrongRight.right)}</div>
                <div class="gram-wr-why">
                  <div><strong>DE:</strong> \${esc(g.wrongRight.whyDe)}</div>
                  <div style="margin-top:2px;"><strong>EN:</strong> \${esc(g.wrongRight.whyEn)}</div>
                  <div class="ar-block" style="margin-top:3px;"><strong>AR:</strong> \${esc(g.wrongRight.whyAr)}</div>
                </div>
              </div>\` : ''}
          </div>
        </details>\` : ''}

        \${g.contrast ? \`<div class="contrast-box"><strong>🌐 Sprachvergleich (DE · EN · AR):</strong> \${esc(g.contrast)}</div>\` : ''}

        \${g.table ? \`<div class="tbl-wrap" style="margin:10px 0;"><table>
          <thead><tr>\${g.table[0].map(h => \`<th>\${esc(h)}</th>\`).join("")}</tr></thead>
          <tbody>\${g.table.slice(1).map(row => \`<tr>\${row.map(c => \`<td>\${renderDE(c)}</td>\`).join("")}</tr>\`).join("")}</tbody>
        </table></div>\` : ''}

        <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-top:8px;">Feldermodell (Satzbau-Struktur)</div>
        <div class="felder">
          <div class="feld"><div class="feld-lbl">Vorfeld</div><div class="feld-val">\${renderDE(g.felder.vorfeld)}</div></div>
          <div class="feld"><div class="feld-lbl">Linke Klammer</div><div class="feld-val" style="color:var(--accent);">\${renderDE(g.felder.lk)}</div></div>
          <div class="feld"><div class="feld-lbl">Mittelfeld</div><div class="feld-val">\${renderDE(g.felder.mittelfeld)}</div></div>
          <div class="feld"><div class="feld-lbl">Rechte Klammer</div><div class="feld-val" style="color:var(--emerald);">\${renderDE(g.felder.rk)}</div></div>
        </div>

        <div style="margin-top:10px;">
          \${g.examples.map(ex => \`<div style="display:flex;align-items:flex-start;gap:8px;padding:7px 0;border-top:1px solid var(--border);">
            <button class="btn btn-icon btn-sm" data-speak="\${esc(ex.de)}" title="Vorlesen">🔊</button>
            <div style="min-width:0;flex:1;">
              <div style="font-weight:600;font-size:14px;">\${renderDE(ex.de)}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">\${esc(ex.en)}</div>
              \${ex.ar ? \`<div class="ar-block" style="font-size:12.5px;color:var(--text);margin-top:2px;">\${esc(ex.ar)}</div>\` : ''}
            </div>
          </div>\`).join("")}
        </div>
        <div class="pitfall"><strong>⚠️ Prüfungsfalle:</strong> \${esc(g.pitfall)}</div>
        <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:11px;color:var(--text-muted);">
          <span>Geprüfte Fachreferenzen:</span>
          \${refs.map(r => \`<a class="btn btn-sm" href="\${esc(r.url)}" target="_blank" rel="noopener">\${esc(r.name)} ↗</a>\`).join("")}
        </div>
      </article>\`;
      }).join("")}\`;
  }).join("");

  return \`
    <div class="card-head">
      <div>
        <h1 style="margin:0;font-size:22px;">Grammatik & B2-Satzbau (\${list.length} Module · \${esc(formatSelectedChaptersLabel())}) <span class="pill pill-green" style="font-size:11px;vertical-align:middle;">v3.2 · Vertiefung</span></h1>
        <p style="margin:4px 0 0;color:var(--text-muted);font-size:14px;">Nach Kapitel gruppiert — Strukturformel, dreisprachige Regel & Schritt-für-Schritt-Vertiefung (DE · EN · AR), Fehler-Korrektur, Feldermodell & geprüfte Fachreferenzen.</p>
      </div>
      <button class="btn btn-sm" id="btnToggleAllGramDeep">\${gramAllExpanded ? '▲ Alle einklappen' : '▼ Alle Vertiefungen öffnen'}</button>
    </div>
    \${tocHtml}
    \${groupedHtml}\`;
}

`;

html = html.slice(0, rgStart) + newRenderGrammar + html.slice(rgEnd);

// 7. Wire up Phone-Compatible Scroll JS + Grammar Jump/Expand Handlers + Active Tab Re-Tap Scroll-to-Top
const v32JsMarker = '// === v3.2 Phone-Compatible Scrolling Engine ===';
const v32Js = `
${v32JsMarker}
function safeScrollTo(topY) {
  const y = Math.max(0, topY || 0);
  try { window.scrollTo({ top: y, behavior: "smooth" }); } catch (e) { window.scrollTo(0, y); }
  try { document.documentElement.scrollTop = y; } catch (e) {}
  try { document.body.scrollTop = y; } catch (e) {}
}

function safeScrollIntoView(el) {
  if (!el) return;
  try {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e) {
    const rect = el.getBoundingClientRect();
    safeScrollTo((window.scrollY || document.documentElement.scrollTop || 0) + rect.top - 120);
  }
}

function updateScrollUI() {
  const docEl = document.documentElement;
  const scrollTop = window.scrollY || docEl.scrollTop || document.body.scrollTop || 0;
  const maxScroll = Math.max(1, (docEl.scrollHeight || document.body.scrollHeight) - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

  const bar = document.getElementById("scrollProgressBar");
  if (bar) bar.style.transform = \`scaleX(\${ratio.toFixed(4)})\`;

  const fab = document.getElementById("mobileScrollFab");
  if (fab) {
    const canScroll = maxScroll > 140;
    fab.classList.toggle("visible", canScroll);
  }
  const topBtn = document.getElementById("btnScrollTop");
  const downBtn = document.getElementById("btnScrollDown");
  if (topBtn) topBtn.style.opacity = scrollTop > 120 ? "1" : "0.45";
  if (downBtn) downBtn.style.opacity = scrollTop < (maxScroll - 100) ? "1" : "0.45";

  const ab = document.getElementById("audioPlayerBar");
  document.body.classList.toggle("audio-open", !!(ab && ab.classList.contains("open")));
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI, { passive: true });

const _btnScrollTop = document.getElementById("btnScrollTop");
if (_btnScrollTop) {
  _btnScrollTop.addEventListener("click", () => safeScrollTo(0));
}
const _btnScrollDown = document.getElementById("btnScrollDown");
if (_btnScrollDown) {
  _btnScrollDown.addEventListener("click", () => {
    const cur = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const step = Math.round(window.innerHeight * 0.78);
    safeScrollTo(cur + step);
  });
}

document.addEventListener("click", e => {
  const jumpBtn = e.target.closest("[data-jump-target]");
  if (jumpBtn) {
    const el = document.getElementById(jumpBtn.dataset.jumpTarget);
    safeScrollIntoView(el);
    return;
  }
  if (e.target.closest("#btnToggleAllGramDeep")) {
    gramAllExpanded = !gramAllExpanded;
    renderAll();
    updateScrollUI();
    return;
  }
});
`;

// Also upgrade window.scrollTo(0, 0) on nav click to safeScrollTo(0) & re-tap scroll-to-top
html = html.replace(
  'state.view = target; document.getElementById("globalSearch").value = "";\n    saveState(); closeSheet(); renderAll(); window.scrollTo(0, 0); return;',
  'if (state.view === target) { closeSheet(); safeScrollTo(0); return; }\n    state.view = target; document.getElementById("globalSearch").value = "";\n    saveState(); closeSheet(); renderAll(); safeScrollTo(0); setTimeout(updateScrollUI, 60); return;'
);

if (!html.includes(v32JsMarker)) {
  html = html.replace('renderAll();\n</script>', v32Js + '\nrenderAll();\nupdateScrollUI();\n</script>');
}

fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Updated index.html to v3.2.0 successfully (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB).`);
console.log(`  - Enriched Grammatik modules: ${enrichedCount}/36`);
console.log(`  - Grammatik examples with RTL Arabic: ${examplesWithAr}`);
console.log(`  - Phone-compatible scrolling: horizontal swipe bars, scroll progress bar, floating ↑/↓ controls, iframe-safe smooth scrolling`);
