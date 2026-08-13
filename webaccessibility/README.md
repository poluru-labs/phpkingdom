# Web Accessibility Tutorials

Tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `09-Testing` — topic examples (expanded; typically 5+ per topic)
- `10-Misc-Examples` — extra standalone demos
- `11-Exercises` — 100 Problem → Solution drills
- `12-Templates` — 25 accessibility starter templates

Every HTML file includes the metadata comment block (sitename, author, email, autor website).

Regenerate / upgrade with:

```bash
python3 upgrade_webaccessibility.py
```

Last upgrade added ~116 files; course topics now include 245 HTML examples (excluding misc/exercises/templates).

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
