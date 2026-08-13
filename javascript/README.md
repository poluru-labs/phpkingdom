# JavaScript Tutorials

Tutorial content for **phpkingdom.com**.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `11-Browser-APIs` — topic examples (typically 5+ HTML files per topic)
- `12-Misc-Examples` — standalone misc demos
- `13-Exercises` — Problem → Solution drills
- `14-Loops-Examples` … `30-Data-Structures-Examples` — themed example packs
- `31-Templates` — 25 vanilla JS starter templates

Every HTML file includes the metadata comment block (`sitename`, author, email, `autor website`).

## Upgrade / regenerate indexes

```bash
python3 upgrade_javascript.py
```

The script **adds** missing lessons and templates; it does not overwrite existing lesson HTML.

Last upgrade touched ~0 new files; course topics (01–11) now include **295** HTML examples.

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
