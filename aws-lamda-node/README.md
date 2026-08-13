# AWS Lambda with Node.js Tutorials

Generated tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com
- Sections: 31
- Topics: 165
- Files per topic: 25 examples, 25 exercises, 25 templates

Examples are topic-aware (handlers, DynamoDB, S3, SQS, SAM/CDK, Powertools).

Folder pattern:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the requested metadata comment block at the top.

Regenerate with:

```bash
python3 generate_lambda_tutorials.py
python3 generate_lambda_extra.py
```

## Course practice packs

- [`32-Exercises/`](32-Exercises/index.html) — 25 Problem → Solution Lambda drills
- [`33-Templates/`](33-Templates/index.html) — 25 Lambda Node.js starter templates

Regenerate practice packs with:

```bash
python3 generate_lambda_extra.py
```

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
