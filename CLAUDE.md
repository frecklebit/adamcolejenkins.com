# CLAUDE.md — AI Assistant Guide for adamcolejenkins.com

## Project Overview

Portfolio site for Adam Cole Jenkins. As of v2 it is a **Vue 3** single-page
application using the **Composition API** (`<script setup>` SFCs) and
**TypeScript**, built with **Vite** and pre-rendered to static HTML with
**vite-ssg**. Content is data-driven from YAML. Output goes to `docs/` and is
deployed to GitHub Pages via GitHub Actions.

> History: the site was previously a ZURB Foundation + Gulp + Panini
> (Handlebars) static site. That toolchain (Gulp, Panini, Bower, jQuery,
> Snap.svg) has been fully removed. The original Sass design is preserved.

---

## Technology Stack

- **Vue 3** + **TypeScript** (Composition API only — no Options API, no jQuery)
- **Vite** + `@vitejs/plugin-vue`; **vite-ssg** for static pre-render
- **Sass** via the modern Dart Sass compiler. Foundation 6 + Motion UI come from
  npm (resolved through `css.preprocessorOptions.scss.loadPaths` in
  `vite.config.ts`); Bourbon is vendored under `src/assets/scss/bourbon`.
- **@rollup/plugin-yaml** — `src/data/*.yml` imported as typed objects
- **typed.js** (animated headline), **md5** (gravatar)
- Tests: **Vitest** + **@vue/test-utils** + **vitest-axe**; **Playwright** +
  **@axe-core/playwright**
- **ESLint** (flat config, eslint-plugin-vue + @vue/eslint-config-typescript)

---

## Directory Structure

```
index.html              # Vite entry: <head>, meta/OG tags, GTM, FontAwesome
vite.config.ts          # vue + yaml plugins, alias @→src, Sass loadPaths, Vitest config
playwright.config.ts    # e2e config (webServer: build + preview on :8000)
eslint.config.js
public/                 # static assets served at / (favicons, manifest, CNAME, assets/img)
src/
  main.ts               # ViteSSG(App) entry; imports app.scss
  App.vue               # layout shell: skip link, <main> sections, footer, resume modal state
  components/           # one SFC per section/UI piece (see below)
  composables/          # useContent, useGravatar, useTypedHeadline, usePrint
  data/*.yml            # site / resume / skills / projects / lang content (source of truth)
  types/content.d.ts    # interfaces for the YAML + typed *.yml module declarations
  assets/scss/          # app.scss entry + base/components/elements/animations/bourbon
tests/
  unit/                 # Vitest specs (components + composables), vitest-axe
  e2e/                  # Playwright journeys + axe scans
.github/workflows/deploy.yml
docs/                   # build output (git-ignored)
```

### Component map

`HeroSection`, `ExperienceSection`, `SkillsSection` (+ `SkillMeter`),
`WorkSection` (+ `ProjectCard`, `Testimonial`), `AboutSection`, `SiteFooter`,
`ResumeModal` (+ `BaseModal`, `ResumeSheet` with `SkillDots`), `HeadingGroup`,
`AppLogo`.

---

## Conventions

- **Content is data-driven.** Edit `src/data/*.yml`; never hard-code copy in
  components. Access it via `useContent()` (the single seam mocked in tests), not
  by importing YAML directly in components.
- **Composition API + `<script setup lang="ts">`** for every component.
- **Accessibility is a requirement**, not a nice-to-have (see below). New UI must
  keep the page at zero serious/critical axe violations.
- **Styling**: reuse the existing Sass. Add component styles under
  `src/assets/scss/components` (or `elements`) and `@import` them in `app.scss`.
  Contrast overrides live in `base/_a11y-contrast.scss` (imported last).
- **Images**: reference `/assets/img/...` (served from `public/`). Sass `url()`
  references resolve against `src/assets/img`.

---

## Commands

```bash
npm run dev          # Vite dev server
npm run lint         # ESLint
npm run typecheck    # vue-tsc --noEmit
npm run test:unit    # Vitest
npm run test:coverage
npm run test:e2e     # Playwright (set PLAYWRIGHT_CHROMIUM_PATH in sandboxes)
npm run build        # typecheck + vite-ssg → docs/
npm run preview      # serve docs/ on :8000
```

---

## Accessibility (WCAG 2.1 AA)

Baked in and enforced by tests:

- Skip link is the first focusable element; one `<h1>` (hero); correct heading
  order; each `<section>` has `aria-labelledby` → its `HeadingGroup` h2 id.
- Resume modal (`BaseModal`): `role="dialog"`, `aria-modal`, focus trap, ESC to
  close, focus returns to the trigger, background `#app` set `inert`. The resume
  renders on the dark brand panel it was designed for; printing uses the
  `.show-for-print` copy.
- `useTypedHeadline` honours `prefers-reduced-motion` (renders the first word
  statically instead of animating).
- Skill levels use `role="meter"` (`SkillMeter` bars, `SkillDots` dots) with
  `aria-valuenow/min/max` and a text label.
- Icon-only controls have `aria-label`; decorative icons are `aria-hidden`.
  External links use `target="_blank" rel="noopener"`.
- Palette darkened where the brand salmon/slate failed AA as text.

---

## Deployment

`docs/` is git-ignored. Pushing to `master` triggers `.github/workflows/deploy.yml`,
which lints, type-checks, runs unit + e2e tests, builds with vite-ssg, and
publishes `docs/` to GitHub Pages. Set the Pages **Source** to **GitHub Actions**.
Domains (`adamcolejenkins.com`, `www.adamcolejenkins.com`) are in `public/CNAME`.

---

*Last Updated: 2026-06-25 — Vue 3 migration.*
