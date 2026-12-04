# Git Tutorials

Generated tutorial content for phpkingdom.com.

- Author: Subrahmanyam Poluru
- Email: mail.polurus@gmail.com
- Website: polurus.com
- Sections: 62
- Topics: 301
- Files per topic: 25 examples, 25 exercises, 25 templates

Examples are topic-aware (init, branch, merge, rebase, hooks, LFS, worktrees, gh, CI, and more).

Folder pattern:

- `01-section-name/01-topic-slug/examples`
- `01-section-name/01-topic-slug/exercises`
- `01-section-name/01-topic-slug/templates`

Every HTML file includes the requested metadata comment block at the top.

Regenerate with:

```bash
python3 generate_git_tutorials.py
python3 generate_git_extra.py
```

## Feature additions

Hand-written packs in sections 53–64. They sit beside the generated lessons and are not rewritten by the generators above.

- **Patch staging** — hunk-level add, edit, restore, and reset in [`53-patch-staging`](53-patch-staging/index.html).
- **Fixup and autosquash** — `commit --fixup` and `rebase --autosquash` in [`54-fixup-autosquash`](54-fixup-autosquash/index.html).
- **Rerere** — record and reuse conflict resolutions in [`55-rerere`](55-rerere/index.html).
- **Git attributes** — line endings, generated files, and merge rules in [`56-gitattributes`](56-gitattributes/index.html).
- **Conditional config** — `includeIf` identities in [`57-conditional-config`](57-conditional-config/index.html).
- **Revision ranges** — double-dot, triple-dot, and pickaxe search in [`58-revision-ranges`](58-revision-ranges/index.html).
- **Format-patch** — export and apply mailbox patches in [`59-format-patch`](59-format-patch/index.html).
- **Repository maintenance** — commit graphs and scheduled upkeep in [`60-maintenance`](60-maintenance/index.html).
- **Stacked rebase** — `--update-refs` and `--exec` in [`61-rebase-update-refs`](61-rebase-update-refs/index.html).
- **Merge strategies** — zdiff3 markers, histogram diffs, and ort in [`62-merge-strategies`](62-merge-strategies/index.html).
- **Reftable refs** — the reftable backend and migrating a quiet clone in [`63-reftable`](63-reftable/index.html).
- **Commit trailers** — `Signed-off-by` and `--trailer` in [`64-commit-trailers`](64-commit-trailers/index.html).

## Course practice packs

- [`51-Exercises/`](51-Exercises/index.html) — 25 Problem → Solution Git drills
- [`52-Templates/`](52-Templates/index.html) — 25 unique Git workflow starter templates

Regenerate practice packs with:

```bash
python3 generate_git_extra.py
```

## Assets

Lesson pages use **external** stylesheets and scripts when present:

- Sibling `.css` files linked with `<link rel="stylesheet" href="…">`
- Sibling `.js` files loaded with `<script src="…">` (preserve `type="module"` when needed)
- CDN libraries (Bootstrap, Tailwind, Lit, etc.) stay as remote `<script>` / `<link>` tags
- Intentional teaching exceptions may keep an inline `style` attribute, a `<style>` block, or shadow-DOM styles inside templates/strings
