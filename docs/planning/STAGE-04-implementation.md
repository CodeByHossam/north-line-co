# STAGE-04-implementation.md — Frontend Build

**Prompts:** `3.1 — Start Stage 4`, `3.2 — Next Frontend Feature`, `3.3 — Approve Stage 4`, `3.4 — Responsive & States`, `3.5 — Frontend Security`, `3.6 — Performance`, `3.7 — UI Quality Gate`  
**Date:** 2026-11-30  
**Status:** SUPERSEDED — baseline implementation record; current source is `app/`, `components/`, `lib/`, and `public/`

## Feature order

Baseline build:

1. Static shell: semantic header, footer, labelled navigation, native mobile menu, skip link.
2. Home page: hero, capability strip, services, selected work, statement band, process, about teaser, CTA.
3. Projects page: representative records, photo band, record-field definition list, CTA.
4. About page: approach, rules, capabilities, contact pre-publication checklist.
5. CSS design system: original tokens, typography, spacing, components, responsive breakpoints, states.
6. Source tooling: local static server and static checker.
7. Security/performance/accessibility passes and fixes.
8. Browser and Lighthouse verification.

Migration build:

1. Recreate the three routes with App Router page files and shared typed components.
2. Translate the owner-approved D1B3 tokens into `tailwind.config.ts` and `app/globals.css`.
3. Localise fonts, images, favicon, credits, robots, and sitemap under `public/`.
4. Rewrite `tools/serve.mjs` and `tools/check-static.mjs` for the static export.
5. Fix rendered defects found in verification: RSC prefetch 404s and tinted-surface contrast.
6. Re-run typecheck, build, static checks, browser checks, and Lighthouse.

`3.2` was treated as repeating per page/template in both builds. Each area was verified before moving to the next.

## Files written or updated

Baseline (retained, not build input):

- `index.html`, `projects.html`, `about.html`
- `assets/css/styles.css`
- `assets/favicon.svg`
- `assets/img/*.jpg`, `assets/fonts/*.woff2`, `assets/fonts/OFL-*.txt`
- `tools/serve.mjs`, `tools/check-static.mjs`
- `package.json`, `.env.example`, `robots.txt`, `sitemap.xml`

Current Next.js source:

- `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `app/projects/page.tsx`, `app/about/page.tsx`
- `components/*.tsx`, `lib/site.ts`, `lib/cx.ts`
- `tailwind.config.ts`, `postcss.config.mjs`, `next.config.mjs`, `tsconfig.json`, `next-env.d.ts`
- `public/favicon.svg`, `public/robots.txt`, `public/sitemap.xml`, `public/docs/IMAGE-CREDITS.md`, `public/fonts/`, `public/img/`
- Updated `tools/serve.mjs`, `tools/check-static.mjs`, `package.json`, `.env.example`, `.gitignore`
- Generated documentation and review evidence under `docs/`

## Implementation notes

- The baseline shipped no JavaScript; the migrated export emits small framework client chunks but has no application state, data fetching, auth, or API.
- The mobile menu still uses native `<details>`/`<summary>`.
- All internal links use `prefetch={false}` so static hosting does not request absent RSC payloads.
- Fonts are self-hosted WOFF2 files; no external font host is contacted at runtime.
- Images are local, lazy-loaded below the fold, sized with `width`/`height`, and carry descriptive alt text.
- CSS uses named property transitions only; no `transition: all`, gradients, glows, or decorative blobs.
- `prefers-reduced-motion` removes movement and shortens transitions.
- Focus styling is defined with `:focus-visible`; tap targets outside running text remain at least 44px tall.
- No secrets, API keys, environment values, forms, analytics, or third-party scripts are present.

## Verification and fixes

| Check | Result | Evidence |
|---|---|---|
| Baseline static source checker | 106 passed / 0 failed after fixes | `docs/reviews/STATIC-CHECK-OUTPUT.txt` |
| Baseline Lighthouse | Accessibility, Best Practices, SEO 1.0 on all three pages | `docs/reviews/screenshots/lighthouse-*.json` |
| Next typecheck/build/check | Clean; 146 passed / 0 failed at migration; 160 passed / 0 failed after the later UI refresh | `docs/reviews/NEXT-MIGRATION-VERIFY.txt` |
| Next prefetch fix | All internal links use `prefetch={false}`; no 404s | `docs/reviews/NEXT-BROWSER-VERIFICATION.md` |
| Next contrast fix | `#5c5c53` on tinted ground passes at 5.21:1 | `docs/reviews/NEXT-LIGHTHOUSE-*.json` |
| Next rendered browser | One `h1` per route; correct navigation and `aria-current`; no console errors; no horizontal overflow at 1000px | `docs/reviews/NEXT-BROWSER-VERIFICATION.md` |
| Next Lighthouse | Accessibility, Best Practices, SEO 1.0 on all three pages; no failures | `docs/reviews/NEXT-LIGHTHOUSE-*.json` |

No Performance Lighthouse category score was returned; no performance score is claimed. Physical Tab/Enter keyboard capture was not recorded. The 390px layout was verified on the baseline, not re-verified after migration (O-004).

## Skills applied and skipped

Baseline: `engineering/web-project-planning`, `engineering/clean-code`, `design/design-director`, `design/taste` (manual craft rules), `design/visual-craft`, `design/ui-ux-principles`, `design/design-tokens`, `design/accessibility-wcag`, `architecture/web-security`, `testing/testing-strategy`, `testing/e2e-testing`, `workflow/env-and-secrets`.

Migration: `frontend/react-component-patterns`, `frontend/react-hooks`, `frontend/tailwind-conventions`, `engineering/clean-code`, `engineering/code-quality`, `debugging-playbook`, `design/accessibility-wcag`, `testing/testing-strategy`, `testing/e2e-testing`.

Still non-applicable: `frontend/react-forms`, RTK Query, Axios, MERN state, backend/API/database skills, and public deployment skills beyond local static serving. `design/motion-gsap` was not used because the design calls for short state transitions only.

## Gate record

Prompt `3.1` requires a STOP after feature planning, and prompt `3.3` requires approval before proceeding. Under full-auto, implementation proceeded continuously. No owner approval of the original feature order or build is claimed; the later Next.js/Tailwind migration was explicitly owner-approved. No commit or push was performed.

## Evidence

- `docs/reviews/STATIC-CHECK-OUTPUT.txt`
- `docs/reviews/BROWSER-VERIFICATION.md`
- `docs/reviews/NEXT-MIGRATION-VERIFY.txt`
- `docs/reviews/NEXT-BROWSER-VERIFICATION.md`
- `docs/reviews/NEXT-LIGHTHOUSE-home.json`, `NEXT-LIGHTHOUSE-projects.json`, `NEXT-LIGHTHOUSE-about.json`
- `docs/reviews/screenshots/`
- `ai-base/PROJECT_PLAN.md` task board
