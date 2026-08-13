# Jest Tutorials

Generated tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com
- Sections: 12
- Topics: 63
- Files per topic: 25 examples, 25 exercises, 25 templates

Examples are topic-aware (matchers, mocks, spies, async, timers, snapshots, RTL, Express, MSW, ESM, ts-jest, etc.).

Folder pattern:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the requested metadata comment block at the top.

Regenerate with:

```bash
python3 generate_jest_tutorials.py
python3 generate_jest_extra.py
```

## Course practice packs

- [`13-Exercises/`](13-Exercises/index.html) — 25 Problem → Solution Jest drills
- [`14-Templates/`](14-Templates/index.html) — 25 unique Jest starter templates

Regenerate practice packs with:

```bash
python3 generate_jest_extra.py
```

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
