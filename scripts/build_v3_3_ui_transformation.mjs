import fs from 'fs';
import path from 'path';

const repoDir = path.resolve(process.cwd());
const indexPath = path.join(repoDir, 'index.html');

console.log('=== Building Spektrum Deutsch B2 v3.3.0 — Complete UI/UX & Responsive Frontend Transformation ===');

let html = fs.readFileSync(indexPath, 'utf8').replace(/\r\n/g, '\n');

// 1. Update DATA.meta.version to 3.3.0
const dataPrefix = 'const DATA = ';
const dStart = html.indexOf(dataPrefix);
const dEnd = html.indexOf(';\n\n(function initPWA()', dStart);
if (dStart < 0 || dEnd < 0) throw new Error('Could not locate DATA block in index.html');
const DATA = JSON.parse(html.slice(dStart + dataPrefix.length, dEnd));

DATA.meta = DATA.meta || {};
DATA.meta.version = '3.3.0';
DATA.meta.v33Features = {
  mobileTabsBelowChapters: true,
  builtInInlinePageScroller: true,
  floatingScrollWidgetRemoved: true,
  desktopSidebarPreserved: true,
  wcag22AAFocusAndSkipLink: true,
  seoAndOpenGraph: true,
  contentVisibilityOptimized: true
};

html = html.slice(0, dStart + dataPrefix.length) + JSON.stringify(DATA) + html.slice(dEnd);

// 2. Update <title> and add SEO, Canonical, and Open Graph metadata
html = html.replace(
  /<title>Spektrum Deutsch B2 — Komplett \(Kapitel 1–12\) Mastery Studio · v3\.\d+<\/title>/,
  `<title>Spektrum Deutsch B2 — Komplett (Kapitel 1–12) Mastery Studio · v3.3</title>
<meta name="description" content="Trilingual German B2 learning studio (DE · EN · AR) for Spektrum Deutsch B2 (Chapters 1–12, 321 pages): 36 enriched grammar modules, 1,142 vocabulary entries with contextual sentences, Top 100 verbs, interactive drills, mock exam, and offline Kontext-Tutor.">
<link rel="canonical" href="https://mahmoud-salem0.github.io/spektrum-deutsch-b2/">
<meta property="og:title" content="Spektrum Deutsch B2 — Full-Book Trilingual Mastery Studio (v3.3)">
<meta property="og:description" content="Interactive German B2 platform with 36 enriched grammar modules, 1,142 trilingual vocabulary entries, Top 100 verbs, B2 mock exam, and SRS flashcards.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://mahmoud-salem0.github.io/spektrum-deutsch-b2/">
<meta property="og:locale" content="de_DE">`
);

// 3. Remove the old v3.2 floating scroll widget HTML (#mobileScrollFab) and bottom-tabs display
html = html.replace(
  /\n?<div id="mobileScrollFab"[\s\S]*?<\/div>\n?/,
  '\n'
);

// 4. Add accessible Skip-to-Content link right after <body class="gender-colors">
if (!html.includes('class="skip-link"')) {
  html = html.replace(
    '<body class="gender-colors">',
    '<body class="gender-colors">\n<a href="#appView" class="skip-link">Zum Hauptinhalt springen</a>'
  );
}

// 5. Insert Mobile Navigation Tabs directly BELOW #chapterBar (mobile-only) and Built-in Page Scroller Footer below #appView
if (!html.includes('id="mobileNavTabs"')) {
  html = html.replace(
    '<div id="chapterBar" class="chapter-bar no-print" aria-label="Kapitel-Auswahl"></div>\n    <main id="appView" class="content"></main>',
    `<div id="chapterBar" class="chapter-bar no-print" aria-label="Kapitel-Auswahl"></div>
    <nav id="mobileNavTabs" class="mobile-nav-tabs no-print" role="tablist" aria-label="Mobile Modul-Navigation"></nav>
    <main id="appView" class="content" tabindex="-1"></main>
    <footer id="pageScrollBar" class="page-scroll-bar no-print" role="region" aria-label="Seiten-Navigation">
      <div class="page-scroll-meta">
        <span class="pill pill-blue" id="pageScrollViewLabel">Dashboard</span>
        <span class="page-scroll-pct" id="pageScrollPct">0%</span>
      </div>
      <div class="page-scroll-actions">
        <button type="button" class="btn btn-sm" id="btnPageScrollTop" aria-label="Nach oben scrollen">↑ Nach oben</button>
        <button type="button" class="btn btn-sm" id="btnPageScrollBottom" aria-label="Nach unten scrollen">↓ Zum Ende</button>
      </div>
    </footer>`
  );
}

// 6. Inject Premium v3.3.0 Design System, Mobile-Below-Kapitel Tabs, Built-in Inline Scroller & Responsive Hardening CSS
const v33CssMarker = '/* === v3.3.0 Premium Design System, Mobile-Below-Kapitel Tabs & Built-In Page Scroller === */';
const v33Css = `
${v33CssMarker}
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-2: #f1f5f9;
  --border: #e2e8f0;
  --text: #0f172a;
  --text-muted: #475569;
  --accent: #1d4ed8;
  --accent-soft: #eff6ff;
  --accent-dark: #1e40af;
  --emerald: #047857;
  --emerald-soft: #ecfdf5;
  --amber: #b45309;
  --amber-soft: #fffbeb;
  --rose: #b91c1c;
  --rose-soft: #fef2f2;
  --purple: #6d28d9;
  --purple-soft: #f5f3ff;
  --shadow: 0 1px 3px rgba(15,23,42,.05), 0 4px 12px rgba(15,23,42,.04);
  --shadow-md: 0 6px 20px rgba(15,23,42,.08);
  --shadow-lg: 0 16px 40px rgba(15,23,42,.14);
  --radius: 14px;
}
[data-theme="dark"] {
  --bg: #0b1120;
  --surface: #111827;
  --surface-2: #1e293b;
  --border: #2d3b52;
  --text: #f1f5f9;
  --text-muted: #94a3b8;
  --accent: #60a5fa;
  --accent-soft: rgba(59,130,246,.16);
  --accent-dark: #3b82f6;
  --emerald: #34d399;
  --emerald-soft: rgba(16,185,129,.16);
  --amber: #fbbf24;
  --amber-soft: rgba(245,158,11,.16);
  --rose: #f87171;
  --rose-soft: rgba(239,68,68,.16);
  --purple: #a78bfa;
  --purple-soft: rgba(139,92,246,.16);
  --shadow: 0 2px 10px rgba(0,0,0,.32);
  --shadow-md: 0 8px 24px rgba(0,0,0,.42);
  --shadow-lg: 0 18px 44px rgba(0,0,0,.55);
}

/* Accessibility: Skip Link & WCAG 2.2 AA Focus Indicators */
.skip-link {
  position: absolute; left: -9999px; top: 8px; z-index: 200;
  background: var(--accent); color: #fff; padding: 10px 16px; border-radius: 10px;
  font-weight: 700; font-size: 14px; text-decoration: none; box-shadow: var(--shadow-lg);
}
.skip-link:focus { left: 12px; }
:focus-visible {
  outline: 2.5px solid var(--accent);
  outline-offset: 2px;
}

/* Refined Sticky Topbar with Scroll Shadow */
.topbar {
  background: color-mix(in srgb, var(--surface) 92%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: box-shadow .2s ease, border-color .2s ease;
}
.topbar.scrolled {
  box-shadow: var(--shadow-md);
}
.search-wrap { min-width: 0; flex: 1 1 180px; max-width: 400px; }

/* Premium Hero with Geometric SVG Texture (Zero External Dependency) */
.hero {
  position: relative; overflow: hidden;
  background:
    radial-gradient(circle at 88% 18%, rgba(20,184,166,.32) 0%, transparent 45%),
    linear-gradient(135deg, #172554 0%, #1d4ed8 55%, #0f766e 100%);
  border: 1px solid rgba(255,255,255,.14);
  box-shadow: var(--shadow-md);
  padding: clamp(18px, 3vw, 28px);
}
.hero::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .12;
  background-image: url("data:image/svg+xml,%3Csvg width='36' height='36' viewBox='0 0 36 36' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 36L36 0M-9 9L9 -9M27 45L45 27' stroke='%23ffffff' stroke-width='1' fill='none'/%3E%3C/svg%3E");
}
.hero > * { position: relative; z-index: 1; }
.hero h1 { font-size: clamp(19px, 2.6vw, 26px); letter-spacing: -0.02em; }
.hero p { font-size: clamp(13px, 1.5vw, 14.5px); line-height: 1.55; }

/* Fluid Responsive Grids (Zero Horizontal Overflow even at 320px) */
.grid-2 { grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); }
.grid-3 { grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr)); }
.kpi-grid { grid-template-columns: repeat(auto-fill, minmax(min(100%, 145px), 1fr)); }
.lang-box { grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); }
.gram-wr { grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); }

/* Card Elevation, Performance Content-Visibility & Micro-Interactions */
.card {
  border-radius: var(--radius);
  transition: box-shadow .18s ease, border-color .18s ease, transform .18s ease;
  content-visibility: auto;
  contain-intrinsic-size: auto 260px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.card:hover { box-shadow: var(--shadow-md); }
.btn { transition: background .15s ease, border-color .15s ease, color .15s ease, transform .1s ease; }
.btn:active { transform: scale(.98); }
.kpi { transition: transform .16s ease, box-shadow .16s ease; }
.kpi:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
.kpi-val { font-size: clamp(20px, 2.4vw, 26px); letter-spacing: -0.02em; }

@keyframes viewFadeIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}
.content.view-enter { animation: viewFadeIn .22s ease-out; }

/* Remove Bottom Tab Bar & Floating Scroll Widget Completely */
.bottom-tabs { display: none !important; }
.mobile-scroll-fab { display: none !important; }

/* Mobile-Only Navigation Tabs Positioned Directly Below #chapterBar */
.mobile-nav-tabs {
  display: none;
}
@media (max-width: 767px) {
  .main-area {
    margin-left: 0;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
  }
  .mobile-nav-tabs {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
    overflow-x: auto;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x proximity;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
    scrollbar-width: none;
  }
  .mobile-nav-tabs::-webkit-scrollbar { display: none; }
  .mtab {
    flex-shrink: 0;
    scroll-snap-align: start;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--text-muted);
    padding: 7px 12px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 700;
    min-height: 40px;
    cursor: pointer;
    white-space: nowrap;
    touch-action: manipulation;
    transition: background .15s, color .15s, border-color .15s;
  }
  .mtab:hover { border-color: var(--accent); color: var(--text); }
  .mtab.active {
    background: var(--accent);
    color: #fff;
    border-color: var(--accent);
    box-shadow: 0 2px 8px rgba(29,78,216,.28);
  }
  .mtab-badge {
    background: var(--rose);
    color: #fff;
    font-size: 10px;
    font-weight: 800;
    padding: 1px 6px;
    border-radius: 999px;
  }
  .audio-bar {
    left: 12px;
    right: 12px;
    bottom: calc(14px + env(safe-area-inset-bottom));
    max-width: none;
  }
  .toast {
    bottom: calc(18px + env(safe-area-inset-bottom));
  }
  .topbar { padding: 8px 10px; gap: 8px; }
  .controls-bar { gap: 4px; }
  .ctrl-pill { padding: 5px 8px; font-size: 11.5px; min-height: 34px; }
  .content { padding: 14px 12px 20px; }
  .fc-actions { grid-template-columns: repeat(2, 1fr); }
}

/* Built-In Inline Page Scroller Bar (Not Floating!) */
.page-scroll-bar {
  max-width: 1180px;
  width: calc(100% - 24px);
  margin: 4px auto 24px;
  padding: 10px 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.page-scroll-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 700;
}
.page-scroll-pct {
  font-variant-numeric: tabular-nums;
  color: var(--text-muted);
}
.page-scroll-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto !important; }
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }
}
@media print {
  .mobile-nav-tabs, .page-scroll-bar, .skip-link { display: none !important; }
}
`;

if (!html.includes(v33CssMarker)) {
  html = html.replace('</style>', v33Css + '\n</style>');
}

// 7. Upgrade renderNav() to populate BOTH desktop sidebar (unchanged) AND mobile-only #mobileNavTabs below #chapterBar
const rnStart = html.indexOf('function renderNav() {');
const rnEnd = html.indexOf('function openMoreSheet()', rnStart);
if (rnStart < 0 || rnEnd < 0) throw new Error('Could not locate renderNav()');

const newRenderNav = `function renderNav() {
  const sidebarEl = document.getElementById("sidebarNav");
  if (sidebarEl) {
    sidebarEl.innerHTML = NAV_ITEMS.map(n => {
      let badge = (n.id === "revision" && state.mistakes.length) ? \`<span class="nav-badge">\${state.mistakes.length}</span>\` : "";
      const isAct = state.view === n.id;
      return \`<button class="nav-btn \${isAct ? 'active' : ''}" data-nav="\${n.id}" \${isAct ? 'aria-current="page"' : ''}>
        <span class="nav-icon" aria-hidden="true">\${n.icon}</span><span class="nav-label">\${n.label}</span>\${badge}
      </button>\`;
    }).join("");
  }

  const mobileTabsEl = document.getElementById("mobileNavTabs");
  if (mobileTabsEl) {
    mobileTabsEl.innerHTML = NAV_ITEMS.map(n => {
      const isAct = state.view === n.id;
      const shortLabel = n.label.replace(/\\s*\\([^)]*\\)/g, '');
      const badge = (n.id === "revision" && state.mistakes.length) ? \`<span class="mtab-badge">\${state.mistakes.length}</span>\` : "";
      return \`<button type="button" role="tab" aria-selected="\${isAct ? 'true' : 'false'}" \${isAct ? 'aria-current="page"' : ''} class="mtab \${isAct ? 'active' : ''}" data-nav="\${n.id}">
        <span aria-hidden="true">\${n.icon}</span><span>\${shortLabel}</span>\${badge}
      </button>\`;
    }).join("");
    const activeTab = mobileTabsEl.querySelector(".mtab.active");
    if (activeTab && typeof activeTab.scrollIntoView === "function") {
      try { activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
    }
  }

  const viewLabelEl = document.getElementById("pageScrollViewLabel");
  if (viewLabelEl) {
    const cur = NAV_ITEMS.find(n => n.id === state.view);
    viewLabelEl.textContent = cur ? \`\${cur.icon} \${cur.label}\` : "Dashboard";
  }
}

`;

html = html.slice(0, rnStart) + newRenderNav + html.slice(rnEnd);

// 8. Add subtle GPU-friendly view transition inside renderAll()
html = html.replace(
  'viewEl.innerHTML = (map[state.view] || renderDashboard)();\n  bindViewEvents();',
  'viewEl.classList.remove("view-enter");\n  viewEl.innerHTML = (map[state.view] || renderDashboard)();\n  void viewEl.offsetWidth;\n  viewEl.classList.add("view-enter");\n  bindViewEvents();\n  if (typeof updateScrollUI === "function") setTimeout(updateScrollUI, 40);'
);

// 9. Replace v3.2 Floating Scroll JS with rAF-throttled Built-In Inline Page Scroller + Sticky Topbar Elevation
const v32JsStart = html.indexOf('// === v3.2 Phone-Compatible Scrolling Engine ===');
const v32JsEnd = html.indexOf('renderAll();\nupdateScrollUI();', v32JsStart);
if (v32JsStart < 0 || v32JsEnd < 0) throw new Error('Could not locate v3.2 scroll JS block');

const v33Js = `// === v3.3 Built-In Page Scroller, Topbar Scroll State & Smooth Navigation ===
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

let _scrollRafPending = false;
function updateScrollUI() {
  if (_scrollRafPending) return;
  _scrollRafPending = true;
  requestAnimationFrame(() => {
    _scrollRafPending = false;
    const docEl = document.documentElement;
    const scrollTop = window.scrollY || docEl.scrollTop || document.body.scrollTop || 0;
    const maxScroll = Math.max(1, (docEl.scrollHeight || document.body.scrollHeight) - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

    const bar = document.getElementById("scrollProgressBar");
    if (bar) bar.style.transform = \`scaleX(\${ratio.toFixed(4)})\`;

    const pctEl = document.getElementById("pageScrollPct");
    if (pctEl) pctEl.textContent = \`\${Math.round(ratio * 100)}%\`;

    const topbar = document.querySelector(".topbar");
    if (topbar) topbar.classList.toggle("scrolled", scrollTop > 8);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI, { passive: true });

const _btnPageTop = document.getElementById("btnPageScrollTop");
if (_btnPageTop) _btnPageTop.addEventListener("click", () => safeScrollTo(0));

const _btnPageBottom = document.getElementById("btnPageScrollBottom");
if (_btnPageBottom) {
  _btnPageBottom.addEventListener("click", () => {
    const maxY = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    safeScrollTo(maxY);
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
    return;
  }
});

`;

html = html.slice(0, v32JsStart) + v33Js + html.slice(v32JsEnd);

fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Updated index.html to v3.3.0 successfully (${(Buffer.byteLength(html, 'utf8') / 1024).toFixed(1)} KB).`);
