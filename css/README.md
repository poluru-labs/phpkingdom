# CSS Tutorials

Tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com

## Layout

- `01-Basics` … `11-Accessibility` — topic examples (typically 5+ per topic)
- `12-Misc-Examples`, `14-Layouts`, `16-Flexbox-Examples`, `17-Grid-Examples`, `18-Typography-Examples` — practice packs
- `13-Exercises` — drills
- `15-Templates` — 25 CSS starter templates

Regenerate / upgrade with:

```bash
python3 upgrade_css.py
```

Last upgrade added eight feature packs (40 lessons): nesting, anchor positioning, view transitions, scroll snap, light-dark(), popover, text-wrap, and @property. Topic HTML count ≈ 346.

## Feature additions

- **Nesting** — native CSS nesting in `09-Advanced/11-nesting`.
- **Anchor positioning** — tooltips and badges in `09-Advanced/12-anchor-positioning`.
- **View transitions** — same-document crossfades in `08-Effects/08-view-transitions`.
- **Scroll snap** — horizontal and vertical snap tracks in `04-Layout/07-scroll-snap`.
- **light-dark()** — scheme-aware colors in `09-Advanced/13-light-dark`.
- **Popover** — Popover API styling in `10-Components/06-popover`.
- **text-wrap** — balance, pretty, nowrap, and stable in `03-Text/05-text-wrap`.
- **@property** — typed custom properties in `09-Advanced/14-registered-properties`.

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
