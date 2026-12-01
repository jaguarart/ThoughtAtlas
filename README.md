# ThoughtAtlas

A lightweight, offline-first visual workspace for mapping ideas and connecting knowledge. Early open-source prototype, developed with AI assistance; no external adoption is claimed.

## Run

Open `index.html` in a modern browser, or serve the directory locally using `python -m http.server 8000 --bind 127.0.0.1` and open `http://localhost:8000`. No build step, package installation or external service required. Browser storage behavior for file URLs varies; use a local server for reliable persistence.

## Features

- Add, rename, annotate, move and delete idea cards.
- Connect and disconnect ideas using the inspector.
- Search titles and notes, including Arabic text.
- Local browser storage, JSON import/export, schema validation.
- No analytics, account, network calls or remote dependencies.

## Tests

Run `node --test test.js` using Node.js 18+. The tests cover the data model; browser interaction and assistive technology compatibility still need independent testing.

## Limitations and roadmap

The canvas is fixed at 1200 × 800; cards can overlap. It supports one map per browser storage origin, not collaboration or synchronization. Storage can be cleared by the browser; export backups. Data is not encrypted. The initial release has no automatic layout, undo/redo, or markdown export.

Future work: undo/redo, scalable canvas and zoom, multiple maps, markdown export, keyboard and screen-reader usability testing, and optional graph layout. Priorities should reflect real feedback.

## Contributing

Report reproducible issues using fictional or non-sensitive ideas. Run tests and document changes. See CONTRIBUTING.md. MIT licensed.
