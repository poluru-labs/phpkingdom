# Module Federation Tutorials

Generated tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com
- Sections: 21
- Topics: 106
- Files per topic: 25 examples, 25 exercises, 25 templates

Examples are topic-aware (hosts/remotes, shared deps, React/Angular/Vue, dynamic federation, resilience, Vite/Rspack/MF 2.0, etc.).

Folder pattern:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the requested metadata comment block at the top.

Regenerate with:

```bash
python3 generate_mf_tutorials.py
python3 generate_mf_extra.py
```

## Course practice packs

- [`22-Exercises/`](22-Exercises/index.html) — 25 Problem → Solution Module Federation drills
- [`23-Templates/`](23-Templates/index.html) — 25 unique Module Federation starter templates

Regenerate practice packs with:

```bash
python3 generate_mf_extra.py
```

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
