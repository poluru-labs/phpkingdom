# HTML Tutorials

Tutorial content for **phpkingdom**.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `07-Styling` — topic examples (typically 5+ HTML files per topic)
- `08-Misc-Examples` — ~100 standalone demos
- `09-Exercises` — 25 Problem → Solution drills
- `10-Table-Examples` — classic table patterns
- `11-Form-Examples` — classic form patterns
- `12-Page-Templates` — 25 full page templates

Every new HTML file includes the metadata comment block (`sitename`, author, email, `autor website`).

## Upgrade / regenerate indexes

```bash
python3 upgrade_html.py
```

The script **adds** missing lessons and templates; it does not overwrite existing lesson HTML.

Last upgrade touched ~0 new files; course topics (01–07) now include **158** HTML examples.

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
