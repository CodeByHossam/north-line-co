# BROWSER-VERIFICATION.md — Desktop, Mobile, Console, and Lighthouse

**Date:** 2026-11-30  
**Server:** `npm run serve` → `http://127.0.0.1:4173/`  
**Runtime:** Node `v24.19.0`, npm `11.17.0`  
**Browser:** in-app Chromium via OpenCode browser tools  
**Raw data:** `docs/reviews/browser-checks.json`

## Desktop checks

Checked on Home, Projects, and About:

| Check | Result |
|---|---|
| Page title present | Pass |
| Exactly one `<h1>` | Pass on all pages |
| Landmarks | 1 header, 1 main, 3 nav, 1 footer on each page |
| Primary navigation label | `Primary` on all pages |
| `aria-current="page"` | Home / Projects / About respectively |
| Duplicate IDs | None |
| Images without `alt` | None |
| Images without intrinsic dimensions | None |
| Skip link | `Skip to content` → `#main`; target exists |
| Brand accessible text | `N/ NORTHLINE BUILD CO.` |
| Mobile menu element present | Yes on all pages |
| Error-level console messages | None on all pages |

Primary navigation click was exercised from Home to Projects:

```text
clicked: Primary navigation link "Projects"
url: http://127.0.0.1:4173/projects.html
h1: Work, shown plainly
aria-current: Projects
```

## Mobile checks

Method: each page loaded in a 390px-wide iframe in the same browser.

| Page | Inner width | Scroll width | Desktop nav | Mobile menu | Current page | Duplicate IDs | Missing alt |
|---|---:|---:|---|---|---|---|---|
| Home | 390 | 375 | `display: none` | `display: block` | Home | none | none |
| Projects | 390 | 375 | `display: none` | `display: block` | Projects | none | none |
| About | 390 | 375 | `display: none` | `display: block` | About | none | none |

No horizontal overflow was observed at 390px. The mobile disclosure was clicked:

```text
control: DisclosureTriangle "Menu"
open: true
links:
  - Home    -> index.html   display: flex
  - Projects -> projects.html display: flex
  - About   -> about.html   display: flex
```

## Skip link and focus

- `.skip-link` was activated through a DOM click and changed `location.hash` to `#main`.
- The source has a `:focus-visible` rule, and `tools/check-static.mjs` verifies it.
- A physical Tab/Enter capture is **not claimed**: the harness returned `Input target changed or could not be verified` for `browser.press`.
- Programmatic focus did not trigger `:focus-visible`, so computed outline style was `none` in that specific check. This is not evidence of a failed keyboard focus ring; it is a limitation of programmatic focus.

## Lighthouse

The in-app runner returned Accessibility, Best Practices, and SEO only. No performance category score is claimed.

| Page | Accessibility | Best Practices | SEO | Failures |
|---|---:|---:|---:|---|
| Home | 1.0 | 1.0 | 1.0 | none |
| Projects | 1.0 | 1.0 | 1.0 | none |
| About | 1.0 | 1.0 | 1.0 | none |

Reports:

- `docs/reviews/screenshots/lighthouse-home.json` / `.html`
- `docs/reviews/screenshots/lighthouse-projects.json` / `.html`
- `docs/reviews/screenshots/lighthouse-about.json` / `.html`

One real issue was found and fixed during verification:

```text
audit: label-content-name-mismatch
element: body > header#top > div.wrap > a.brand
before: aria-label="N/ NORTHLINE BUILD CO., home" with visible text "N/ NORTHLINE BUILD CO."
fix: removed the conflicting aria-label and made the visible wordmark uppercase
after: failures [] on all three pages
```

## Screenshots

- `docs/reviews/screenshots/home-desktop-viewport.png`
- `docs/reviews/screenshots/home-desktop-full.png`
- `docs/reviews/screenshots/home-mobile-390.png`
- `docs/reviews/screenshots/home-mobile-full.png`

## Scope note

These are representative automated and manual checks, not a full WCAG conformance claim. No form, modal, dynamic content, or application state exists in scope.
