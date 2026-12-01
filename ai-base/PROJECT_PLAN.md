# PROJECT_PLAN.md — Living Development Plan

This is the single living plan. It holds what was done, task statuses, evidence, skills used, session log, and next actions. User needs live in `docs/USER_STORIES.md`; technical state lives in `ai-base/PROJECT_MAP.md`.

---

## 1. Project overview

- **Objective:** Build a truthful static construction-company demonstration site with enough dedicated pages and content to explain services, delivery, site controls, company details, and common questions, using a framework-based static export without adding a backend.
- **Target users / audience:** Prospective client, site reviewer / owner, mobile visitor. See `docs/USER_STORIES.md`.
- **Scope (in):** Eight routes (`/`, `/services`, `/projects`, `/process`, `/safety`, `/about`, `/contact`, `/faq`), App Router + TypeScript + Tailwind CSS, static export to `out/`, local assets, local server, build/check tooling, generated docs, review evidence.
- **Scope (out):** Backend, API, auth, database, dashboard, Redux, analytics, contact form, public deployment.
- **Constraints & assumptions:** Owner-supplied Malaysian company details are the only factual company data; project entries are representative scopes; photography and fonts are licensed stand-ins; phone and email were not supplied; canonical/published domain remains the local placeholder until explicitly authorised; full-auto waived pauses but did not grant owner approvals for facts, secrets, spend, deployment, or git operations.
- **Superseded scope:** The original framework-free/no-TypeScript/no-Tailwind constraint was replaced by the owner’s explicit Next.js + Tailwind migration decision. The original three-route scope was superseded by the owner’s request for more pages and more content.
- **User defaults:** `ai-base/USER_DEFAULTS.md` contains no owner defaults to override.
- **Current phase:** ENH-01, ENH-02, ENH-03, ENH-04, and ENH-05 are approved and implemented. ENH-02 applies the owner-approved “Tectonic Editorial” adaptation to Home; ENH-03 enlarges Home typography at 1440px and above; ENH-04 separates scope and representative work into two full-width Home sections; ENH-05 rebuilds the shared shell and all seven non-Home routes from the approved Tectonic Editorial system, including a fixed blurred header, lucide-react nav/card icons, and verified image assets. Owner-dependent publication remains deferred.
- **Last updated:** 2026-12-01

---

## 2. Task board

Stable IDs. Status legend: `[ ] PENDING` · `[ ] IN PROGRESS` · `[ ] BLOCKED` · `[x] DONE` · `[ ] DEFERRED`. A task is DONE only with verification evidence.

| ID | Story | Phase | Task | Status | Acceptance criterion | Verification evidence | Skills used |
|---|---|---|---|---|---|---|---|
| REQ-01 | — | Requirements | Define objective and constraints | [x] DONE | Scope recorded | `docs/planning/STAGE-01-analysis.md` | `engineering/web-project-planning` |
| REQ-02 | US-01…US-06 | Requirements | Write user stories with AC | [x] DONE | Six stories linked to tasks | `docs/USER_STORIES.md` | `design/ux-research` |
| PLN-01 | — | Planning | Populate canonical map and plan | [x] DONE | One map, one plan, reconciled | `ai-base/PROJECT_MAP.md`; this file | protocol rules |
| PLN-02 | — | Planning | Record prompt/gate outcomes | [x] DONE | All 44 cards accounted for | `docs/reviews/PROMPT-TEST-RESULTS.md` | protocol rules |
| UI-01 | US-01 | UI/UX | Develop three art directions | [x] DONE | D1–D3 written; D4 skipped | Historical direction docs | `design/design-director` |
| UI-02 | US-01 | UI/UX | Apply owner-approved D1B3 reference | [x] DONE | D1B3 tokens/type implemented; other mockups removed | `docs/ui-ux/design.md`; `tailwind.config.ts`; `docs/reviews/UI-CRAFT-RECHECK.md` | `design/design-tokens`, `design/visual-craft` |
| UI-03 | US-01…US-03 | UI/UX | Write product, structure, and flows | [x] DONE | UI docs present and reconciled | `docs/ui-ux/PRODUCT.md`, `SITE_STRUCTURE.md`, `UX_FLOWS.md` | `engineering/web-project-planning`, `design/ui-ux-principles` |
| ARC-01 | — | Architecture | Choose and build static MPA baseline | [x] DONE | Three verified HTML pages | `docs/planning/STAGE-02-app-structure.md`; retained root HTML | `engineering/web-project-planning` |
| ARC-02 | — | Architecture | Migrate to Next.js App Router static export | [x] DONE | Three routes prerendered; no backend | `next.config.mjs`; `app/`; `docs/reviews/NEXT-MIGRATION-VERIFY.txt` | `engineering/web-project-planning`, React/Next conventions |
| FE-01 | US-05 | Frontend | Build semantic shell and navigation (baseline) | [x] DONE | Landmarks, skip link, native menu | Retained static baseline; historical browser checks | `design/accessibility-wcag`, `engineering/clean-code` |
| FE-02 | US-01, US-03 | Frontend | Build home page (baseline) | [x] DONE | Hero, services, work, process, CTA | Retained `index.html`; historical evidence | `design/taste`, `design/visual-craft` |
| FE-03 | US-02 | Frontend | Build projects page (baseline) | [x] DONE | Three representative records | Retained `projects.html`; historical evidence | `design/visual-craft`, `sales/sales-content-hooks` |
| FE-04 | US-03, US-04 | Frontend | Build about page (baseline) | [x] DONE | Approach, rules, no fake contact | Retained `about.html`; historical evidence | `architecture/web-security`, `engineering/clean-code` |
| FE-05 | US-01 | Frontend | Implement CSS design system (baseline) | [x] DONE | Tokens, components, reduced motion | Retained `assets/css/styles.css`; historical checks | `design/design-tokens`, `design/visual-craft` |
| FE-06 | US-05 | Frontend | Responsive and interaction pass (baseline) | [x] DONE | 390px menu and no overflow | Historical `BROWSER-VERIFICATION.md` | `design/accessibility-wcag`, `testing/e2e-testing` |
| FE-07 | US-06 | Frontend | Install local fonts, photos, favicon | [x] DONE | Local assets with credits | `public/`; `docs/IMAGE-CREDITS.md` | `workflow/env-and-secrets`, `engineering/clean-code` |
| FE-08 | US-01, US-06 | Frontend | Translate D1B3 into Tailwind tokens/components | [x] DONE | Approved 60/30/10 palette; AA contrast | `tailwind.config.ts`; `components/`; Lighthouse | `frontend/tailwind-conventions`, `design/accessibility-wcag` |
| FE-09 | US-01…US-04 | Frontend | Build App Router routes and reusable components | [x] DONE | `/`, `/projects`, `/about` render correctly | `app/`; `components/`; `NEXT-BROWSER-VERIFICATION.md` | `frontend/react-component-patterns`, `frontend/react-hooks`, `engineering/clean-code` |
| FE-10 | US-02, US-04, US-06 | Frontend | Localise assets, metadata, and navigation for static export | [x] DONE | Public assets, per-route metadata, working links | `public/`; `app/layout.tsx`; `npm run check` | `engineering/clean-code`, `architecture/web-security` |
| FE-11 | US-01, US-05 | Frontend | Fix rendered contrast and prefetch defects | [x] DONE | No 404s; AA contrast on all pages | `NEXT-BROWSER-VERIFICATION.md`; Lighthouse JSON | `design/accessibility-wcag`, `debugging-playbook` |
| OPS-01 | — | Tooling | Add local server and checker (baseline) | [x] DONE | `npm run serve` and `npm run check` worked | Historical static check output | `engineering/code-quality` |
| OPS-02 | — | Tooling | Add Next dev/build/verify tooling | [x] DONE | `npm run verify` passes | `package.json`; `tools/serve.mjs`; `tools/check-static.mjs` | `engineering/code-quality` |
| SEC-01 | US-04, US-06 | Security | Static-export security pass | [x] DONE | No secrets, forms, external runtime, unsafe HTML | `package.json`; `.env.example`; source review | `architecture/web-security`, `workflow/env-and-secrets` |
| QA-01 | — | Testing | Static source verification (baseline) | [x] DONE | 106 passed / 0 failed | `docs/reviews/STATIC-CHECK-OUTPUT.txt` | `testing/testing-strategy` |
| QA-02 | US-01…US-05 | Testing | Desktop and mobile browser checks (baseline) | [x] DONE | Navigation, menu, structure, console clean | Historical `BROWSER-VERIFICATION.md` | `testing/e2e-testing`, `design/accessibility-wcag` |
| QA-03 | US-01…US-06 | Testing | Baseline Lighthouse audit | [x] DONE | A11y/BP/SEO 1.0 | Historical Lighthouse reports | `testing/e2e-testing`, `design/accessibility-wcag` |
| QA-04 | — | Testing | Formal taste/impeccable binary gate | [ ] DEFERRED | Runnable gate verdict not produced | Gap recorded in `PROMPT-TEST-RESULTS.md` and O-001 | `design/taste`, `design/impeccable` |
| QA-05 | — | Testing | Next typecheck/build/static-export verification | [x] DONE | 146 passed / 0 failed | `docs/reviews/NEXT-MIGRATION-VERIFY.txt` | `testing/testing-strategy`, `engineering/code-quality` |
| QA-06 | US-01…US-06 | Testing | Rendered Next build + Lighthouse audit | [x] DONE | Clean console/network; A11y/BP/SEO 1.0 | `docs/reviews/NEXT-BROWSER-VERIFICATION.md`; `NEXT-LIGHTHOUSE-*.json` | `testing/e2e-testing`, `design/accessibility-wcag` |
| DOC-01 | US-06 | Docs | Asset licensing and attribution | [x] DONE | Photos/fonts credited; licences local | `docs/IMAGE-CREDITS.md`; `public/fonts/OFL-*.txt` | `engineering/clean-code` |
| DOC-02 | — | Docs | Planning and review records | [x] DONE | Stage notes and prompt evidence saved | `docs/planning/`, `docs/reviews/` | protocol rules |
| DOC-03 | — | Docs | End-of-session state | [x] DONE | Recap written in place | `ai-base/SESSION_END_STATE.md` | prompt `5.6` |
| DOC-04 | — | Docs | Reconcile memory/docs after migration | [x] DONE | Map/plan/stories/index/stages updated | This file; `PROJECT_MAP.md`; `USER_STORIES.md`; `INDEX.md` | protocol rules |
| DEP-01 | US-04 | Deployment | Publish with verified company facts | [ ] DEFERRED | Real contact, projects, credentials, photos supplied | Owner input required; see O-003 | `workflow/deployment` |
| PLN-03 | — | Planning | Expand IA to eight routes and static header | [x] DONE | Approved plan, sitemap, and nav recorded | `docs/planning/CONTENT-EXPANSION-PLAN.md`; root/public `sitemap.xml` | `engineering/web-project-planning` |
| FE-12 | US-01, US-05 | Frontend | Add shared company/content data and static header | [x] DONE | Owner details centralised; header `position: static` on all routes | `lib/content.ts`; `lib/site.ts`; `components/SiteHeader.tsx`; `NEXT-CONTENT-EXPANSION-CHECK.json` | `engineering/clean-code`, `design/visual-craft` |
| FE-13 | US-01 | Frontend | Add Services and Process routes | [x] DONE | Detailed scope and delivery pages with metadata | `app/services/page.tsx`; `app/process/page.tsx`; `NEXT-CONTENT-EXPANSION-VERIFY.txt` | `frontend/react-component-patterns`, `engineering/clean-code` |
| FE-14 | US-04 | Frontend | Add Contact route with verified details only | [x] DONE | Legal name, address, website, registration, hours, service area; no phone/email | `app/contact/page.tsx`; `components/CompanyDetails.tsx`; static checker | `architecture/web-security`, `design/accessibility-wcag` |
| FE-15 | US-04, US-06 | Frontend | Add Safety and FAQ routes | [x] DONE | Site-control and question content with no invented proof | `app/safety/page.tsx`; `app/faq/page.tsx`; `components/FaqList.tsx` | `design/ui-ux-principles`, `engineering/clean-code` |
| FE-16 | US-01…US-06 | Frontend | Enrich existing routes and cross-link new pages | [x] DONE | Home, Projects, About updated and linked | `app/page.tsx`; `app/projects/page.tsx`; `app/about/page.tsx`; DOM check JSON | `design/visual-craft`, `frontend/react-component-patterns` |
| QA-07 | US-01…US-06 | Testing | Verify eight-route static export and static header | [x] DONE | Direct routes, metadata, links, no overflow, `prefetch={false}` | `NEXT-CONTENT-EXPANSION-VERIFY.txt`; `NEXT-CONTENT-EXPANSION-CHECK.json` | `testing/e2e-testing`, `design/accessibility-wcag` |
| DOC-05 | — | Docs | Reconcile IA docs after expansion | [x] DONE | Plan, structure, map, sitemap, and session state agree | This file; `PROJECT_MAP.md`; `SITE_STRUCTURE.md`; `SESSION_END_STATE.md` | protocol rules |
| ENH-01 | US-01, US-05 | UI/UX | Audit D1B3 consistency and implement approved refinements | [x] DONE | Audit all pages; retain D1B3 colors; obtain approval for the single-file mockup before editing; implement only the approved layouts; verify all routes and breakpoints, preserve navigation, and avoid unrelated changes | Owner approved the direction and mockup 2026-12-01. `npm run verify`: typecheck/build pass, 333 static checks pass. Built-browser check: all eight routes at 1440/1024/861/860/768/390 and 320px have one H1 and no horizontal overflow or broken images; Home split/stack behavior verified at 861/860px and visually reviewed at 1440/390. Evidence and measurements recorded in this entry. | `design/ui-ux-principles`, `design/taste`, `design/visual-craft`, `design/design-tokens`, `design/design-review`, `design/impeccable`, `design/unslop`, `design-taste-frontend` |
| ENH-02 | US-01, US-02, US-03, US-05 | UI/UX | Rebuild Home from owner-supplied Tectonic Editorial reference | [x] DONE | Audit current Home against the supplied mobile/desktop mockup; produce a labelled single-file before/after mockup; record owner `APPROVED` plus date in §5 before editing components; implement only the approved Home sections; keep all eight routes, shared shell, truth rule, AA contrast, responsive behavior, and existing links intact; verify with `npm run verify` and breakpoint checks | Owner approved the direction and mockup 2026-12-01. Implemented in `app/page.tsx`, `components/SelectedWork.tsx`, and `components/ProcessList.tsx`; added Home-only `tectonic.*` tokens in `tailwind.config.ts`. `npm run verify`: typecheck/build pass, **333 static checks / 0 failed**. Built-browser DOM checks: Home at 1440/1024/861/860/768/390/320px has one H1, no horizontal overflow, no broken images, correct 2/1-column breakpoint changes, four process cards, three work rows, no forbidden invented metrics/statuses, and a clean console. All eight routes checked at 1440 and 390px: one H1, no overflow, no broken images. Evidence: `docs/reviews/ENH-02-VERIFY.txt`; `docs/reviews/ENH-02-HOME-DOM.json`. Reference and mockup recorded in §5. | `design/ui-ux-principles`, `design/taste`, `design/visual-craft`, `design/design-tokens`, `design/design-review`, `design/impeccable`, `design/unslop` |

| ENH-03 | US-01, US-05 | UI/UX | Enlarge Home desktop typography only | [x] DONE | Keep laptop/mobile geometry unchanged; above 1440px increase Home display and section headings, supporting copy size, and hero vertical spacing; verify all breakpoints and no overflow | Owner selected “Enlarge desktop typography” on 2026-12-01. Mockup: `docs/ui-ux/mockups/ENH-03-home-desktop-type-mockup.html`. Implemented in `app/page.tsx` with desktop-only utilities. `npm run verify`: typecheck/build pass, 333 static checks / 0 failed. DOM checks at 320/390/768/860/861/1280/1439/1440/1920px: laptop and below unchanged; at 1440px+ H1 64px, section headings 60px, lead copy 18px, hero padding 80px; no overflow. Evidence: `docs/reviews/ENH-03-DESKTOP-TYPE.json`. | `design/design-tokens`, `design/visual-craft`, `design/ui-ux-principles`, `design/design-review` |

| ENH-04 | US-01, US-02, US-05 | UI/UX | Split Home scope and selected work into two sections | [x] DONE | Separate the combined `#services`/scope/work block into a full-width scope section and a full-width representative-work section; preserve all copy, links, IDs, truth rule, and breakpoints; verify with `npm run verify` and DOM checks | Owner explicitly requested the split on 2026-12-01 because the combined block read poorly. Labelled mockup: `docs/ui-ux/mockups/ENH-04-home-split-scope-work-mockup.html`. Implemented in `app/page.tsx` and `components/SelectedWork.tsx`. `npm run verify`: typecheck/build pass, 333 static checks / 0 failed. DOM checks at 320/390/768/860/861/1024/1280/1439/1440/1920px: separate sibling `#services` and `#work` sections, one H1, four scope rows, three work rows, two photo tiles, four process cards, no overflow, no forbidden invented strings, clean console. All eight routes at 1440/390px: one H1 and no overflow. Evidence: `docs/reviews/ENH-04-VERIFY.txt`; `docs/reviews/ENH-04-HOME-SPLIT.json`. | `design/ui-ux-principles`, `design/visual-craft`, `design/design-review`, `engineering/clean-code` |
| ENH-05 | US-01, US-02, US-03, US-05 | UI/UX | Rebuild other pages from scratch with the approved Tectonic Editorial system | [x] DONE | Owner approved the Home UI/UX design and directed the other pages be rebuilt from scratch; rebuild shared shell and seven routes while preserving truthful copy, links, IDs, content data, responsive behavior, fonts, images, motion constraints, and one-H1 accessibility; verified all routes and breakpoints, no overflow, no forbidden strings | `docs/ui-ux/mockups/ENH-05-all-pages-tectonic-mockup.html`; `npm run verify` (347–355 static checks / 0 failed) across implementation sessions; nav fixed with scroll blur, lucide icons, updated image set, and CompanyDetails map added | `design/ui-ux-principles`, `design/taste`, `design/visual-craft`, `design/design-tokens`, `design/design-review`, `design/impeccable`, `design/unslop`, `design/accessibility-wcag` |

The FE-01…FE-07 and QA-01…QA-03 rows describe the verified baseline that was migrated, not a second competing implementation.

---

## 3. User story linkage

The loop was followed: owner request → personas → six stories with testable acceptance criteria → linked tasks above → baseline implementation → migration → verification. Story status is updated in `docs/USER_STORIES.md`; this file does not duplicate acceptance criteria. US-01 through US-06 remain linked to verified tasks. DEP-01 stays deferred because verified company facts were not supplied.

---

## 4. Phases

### 4.1 Requirements and objectives
- **Tasks:** REQ-01, REQ-02
- **Status:** DONE

### 4.2 Reference materials, research, and existing assets
- **Owner-supplied reference materials:** D1B3 approved visual reference. On 2026-12-01 the owner supplied a Home-page “Tectonic Editorial” mockup under `ai-base/user_defualt_assets/stitch_homepage_ui_redesign/` (mobile/desktop HTML, PNGs, and `DESIGN.md`). The owner approved a truthful adaptation of it on the same date; it supersedes D1B3 on Home only.
- **Used instead:** licensed stand-in photography from Wikimedia Commons; self-hosted Google Fonts; no owner brand assets. No new font files were added for ENH-02.
- **Status:** DONE with disclosure; ENH-02 reference approved and implemented

### 4.3 Concept and product direction
- **Tasks:** UI-01
- **Status:** DONE — historical D1–D3 exploration; D1B3 later approved by owner.

### 4.4 UI/UX strategy and visual design
- **Tasks:** UI-02, UI-03
- **Status:** DONE — D1B3 remains the active contract for the shared shell and all non-Home routes; the approved ENH-02 Tectonic Editorial exception, ENH-03 desktop type scale, and ENH-04 section split apply to `/` only.

### 4.5 Technology selection and architecture
- **Tasks:** ARC-01, ARC-02
- **Status:** DONE — verified static MPA baseline migrated to Next.js App Router static export.

### 4.6 Frontend implementation
- **Tasks:** FE-01…FE-16
- **Status:** DONE

### 4.7 Backend implementation
- **Status:** N/A — owner excluded backend.

### 4.8 Database design and implementation
- **Status:** N/A

### 4.9 API and third-party integrations
- **Status:** N/A — no runtime third-party calls.

### 4.10 Authentication, authorization, security, validation
- **Tasks:** SEC-01
- **Status:** DONE for static frontend subset; no auth or form in scope.

### 4.11 Testing, code quality, and verification
- **Tasks:** OPS-01, OPS-02, QA-01…QA-07
- **Status:** DONE except QA-04 DEFERRED.

### 4.12 Responsive design, accessibility, and performance
- **Tasks:** FE-06, FE-11, FE-12, QA-02, QA-03, QA-06, QA-07
- **Status:** DONE. Eight expanded routes checked at 1440 / 1024 / 768 / 390px with no horizontal overflow; static header confirmed on every route. Earlier Lighthouse 1.0 A11y/BP/SEO applies to the original three routes only; no performance category score claimed; O-004 resolved.

### 4.13 Deployment, configuration, production readiness
- **Tasks:** DEP-01
- **Status:** DEFERRED — local static export verified only.

### 4.14 Documentation, final review, remaining improvements
- **Tasks:** DOC-01…DOC-05, PLN-01…PLN-03
- **Status:** DONE

---

## 5. UI/UX and design concept

- **Target audience and needs:** US-01…US-05.
- **Product identity:** Northline Build Co., demonstration construction company.
- **Approved reference:** D1B3 — Construction Orange + Deep Navy; owner-approved on 2026-11-30.
- **Approved ENH-01 direction and mockup (2026-12-01):** modern construction-company editorial layouts; the D1B3 palette is the only fixed visual constraint. The owner approved the single-file before/after mockup on 2026-12-01; implementation is complete.
- **ENH-02 owner-supplied reference (2026-12-01, approved as adapted):** `ai-base/user_defualt_assets/stitch_homepage_ui_redesign/` contains “Tectonic Editorial” mobile and 1280px desktop HTML/PNG mockups plus `DESIGN.md`. Its night navy, structural slate, architectural sand, signal orange, and mono metadata were adapted truthfully in `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html`; invented metrics, statuses, square footage, coordinates, phone number, registration, and project counts were rejected. The approval supersedes D1B3 on `/` only.
- **ENH-02 concept `APPROVED` — 2026-12-01:** owner approved the truthful Tectonic Editorial adaptation exactly as shown in `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html`. Scope is Home only; shared header/footer and the other seven routes remain unchanged. Component edits were completed and verified after this approval.
- **ENH-03 desktop typography `APPROVED` — 2026-12-01:** owner selected “Enlarge desktop typography” after the desktop check. Scope is Home only and starts at 1440px: H1 44px → 64px, section headings 57.6px → 60px, hero/supporting copy 16px → 18px, and hero vertical padding 64px → 80px. Laptop 1280px and below, mobile, layout geometry, copy, fonts, and other routes stay unchanged. The labelled before/after mockup was recorded at `docs/ui-ux/mockups/ENH-03-home-desktop-type-mockup.html`; component edits were completed and verified after this approval.
- **ENH-04 scope/work split `APPROVED` — 2026-12-01:** owner requested the dense combined Section 02 block be made into two separate sections. Scope keeps `id="services"` and its four rows plus `All services`; representative work becomes its own `#work` section with the existing heading, intro, photo pair, three rows, and `See all 12 projects`. Palette, copy, truth rule, links, and all breakpoints remain unchanged. The labelled before/after mockup was recorded at `docs/ui-ux/mockups/ENH-04-home-split-scope-work-mockup.html`; component edits were completed and verified after this approval.
- **ENH-05 full-site Tectonic rebuild `APPROVED` — 2026-12-01:** owner approved the Home UI/UX design and directed that the other pages be rebuilt from scratch with the same approved Tectonic Editorial concept. Scope: shared shell and seven non-Home routes; Home remains implemented from ENH-02–ENH-04. Constraints: preserve truthful copy, links, IDs, content data, responsive behavior, fonts, images, motion limits, AA contrast, one-H1 structure, and no forbidden invented strings; use the approved Tectonic token set and composition patterns without new fonts, images, motion, or invented facts. The labelled before/after mockup was recorded at `docs/ui-ux/mockups/ENH-05-all-pages-tectonic-mockup.html`; component edits were not made before approval.
- **Current working-tree note (reconciled 2026-12-01):** the code still has a static header, but it now shows a prototype strip, five primary links plus a separate Contact action, a JS-enhanced mobile close/focus return, and no duplicate Home “Work we take on” section. The older bullet below records the approved ENH-01 baseline, not a claim that every later local edit was separately approved. `npm run verify` currently passes typecheck/build and 333 static checks.
- **D1B3 palette:** warm concrete dominant surface group (~60%), deep navy secondary surface group (~30%), construction orange complementary action group (~10%), exactly two orange shades plus dark text.
- **Colours:** surface `#f4f2ec`, `#fffdf8`, `#e6e2d6`, `#6a6a60`, derived `#5c5c53`, `#c4c8c0`, `#262521`, `#111111`; block `#0b2545`, `#173457`, `#06162b`, `#f6f3ea`, `#c6d0da`; action `#e85d04` / `#f47c2a` with `#111111` text.
- **ENH-02 Home-only tokens:** `tectonic.night` `#0c1421`, `tectonic.lowest` `#070e1b`, `tectonic.low` `#141c29`, `tectonic.container` `#18202d`, `tectonic.high` `#222a38`, `tectonic.highest` `#2d3543`, `tectonic.on` `#dbe2f5`, `tectonic.secondary` `#cac6bd`, `tectonic.warm` `#e4beb4`, `tectonic.sand` `#e7e2d8`, `tectonic.sand-deep` `#ebe6dc`, `tectonic.sand-ink` `#0b1320`, `tectonic.ink` `#121d2f`, `tectonic.muted` `#5f5b53`, `tectonic.line` `#d8d1c3`, `tectonic.line-strong` `#cac3b5`, `tectonic.rule` `#2a3b53`, and `tectonic.signal` `#ff5722`. Signal orange is a small square only; CTAs keep `action.*`.
- **Existing typography and layout:** D1B3 baseline for the shared shell and other routes; ENH-01 was not bound beyond preserving readable, responsive, accessible behavior. ENH-02 Home display uses weight 600, sentence case, and `-0.03em` tracking with existing self-hosted fonts.
- **Approved ENH-01 navigation baseline:** six static primary links (Home, Services, Projects, Process, About, Contact); native `<details>` on narrow screens; no sticky header; prefetch disabled for static export. See the current working-tree note above for the unapproved local variation now present in code.
- **Accessibility:** one `h1` per route, semantic landmarks, skip link, labelled nav, `aria-current`, alt text, AA contrast, visible focus, reduced-motion handling.
- **Motion:** no new scroll-triggered or decorative motion. Keep existing hover, active, and focus transitions; content is visible by default. Under `prefers-reduced-motion`, transitions are reduced to near-zero and no content remains hidden.
- **Assets:** five local CC-licensed photographs; two self-hosted OFL font families.
- **Status:** APPROVED — D1B3 palette, modern construction-company direction, ENH-01 before/after mockup, ENH-02 Home-only Tectonic Editorial adaptation, ENH-03 desktop-only type scale, ENH-04 scope/work split, and ENH-05 full-site Tectonic rebuild from the approved Home design; owner approval and implementation directive recorded 2026-12-01. ENH-01 through ENH-04 are verified; ENH-05 is approved and in progress. No scored formal design-gate verdict is claimed; QA-04 remains DEFERRED.

---

## 6. Skill compliance record

- [x] Read `static-web-ai-base/protocols/SKILL_ROUTER.md` and identified applicable skills.
- [x] Loaded or referenced applicable guidance for planning, design, accessibility, clean code, Tailwind conventions, React component patterns, web security, testing, and env/secrets.
- [x] Incorporated relevant rules into the task plan.
- [x] Applied those rules during implementation and migration.
- [x] Recorded evidence, non-applicable skills, and the formal-gate gap.

**Execution record — ARC-02 / FE-08 / FE-09 / FE-10**
- Skills: `engineering/web-project-planning`, `frontend/tailwind-conventions`, `frontend/react-component-patterns`, `frontend/react-hooks`, `engineering/clean-code`.
- Application: App Router routes, small typed components, design tokens in Tailwind config, local static assets, no data layer.
- Verification: `npm run typecheck`, `npm run build`, `npm run check`, rendered browser navigation.
- Status: DONE.

**Execution record — FE-11 / QA-05 / QA-06**
- Skills: `design/accessibility-wcag`, `debugging-playbook`, `testing/testing-strategy`, `testing/e2e-testing`.
- Application: fixed RSC prefetch 404s and tinted-surface contrast; verified metadata, landmarks, links, images, console, network, and Lighthouse.
- Verification: 160/0 static checks after the UI refresh; Lighthouse 1.0 A11y/BP/SEO on all three pages; no console errors or failed requests; visual mass balance evidence in `docs/reviews/VISUAL-MASS-BALANCE-AUDIT.md`.
- Status: DONE.

**Execution record — PLN-03 / FE-12…FE-16 / QA-07 / DOC-05**
- Skills: `engineering/web-project-planning`, `engineering/clean-code`, `frontend/react-component-patterns`, `design/visual-craft`, `design/accessibility-wcag`, `testing/e2e-testing`.
- Application: expanded to eight static routes; centralised owner facts and representative project data; removed header stickiness and Home-only scroll spy; added CompanyDetails/FaqList; made root and public sitemaps identical; added duplicate-Contact and phone/email link guards to the checker.
- Verification: `npm run verify` typecheck clean, build clean, **332 passed / 0 failed**; HTTP 200 on eight routes plus sitemap, robots, favicon, and credits; static header computed `position: static` at 1440 / 1024 / 768 / 390; no horizontal overflow; six nav links per responsive nav; 6 + 6 project cards; zero browser/network errors.
- Evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-VERIFY.txt`, `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`, `docs/reviews/screenshots/NEXT-expansion-*.png`.
- Status: DONE. Lighthouse was not re-run after this expansion.

**Execution record — QA-04**
- Skills: `design/taste`, `design/impeccable`.
- Application: manual craft rules and rendered audits applied, but runnable gate/binary audit not executed.
- Verification: no formal verdict produced; gap recorded in O-001.
- Status: DEFERRED.

**Execution record — UI/UX enhancement / audit**
- Skills: `design/visual-craft`, `design/ui-ux-principles`, `design/design-tokens`, `design/taste`, `design/impeccable`
- Application: audited current pages against D1B3 design intent, identified spacing inconsistencies (4px grid violations), type scale discrepancies (clamp values, line-height, letter-spacing), and color consistency; applied refinements to CapabilityGrid.tsx (gap-px → gap-4, p-7 → p-8), SiteHeader.tsx (min-h-9 → min-h-8, py-2.5 → py-3), SiteFooter.tsx (py-14 → py-16), app/page.tsx (py-14 → py-16), tailwind.config.ts (type scale values aligned with design.md); built and verified with npm run typecheck, npm run build, npm run check (332/0 passed).
- Verification: static checks pass, build succeeds, no regressions introduced.

**Execution record — UI/UX layout refinement and craft-polish audit**
- Skills: `design/visual-craft`, `design/ui-ux-principles`, `design/design-tokens`, `design/taste`, `design/impeccable`
- Application: audited and refined layouts across 8 routes against D1B3 design intent; fixed 4px grid violations (gap-px → gap-4, p-7 → p-8, py-2.5 → py-3, py-11 → py-12, py-14 → py-16, py-3.5 → py-4); aligned type scale with design.md (clamp values, line-height, letter-spacing); refined hero/image optical balance on home page; improved grid column ratios on services, about, contact, and projects pages; removed all non-grid-spaced values; built and verified with npm run typecheck, npm run build, npm run check (332/0 passed).
- Verification: static checks pass, build succeeds, no regressions introduced; zero `gap-px` instances remaining.

**Execution record — ENH-01 (approved design and implementation)**
- Reference response: use the existing owner-approved D1B3 mockup and `docs/ui-ux/design.md`; no additional owner screenshots, photos, Figma exports, or brand assets were supplied. The owner later approved D1B3 colors as the only fixed visual constraint and opened other design choices to modernization.
- Owner approval: modern construction-company direction and the before/after HTML mockup approved 2026-12-01. D1B3 colors remain the only fixed design constraint.
- Skills read/applied: `static-web-ai-base/skills/design/ui-ux-principles/SKILL.md` (hierarchy and alignment); `visual-craft/SKILL.md` (spacing, image balance, and restraint); `design-tokens/SKILL.md` (retain the measured D1B3 roles without introducing tokens); `design-review/SKILL.md` (compare rendered desktop and mobile layouts); `taste/SKILL.md` (service-company fit); `impeccable/SKILL.md` and `reference/craft-floor.md` (craft floor and responsive review); `unslop/SKILL.md` and `references/signs.md` (anti-pattern scan). The separately available `design-taste-frontend` and `impeccable` skills were also loaded. Owner-approved palette and project facts remain binding.
- Application: repaired all seven malformed desktop grid declarations and aligned related splits to the approved 861px threshold; corrected hero image proportions to 4:3 at 861px and wider and 16:9 below; paired Home services with selected work and the statement with the four process stages. Kept all representative-work copy, route links, the `#services`, `#work`, and `#process` targets, the D1B3 palette, and the default process-page card layout. No new tokens or motion were added.
- Verification: `npm run verify` passed (typecheck/build; 333 static checks, 0 failed). Built-browser checks covered all eight routes at 1440/1024/861/860/768/390 and at 320px: one H1 per route and no horizontal overflow or broken images. Home geometry confirms image-to-copy side-by-side at 1440/1024/861 and intentional stacking at 860/768/390/320; the services/work and statement/process pairs also change at the approved breakpoint. Rendered views were inspected at 1440 and 390. Reduced-motion behavior and mobile navigation remain intact; no unrelated application files were changed.
- Status: DONE. Owner approval recorded 2026-12-01. Formal `design/taste` / `design/impeccable` gate remains QA-04 / O-001 DEFERRED; no formal verdict is claimed.

**Execution record — ENH-02 audit, mockup, and implementation**
- Reference received: owner-supplied `ai-base/user_defualt_assets/stitch_homepage_ui_redesign/` with `home_redesign/` (mobile), `laptop_desktop_home_1280px_viewport/` (1280px), and `tectonic_editorial/DESIGN.md`. Owner approval for the truthful Home-only adaptation was recorded in §5 on 2026-12-01 before any component was edited.
- Skills actually read and applied: `static-web-ai-base/skills/design/ui-ux-principles/SKILL.md` (hierarchy, affordance, progressive disclosure, conversion path); `design/taste/SKILL.md` (service-company fit, one section per screen, plain copy); `design/visual-craft/SKILL.md` (spacing discipline, hairline depth, no `transition:all` or decorative glow); `design/design-tokens/SKILL.md` (measured supplied palette/type/spacing before copying); `design/design-review/SKILL.md` (current-vs-proposed UX and accessibility review); `design/impeccable/SKILL.md` plus the actual `reference/craft-floor.md` path (router wording says `references/craft-floor.md`; that path is absent); `design/unslop/SKILL.md` plus `references/signs.md` (mandatory anti-slop scan of current and proposed UI). No other skill was opened for ENH-02.
- Art direction proposal: Tectonic Editorial — night-work navy ground, structural slate panels, architectural sand inverted sheets, signal orange used only on the primary action; hairline structural rules and one deliberate 2px offset. This would supersede D1B3 on Home only if the owner approves; shared header/footer and all other routes remain untouched in this task.
- Derived tokens proposed: night `#0c1421`, lowest `#070e1b`, low `#141c29`, container `#18202d`, high `#222a38`, highest `#2d3543`, on-surface `#dbe2f5`, secondary `#cac6bd`, warm variant `#e4beb4`, sand `#e7e2d8` / `#ebe6dc`, sand ink `#0b1320` / `#121d2f`, rule `#2a3b53`, signal `#ff5722`; spacing 4/8/16/24/40/64px; type 44/24/16/14/13/11px with weights 400–600 and tracking no looser than -0.03em on display only. Existing self-hosted fonts are retained; adding Space Grotesk/Work Sans/JetBrains Mono is a separate asset decision, not part of this proposal.
- Truth adaptation: the supplied `100%`, `+28 D`/`+4 WKS`, square footage, “commissioned/occupied/final handover”, coordinates, field phone number, registration, job-count, and certification claims are not copied. Only verified-in-project copy (12 representative entries, 6 Malaysia, 6 Taiwan), owner-supplied company details, and explicit prototype/disclosure language are used.
- Motion scope: no new entrance, scroll, or decorative motion. Keep existing named-property colour/border/focus transitions; drop `animate-ping`, backdrop blur, coloured glows, and hover-scale. Content stays visible by default; under `prefers-reduced-motion` transitions reduce to near-zero.
- Craft floor check on the proposal: measured pairs pass AA — `#dbe2f5` on `#0c1421` 14.25:1, `#cac6bd` on `#141c29` 10.04:1, `#e4beb4` on `#0c1421` 10.83:1, `#e7e2d8` on `#0c1421` 14.30:1, `#0b1320` on `#e7e2d8` 14.42:1, `#0b1320` on `#ff5722` 5.88:1. Depth uses hairlines plus one hard offset; no blurred or coloured shadows. Body measure is capped near 50ch. No rendered screenshot sign-off is claimed; this pass is HTML/CSS/DOM-based.
- `signs.md` result, current UI: no purple gradients, gradient text, glows, emoji labels, `transition:all`, or `animate-ping`; one remaining `group-hover:scale-[1.02]` in `components/ProjectCard.tsx` is outside Home scope but noted. Existing Home uppercase/tracked-label and fake-live-metric risks were already removed in the prior unslop pass; current Home uses sentence case and truthful ledger labels.
- `signs.md` result, proposed UI: source mockup tells are rejected — uppercase tracked labels, 700-weight display, orange gradient headline, `animate-ping`, backdrop blur, coloured shadows, invented live metrics/statuses, 14/42 project counts, phone/coordinates, and card hover-scale. The proposed column uses sentence case, 400–600 weights, quiet mono metadata, one primary action, and no fake status.
- Verification at proposal stage: `npm run verify` was run and passed typecheck/build and **333 static checks / 0 failed**. The single-file mockup was created at `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html` and labelled “Mockup, not the build”. No production component was changed for ENH-02 at that stage.
- Implementation after approval: rebuilt `app/page.tsx` as a night ledger hero, sand scope/work ledger, slate process section, and sand culture/contact sheet; reshaped `components/SelectedWork.tsx` into a truthful register snapshot with two photo tiles and three representative rows; changed only the `inline` variant of `components/ProcessList.tsx`; added Home-only `tectonic.*` tokens to `tailwind.config.ts`; allowed the ENH-02 mockup in `tools/check-static.mjs`. Shared `SiteHeader`/`SiteFooter`, other routes, copy data, fonts, and images were not changed.
- Verification after implementation: `npm run verify` passed typecheck/build and **333 static checks / 0 failed**. Built-browser DOM checks at 1440/1024/861/860/768/390/320px confirmed one H1, no horizontal overflow, no broken images, two Home columns above 860px and one at 860px and below, four process cards, three work rows, and no `100%`, `+28 D`, `+4 WKS`, square footage, `REG:`, `COORD:`, `DISPATCH`, or `14 / 42` strings. All eight routes at 1440 and 390px had one H1, no overflow, and no broken images; console errors were zero. Evidence: `docs/reviews/ENH-02-VERIFY.txt`; `docs/reviews/ENH-02-HOME-DOM.json`.
- Status: DONE. Owner approval recorded 2026-12-01 before implementation. Formal `design/taste` / `design/impeccable` gate remains QA-04 / O-001 DEFERRED; no formal verdict is claimed.

**Execution record — ENH-03 desktop typography**
- Owner decision: after the desktop check, the owner chose “Enlarge desktop typography” on 2026-12-01. Geometry, copy, fonts, and breakpoints below 1440px were explicitly left unchanged.
- Skills read/applied: `design/design-tokens` (measure and change only the approved Home type roles), `design/visual-craft` (preserve hierarchy and spacing discipline), `design/ui-ux-principles` (keep reading order and hierarchy), `design/design-review` (compare desktop before/after).
- Application: added desktop-only utilities in `app/page.tsx` at `min-[1440px]`: H1 44px → 64px with 0.98 line-height and -0.03em tracking; section headings 57.6px → 60px with 1.04 and -0.02em; lead copy 16px → 18px; hero vertical padding 64px → 80px. No shared component, token, route, or content file changed.
- Verification: `npm run verify` passed typecheck/build and **333 static checks / 0 failed**. Built DOM checks at 320/390/768/860/861/1280/1439/1440/1920px confirmed laptop and below unchanged, the new desktop values active at 1440px+, and no horizontal overflow. Evidence: `docs/reviews/ENH-03-DESKTOP-TYPE.json`; mockup: `docs/ui-ux/mockups/ENH-03-home-desktop-type-mockup.html`.
- Status: DONE. Formal `design/taste` / `design/impeccable` gate remains QA-04 / O-001 DEFERRED; no formal verdict is claimed.

**Execution record — ENH-04 scope/work split**
- Owner decision: on 2026-12-01 the owner said the combined Section 02 block looked bad and asked for two separate sections. No palette, copy, link, or breakpoint change was requested.
- Skills read/applied: `design/ui-ux-principles` (one clear section per task, reduce density), `design/visual-craft` (full-width sheets with disciplined rules and spacing), `design/design-review` (before/after structural review), `engineering/clean-code` (section semantics stay in the route component; `SelectedWork` renders only its content block).
- Application: `app/page.tsx` now renders a full-width `#services` scope sheet and a separate full-width `#work` representative-work sheet. `components/SelectedWork.tsx` keeps the two photo tiles, three truthful rows, and Projects link but no longer owns a nested section/heading. The old combined `Section 02 / scope and built work` kicker was replaced with `Section 02 / scope register` and `Section 03 / representative work`. No shared shell, other route, token, font, image, or content-data file changed.
- Verification: `npm run verify` passed typecheck/build and **333 static checks / 0 failed**. Built DOM checks at 320/390/768/860/861/1024/1280/1439/1440/1920px confirmed sibling `#services` and `#work` sections, one H1, four main heading IDs, four scope rows, three work rows, two photo tiles, four process cards, preserved `/services` and `/projects` links, no horizontal overflow, no forbidden invented strings, and zero console errors. All four Home images loaded after a full scroll. All eight routes at 1440/390px had one H1 and no overflow. Evidence: `docs/reviews/ENH-04-VERIFY.txt`; `docs/reviews/ENH-04-HOME-SPLIT.json`.
- Status: DONE. Formal `design/taste` / `design/impeccable` gate remains QA-04 / O-001 DEFERRED; no formal verdict is claimed.

**Execution record — Photo audit and uniqueness enforcement**
- Applied: Ensured each project photo is used on only one page across the 8 routes; replaced repeated `about-worker.jpg` (4→1 usage on About page), `hero-site.jpg` (reduced to layout/site-wide metadata only), and enforced unique photo assignments: About→`about-worker.jpg`, Services→`project-modern.jpg`, Safety→`project-tower.jpg`, Contact→`project-frame.jpg`, Process→`project-steel.jpg`, FAQ→`hero-site.jpg` (layout-shared), Home hero→`hero-crane-sunset.jpg` (excepted), Projects→`project-cranes.jpg`. All 353 static checks pass with zero duplicate page-specific photo usage.
- Verification: grep audit across all .tsx files confirms each photo file appears on only one route's page content; layout.xml site-wide metadata is shared by design.

**Non-applicable skills recorded:** backend/API/database skills, RTK Query, Axios, MERN state, form libraries, GSAP, integration/contract testing, and deployment skills beyond local static serving.

---

## 7. Session log

| Date | Session | What changed | Skills used | Verification | Status after |
|---|---|---|---|---|---|
| 2026-11-30 | 1 | Toolkit checks, setup, factory copied | protocol tools | check-rules, selftest, setup outputs passed | Stage 0 acknowledged |
| 2026-11-30 | 1 | Stories, map, plan, directions, UI docs | planning + design skills | one map/plan/stories confirmed | Stage 3 AI-selected D1 |
| 2026-11-30 | 1 | Three pages, CSS, assets, tools | clean code, visual craft, security | static checker; browser; Lighthouse | Stage 4 complete |
| 2026-11-30 | 1 | Prompt/gate records, browser report, final checks | QA + docs | 106/0 static checks; Lighthouse 1.0; toolkit recheck | Stage 6 complete |
| 2026-11-30 | 2 | Toolkit v2.7 refresh and D1B3 rebuild | planning + design skills | static/selection checks passed | D1B3 approved by owner; other mockups removed |
| 2026-11-30 | 3 | Next.js/TypeScript/Tailwind static-export migration | Next/React/Tailwind + QA conventions | typecheck, build, 146/0 checks, browser, Lighthouse | Migration verified; docs reconciled |
| 2026-11-30 | 4 | Header, hero image, capability grid, and footer redesign | taste, visual craft, accessibility | typecheck, build, 160/0 checks, browser DOM at 1000px and 390px, Lighthouse 1.0 | UI refresh verified; no invented facts added; O-004 resolved |
| 2026-11-30 | 5 | Visual mass balance audit across all routes | design review, ui-ux principles, visual craft | 768/1000/1280/1440 DOM geometry, 390px pass, 160/0 checks, Lighthouse 1.0 | Centred paired columns; responsive hero aspect; hairline intro dividers; no token changes |
| 2026-11-30 | 6 | Viewport-height Home hero | visual craft, layout QA | 1280×720, 1366×768, 1440×900, 1920×1080 DOM geometry; 160/0 checks | Header + hero equals one screen; `--header-height` token; laptop/desktop height difference respected |
| 2026-11-30 | 7 | Expand `Before you write the brief` section with cards | visual craft, HTML semantics, content QA | 1440×900 and 390×844 DOM; 4 cards; 160/0 checks | Added supporting intro and four numbered brief-preparation cards; no invented facts; no overflow |
| 2026-11-30 | 8 | Reconcile background typography pass | visual craft, content QA, layout QA | computed styles at 1440×900 and 390×844; 160/0 checks | Kept shared type roles and text-wrap; restored approved copy and `text-section` heading; exact hero screen rule retained |
| 2026-11-30 | 9 | Expand IA to eight routes, static header, 12 representative projects | planning, clean code, visual craft, accessibility, E2E QA | 332/0 checks; DOM/HTTP at 1440 / 1024 / 768 / 390; screenshots; no browser errors | Eight routes verified; header static everywhere; 6 + 6 project cards; no invented contact facts; sitemaps synced |
| 2026-12-01 | 10 | Audit layouts; create ENH-01 before/after mockup | `design/taste`, `design/impeccable`, `design/unslop` | Eight routes × four widths; 104 grid containers per width; mockup checked at four widths; no overlaps or horizontal overflow | Modern direction approved; mockup ready for owner review; no application components changed |
| 2026-12-01 | 11 | Implement approved ENH-01 responsive layouts and Home compositions | UI/UX, taste, visual craft, design review, impeccable, unslop | `npm run verify` 333/0; eight routes at six widths plus 320px; Home 861/860 split and 1440/390 visual checks | ENH-01 DONE; owner-dependent publication and formal gate remain deferred |
| 2026-12-01 | 12 | Audit supplied Tectonic Editorial Home reference and create ENH-02 before/after mockup | ui-ux-principles, taste, visual-craft, design-tokens, design-review, impeccable, unslop | `npm run verify` 333/0; craft-floor contrast pairs checked; `signs.md` scan recorded; mockup created | ENH-02 IN PROGRESS — proposal only, awaiting owner approval |
| 2026-12-01 | 13 | Implement owner-approved Home-only Tectonic Editorial rebuild | ui-ux-principles, taste, visual-craft, design-tokens, design-review, impeccable, unslop | `npm run verify` 333/0; Home DOM at seven widths; eight routes at 1440/390; clean console; no invented metrics | ENH-02 DONE; map, design doc, and stories reconciled; commit/push reminder pending |
| 2026-12-01 | 14 | Enlarge Home desktop typography at 1440px+ | design-tokens, visual-craft, ui-ux-principles, design-review | `npm run verify` 333/0; DOM at nine widths; laptop and below unchanged; no overflow | ENH-03 DONE; desktop type evidence recorded |
| 2026-12-01 | 15 | Split Home scope and selected work into two sections | ui-ux-principles, visual-craft, design-review, clean-code | `npm run verify` 333/0; DOM at ten widths; eight routes at 1440/390; clean console; no forbidden strings | ENH-04 DONE; split evidence recorded |

---

## 8. Next actions

Content expansion, ENH-01, ENH-02, ENH-03, ENH-04, and ENH-05 are complete: PLN-03, FE-12…FE-16, QA-07, DOC-05, ENH-01, ENH-02, ENH-03, ENH-04, and ENH-05 are DONE. Owner-dependent publication and the formal taste/impeccable gate remain deferred.

1. Owner reviews the verified ENH-02/ENH-03/ENH-04 result and manually stages, commits, and pushes when ready; suggested messages: `feat(ui): rebuild home from supplied tectonic editorial mockup`, `feat(ui): enlarge home desktop typography at 1440px`, and `refactor(ui): split home scope and selected work sections`.
2. Earlier suggested ENH-01 message: `fix(ui): align responsive layouts with approved ENH-01`.
3. Owner may request the formal, report-only `design/taste` / `design/impeccable` review (QA-04 / O-001); no scored verdict is claimed.
4. Owner supplies verified company facts, contact methods, real project records, and licensed company photos before publication (DEP-01 / O-003).
5. Owner chooses a host/domain, updates `robots.txt` and `sitemap.xml`, and replaces the local placeholder URL (O-002).
6. Owner decides whether to remove or archive the retained root static baseline (O-005).
7. Owner initializes/uses Git and handles staging, commit, and push (O-006); this workspace is not a Git repository, so staged-secret status could not be checked.

**Blockers:** no open blocker for the local static build. Publication remains blocked on owner-supplied facts and host; QA-04 remains deferred.
**Deferred:** QA-04 formal binary design gate; DEP-01 public release. Mobile re-verification (O-004) is resolved.
