# docs/USER_STORIES.md — User Needs & Acceptance Criteria

This is the single source of user needs for the Northline Build Co. demonstration site. It works with `ai-base/PROJECT_PLAN.md` (tasks and evidence) and `ai-base/PROJECT_MAP.md` (actual technical state).

**Project:** Northline Build Co. demonstration static export built with Next.js App Router, TypeScript, and Tailwind CSS  
**Owner authorization:** full-auto execution. Stage STOP gates were waived by that instruction; no individual owner approvals are claimed except the explicit D1B3 design acceptance and Next.js/Tailwind migration decision.  
**Last updated:** 2026-12-01 — ENH-01 responsive layout, ENH-02 Home-only Tectonic Editorial rebuild, ENH-03 desktop typography, and ENH-04 scope/work split verified; stable IDs preserved

## Personas

- **Prospective client** — facilities lead, property owner, project manager, or community organiser deciding whether a construction partner understands the work.
- **Site reviewer / owner** — person checking whether the site is truthful and safe to publish.
- **Mobile visitor** — person opening the site on a phone, often from a site or meeting.

## Story index

| ID | Title | Role | Priority | Status | Plan tasks |
|---|---|---|---|---|---|
| US-01 | Understand the service offer | Prospective client | High | DONE | FE-02, FE-05, FE-08, FE-09, ENH-01, ENH-02, ENH-03, ENH-04 |
| US-02 | Browse representative project work | Prospective client | High | DONE | FE-03, FE-09, ENH-01, ENH-02, ENH-04 |
| US-03 | Understand how a build is run | Prospective client | High | DONE | FE-02, FE-04, FE-09, ENH-01, ENH-02 |
| US-04 | Identify what must be replaced before publication | Site reviewer / owner | High | DONE | FE-04, FE-10, DOC-01 |
| US-05 | Navigate the site on a phone | Mobile visitor | High | DONE — baseline, expansion, ENH-01, ENH-02, ENH-03, and ENH-04 verified | FE-01, FE-06, FE-09, FE-12, QA-07, ENH-01, ENH-02, ENH-03, ENH-04 |
| US-06 | Locate asset licensing information | Site reviewer / owner | Medium | DONE | DOC-01, FE-07, FE-10 |

---

## US-01 — Understand the service offer

- **Role:** Prospective client
- **Story:** As a prospective client, I want to see what construction work is taken on, so that I can judge relevance within the first screen.
- **Acceptance criteria:**
  - [x] Home hero states the service and audience in plain language.
  - [x] Home presents four scope areas as direct service rows with a route to the full Services page.
  - [x] Three service blocks explain scope without inventing credentials or metrics.
  - [x] Home pairs the service rows with selected work at 861px and wider, then stacks them below that breakpoint.
  - [x] The approved ENH-02 Home ledger keeps the four scope rows and route links while using Tectonic tokens only on `/`.
  - [x] ENH-04 gives scope its own full-width `#services` section while preserving the four rows, `All services` link, and all route behavior.
  - [x] The route renders at all verified viewports without horizontal overflow.
- **Priority:** High
- **Dependencies:** Owner-approved D1B3 reference; local fonts and images.
- **Status:** DONE
- **Plan tasks:** FE-02, FE-05, FE-08, FE-09, ENH-01, ENH-02, ENH-03, ENH-04
- **Evidence:** `app/page.tsx`; `components/PlainServiceList.tsx`; `docs/reviews/NEXT-BROWSER-VERIFICATION.md`; `ai-base/PROJECT_PLAN.md` ENH-01, ENH-02, ENH-03, and ENH-04 verification; `docs/reviews/ENH-02-HOME-DOM.json`; `docs/reviews/ENH-03-DESKTOP-TYPE.json`; `docs/reviews/ENH-04-HOME-SPLIT.json`.
- **Skills / guidance:** `design/ui-ux-principles`, `design/visual-craft`, `engineering/clean-code`.

## US-02 — Browse representative project work

- **Role:** Prospective client
- **Story:** As a prospective client, I want to see the kinds of projects delivered, so that I can evaluate capability without being shown invented client records.
- **Acceptance criteria:**
  - [x] Home shows selected-work photography and three representative scope rows with a route to the full Projects page.
  - [x] ENH-02 Home presents a truthful register snapshot: two stand-in photo tiles, three representative rows, and 12-entry copy with no invented counts or statuses.
  - [x] ENH-04 moves that snapshot into its own full-width `#work` section with its own heading and intro while preserving the photo pair, three rows, and Projects link.
  - [x] Projects page contains three records written as scope, constraint, and outcome.
  - [x] Every project entry is labelled as a representative scope, not a verified client history.
  - [x] All project images have descriptive alt text and local source files.
- **Priority:** High
- **Dependencies:** US-04 truth rule; licensed stand-in photography.
- **Status:** DONE
- **Plan tasks:** FE-03, FE-09, ENH-01, ENH-02, ENH-04
- **Evidence:** `app/page.tsx`; `components/SelectedWork.tsx`; `app/projects/page.tsx`; `components/ProjectCard.tsx`; `components/ProjectDetail.tsx`; `docs/IMAGE-CREDITS.md`; ENH-01, ENH-02, and ENH-04 verification in `ai-base/PROJECT_PLAN.md`; `docs/reviews/ENH-02-HOME-DOM.json`; `docs/reviews/ENH-04-HOME-SPLIT.json`.
- **Skills / guidance:** `design/taste`, `design/visual-craft`, `sales/sales-content-hooks` (plain, non-fabricated value language).

## US-03 — Understand how a build is run

- **Role:** Prospective client
- **Story:** As a prospective client, I want a clear account of the working method, so that I know what happens after the first conversation.
- **Acceptance criteria:**
  - [x] Home pairs its statement with four ordered process stages and retains a link to the full Process page.
  - [x] ENH-02 keeps all four stages visible as slate cards, with no new motion, fake weekly status, or invented schedule claims.
  - [x] About page states four working rules and three capability areas.
  - [x] CTAs route to a contact section without inventing contact details.
  - [x] No testimonials, awards, years in business, guarantees, prices, or client names are present.
- **Priority:** High
- **Dependencies:** US-04 truth rule.
- **Status:** DONE
- **Plan tasks:** FE-02, FE-04, FE-09, ENH-01, ENH-02
- **Evidence:** `app/page.tsx`; `app/about/page.tsx`; `components/ProcessList.tsx`; `tools/check-static.mjs`; ENH-01 and ENH-02 browser verification in `ai-base/PROJECT_PLAN.md`; `docs/reviews/ENH-02-HOME-DOM.json`.
- **Skills / guidance:** `design/design-director`, `engineering/web-project-planning`, `engineering/clean-code`.

## US-04 — Identify what must be replaced before publication

- **Role:** Site reviewer / owner
- **Story:** As an owner reviewing the site, I want every illustrative item clearly marked, so that unverified material is not published as fact.
- **Acceptance criteria:**
  - [x] Footer on every page discloses demonstration content.
  - [x] About contact section lists four pre-publication replacement items.
  - [x] Company details, contact methods, and project records are not fabricated.
  - [x] The Contact page discloses that no phone or email was supplied; no form exists.
  - [x] Project entries are labelled representative with details pending.
- **Priority:** High
- **Dependencies:** None.
- **Status:** DONE
- **Plan tasks:** FE-04, FE-10, FE-14, FE-16, DOC-01
- **Evidence:** `components/SiteFooter.tsx`; `app/about/page.tsx`; `app/contact/page.tsx`; `app/projects/page.tsx`; `public/docs/IMAGE-CREDITS.md`; `tools/check-static.mjs`.
- **Skills / guidance:** `architecture/web-security` (no misleading data channel), `engineering/clean-code`, `design/ui-ux-principles`.

## US-05 — Navigate the site on a phone

- **Role:** Mobile visitor
- **Story:** As a mobile visitor, I want a simple menu and readable layout, so that I can reach all eight pages without zooming.
- **Acceptance criteria:**
  - [x] Primary links reduce to a native `<details>` menu at narrow widths; the menu itself needs no application JavaScript.
  - [x] Desktop nav is hidden and mobile menu is displayed at narrow widths.
  - [x] Opening the menu reveals Home, Services, Projects, Process, About, and Contact links.
  - [x] No horizontal overflow was verified at 390px on the expanded eight-route build.
  - [x] All eight routes have no horizontal overflow at 320px; Home layouts were checked at 1440/1024/861/860/768/390/320px, with paired layouts above 860px and stacked layouts at 860px and below.
- **Priority:** High
- **Dependencies:** FE-05 responsive baseline; FE-09 migrated shell; FE-12 shared header.
- **Status:** DONE — baseline, expanded routes, ENH-01, ENH-02, ENH-03, and ENH-04 verified; O-004 resolved.
- **Plan tasks:** FE-01, FE-06, FE-09, FE-12, QA-07, ENH-01, ENH-02, ENH-03, ENH-04
- **Evidence:** historical `docs/reviews/BROWSER-VERIFICATION.md`; expanded DOM evidence in `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`; screenshots `docs/reviews/screenshots/NEXT-expansion-*-mobile-390.png`; ENH-01, ENH-02, ENH-03, and ENH-04 checks in `ai-base/PROJECT_PLAN.md`; `docs/reviews/ENH-02-HOME-DOM.json`; `docs/reviews/ENH-03-DESKTOP-TYPE.json`; `docs/reviews/ENH-04-HOME-SPLIT.json`.
- **Skills / guidance:** `design/accessibility-wcag`, `design/ui-ux-principles`, `design/visual-craft`.

## US-06 — Locate asset licensing information

- **Role:** Site reviewer / owner
- **Story:** As an owner, I want one place to check image and font licences, so that the site can be published without attribution surprises.
- **Acceptance criteria:**
  - [x] All photographs are listed with source, creator, and licence.
  - [x] Both self-hosted font families are listed with OFL licence files.
  - [x] Footer links to the credits file from every page.
  - [x] No runtime request is made to a third-party font host.
- **Priority:** Medium
- **Dependencies:** Local asset downloads.
- **Status:** DONE
- **Plan tasks:** DOC-01, FE-07, FE-10
- **Evidence:** `docs/IMAGE-CREDITS.md`; `public/docs/IMAGE-CREDITS.md`; `public/fonts/OFL-barlow-condensed.txt`; `public/fonts/OFL-source-sans-3.txt`; `tools/check-static.mjs`; browser console errors: none.
- **Skills / guidance:** `workflow/env-and-secrets` (no external runtime credentials), `engineering/clean-code`.

## Refresh record

The six stories were preserved after the Next.js migration. No story was deleted and no stable ID changed. ENH-01's approved Home compositions, ENH-02's Home-only Tectonic Editorial rebuild, ENH-03's desktop-only type scale, and ENH-04's separate scope/work sections are now reflected in US-01, US-02, US-03, and US-05. The latest browser pass checked Home at 320/390/768/860/861/1024/1280/1439/1440/1920px, all eight routes at 1440 and 390px, and typography at nine widths including 1280/1439/1440/1920px; O-004 remains resolved.

The migration did not add a new user need because the owner requested a technology change, not a feature change. `engineering/web-project-planning` and `design/ux-research` were reapplied to keep needs, scope, and tasks linked. D1B3 is owner-approved; earlier design-direction selections remain historical.

## Deferred owner-dependent work

- **DEP-01 — Publish with verified company facts.** Deferred: no real contact details, project records, credentials, or licensed company photography were supplied. The site intentionally remains a demonstration build. Detail is recorded in `app/about/page.tsx` and `docs/reviews/PROMPT-TEST-RESULTS.md`.
