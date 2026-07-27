# Congenital Urinary Tract Lab — Interactive Website

A dependency-free, offline-first study website rebuilt from the supplied **Congenital Anomalies of the Urinary Tract** chapter.

## Open it

1. Extract the ZIP.
2. Keep all files in the same folder.
3. Open `index.html` in Chrome, Edge, Firefox, or Safari.

The app uses one HTML page with hash-based routing. It does **not** load internal pages in iframes, so it avoids the local `file://` origin errors caused by nested local navigation.

## Included

- 37 connected modules with sidebar navigation and related-module tabs.
- Search across all content.
- Dark mode, print view, bookmarks, progress tracking, and private local notes.
- Section-level text-to-speech with pause/continue behavior and a Google UK English Female preference when available.
- Four interactive reasoning labs: developmental anomaly map, clue decoder, hydronephrosis triage, and cystic-disorder comparator.
- 12 staged clinical cases.
- 60 sectioned flashcards with local ratings.
- 36 scored MCQs with explanations.
- Original source PDF and official guideline links.

## Files

- `index.html` — application shell
- `styles.css` / `print.css` — responsive light/dark and print styles
- `render.js` — reusable presentation components
- `data.js` — all educational modules, cases, cards, and quiz questions
- `labs.js` — interactive reasoning tools
- `study.js` — TTS, cases, flashcards, quiz, and notes
- `app.js` — routing, search, bookmarks, progress, theme, and keyboard shortcuts
- `congenital-urinary-anomalies-source.pdf` — bundled source chapter

## Keyboard shortcuts

- `/` focuses search
- `D` toggles light/dark mode
- `Alt + Left/Right` moves between modules
- `Enter` or `Space` flips the active flashcard
