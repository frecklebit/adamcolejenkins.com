# Migration Plan: Foundation/Panini → Vue 3 (Composition API)

This document describes how to convert **adamcolejenkins.com** from its current
ZURB Foundation + Gulp + Panini (Handlebars) static-site stack into a modern
**Vue 3** single-page application using the **Composition API** with
single-file `.vue` components, a full **unit** and **end-to-end (e2e)** test
suite, and **WCAG 2.1 AA** accessibility throughout.

---

## 1. Goals & Success Criteria

| Goal | Definition of done |
|------|--------------------|
| Vue 3 + Composition API | Every component uses `<script setup>`; no Options API, no jQuery. |
| `.vue` template files | All current Handlebars partials re-expressed as SFCs. |
| Visual parity | Rendered output is visually identical to the current site (hero, sections, resume modal, footer). |
| Data-driven | Content still sourced from the existing YAML (no hand-copying into templates). |
| Unit tests | Vitest + Vue Test Utils, meaningful coverage of every component and composable. |
| E2E tests | Playwright covering the critical user journeys. |
| Accessibility | Automated (axe) + manual checks pass at WCAG 2.1 AA; keyboard + screen-reader usable. |
| Deployable | Production build still publishes to `docs/` for GitHub Pages. |

**Non-goals:** redesign, new content, a backend/CMS, or routing to multiple
pages (the site is a single scrolling page + a resume modal).

---

## 2. Target Tech Stack

| Concern | Current | Target |
|---------|---------|--------|
| Framework | Foundation + jQuery | **Vue 3** |
| Component model | Handlebars partials | **SFCs** (`<script setup>`) |
| Build tool | Gulp + Panini | **Vite** |
| Package manager | npm + Bower | **npm only** (drop Bower) |
| Styling | Sass + Bourbon + Foundation | **Sass** (`sass`/Dart Sass via Vite); see §6 |
| Headline animation | Typed.js (jQuery plugin) | `typed.js` v2 (framework-agnostic) in a composable |
| SVG logo/skill painting | Snap.svg + jQuery | Native inline SVG components / `<img>` |
| Resume modal | Foundation Reveal | Accessible Vue modal (focus-trapped) |
| Data | YAML via Panini | YAML imported at build time (`@rollup/plugin-yaml`) |
| Unit tests | none | **Vitest + @vue/test-utils + jsdom** |
| A11y tests | none | **axe-core** (vitest-axe + Playwright axe) |
| E2E tests | none | **Playwright** |
| Deploy | Gulp → `docs/` | Vite build → `docs/` (GitHub Pages) |

> **Why Vite over Vue CLI:** Vue CLI is in maintenance; Vite is the official
> recommended tooling, has first-class Vitest integration, and is fast.

---

## 3. Target Project Structure

```
adamcolejenkins.com/
├── index.html                  # Vite entry (replaces layouts/default.html <head>)
├── vite.config.ts              # Vite + YAML plugin + Vitest config
├── playwright.config.ts
├── package.json                # no Bower; Vue/Vite/test deps
├── public/                     # static assets copied verbatim (favicons, manifest)
│   └── assets/img/...
├── src/
│   ├── main.ts                 # createApp(App).mount('#app')
│   ├── App.vue                 # top-level layout (was default.html body)
│   ├── data/                   # existing YAML files moved here unchanged
│   │   ├── site.yml
│   │   ├── resume.yml
│   │   ├── skills.yml
│   │   ├── projects.yml
│   │   ├── expertise.yml
│   │   └── lang.yml
│   ├── composables/
│   │   ├── useContent.ts       # typed access to YAML data
│   │   ├── useTypedHeadline.ts  # Typed.js wrapper (was startTypedHeadline)
│   │   ├── useGravatar.ts      # md5 → gravatar URL (was helpers/gravatar.js)
│   │   ├── useFullHeight.ts    # hero full-viewport sizing (was _resizeHero)
│   │   └── usePrint.ts         # window.print (was bindPrint)
│   ├── components/
│   │   ├── HeroSection.vue
│   │   ├── HeadingGroup.vue    # was partials/hgroup.hbs + helpers/hgroup.js
│   │   ├── ExperienceSection.vue
│   │   ├── SkillsSection.vue
│   │   ├── SkillMeter.vue      # replaces Snap.svg skill bar/dots
│   │   ├── WorkSection.vue
│   │   ├── ProjectCard.vue
│   │   ├── Testimonial.vue
│   │   ├── AboutSection.vue
│   │   ├── SiteFooter.vue
│   │   ├── SocialLinks.vue
│   │   ├── ResumeModal.vue     # accessible modal (was Foundation Reveal)
│   │   ├── ResumeSheet.vue     # resume content (was partials/resume.hbs)
│   │   └── BaseModal.vue       # reusable focus-trapped dialog
│   ├── assets/
│   │   └── scss/               # migrated styles (see §6)
│   └── types/
│       └── content.d.ts        # TS interfaces for YAML shapes
├── tests/
│   ├── unit/                   # *.spec.ts next-to or here (Vitest)
│   └── e2e/                    # *.spec.ts (Playwright)
└── docs/                       # build output (unchanged deploy target)
```

---

## 4. Component Mapping (Handlebars → Vue)

| Current partial / template | New component | Notes |
|----------------------------|---------------|-------|
| `layouts/default.html` | `index.html` + `App.vue` | Head/meta → `index.html`; body shell → `App.vue`. GTM/FontAwesome/Snap script tags handled per §7. |
| `pages/index.html` | `App.vue` | Section ordering preserved. Remove the dead `{{#each [experience…]}}` duplicate loop (it renders partials twice — verify against live site before dropping). |
| `partials/hero.hbs` | `HeroSection.vue` | Uses `useTypedHeadline`, `useFullHeight`. |
| `partials/hgroup.hbs` + `helpers/hgroup.js` + `helpers/headline.js` | `HeadingGroup.vue` | Props `h2`, `h3`; headline word list becomes a prop array. |
| `partials/experience.hbs` | `ExperienceSection.vue` | Static 3 items from `lang.yml`; FontAwesome icons preserved. |
| `partials/skills.hbs` | `SkillsSection.vue` + `SkillMeter.vue` | Desktop SVG skill bar + mobile `<progress>`; see §7. |
| `partials/work.hbs` | `WorkSection.vue` + `ProjectCard.vue` | `v-for` over `projects.yml`. |
| `partials/testimonial.hbs` | `Testimonial.vue` | Note current `{{{quote}}}` is raw HTML → use `v-html` only if content is trusted, else plain interpolation. |
| `partials/about.hbs` | `AboutSection.vue` | Gravatar via `useGravatar`. |
| `partials/resume.hbs` | `ResumeSheet.vue` | Rendered both inline (print) and inside the modal. |
| `partials/footer.hbs` | `SiteFooter.vue` | |
| `partials/social.hbs` | `SocialLinks.vue` | Shared by footer/resume. |
| `partials/signature.hbs` | inline `<img>` | Trivial. |
| `helpers/gravatar.js` | `useGravatar.ts` | Keep `md5` dep. |
| `helpers/helpers.js` (handlebars-helpers) | n/a | `capitalize`/`lowercase` become plain JS/computed. |

---

## 5. Data Layer

- **Move** `src/data/*.yml` unchanged into the Vue project's `src/data/`.
- **Import** YAML at build time with `@rollup/plugin-yaml` so files stay the
  single source of truth:
  ```ts
  import site from '@/data/site.yml'
  import resume from '@/data/resume.yml'
  ```
- **`useContent.ts`** composable exposes typed, read-only refs/objects for all
  data files; components consume it rather than importing YAML directly (one
  seam to mock in tests).
- **`src/types/content.d.ts`** declares interfaces (`Site`, `Resume`, `Skill`,
  `Project`, `Lang`, …) and a module declaration for `*.yml` imports.
- The current Panini "everything is a root variable" convention (`{{site.title}}`)
  maps cleanly to named imports.

---

## 6. Styling Migration

The existing Sass is the bulk of the visual design and should be **preserved**,
not rewritten. Strategy:

1. **Keep** `base/`, `components/`, `elements/`, `animations/`, `bourbon/` Sass
   trees; move under `src/assets/scss/`.
2. **Foundation:** the site uses a small slice of Foundation (grid, buttons,
   reveal, visibility classes like `hide-for-print`/`show-for-print`).
   - Phase 1: import Foundation Sass via npm (`foundation-sites`) to retain
     exact classes/mixins with minimal risk.
   - Phase 2 (optional cleanup): drop unused Foundation JS-driven components now
     that behavior is Vue-owned; consider trimming to grid + utilities only.
3. **Bourbon** is deprecated; keep the vendored copy initially (it's `@import`ed
   by the existing Sass). Flag for later removal once mixins are audited.
4. Replace deprecated Dart Sass `@import` with `@use`/`@forward` incrementally
   (modern Sass warns on `@import`). Not blocking for first cut.
5. `gulp-autoprefixer` → PostCSS `autoprefixer` wired through Vite. Update the
   browser targets in `.browserslistrc` (the current `ie >= 9` target is
   obsolete and incompatible with Vue 3 — drop IE).
6. Print styles (`hide-for-print` / `show-for-print` / resume sheet) must be
   carried over verbatim and verified — printing the resume is a real feature.

---

## 7. Replacing jQuery / Foundation / Snap.svg / Typed.js Behavior

Current `src/assets/js/app.js` does five things; each becomes Vue-native:

| Behavior | Current implementation | Replacement |
|----------|------------------------|-------------|
| Animated headline | Typed.js as `$.fn.typed` | `useTypedHeadline.ts` wrapping `typed.js` v2; init in `onMounted`, `destroy()` in `onUnmounted`. Respect `prefers-reduced-motion` (render the words statically when reduced motion is requested — accessibility requirement). |
| Hero full-viewport height | `$('#fullscreen-hero').height($(window).height())` on load/resize | `useFullHeight.ts` with a resize listener, or simply CSS `min-height: 100svh` (preferred — no JS, avoids mobile URL-bar jump). |
| Skill bar (desktop) | Snap.svg loads `skill-bar-with-labels.svg` | Inline the SVG as a static asset/`<img>`, **or** render bars from `skills.yml` with HTML/CSS (`SkillMeter.vue`) for res/scalability. Recommended: CSS bars driven by `level`, which is also more accessible (`role="meter"`/`aria-valuenow`). |
| Resume skill dots | Snap.svg draws 5 circles per `data-level` | `SkillMeter.vue` renders dots from `level` with CSS; expose value to AT. |
| Logo painting | Snap.svg recolors SVG paths via `data-color` | Inline `<svg>` components with `fill="currentColor"`; set color via CSS. Removes Snap.svg + the `snap.svg` CDN script entirely. |
| Print resume | `$('[data-print]').click(() => window.print())` | `usePrint.ts` → `@click="print"`. |
| Resume open/close | Foundation Reveal (`data-open`/`data-close`) | `ResumeModal.vue` / `BaseModal.vue`: `v-if` + teleport, focus trap, ESC to close, `aria-modal`, return focus to trigger. |

**Third-party scripts in `<head>`:**
- **Google Tag Manager** — keep in `index.html` as-is.
- **FontAwesome** (`use.fontawesome.com/d6433e3492.js`) — keep, or migrate to
  `@fortawesome/vue-fontawesome` for tree-shaking. Keep for first cut.
- **Snap.svg CDN** — **remove** (no longer used).

Outcome: **jQuery, Foundation JS, and Snap.svg are fully eliminated.**

---

## 8. Accessibility Plan (WCAG 2.1 AA)

Accessibility is a first-class acceptance criterion, baked in per component:

- **Landmarks & structure:** one `<h1>` (hero headline), correct heading order
  (the resume currently jumps levels — fix during migration), `<main>`, `<nav>`,
  `<footer role="contentinfo">`, section `aria-labelledby` pointing at each
  `HeadingGroup`.
- **Skip link:** add "Skip to content" as the first focusable element.
- **Resume modal:** `role="dialog"`, `aria-modal="true"`, labelled by its
  heading, focus trapped, ESC closes, focus returns to the opening button,
  background inert (`aria-hidden`/`inert`).
- **Motion:** honor `prefers-reduced-motion` for the typed headline and any
  keyframe animations (`animations/` Sass).
- **Meters:** skill bars/dots get `role="meter"` + `aria-valuenow/min/max` +
  visible/`aria-label` text so values aren't conveyed by shape/color alone.
- **Images:** every `<img>` keeps/gets meaningful `alt` (gravatar, project
  thumbnails, memphis photo, testimonial avatars).
- **Links/icons:** icon-only links (social, resume toolbar close/print) get
  `aria-label`; decorative icons get `aria-hidden="true"`.
- **Color contrast:** audit the `#db8c6e` / `#2d3a3e` palette against text for
  AA; adjust where it fails.
- **Keyboard:** entire page operable without a mouse; visible focus styles;
  external links keep `rel="noopener"` with `target="_blank"`.
- **Forms/print:** the resume `<label for="">` (currently empty `for`) must be
  fixed or removed.

**Verification:** `vitest-axe` assertions in unit tests + `@axe-core/playwright`
scans in e2e + a manual keyboard/VoiceOver pass on the final build.

---

## 9. Testing Strategy

### 9.1 Unit (Vitest + @vue/test-utils, jsdom)
- One spec per component: renders expected content from mocked `useContent`,
  conditional branches (e.g. project `website`/`testimonials` present/absent),
  emitted events (modal open/close), prop variations (`HeadingGroup` with/without `h3`).
- Composables tested in isolation: `useGravatar` (hash correctness),
  `useTypedHeadline` (init/teardown, reduced-motion fallback), `usePrint`.
- `vitest-axe` accessibility assertion on each rendered component.
- Coverage target: ≥ 90% statements on `src/components` and `src/composables`.

### 9.2 End-to-End (Playwright)
Critical journeys:
1. Page loads; hero headline animates (or shows static text under reduced motion).
2. "Learn more" / in-page anchors scroll to the right sections.
3. Open resume modal → focus moves in, ESC + close button work, focus returns.
4. Print button triggers print (assert via `page.on('dialog')` / mocked
   `window.print`).
5. Social links have correct `href`/`target`/`rel`.
6. Project cards render from data; "Visit Website" links resolve.
7. Responsive: mobile viewport shows `<progress>` skills, desktop shows bars.
8. `@axe-core/playwright` full-page scan → zero serious/critical violations.

### 9.3 CI
- GitHub Actions workflow: `npm ci` → `lint` → `vitest run --coverage` →
  `playwright test` (with `npx playwright install --with-deps`) → `npm run build`.
- Use the pre-installed Chromium (`/opt/pw-browsers`) in this environment.

---

## 10. Build & Deployment

- `npm run build` → Vite outputs to `docs/` (set `build.outDir: 'docs'` and
  `base: '/'` — site is served from the apex domain via `CNAME`).
- Preserve `docs/CNAME` (copy from `public/` so it survives clean builds).
- GitHub Pages config unchanged (serves `docs/`). The SPA is a single page so no
  404/history-fallback concerns.
- Remove Gulp, Panini, Bower, `gulpfile.babel.js`, `config.yml`, `bower.json`,
  `.bowerrc`, and `bower_components/` once parity is confirmed.
- Keep `docs/` committed (current deploy model) **or** switch to a Pages Action
  that builds on push — recommend the Action so generated output leaves the repo
  history. Decide with the owner.

---

## 11. Phased Execution

**Phase 0 — Scaffold (no behavior change)**
- New `package.json` deps; `vite.config.ts`; `index.html`; `App.vue` mounting an
  empty shell. Wire YAML plugin + path alias. Establish Vitest + Playwright +
  CI skeletons (with one trivial passing test each).

**Phase 1 — Static port**
- Migrate Sass; build `HeadingGroup`, all section components, footer, social,
  resume sheet as **presentational** components fed by `useContent`. No JS
  behaviors yet. Achieve visual parity (compare screenshots vs current `docs/`).

**Phase 2 — Behavior**
- `useTypedHeadline`, `useFullHeight`/CSS, `SkillMeter`, inline SVG logos,
  `ResumeModal`/`BaseModal`, `usePrint`. Remove jQuery/Foundation-JS/Snap.

**Phase 3 — Accessibility hardening**
- Apply §8 items; run axe; manual keyboard + screen-reader pass; fix contrast.

**Phase 4 — Tests to target coverage**
- Flesh out unit specs + composable tests + e2e journeys + axe scans.

**Phase 5 — Cleanup & deploy**
- Delete Gulp/Panini/Bower; finalize `docs/` build; update `CLAUDE.md`/README to
  describe the Vue workflow; verify GitHub Pages serves correctly.

Each phase is independently committable and reviewable.

---

## 12. Risks & Open Questions

| Risk / question | Mitigation / decision needed |
|-----------------|------------------------------|
| `index.html` duplicate-render loop in `pages/index.html` (the `{{#each [experience…]}}` block then explicit sections) | Confirm against live site whether sections render once or twice before porting. |
| Snap.svg skill-bar SVG (`skill-bar-with-labels.svg`) is a designed asset | Decide: re-render as data-driven CSS bars (preferred, more accessible) vs. keep the SVG image as-is. |
| `{{{quote}}}` raw HTML in testimonials | Confirm content is trusted; otherwise avoid `v-html`. |
| IE9 browser target | Drop — incompatible with Vue 3; confirm owner accepts. |
| Bourbon deprecation | Keep vendored short-term; schedule removal. |
| `docs/` committed vs. Pages Action | Owner decision (§10). |
| SEO / social meta on an SPA | Static page content is server-rendered into `index.html` at build by Vite for the most part; if crawler concerns arise, consider `vite-ssg` for pre-rendering. |

---

## 13. Dependency Summary

**Add:** `vue`, `vite`, `@vitejs/plugin-vue`, `@rollup/plugin-yaml`, `sass`,
`typed.js`, `md5`, `autoprefixer`, `postcss`; **dev/test:** `vitest`,
`@vue/test-utils`, `jsdom`, `vitest-axe`, `@playwright/test`,
`@axe-core/playwright`, `eslint` + `eslint-plugin-vue`, `typescript`,
`vue-tsc`.

**Remove:** all `gulp-*`, `panini`, `browser-sync`, `babel-*`, `style-sherpa`,
`yargs`, `handlebars-helpers`, `time-require`, Bower + `bower.json` +
`bower_components/`, jQuery, Foundation JS, Snap.svg.

---

*Plan authored for branch `claude/vue-composition-api-plan-0kaqft`.*
