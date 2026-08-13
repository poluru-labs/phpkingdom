# HTML5 APIs Tutorials

Tutorial content for **phpkingdom.com**.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `11-Advanced` — topic examples (typically 5+ HTML files per topic)
- `12-Misc-Examples` — standalone demos
- `13-Exercises` — Problem → Solution drills
- `14-Templates` — 25 runnable starter templates

Every HTML file includes the metadata comment block (`sitename`, author, email, `autor website`).

## Upgrade / regenerate indexes

```bash
python3 upgrade_html5_apis.py
```

The script **adds** missing lessons (write-if-missing); it can overwrite indexes/README/templates index.

Last upgrade added ~0 files; course topics (01–11) now include **300** HTML examples.

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
