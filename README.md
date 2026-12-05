# phpkingdom.com Tutorials and Examples

Tutorial packs for [phpkingdom.com](https://phpkingdom.com) — practical HTML examples, exercises, and starter templates for web and Node.js topics.

## Screenshot
<img width="3361" height="2203" alt="image" src="https://github.com/user-attachments/assets/194ba764-afde-46cf-a927-08360a043578" />


**Author:** Subrahmanyam Poluru · **Email:** mail.polurus@gmail.com · **Site:** [polurus.com](https://polurus.com) · **Source:** [github.com/poluru-labs/phpkingdom](https://github.com/poluru-labs/phpkingdom)

## Local dashboard

Browse every course and open individual examples in a new tab:

```bash
npm install
npm run generate   # builds data/catalog.json + data/courses/*.json
npm run dev        # http://localhost:4173
```

Dashboard: Bootstrap 5 + Bootstrap Icons + Devicons · brand **PHPKINGDOM** `#DA0037` · sticky sidebar course nav.

## Features

- Topic-aware HTML examples with metadata (site, author, course, section, topic)
- Practice packs: Problem → Solution exercises per course
- Starter templates for common app and tooling workflows
- Covers frontend, backend, testing, cloud, and design-system tracks
- Consistent folder layout: sections → topics → examples / exercises / templates
- External sibling `.css` / `.js` assets (no embedded page chrome styles/scripts by default)
- Ready for phpkingdom.com publishing and local browsing

## Recent additions

### CSS

The [CSS course](css/README.md) adds eight packs (40 lessons): nesting, anchor positioning, view transitions, scroll snap, `light-dark()`, the Popover API, `text-wrap`, and `@property`.

### Git

The [Git course](git/README.md) adds twelve packs (48 lessons) in sections 53–64: patch staging, fixup and autosquash, rerere, attributes, conditional config, revision ranges, format-patch, maintenance, stacked rebase, merge strategies, reftable, and commit trailers.

## Repository layout

| Path | Purpose |
| --- | --- |
| `*/` course folders | Tutorial HTML + sibling CSS/JS, `README.md`, often `course-index.json` |
| `index.html` | Local dashboard entry |
| `data/` | Generated catalog JSON for the dashboard |
| `scripts/` | Catalog generators (`generate-catalog.mjs`) |
| `assets/` | Shared dashboard assets |
| `.gitignore` | Ignores `node_modules/`, `.env`, OS junk, Python caches, build outputs |

## Asset conventions

Lesson pages keep markup in `.html` and move presentation/behavior to sibling files:

- **CSS** — `01-example.html` → `01-example.css` via `<link rel="stylesheet" href="01-example.css">`
- **JS** — inline demos → `01-example.js` (or `01-example-2.js` when a page has multiple scripts) via `<script src="…">`
- **Modules** — preserve `type="module"` when the lesson uses ESM
- **CDNs** — Bootstrap, Tailwind Play CDN, Lit, etc. remain remote links
- **Exceptions** — intentional teaching demos may keep a `<style>` block, `style=""`, or styles inside `<template>` / shadow-DOM strings (for example CSS “internal vs external” lessons, or Web Components encapsulation demos)

## Stats

| Metric | Count |
| --- | ---: |
| Courses | 35 |
| Topics | 3,918 |
| Examples | 85,995 |
| Exercises | 1,325 |
| Templates | 875 |

## Courses

| Course | Topics | Examples | Exercises | Templates |
| --- | ---: | ---: | ---: | ---: |
| [Angular](angular/README.md) | 76 | 1,900 · [open](angular/01-basics/03-setup/examples/) | 25 · [open](angular/14-Exercises/index.html) | 25 · [open](angular/15-Templates/index.html) |
| [Apache Kafka with Node.js](apache-kafka-node/README.md) | 195 | 4,875 · [open](apache-kafka-node/01-apache-kafka-basics/03-event-streaming/examples/) | 25 · [open](apache-kafka-node/38-Exercises/index.html) | 25 · [open](apache-kafka-node/39-Templates/index.html) |
| [Authentication](authentication/README.md) | 415 | 10,375 · [open](authentication/01-authentication-basics/04-how-authentication-works/examples/) | 25 · [open](authentication/82-Exercises/index.html) | 25 · [open](authentication/83-Templates/index.html) |
| [AWS Lambda with Node.js](aws-lamda-node/README.md) | 165 | 4,125 · [open](aws-lamda-node/01-aws-lambda-basics/01-introduction/examples/) | 25 · [open](aws-lamda-node/32-Exercises/index.html) | 25 · [open](aws-lamda-node/33-Templates/index.html) |
| [Bootstrap](bootstrap/README.md) | 60 | 300 · [open](bootstrap/01-basics/index.html) | 25 · [open](bootstrap/12-Exercises/index.html) | 25 · [open](bootstrap/13-Templates/index.html) |
| [CSS](css/README.md) | 69 | 416 · [open](css/01-Basics/01-introduction/01-what-is-css.html) | 25 · [open](css/13-Exercises/index.html) | 25 · [open](css/15-Templates/index.html) |
| [Cypress](cypress/README.md) | 73 | 1,825 · [open](cypress/01-basics/03-setup/examples/) | 25 · [open](cypress/16-Exercises/index.html) | 25 · [open](cypress/17-Templates/index.html) |
| [Design System](design-systems/README.md) | 176 | 4,400 · [open](design-systems/01-design-system-basics/03-what-is-a-design-system/examples/) | 25 · [open](design-systems/35-Exercises/index.html) | 25 · [open](design-systems/36-Templates/index.html) |
| [Amazon DynamoDB with Node.js](dynamodb/README.md) | 245 | 6,125 · [open](dynamodb/01-dynamodb-basics/04-how-dynamodb-works/examples/) | 25 · [open](dynamodb/49-Exercises/index.html) | 25 · [open](dynamodb/50-Templates/index.html) |
| [ES6](es6/README.md) | 81 | 405 · [open](es6/01-Basics/01-introduction/01-what-is-es6.html) | 100 · [open](es6/15-Exercises/index.html) | 25 · [open](es6/16-Templates/index.html) |
| [Express.js](express/README.md) | 70 | 1,750 · [open](express/01-basics/03-setup/examples/) | 25 · [open](express/14-Exercises/index.html) | 25 · [open](express/15-Templates/index.html) |
| [Git](git/README.md) | 301 | 6,373 · [open](git/01-git-basics/01-introduction/examples/) | 25 · [open](git/51-Exercises/index.html) | 25 · [open](git/52-Templates/index.html) |
| [GraphQL with Node.js](graphql/README.md) | 234 | 5,850 · [open](graphql/01-graphql-basics/05-graphql-use-cases/examples/) | 25 · [open](graphql/47-Exercises/index.html) | 25 · [open](graphql/48-Templates/index.html) |
| [HTML](html/README.md) | 35 | 307 · [open](html/01-Basics/01-introduction/01-what-is-html.html) · [extras](html/13-Extras/index.html) | 25 · [open](html/09-Exercises/index.html) | 25 · [open](html/12-Page-Templates/index.html) |
| [HTML5 APIs](html5-apis/README.md) | 65 | 300 · [open](html5-apis/01-Basics/01-introduction/01-what-are-html5-apis.html) · [extras](html5-apis/15-Extras/index.html) | 100 · [open](html5-apis/13-Exercises/index.html) | 25 · [open](html5-apis/14-Templates/index.html) |
| [JavaScript](javascript/README.md) | 59 | 1,069 · [open](javascript/01-Basics/01-introduction/01-what-is-javascript.html) | 100 · [open](javascript/13-Exercises/index.html) | 25 · [open](javascript/31-Templates/index.html) |
| [Jest](jest/README.md) | 63 | 1,575 · [open](jest/01-basics/03-setup/examples/) | 25 · [open](jest/13-Exercises/index.html) | 25 · [open](jest/14-Templates/index.html) |
| [Karma](karma/README.md) | 59 | 1,475 · [open](karma/01-basics/03-setup/examples/) | 25 · [open](karma/12-Exercises/index.html) | 25 · [open](karma/13-Templates/index.html) |
| [LESS CSS](less/README.md) | 49 | 1,225 · [open](less/01-basics/03-setup/examples/) | 25 · [open](less/10-Exercises/index.html) | 25 · [open](less/11-Templates/index.html) |
| [Lit](lit/README.md) | 68 | 1,700 · [open](lit/01-basics/03-setup/examples/) | 25 · [open](lit/14-Exercises/index.html) | 25 · [open](lit/15-Templates/index.html) |
| [Module Federation](module-federation/README.md) | 106 | 2,650 · [open](module-federation/01-basics/03-setup/examples/) | 25 · [open](module-federation/22-Exercises/index.html) | 25 · [open](module-federation/23-Templates/index.html) |
| [NestJS](nestjs/README.md) | 70 | 1,750 · [open](nestjs/01-basics/03-setup/examples/) | 25 · [open](nestjs/15-Exercises/index.html) | 25 · [open](nestjs/16-Templates/index.html) |
| [Next.js](nextjs/README.md) | 70 | 1,750 · [open](nextjs/01-basics/03-setup/examples/) | 25 · [open](nextjs/15-Exercises/index.html) | 25 · [open](nextjs/16-Templates/index.html) |
| [Node.js](nodejs/README.md) | 65 | 1,625 · [open](nodejs/01-basics/03-setup/examples/) | 25 · [open](nodejs/14-Exercises/index.html) | 25 · [open](nodejs/15-Templates/index.html) |
| [Playwright](playwright/README.md) | 70 | 1,750 · [open](playwright/01-basics/03-setup/examples/) | 25 · [open](playwright/15-Exercises/index.html) | 25 · [open](playwright/16-Templates/index.html) |
| [React](react/README.md) | 60 | 1,500 · [open](react/01-basics/03-setup/examples/) | 25 · [open](react/13-Exercises/index.html) | 25 · [open](react/14-Templates/index.html) |
| [Sass and SCSS](sass/README.md) | 50 | 1,250 · [open](sass/01-basics/03-setup/examples/) | 25 · [open](sass/11-Exercises/index.html) | 25 · [open](sass/12-Templates/index.html) |
| [Single-SPA](single-spa/README.md) | 175 | 4,375 · [open](single-spa/01-single-spa-basics/05-first-micro-frontend/examples/) | 25 · [open](single-spa/36-Exercises/index.html) | 25 · [open](single-spa/37-Templates/index.html) |
| [Tailwind CSS](tailwind/README.md) | 60 | 300 · [open](tailwind/01-Basics/01-introduction/01-what-is-tailwind.html) | 25 · [open](tailwind/13-Exercises/index.html) | 25 · [open](tailwind/14-Templates/index.html) |
| [TypeScript](typescript/README.md) | 65 | 325 · [open](typescript/01-Basics/01-introduction/01-what-is-typescript.html) | 100 · [open](typescript/15-Exercises/index.html) | 25 · [open](typescript/16-Templates/index.html) |
| [Popular UI Libraries](ui-libraries/README.md) | 345 | 8,625 · [open](ui-libraries/01-ui-library-basics/05-benefits/examples/) | 25 · [open](ui-libraries/70-Exercises/index.html) | 25 · [open](ui-libraries/71-Templates/index.html) |
| [Vue.js](vue/README.md) | 60 | 1,500 · [open](vue/01-basics/03-setup/examples/) | 25 · [open](vue/13-Exercises/index.html) | 25 · [open](vue/14-Templates/index.html) |
| [Web Accessibility](webaccessibility/README.md) | 54 | 245 · [open](webaccessibility/01-Basics/01-introduction/01-what-is-accessibility.html) · [extras](webaccessibility/13-Extras/index.html) | 100 · [open](webaccessibility/11-Exercises/index.html) | 25 · [open](webaccessibility/12-Templates/index.html) |
| [Web Components](webcomponents/README.md) | 60 | 355 · [open](webcomponents/01-Basics/01-introduction/01-what-are-wc.html) | 100 · [open](webcomponents/15-Exercises/index.html) | 25 · [open](webcomponents/16-Templates/index.html) |
| [Webpack](webpack/README.md) | 70 | 1,625 · [open](webpack/01-basics/03-setup/examples/) · [extras](webpack/16-Extras/index.html) | 25 · [open](webpack/14-Exercises/index.html) | 25 · [open](webpack/15-Templates/index.html) |

## About

Content is authored for **phpkingdom.com** learning tracks. Each course folder includes topic examples plus practice packs (Exercises / Templates) where available.
