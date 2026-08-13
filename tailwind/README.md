# Tailwind CSS Tutorials

Tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `12-Advanced` — topic examples (expanded; typically 5+ per topic)
- `13-Exercises` — 25 Problem → Solution drills
- `14-Templates` — 25 unique live landing-page starters (corporate, ecommerce, saas, …)

Every HTML file includes the metadata comment block (sitename, author, email, autor website) and uses the Tailwind Play CDN (`https://cdn.tailwindcss.com`).

Course navigation metadata: `course-index.json`.

Regenerate / upgrade with:

```bash
python3 upgrade_tailwind.py
```

Last upgrade added ~0 files; course topics now include 60 topics and 300 HTML examples (excluding exercises/templates).

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
