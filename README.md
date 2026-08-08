# adamcolejenkins.com

Portfolio site for Adam Cole Jenkins — a **Vue 3** single-page app built with
the Composition API, Vite, and TypeScript. Content lives in YAML; the site is
pre-rendered to static HTML and deployed to GitHub Pages.

## Tech stack

- **Vue 3** (`<script setup>` Composition API) + **TypeScript**
- **Vite** build, **vite-ssg** static pre-rendering
- **Sass** (Foundation 6 + Motion UI + Bourbon, via npm)
- Content from `src/data/*.yml` (imported with `@rollup/plugin-yaml`)
- **Vitest** + Vue Test Utils + vitest-axe (unit)
- **Playwright** + @axe-core/playwright (e2e + accessibility)

## Develop

```bash
npm install
npm run dev          # Vite dev server
```

## Quality gates

```bash
npm run lint         # ESLint (vue + ts)
npm run typecheck    # vue-tsc
npm run test:unit    # Vitest unit tests
npm run test:coverage
npm run test:e2e     # Playwright (builds + previews on :8000)
```

> In sandboxes where Playwright's managed browser is unavailable, point it at a
> local Chromium: `PLAYWRIGHT_CHROMIUM_PATH=/path/to/chrome npm run test:e2e`.

## Build & deploy

```bash
npm run build        # type-check + vite-ssg → docs/
npm run preview      # serve the production build on :8000
```

`docs/` is the build output (git-ignored). On push to `master`, the
`CI & Deploy` GitHub Actions workflow runs the full test suite, builds, and
publishes `docs/` to GitHub Pages. The apex/`www` domains are configured via
`public/CNAME`.

## Project structure

```
src/
  App.vue              # layout shell + resume modal state
  main.ts              # ViteSSG entry
  components/          # section + UI SFCs
  composables/         # useContent, useGravatar, useTypedHeadline, usePrint
  data/*.yml           # site content (source of truth)
  types/content.d.ts   # typed content interfaces
  assets/scss/         # styles (Foundation + custom)
tests/
  unit/                # Vitest specs
  e2e/                 # Playwright specs
```

## Accessibility

The site targets **WCAG 2.1 AA**: skip link, landmark regions with
`aria-labelledby`, a focus-trapped resume dialog with focus return, `role="meter"`
skill indicators, reduced-motion support for the animated headline, and a
contrast-corrected palette. Both unit and e2e suites assert zero serious/critical
axe violations.
