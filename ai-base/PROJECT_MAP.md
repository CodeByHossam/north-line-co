# PROJECT MAP

> **This is the project's living memory — THE single canonical PROJECT_MAP.**
> It lives at `ai-base/PROJECT_MAP.md`. There is exactly one. This file describes what the code **is**.
> Plans and statuses live in `ai-base/PROJECT_PLAN.md`; user needs live in `docs/USER_STORIES.md`.
> No secrets are stored here.

---

## [NAVIGATION]

**Table of contents:** `[QUICK COMMANDS]` · `[TECH_STACK]` · `[SYSTEM_FLOW]` · `[ARCHITECTURE]` · `[REQUIREMENTS]` · `[ENVIRONMENTS & SECRETS]` · `[DECISIONS]` · `[ORPHANS & PENDING]`

**`[LAST_UPDATE]`** — `2026-12-02 · ENH-01, ENH-02, ENH-03, ENH-04, and ENH-05 approved and implemented; full-site Tectonic rebuild complete (shared shell + all routes), fixed blurred header, lucide-react icons, CompanyDetails map, verified image set; `npm run verify` 355 static checks / 0 failed`

Sibling memory: `ai-base/PROJECT_PLAN.md` holds task IDs, statuses, evidence, skills, session log, and next actions. `docs/USER_STORIES.md` holds user needs and acceptance criteria. All three were reconciled after the migration.

---

## [QUICK COMMANDS]

> **Updated:** `2026-12-01`

```text
Install: npm install
Dev: npm run dev
Typecheck: npm run typecheck
Build: npm run build                 # writes static export to out/
Serve built export: npm run serve    # http://127.0.0.1:4173/
Checker: npm run check               # checks out/ and source invariants
Full verify: npm run verify          # typecheck → build → check
Run (backend): N/A
Database migration / seed: N/A
Factory validation: powershell -NoProfile -ExecutionPolicy Bypass -File static-web-ai-base/tools/check-rules.ps1
Factory self-test: powershell -NoProfile -ExecutionPolicy Bypass -File static-web-ai-base/tools/selftest.ps1
```

Latest evidence: `docs/reviews/ENH-04-HOME-SPLIT.json` (section split at ten widths and eight routes), `docs/reviews/ENH-04-VERIFY.txt` (typecheck clean, build clean, 333 checks passed / 0 failed), `docs/reviews/ENH-03-DESKTOP-TYPE.json` (desktop type at nine widths), `docs/reviews/ENH-02-VERIFY.txt`, and `docs/reviews/ENH-02-HOME-DOM.json`. Earlier evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-VERIFY.txt`, `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`, expansion screenshots in `docs/reviews/screenshots/`, `docs/reviews/NEXT-BROWSER-VERIFICATION.md`, and `docs/reviews/VISUAL-MASS-BALANCE-AUDIT.md`.

---

## [TECH_STACK]

> **Updated:** `2026-11-30`

```text
Framework: Next.js 16.4.6 App Router, output: "export"
UI runtime: React 19.3.1 / React DOM 19.3.1
Language: TypeScript 5.9.3 (strict), noEmit
Styling: Tailwind CSS 3.4.19 + PostCSS 8.5.34 + Autoprefixer 10.7.1
Build output: static HTML/CSS/assets in out/
Testing: tsc --noEmit, Next build, Node static checker, headless Chromium DOM/HTTP/screenshots; earlier Lighthouse applies to the three original routes only
Backend: none
Database: none
Authentication: none
Analytics / forms / third-party runtime: none
Deployment: local static server only; public host not selected
Tooling runtime: Node v24.19.0, npm 11.17.0 (verified locally)
```

The old hand-written static HTML/CSS baseline remains at the project root for comparison; it is not the build input.

---

## [SYSTEM_FLOW]

> **Updated:** `2026-11-30`

```text
app/ + components/ + lib/ + Tailwind theme
  ↓
next build (static export)
  ↓
out/ — index.html, services.html, projects.html, process.html, safety.html,
                 about.html, contact.html, faq.html, 404.html, _next/ assets,
                 public/ assets
  ↓
tools/serve.mjs (local static Node server)
  ↓
Visitor browser
  ↓
No API, no backend, no database, no form submission
```

Next.js emits small framework client chunks, but the site has no application state, data fetching, auth, or API. All `next/link` instances use `prefetch={false}` so a plain static host does not request missing RSC payload paths.

---

## [ARCHITECTURE]

> **Updated:** `2026-12-01`

```text
Frontend source:
- app/layout.tsx: metadata, viewport, root shell
- app/globals.css: Tailwind layers, local font faces, base styles, reduced-motion rule
- app/page.tsx: home route (/); approved ENH-02 Tectonic Editorial ledger hero, separate full-width sand scope and representative-work sections, slate process section, and sand culture/contact sheet; hero/culture pair at 861px+ and stack below; ENH-03 enlarges H1, section headings, lead copy, and hero padding only at 1440px+; ENH-04 splits the former paired scope/work block into sibling `#services` and `#work` sections
- app/services/page.tsx: services route (/services)
- app/projects/page.tsx: projects route (/projects)
- app/process/page.tsx: process route (/process)
- app/safety/page.tsx: safety route (/safety)
- app/about/page.tsx: about route (/about)
- app/contact/page.tsx: contact route (/contact)
- app/faq/page.tsx: FAQ route (/faq)
- components/: Brand, SiteHeader, SiteFooter, PageShell, ActionLink, ResponsiveImage,
  SectionHeading, CapabilityGrid, CtaBand, StatementBand, PageIntro, NumberedServiceList,
  PlainServiceList, ProcessList, ProjectCard, ProjectDetail, FactList,
  CompanyDetails, FaqList
- components/SelectedWork.tsx: content block for the Home `#work` section with two stand-in photo tiles, three representative scope rows, and Projects link; section heading and intro live in `app/page.tsx`
- components/ProcessList.tsx: inline Home variant renders four slate cards; card layout remains the default on `/process`
- lib/content.ts: owner facts, copy arrays, public routes, 12 representative project entries
- lib/site.ts: site name, optional public URL, eight routes, five primary header links plus a separate Contact action, credits href
- lib/cx.ts: small class-name helper
- tailwind.config.ts: approved D1B3 60/30/10 tokens and type scale; Home-only `tectonic.*` palette and hero display size added by ENH-02
- next.config.mjs, tsconfig.json, postcss.config.mjs, next-env.d.ts

Static assets:
- public/img/: five local stand-in photographs, including `hero-crane-sunset.jpg` used by the home hero
- public/fonts/: WOFF2 files + OFL licence texts
- public/favicon.svg
- public/docs/IMAGE-CREDITS.md
- public/robots.txt and public/sitemap.xml (copies of root files, local placeholder URLs)

Tooling:
- tools/serve.mjs: serves out/ on 127.0.0.1:4173
- tools/check-static.mjs: verifies eight built HTML routes, links, fragments, images,
  metadata, landmarks, CSS constraints, approved tokens, source files, dependencies,
  assets, static header source, prefetch on every internal link, no tel/mail links,
  and identical root/public sitemaps

Retained baseline:
- index.html, projects.html, about.html, assets/css/styles.css, assets/*
- Kept, not deleted; no owner authorization for destructive cleanup was given.

Backend: none
Database: none
API: none
Generated memory/docs: ai-base/ and docs/; disposable factory: static-web-ai-base/
```

---

## [REQUIREMENTS]

> **Updated:** `2026-12-01`

| ID | Requirement | Source | Status | Verify |
|---|---|---|---|---|
| R-001 | Static website with eight public routes: Home, Services, Projects, Process, Safety, About, Contact, FAQ | Owner request | Verified | `npm run check`; `NEXT-CONTENT-EXPANSION-CHECK.json` |
| R-002 | No backend, API, auth, database, dashboard, Redux, analytics, or contact form | Owner constraint | Verified | Source tree; `package.json`; static checker |
| R-003 | Home presents scope and representative work as separate sections, pairs its statement with four process stages, and retains CTAs | Owner request; approved ENH-01/ENH-02 mockups; ENH-04 split | Verified at 1440 / 1024 / 861 / 860 / 768 / 390 / 320px and the ENH-04 ten-width pass | `app/page.tsx`; `components/SelectedWork.tsx`; `components/ProcessList.tsx`; `docs/reviews/ENH-04-HOME-SPLIT.json` |
| R-004 | Projects page showing 12 representative construction scopes across Malaysia and Taiwan | Owner request | Verified | `app/projects/page.tsx`; `lib/content.ts`; DOM check JSON |
| R-005 | About page explaining approach and pre-publication obligations | Owner request | Verified | `app/about/page.tsx`; static checker |
| R-006 | No fabricated company facts, testimonials, metrics, contact details, licences, awards, or client names | Integrity constraint | Verified | Source review; about/contact pages; static checker |
| R-007 | Licensed stand-in photography and self-hosted fonts | Integrity constraint | Verified | `docs/IMAGE-CREDITS.md`; `public/` assets |
| R-008 | Responsive, accessible, crawlable static pages | Toolkit protocol | All eight routes checked at 1440 / 1024 / 861 / 860 / 768 / 390 and 320px; no horizontal overflow | `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`; ENH-01 evidence in `PROJECT_PLAN.md` |
| R-009 | Prompt/gate outcomes visible in project files | Owner request | Verified | `docs/reviews/PROMPT-TEST-RESULTS.md` |
| R-010 | Migrate the verified build to Next.js App Router + TypeScript + Tailwind static export | Owner decision | Verified | `npm run verify`; `out/` |
| R-011 | Implement owner-approved D1B3 palette and type reference, with an approved Home-only Tectonic exception | Owner decision; ENH-02 approval | Verified | `tailwind.config.ts`; `docs/ui-ux/design.md`; `docs/reviews/ENH-02-VERIFY.txt` |
| R-012 | Expand the original three-route IA to eight routes and make the header static everywhere | Owner expansion decision | Verified | `app/` route inventory; `components/SiteHeader.tsx`; DOM check JSON |
| R-013 | Professional header, hero, capability section, and footer refresh without invented facts | Owner request | Verified | `components/SiteHeader.tsx`, `app/page.tsx`, `components/CapabilityGrid.tsx`, `components/SiteFooter.tsx`; 332/0 checks |
| R-014 | Publish only owner-supplied company details; state that phone and email were not supplied | Integrity constraint | Verified | `components/CompanyDetails.tsx`; `app/contact/page.tsx`; no tel/mail checker guard |
| R-015 | Keep root and served sitemaps identical on the local placeholder domain | Tooling integrity | Verified | `tools/check-static.mjs`; root/public `sitemap.xml` |
| R-016 | Apply the owner-approved modern responsive construction layout while retaining D1B3 colors and existing navigation | Owner request and approved ENH-01 mockup | Verified; approval recorded 2026-12-01. ENH-02 later supersedes the Home palette only | `app/page.tsx`; `components/SelectedWork.tsx`; `components/ProcessList.tsx`; ENH-01 evidence in `PROJECT_PLAN.md` |
| R-017 | Rebuild Home from the owner-supplied Tectonic Editorial mockup without copying invented metrics, statuses, contact data, or project counts | Owner request; ENH-02 approval 2026-12-01 | Verified; 333 static checks and breakpoint/DOM checks pass | `ai-base/PROJECT_PLAN.md` ENH-02; `docs/reviews/ENH-02-HOME-DOM.json`; `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html` |
| R-018 | Enlarge Home typography only at desktop widths without changing laptop/mobile typography or layout geometry | Owner desktop-check decision; ENH-03 approval 2026-12-01 | Verified; typecheck/build clean, 333 static checks, nine-width DOM check, no overflow | `ai-base/PROJECT_PLAN.md` ENH-03; `docs/reviews/ENH-03-DESKTOP-TYPE.json`; `docs/ui-ux/mockups/ENH-03-home-desktop-type-mockup.html` |
| R-019 | Split the dense Home scope/work block into two full-width sections while preserving copy, links, IDs, truth rule, and breakpoints | Owner request; ENH-04 approval 2026-12-01 | Verified; typecheck/build clean, 333 static checks, ten-width DOM check, eight routes at 1440/390, no overflow | `ai-base/PROJECT_PLAN.md` ENH-04; `docs/reviews/ENH-04-HOME-SPLIT.json`; `docs/reviews/ENH-04-VERIFY.txt`; `docs/ui-ux/mockups/ENH-04-home-split-scope-work-mockup.html` |

The earlier constraint excluding TypeScript, Tailwind, React, and a framework was explicitly superseded by the owner’s migration decision. It is recorded historically, not treated as current scope.

---

## [ENVIRONMENTS & SECRETS]

> **Updated:** `2026-11-30`

```text
Local: http://127.0.0.1:4173/ via npm run serve
Staging: none
Production: none — owner has not supplied a host or domain

Environment variables (names only, never values):
- NEXT_PUBLIC_SITE_URL (optional, public; default http://127.0.0.1:4173)
```

`.env.example` states that no environment variables are required and documents the optional public URL. No secrets, keys, tokens, credentials, analytics IDs, or third-party service URLs are present in source.

---

## [DECISIONS]

> **Updated:** `2026-12-01`

| Date | Decision | Reason | Verified | Source | Impact |
|---|---|---|---|---|---|
| 2026-11-30 | Static MPA for original build | Three content-led pages; direct URLs and metadata; no framework in original scope | 2026-11-30 | `docs/planning/STAGE-02-app-structure.md` | Historical baseline retained |
| 2026-11-30 | Migrate to Next.js App Router + TypeScript + Tailwind with static export | Owner: “use nextjs and tailwind for this project , modify the plan accordingly” | 2026-11-30 | `npm run verify`; `out/` | Supersedes framework-free scope; no backend added |
| 2026-11-30 | D1B3 — Orange + Deep Navy approved as final visual reference | Owner accepted D1B3 and asked to delete other mockups | 2026-11-30 | `docs/ui-ux/mockups/home-D1B3-construction-orange-deep-navy.html`; static checker | Other mockups removed; design tokens rebuilt around dominant/secondary/complementary structure |
| 2026-12-01 | Approve and implement ENH-01 modern construction layout | Owner approved the direction and before/after mockup; D1B3 palette was the only fixed visual constraint for that pass | 2026-12-01 | `docs/ui-ux/mockups/ENH-01-modern-construction-before-after.html`; `npm run verify`; rendered browser checks recorded in `PROJECT_PLAN.md` | Hero stays beside copy at 861px+, Home services/work and statement/process pair; narrower layouts stack; no new tokens or motion |
| 2026-12-01 | Approve and implement ENH-02 Home-only Tectonic Editorial rebuild | Owner supplied a full mockup and approved the truthful adaptation exactly as shown; D1B3 remains binding on the shared shell and other routes | 2026-12-01 | `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html`; `npm run verify` 333/0; `docs/reviews/ENH-02-HOME-DOM.json` | Home uses night/sand/slate tokens, ledger layout, and truthful representative copy; invented metrics, statuses, coords, phone, registration, and counts rejected; no new fonts or motion |
| 2026-12-01 | Approve and implement ENH-03 desktop-only typography increase | Owner accepted laptop/mobile and chose “Enlarge desktop typography” after the desktop check | 2026-12-01 | `docs/ui-ux/mockups/ENH-03-home-desktop-type-mockup.html`; `npm run verify` 333/0; `docs/reviews/ENH-03-DESKTOP-TYPE.json` | At 1440px+ Home H1 64px, section headings 60px, leads 18px, hero padding 80px; 1439px and below unchanged; no overflow |
| 2026-12-01 | Approve and implement ENH-04 Home scope/work split | Owner said the combined Section 02 block looked bad and asked for two separate sections | 2026-12-01 | `docs/ui-ux/mockups/ENH-04-home-split-scope-work-mockup.html`; `npm run verify` 333/0; `docs/reviews/ENH-04-HOME-SPLIT.json` | `#services` and `#work` are sibling full-width sections; copy, links, IDs, truth rule, palette, and breakpoints preserved |
| 2026-11-30 | Add `surface.muted-tint` `#5c5c53` | Rendered Lighthouse found the original muted token at 4.21:1 on tinted ground | 2026-11-30 | `docs/reviews/NEXT-LIGHTHOUSE-*.json` | AA contrast on tinted surfaces; nearer dominant-family shade |
| 2026-11-30 | Disable `next/link` prefetch | Static export does not contain the RSC payload paths requested by prefetch | 2026-11-30 | `docs/reviews/NEXT-BROWSER-VERIFICATION.md` | No 404s from internal links |
| 2026-11-30 | Refresh header, hero, four-capability grid, and footer | Owner asked for a professional footer, nav, hero image, and completed bordered capability section | 2026-11-30 | `docs/reviews/NEXT-BROWSER-VERIFICATION.md`; 160/0 static checks | Five-link nav plus Contact action; licensed sunset-crane hero; grouped deep-navy footer; no invented facts |
| 2026-11-30 | Visual mass balance audit and alignment fixes | Owner requested balanced left/right weight in every section | 2026-11-30 | `docs/reviews/VISUAL-MASS-BALANCE-AUDIT.md`; 1000px DOM geometry; Lighthouse 1.0 | Responsive hero aspect, centred heading columns, hairline intro dividers, equal card heights; no token/colour/font changes |
| 2026-11-30 | Viewport-height Home hero at laptop and desktop widths | Owner: “the hero section should be exactly screen length in laptop and desktop screen” | 2026-11-30 | `docs/reviews/NEXT-HERO-VIEWPORT.json`; 160/0 static checks | Header + hero equals one screen at 1280×720, 1366×768, 1440×900, and 1920×1080; `--header-height` token added |
| 2026-11-30 | Expand `Before you write the brief` Home section with four cards | Owner: “increase the content of this section … put any cards” | 2026-11-30 | `docs/reviews/NEXT-BRIEF-SECTION-CHECK.json`; desktop/mobile DOM; 160/0 checks | Added intro copy and four brief-preparation cards; no invented company facts; CTA to `#process` retained |
| 2026-11-30 | Reconcile background typography consistency pass | Background subagent edited shared type roles and unrequested copy | 2026-11-30 | `docs/reviews/NEXT-TYPOGRAPHY-STATE.json`; desktop/mobile DOM; 160/0 checks | Kept `text-item` / `text-meta` / text-wrap roles; restored approved `Contact`, `Start a conversation`, hero actions, and `text-section` heading; no uppercase/semibold claim |
| 2026-11-30 | Expand to eight routes and make the header static everywhere | Owner asked for more pages/content and reported perceived nav movement on Home; owner chose static header | 2026-11-30 | `docs/planning/CONTENT-EXPANSION-PLAN.md`; `NEXT-CONTENT-EXPANSION-CHECK.json` | Five new routes; no sticky header or Home-only scroll spy; anchor offset reduced to 1.5rem |
| 2026-11-30 | Show 12 labelled representative project entries | Owner stated 12 projects across Malaysia and Taiwan; real records were not supplied | 2026-11-30 | `lib/content.ts`; `app/projects/page.tsx` | Six Malaysia + six Taiwan cards, each labelled representative with details pending; no invented names/dates/clients |
| 2026-11-30 | Add Contact route without inventing contact methods | Owner supplied company details but no phone or email | 2026-11-30 | `app/contact/page.tsx`; checker guard | Owner facts published; absence of phone/email stated; zero `tel:` / `mailto:` links |
| 2026-11-30 | Keep root and public sitemaps identical | Root source had drifted to three routes while served sitemap had eight | 2026-11-30 | `tools/check-static.mjs`; both `sitemap.xml` files | Checker now fails on drift; both list eight local URLs |
| 2026-11-30 | Retain the old root static HTML/CSS baseline | No destructive cleanup was authorized | 2026-11-30 | Root `index.html`, `projects.html`, `about.html`, `assets/` | Baseline preserved; not build input |
| 2026-11-30 | Formal taste/impeccable binary gates not run | Router v2.7 makes taste a manual gate and impeccable report-only; no score requested | 2026-11-30 | `docs/reviews/PROMPT-TEST-RESULTS.md` | QA-04 / O-001 remain DEFERRED |

---

## [ORPHANS & PENDING]

> **Updated:** `2026-12-01`

- **O-001 — Formal `design/taste` / `design/impeccable` binary gate.** Not executed under full-auto. Manual craft rules and rendered Lighthouse checks were used; no numeric score or formal `GATE: PASS` verdict is claimed. Task `QA-04` is DEFERRED.
- **O-002 — Public deployment.** Local serve verified; no real domain, host, or release destination supplied. `robots.txt` and both `sitemap.xml` files still use `http://127.0.0.1:4173/`; the sitemap now lists all eight extensionless routes and is locked against root/public drift.
- **O-003 — Verified company facts and assets.** Company name, address, registration, website text, service area, hours, and approved description are published. Real contact details, project records, credentials, and licensed company photography remain owner-supplied inputs. The 12 project cards are labelled representative; the site remains a demonstration build until stand-ins are replaced.
- **O-004 — Mobile re-verification after migration.** RESOLVED. A 390 × 844 headless Chromium pass confirmed no horizontal overflow, the native menu with all six links, the single-column capability grid, and the refreshed hero/footer. Evidence: `docs/reviews/NEXT-BROWSER-VERIFICATION.md`, `NEXT-home-mobile-390.png`, and the expanded `NEXT-CONTENT-EXPANSION-CHECK.json` / `NEXT-expansion-*-mobile-390.png`.
- **O-005 — Legacy static baseline cleanup.** Root HTML/CSS/assets are retained intentionally. No deletion or archive move was performed without owner authorization.
- **O-006 — Git operations.** No `git add`, `git commit`, `git push`, or history rewrite was performed. Northline is not currently a Git repository.
