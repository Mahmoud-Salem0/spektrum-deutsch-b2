# Spektrum Deutsch B2 — Full-Book Trilingual Learning Platform (DE · EN · AR) · v3.3

Self-contained, source-grounded B2 learning web application built for **Spektrum Deutsch B2** (SCHUBERT-Verlag, 2021 — all 12 chapters, 321 verified pages), deployable on **GitHub Pages** and embeddable in **Google Sites**.

## What's New in v3.3.0 — Complete UI/UX & Frontend Transformation
- **Mobile Navigation Positioned Directly Below Kapitel Selection (Mobile-Only):** Removed the hard-to-reach bottom tab bar on phones and placed a touch-friendly horizontal scrollable tab strip (`#mobileNavTabs`) directly below `#chapterBar`, giving instant 1-tap access to all 10 modules on mobile while keeping the Tablet navigation rail and Desktop left sidebar completely unchanged.
- **Built-In Inline Page Scroller (No Floating Widget):** Removed the floating scroll widget in favor of unobstructed native mouse-wheel and touch scrolling, paired with a clean built-in inline page navigation footer (`#pageScrollBar`) offering optional `↑ Nach oben` / `↓ Zum Ende` controls and live scroll percentage.
- **Premium Design System, Accessibility (WCAG 2.2 AA) & Performance:** Upgraded Light & Dark color tokens with AA contrast, geometric SVG hero texture, sticky blurred topbar with scroll shadow, fluid `clamp()` typography, zero horizontal overflow across 9 tested viewports (`320px`–`1920px`), keyboard skip-to-content link, `:focus-visible` outlines, `prefers-reduced-motion` support, `content-visibility: auto` rendering optimization, `requestAnimationFrame`-throttled scroll updates, and complete SEO / Open Graph metadata.
- **Enriched Grammatik TAB (`36/36` Modules · Trusted Resources Only):** Every module includes a **Strukturformel**, expandable trilingual **Vertiefung** (DE / EN / Modern Standard Arabic), **3-step guided application**, **`❌ Falsch → ✅ Richtig`** diagnostic pairs, RTL Arabic on all 61 examples, a horizontal **Kapitel-Schnellsprung** jump strip, and strict allowlisted links from `DATA.references`.

## Run Tests Locally
```bash
node tests/run_tests.mjs
```
