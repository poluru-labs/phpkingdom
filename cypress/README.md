# Cypress Tutorials

Generated tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com
- Sections: 15
- Topics: 73
- Files per topic: 25 examples, 25 exercises, 25 templates

Examples are topic-aware (visit/get/click, assertions, intercept, fixtures, sessions, component testing, CI, a11y, clocks, origin, grep, Cloud, etc.).

Folder pattern:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the requested metadata comment block at the top.

Regenerate with:

```bash
python3 generate_cypress_tutorials.py
python3 generate_cypress_extra.py
```

## Course practice packs

- [`16-Exercises/`](16-Exercises/index.html) — 25 Problem → Solution Cypress drills
- [`17-Templates/`](17-Templates/index.html) — 25 unique Cypress starter templates

Regenerate practice packs with:

```bash
python3 generate_cypress_extra.py
```

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
