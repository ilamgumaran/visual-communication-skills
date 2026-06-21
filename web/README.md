# /web — optional interactive demo

This directory holds an **optional** interactive front door for the library. It's kept separate on purpose: the core library is pure Markdown and docs, and nothing here is required to use it.

## What's here

- **`index.html`** — a live version of the [recommendation engine](../recommend/recommendation-engine.md). Pick what you need (or search), and it surfaces the few skills that fit, instead of making you browse all 25.
- **`skills-data.js`** — the skill data as a browser global. **Generated** from the same source as [`skills.json`](../skills.json) by `node scripts/build-manifest.mjs`; don't edit it by hand. (CI fails if it drifts.)

## Running it

No build step, no dependencies. Either:

- **Open it straight from disk** — double-click `web/index.html`. It works under `file://` because the data is a plain `<script>`, not a `fetch()`.
- **Serve the repo** and visit `/web/` — e.g. `python3 -m http.server` from the repo root, then open `http://localhost:8000/web/`.

## A note on the page itself

The page tries to practice what the library preaches: one clear [hierarchy](../skills/foundations/visual-hierarchy/), [contrast](../skills/foundations/color-and-contrast/) ≥ 4.5:1, family tags that survive grayscale (they always carry a text label, never color alone), real `<button>`/`<a>` elements for keyboard use, and motion that respects `prefers-reduced-motion`. If it didn't, it would undercut its own claim.
