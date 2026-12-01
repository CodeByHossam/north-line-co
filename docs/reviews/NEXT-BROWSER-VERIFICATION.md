# Next.js static-export browser verification

- **Date:** 2026-11-30
- **Build:** `npm run build` → Next.js 16.4.6 static export in `out/`
- **Server:** `npm run serve` at `http://127.0.0.1:4173/`
- **Browser:** in-app Chromium at 1000px; earlier headless passes at 768 / 1000 / 1440 / 390px; current eight-route pass at 1440 / 1024 / 768 / 390px

## Fixes found during rendered verification

1. Next.js `next/link` prefetch requested RSC payload paths that a plain static export does not contain (`/__next.*.__PAGE__.txt`), producing two 404s. All internal links now use `prefetch={false}`; final console and network checks are clean.
2. Lighthouse found `#6a6a60` on `#e6e2d6` at 4.21:1 in tinted sections. A nearer dominant-family shade, `#5c5c53` (`surface.muted-tint`, 5.21:1), is used for muted text on tinted surfaces. The approved action colour still uses only `#e85d04` and `#f47c2a`, with dark `#111111` text.

## UI refresh pass (2026-11-30)

- Historical UI refresh: the header gained a utility strip, five labelled primary destinations, and a “Publication needs” text link. The content-expansion pass superseded that link with a dedicated `/contact` route and now shows six primary links including Contact; all internal links retain `prefetch={false}`.
- Home hero was rebuilt on the deep-navy field with the licensed sunset crane photograph, a navy/outline action pair, and framed image details.
- The four previously thin capability labels are now a fully bordered, four-card grid with supporting scope notes and a real `#services` anchor.
- Footer was rebuilt as a deep-navy, multi-column directory with grouped site links and a disclosure line; no phone number, email address, or company claim was invented.
- New hero asset: `public/img/hero-crane-sunset.jpg`, credited in `docs/IMAGE-CREDITS.md` and the served copy.
- The “A worksite culture, not a showroom” labour image was replaced with a CC BY 2.0 Wikimedia Commons photograph of two ironworkers credited to Paul Keleher; the same stand-in is used on the About story section. It remains licensed stand-in photography, not company imagery.

## Visual mass balance pass (2026-11-30)

- Full issue/fix/snippet report: `docs/reviews/VISUAL-MASS-BALANCE-AUDIT.md`.
- Hero image now uses responsive aspect ratios so its height tracks the text column: left/right `439/395` at 768px, `422/407` at 1000px, `475/432` at 1280px, `492/453` at 1440px; centres matched at every width.
- Shared `SectionHeading` now optically centres heading and intro columns and adds the existing surface hairline; the previous 20–32px centre offsets are gone on Home, `/projects`, and `/about`.
- `Work we take on` rows use 32px vertical padding and 32px gaps; `Selected work` cards remain equal height and reach the right edge with a 32px desktop gap.
- `StatementBand` and the `/projects` photo band use a full-height, centre-aligned copy column with the existing navy hairline.
- No colour, font, or token value was changed; no radius, shadow, or gradient was added.

## Viewport-height hero pass (2026-11-30)

- The Home hero now uses `lg:h-[calc(100vh-var(--header-height))]`; `--header-height: 114px` is defined once in `app/globals.css` from the measured sticky-header height.
- Above `lg`, header + hero always occupies exactly one screen, while the hero itself absorbs the laptop/desktop height difference. Below `lg`, the previous responsive stacking and padding remain.
- `services` begins exactly at the viewport bottom on every measured laptop/desktop size; no horizontal overflow was introduced.

| Viewport | Header | Hero | Header + hero | Exactly one screen |
|---|---:|---:|---:|---|
| `1280 × 720` | 114px | 606px | 720px | Yes |
| `1366 × 768` | 114px | 654px | 768px | Yes |
| `1440 × 900` | 114px | 786px | 900px | Yes |
| `1920 × 1080` | 114px | 966px | 1080px | Yes |

- Raw measurements: `docs/reviews/NEXT-HERO-VIEWPORT.json`.
- Screenshots: `docs/reviews/screenshots/NEXT-home-hero-laptop-1366.png`, `docs/reviews/screenshots/NEXT-home-hero-desktop-1440.png`.
- `npm run verify` after the change: typecheck clean, production build clean, **160 passed / 0 failed**; output in `docs/reviews/NEXT-MIGRATION-VERIFY.txt`.

## Brief-preparation section expansion (2026-11-30)

- The Home section labelled `home-before-you-write` now carries a supporting paragraph, a larger `text-section` heading, and four numbered cards instead of a single one-line band.
- Card topics are brief-preparation prompts only — Site facts, Scope edges, Decision points, Handover target — and add no invented company claims or contact details.
- Existing `surface`, `surface-raised`, `surface-line`, `surface-muted`, and AA-safe `surface-muted-tint` tokens were reused; no new colour, gradient, shadow, or radius was introduced.
- `Read the four stages` still links to `/#process` with `prefetch={false}`.
- Rendered at 1440 × 900 and 390 × 844: four cards present, correct heading/intro/CTA text, **no horizontal overflow** at either width. Raw output: `docs/reviews/NEXT-BRIEF-SECTION-CHECK.json`.
- Screenshots: `docs/reviews/screenshots/NEXT-home-brief-desktop-1440.png`, `docs/reviews/screenshots/NEXT-home-brief-mobile-390.png`.
- `npm run verify` after the edit: typecheck clean, build clean, **160 passed / 0 failed**.

## Background typography consistency pass (2026-11-30)

- A background pass introduced shared `text-item` / `text-meta` roles across repeated card, list, project, and metadata components, plus `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. These use the approved D1B3 palette and the existing local fonts.
- Its reported uppercase/semibold display restyle was **not present in the final source**; computed headings remain sentence case at weight `500` with the approved condensed display stack. No such change is claimed.
- At that time, copy was consistent by destination: hero actions, header, footer, About contact, and Home/Projects CTAs used `Projects` / `Process` / `About` / `Publication needs`. The expansion superseded “Publication needs” with the dedicated `Contact` route and kept the truthful CTA language.
- The expanded `Before you write the brief` heading was restored to `text-section` after the background pass had reduced it to `text-item`.
- The demonstration disclosure remains visible at every width; the background pass raised its small-screen size to 12px and added a short mobile label, `Demo · details pending`.
- Rendered at 1440 × 900 and 390 × 844: no horizontal overflow; header still 114px; header + hero equals 900px on the desktop viewport (exact-screen rule retained). Raw output: `docs/reviews/NEXT-TYPOGRAPHY-STATE.json`.
- `npm run verify` after reconciliation: typecheck clean, build clean, **160 passed / 0 failed**.

## Content expansion pass — current state (2026-11-30)

- Eight routes were prerendered and fetched directly: `/`, `/services`, `/projects`, `/process`, `/safety`, `/about`, `/contact`, `/faq`. All returned HTTP `200`; `/sitemap.xml`, `/robots.txt`, `/favicon.svg`, and `/docs/IMAGE-CREDITS.md` also returned `200`.
- The shared header computed `position` is `static` on every route at 1440 × 900, 1024 × 768, 768 × 1000, and 390 × 844. After `window.scrollTo(0, 900)`, its top equals negative scroll position, so it scrolls away with the page. The Home-only scroll spy is gone and `section[id]` scroll margin is `1.5rem`.
- Each route has exactly one `h1`, unique title/description/canonical/Open Graph tags, `main#main`, a skip link, and an `aria-current` destination in the header or footer.
- The primary nav has six links — Home, Services, Projects, Process, About, Contact — with Contact appearing once per responsive nav. No duplicate Contact action remains.
- Home shows three selected project cards plus **See all 12 projects**. Projects shows six Malaysia cards and six Taiwan cards; names, dates, values, clients, and outcomes are absent and each entry is labelled representative with details pending.
- Zero `tel:` or `mailto:` links on any route; Contact states that phone and email were not supplied. No form was added.
- No horizontal overflow on any route at any of the four measured viewports. Console errors: **0**. Failed/4xx/5xx network responses: **0**.
- `npm run verify`: typecheck clean, production build clean, **332 passed / 0 failed**. Evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-VERIFY.txt`.
- Rendered DOM and HTTP evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`.
- Screenshots: `docs/reviews/screenshots/NEXT-expansion-{home,services,projects,process,safety,about,contact,faq}-desktop-1440.png` and matching `-mobile-390.png`. These are captured records, not a human visual-approval gate.
- Lighthouse was **not re-run** after this expansion; the table below applies only to the original three routes.

## Earlier final rendered checks — three-route baseline (historical)

| Page | Result |
|---|---|
| `/` | One `h1` ("Buildings that earn their place"), title "Construction for the people who use the space", `main#main`, skip link to `#main`, current nav item "Home", five primary nav links, four fully bordered capability cards, sticky header, deep-navy hero, deep-navy footer, no horizontal overflow. |
| `/projects` | Reached by clicking the primary "Projects" link. One `h1` ("Work, shown plainly"), title "Projects \| Northline Build Co.", current nav item "Projects", no horizontal overflow. |
| `/about` | Reached by clicking the primary "About" link. One `h1` ("A worksite culture, not a showroom"), title "About \| Northline Build Co.", current nav item "About", `#contact` anchor present, no horizontal overflow. |

- Console errors: **0** across the checked navigation path.
- Failed or 4xx/5xx requests: **0**.
- Action link computed colours: background `rgb(232, 93, 4)` / text `rgb(17, 17, 17)` — approved orange with dark text.
- Hero image loaded locally from `/img/hero-crane-sunset.jpg` at 1920×1440 with descriptive alt text.
- Home images: four eagerly/in-view images loaded; the fifth is a deliberate below-fold lazy image and was not forced to load during this check.
- Navigation clicks from Home → Projects → About succeeded; `aria-current` updated correctly on each route.
- Rendered DOM at 1000px confirmed `#services`, `#process`, `#contact`, grouped footer navigation labels, and no horizontal overflow.

## Mobile pass — 390 × 844

- Viewport `390px`; document `scrollWidth` `390px`; **no horizontal overflow**.
- Primary desktop nav is hidden; the native `Menu` disclosure opens the mobile nav with all five destinations plus “Publication needs”.
- Hero image remains `/img/hero-crane-sunset.jpg`; one `h1`; capability grid collapses to a single 350px column with all four cards.
- Footer remains on the approved deep-navy ground.
- Screenshot: `docs/reviews/screenshots/NEXT-home-mobile-390.png`.

## Lighthouse

| Page | Accessibility | Best practices | SEO | Failures |
|---|---:|---:|---:|---|
| `/` | 1.0 | 1.0 | 1.0 | None |
| `/projects` | 1.0 | 1.0 | 1.0 | None |
| `/about` | 1.0 | 1.0 | 1.0 | None |

Reports: `docs/reviews/NEXT-LIGHTHOUSE-home.json`, `NEXT-LIGHTHOUSE-projects.json`, `NEXT-LIGHTHOUSE-about.json`.

Screenshots: `docs/reviews/screenshots/NEXT-home.png`, `NEXT-projects.png`, `NEXT-about.png`, plus `NEXT-home-balance-768.png`, `NEXT-home-balance-1000.png`, `NEXT-home-balance-1440.png`, `NEXT-home-mobile-390.png`, `NEXT-home-hero-laptop-1366.png`, `NEXT-home-hero-desktop-1440.png`, `NEXT-home-brief-desktop-1440.png`, and `NEXT-home-brief-mobile-390.png`.

## Not claimed

- No Performance Lighthouse category score was returned; no performance score is claimed.
- No physical Tab/Enter key capture is claimed; the skip link target and focus-visible CSS were verified in source and DOM, not by keyboard recording.
- The 390px pass verified rendered DOM and screenshot output, not a full touch-gesture or screen-reader session.
- No public deployment was performed.
