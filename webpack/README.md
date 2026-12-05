# Webpack Tutorials

Tutorial content for **phpkingdom.com**.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: [polurus.com](https://polurus.com)
- Sections: 13 core + Modern Extras
- Topics: 65 core topics (+ extras lessons)
- Files per topic: 25 examples, 25 exercises, 25 templates (core track)

## Start here

Open the local hub:

- [`index.html`](index.html) — course home
- [`LEARNING_PATH.html`](LEARNING_PATH.html) — suggested study order
- [`CHEATSHEET.html`](CHEATSHEET.html) — commands and config scraps
- [`GLOSSARY.html`](GLOSSARY.html) — terminology

## Layout

- `01-basics` … `13-troubleshooting` — core sections (5 topics each)
- `14-Exercises` — 25 Problem → Solution drills
- `15-Templates` — 25 Webpack starter templates
- `16-Extras` — CSS Modules, SWC, Copy plugin, Workbox, Rspack, checklists

Folder pattern for core topics:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the metadata comment block at the top.
Examples are topic-aware (entry, loaders, HMR, federation, and more).

## Practice packs

- [`14-Exercises/`](14-Exercises/index.html) — 25 Webpack drills
- [`15-Templates/`](15-Templates/index.html) — 25 unique starter templates
- [`16-Extras/`](16-Extras/index.html) — modern Webpack add-ons

## Regenerators

```bash
python3 generate_webpack_tutorials.py
python3 generate_webpack_extra.py
```

Note: generator scripts are gitignored (`*.py`) in this monorepo; published content is the HTML/CSS/JS lessons.

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- Shared course chrome: [`course.css`](course.css)
- CDN libraries stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute or `<style>` block
