# Spektrum Deutsch B2 — Full-Book Trilingual Learning Platform (DE · EN · AR)

Self-contained, source-grounded B2 learning web application built for **Spektrum Deutsch B2** (SCHUBERT-Verlag, 2021 — all 12 chapters, 321 verified pages), deployable on **GitHub Pages** and embeddable in **Google Sites**.

## Architecture & Key Capabilities
- **100% Full-Book Ingestion (321 / 321 pages):** Parallel 6-worker Windows WinRT German OCR pipeline (`scripts/ingest_spektrum_b2.ps1`) + structured knowledge-base extractor (`scripts/build_full_kb.mjs`) indexing all 12 chapters (S. 9–270), 213 textbook units, 96 learning objectives, Übungstest (S. 271–280), Übersicht Strukturen (S. 281–293), and Lösungen (S. 294–321) with 0 failed or empty pages.
- **Source-Grounded B2 Kontext-Tutor:** Multi-chapter-aware interactive tutor with German sentence checking (`weil/obwohl/dass` verb-final, `trotz + Genitiv`, B2 verb-preposition rection) and verified `[Kapitel · Seite · Lösungen]` citations.
- **Multi-Select Kapitel Filter Bar:** Select any combination of `K1–K12` (or presets `Alle`, `K1–4`, `K5–8`, `K9–12`) across every tab (Dashboard, chapter-grouped Grammatik, Wortschatz, Top 100 Verben, Redemittel, Übungen, B2-Prüfung, SRS-Lernkarten, Kontext-Tutor).
- **Enhanced Audio Controller:** Play, Pause, Resume from the exact paused word, Restart, Stop, and `0.75x / 1.0x` speed control.
- **Clean Trilingual Content (DE · EN · AR):** 1,142 official vocabulary entries with logically extracted UTF-8 Arabic (0 reversed ligatures, 0 unbalanced parentheses), 36 trilingual grammar modules, 100 B2 verbs with 300 examples, 120+ badged supplementary drills, and a 30-question timed mock exam.
- **CI/CD & Security:** Automated QA, retrieval, Arabic QC, security, and performance test suite (`tests/run_tests.mjs`) enforced by `.github/workflows/ci-pages.yml`. Copyrighted PDFs and raw OCR dumps are excluded via `.gitignore`.

## Run Tests Locally
```bash
node tests/run_tests.mjs
```
