# Spektrum Deutsch B2 — Full-Book Trilingual Learning Platform (DE · EN · AR) · v3.2

Self-contained, source-grounded B2 learning web application built for **Spektrum Deutsch B2** (SCHUBERT-Verlag, 2021 — all 12 chapters, 321 verified pages), deployable on **GitHub Pages** and embeddable in **Google Sites**.

## What's New in v3.2.0
- **Phone-Compatible Scrolling System (iOS, Android & Google Sites Embeds):** Smooth native touch scrolling (`-webkit-overflow-scrolling: touch`, `overscroll-behavior`, `touch-action: pan-y pinch-zoom`), single-row horizontal swipe-scrollable Kapitel bar & filter strips (`scroll-snap-type: x proximity`), top live reading-progress bar, thumb-reachable floating `↑` / `↓` scroll controls (auto-clearing the bottom tab bar and audio bar), iframe-safe smooth scroll helpers, and active mobile tab re-tap scroll-to-top.
- **Enriched Grammatik TAB (36/36 Modules · Trusted Resources Only):** Every grammar module now includes a highlighted **Strukturformel**, expandable **Vertiefung** (in-depth DE / EN / Modern Standard Arabic explanations), **3-step guided application**, **`❌ Falsch → ✅ Richtig`** B2 diagnostic error/correction pairs, RTL Arabic translations on every example sentence, a horizontal **Kapitel-Schnellsprung** jump strip, and strict topic-matched links exclusively from the provided trusted resources (`DATA.references`: IDS Grammis, Duden Online, DWDS, Goethe-Institut, Deutsche Welle, LEO, Linguee, PONS, Almaany, Arabdict).
- **Expanded 14-Test Automated QA Suite:** Verifies 100% trusted-resource hostname allowlist compliance, zero Arabic UTF-8 defects across all 36 grammar modules and 1,142 vocabulary entries, phone-scrolling CSS/JS integrity, zero JS syntax errors, and sub-25 ms multi-chapter retrieval.

## Architecture & Key Capabilities
- **100% Full-Book Ingestion (321 / 321 pages):** Parallel 6-worker Windows WinRT German OCR pipeline (`scripts/ingest_spektrum_b2.ps1`) + structured knowledge-base extractor (`scripts/build_full_kb.mjs`) indexing all 12 chapters (S. 9–270), 213 textbook units, 96 learning objectives, Übungstest (S. 271–280), Übersicht Strukturen (S. 281–293), and Lösungen (S. 294–321) with 0 failed or empty pages.
- **Source-Grounded B2 Kontext-Tutor:** Multi-chapter-aware interactive tutor with German sentence checking (`weil/obwohl/dass` verb-final, `trotz + Genitiv`, B2 verb-preposition rection) and verified `[Kapitel · Seite · Lösungen]` citations.
- **Multi-Select Kapitel Filter Bar:** Select any combination of `K1–K12` (or presets `Alle`, `K1–4`, `K5–8`, `K9–12`) across every tab (Dashboard, chapter-grouped Grammatik, Wortschatz, Top 100 Verben, Redemittel, Übungen, B2-Prüfung, SRS-Lernkarten, Kontext-Tutor).
- **Enhanced Audio Controller:** Play, Pause, Resume from the exact paused word, Restart, Stop, and `0.75x / 1.0x` speed control.
- **Clean Trilingual Content (DE · EN · AR):** 1,142 official vocabulary entries with logically extracted UTF-8 Arabic (0 reversed ligatures, 0 unbalanced parentheses), 36 enriched trilingual grammar modules, 100 B2 verbs with 300 examples, 120+ badged supplementary drills, and a 30-question timed mock exam.
- **CI/CD & Security:** Automated QA, retrieval, Arabic QC, security, and performance test suite (`tests/run_tests.mjs`) enforced by `.github/workflows/ci-pages.yml`. Copyrighted PDFs and raw OCR dumps are excluded via `.gitignore`.

## Run Tests Locally
```bash
node tests/run_tests.mjs
```
