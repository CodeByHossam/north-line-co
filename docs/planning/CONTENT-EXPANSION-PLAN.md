# Content expansion plan — Northline Build Co.

**Date:** 2026-11-30  
**Decision owner:** Site owner  
**Status:** Implemented and verified

## 1. Problem and objective

The existing three-route site is too thin for a construction company. It needs dedicated pages for the services, the delivery process, contact details, site controls, and common client questions. The owner also reported that the navigation appears to move on Home and chose a static header on every page.

Objective: expand the information architecture and copy without inventing company facts, introducing a backend, or changing the owner-approved D1B3 visual direction.

## 2. Scope

### Must have

- Add five static routes: `/services`, `/process`, `/contact`, `/safety`, `/faq`.
- Make the shared header static on every route; remove sticky positioning and reduce anchor scroll offset.
- Update primary navigation and footer so every new page is reachable.
- Use the owner-supplied company details already provided: legal name, address, website text, service area, registration number, business hours, and approved description.
- Keep phone and email absent; Contact must state that verified contact details were not supplied.
- Preserve Next.js App Router + TypeScript + Tailwind static export, D1B3 tokens, local assets, and `prefetch={false}` on every internal link.
- Update the living plan, site structure, sitemap, static checker, and verification evidence.

### Should have

- Reuse shared content data and components so repeated scope and process copy stays consistent.
- Add per-page metadata, canonical paths, Open Graph/Twitter tags, one `h1`, and semantic landmarks.
- Verify desktop and mobile rendering on every new route.

### Out of scope

- Backend, API, auth, database, forms, analytics, contact form submission, and public deployment.
- Invented phone number, email address, client names, credentials, statistics, case studies, or company photography.
- Changing `robots.txt`, `sitemap.xml`, canonical URLs, or Open Graph URLs from the local placeholder to `northlinebuild.my` until the owner explicitly confirms the publishing domain.
- Git operations of any kind.

## 3. Assumptions

- `northlinebuild.my` may be displayed as owner-supplied website text, but not yet used as the canonical or sitemap domain.
- The existing representative project entries remain labelled as representative scopes; no real client history is implied.
- Licensed Wikimedia photographs remain stand-ins and keep their existing credits.
- The approved short description is used verbatim where company context is needed.

## 4. Information architecture

| Route | Purpose | Primary user action | Main sections |
|---|---|---|---|
| `/` | Introduce the company and route to the work | See the work | Hero, scope, work, process, brief prep, CTA |
| `/services` | Explain the construction scope in detail | Understand whether the scope fits | Scope cards, written scope, service area, related pages |
| `/projects` | Show representative project types | Review the kind of work | Project records, photo band, record fields |
| `/process` | Explain delivery stages and outputs | Know what happens after an enquiry | Four stages, stage outputs, decision gates |
| `/safety` | Explain site-control approach without claiming certifications | Understand how site work is managed | Site controls, pre-start checks, records |
| `/about` | Explain approach and disclose demonstration status | Verify who the company is | Story, rules, capabilities, company details |
| `/contact` | Provide verified company details and honest contact gaps | Find a legitimate way to make contact | Company details, brief checklist, contact status |
| `/faq` | Answer common early questions | Self-serve before contact | Nine disclosures, related links |

Primary header: Home · Services · Projects · Process · About · Contact.  
Footer: all public routes grouped under Explore, Company, and Site notes, plus company details and image credits.

## 5. Rendering and technical approach

- Continue with a statically exported multi-page React site: each route prerenders to its own HTML file. This suits content-led SEO pages and needs no client-side data layer.
- Keep the existing `PageShell`, `SiteHeader`, `SiteFooter`, `ActionLink`, `SectionHeading`, `PageIntro`, `FactList`, `PlainServiceList`, `NumberedServiceList`, and `CtaBand` components.
- Add small shared content and components only where they remove duplication: `lib/content.ts`, `components/CompanyDetails.tsx`, and `components/FaqList.tsx`.
- No new runtime dependency, state library, analytics, or form.

## 6. Content principles

- Say what is included, what is excluded, and who decides.
- Use plain short sentences; no stock superlatives or invented proofs.
- Buttons name an action and object: `See the work`, `Read the process`, `Start a conversation`.
- Every factual company line must come from the owner-supplied detail set or be clearly marked as demonstration/representative.
- Contact status stays honest: phone and email were not supplied.

## 7. Implementation phases

1. **Plan and records.** This document; `PROJECT_PLAN.md`, `SITE_STRUCTURE.md`, `PROJECT_MAP.md`.
2. **Shared foundation.** Company detail constants, shared content arrays, static header, navigation, footer, sitemap, checker route list.
3. **New routes.** Services, Process, Contact, Safety, FAQ.
4. **Existing route enrichment.** Home, Projects, About updated to use shared data and link to new pages.
5. **Verification.** `npm run verify`, rendered DOM at desktop and mobile, internal link crawl, no horizontal overflow, metadata and `prefetch={false}` checks.

## 8. Acceptance criteria

- Eight public routes (`/`, `/services`, `/projects`, `/process`, `/safety`, `/about`, `/contact`, `/faq`) exist in `out/` and load directly.
- Every route has one `h1`, unique title/description, canonical link, Open Graph/Twitter tags, `main#main`, skip link, labelled navigation, and `aria-current` where relevant.
- All internal links use `prefetch={false}` and resolve to built files or valid hashes.
- Header computed `position` is `static` on Home, Services, Projects, Process, Safety, About, Contact, and FAQ.
- No phone number or email address appears anywhere unless the owner supplies one.
- No horizontal overflow at 1440 × 900, 1024 × 768, or 390 × 844.
- `npm run verify` passes with an updated static-check count.
- No public deployment, domain change, or Git operation is performed.

## 9. Risks and unresolved items

- The site remains a demonstration until real contact methods, project records, credentials, and licensed company photography are supplied.
- Canonical and sitemap URLs remain local placeholders until publishing is authorised.
- A static header removes persistent navigation during long scrolls; this is the owner’s explicit choice.

## 10. Implementation outcome

- Eight routes are prerendered and load directly: `/`, `/services`, `/projects`, `/process`, `/safety`, `/about`, `/contact`, `/faq`.
- Home shows three selected representative project cards plus a **See all 12 projects** button. The Projects page shows six representative entries in Malaysia and six in Taiwan.
- Every entry is labelled `Representative scope NN · Country · Details pending`; no client names, dates, values, or outcomes were invented.
- The shared header computed `position` is `static` on all routes; after a scroll, its top equals negative scroll position, so it scrolls away with the page. The six-item primary nav includes Contact once per responsive nav.
- `npm run verify`: typecheck clean, build clean, **332 passed / 0 failed**. Evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-VERIFY.txt`.
- Rendered HTTP `200` on all eight routes; no horizontal overflow at 1440 × 900, 1024 × 768, 768 × 1000, or 390 × 844; no browser or network errors. Evidence: `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json`.
- Screenshots captured at 1440 × 900 and 390 × 844 for all eight routes under `docs/reviews/screenshots/NEXT-expansion-*.png`; screenshots were not used as a human visual-approval gate.
- Root `sitemap.xml` and `public/sitemap.xml` are identical, list all eight routes, and remain on the local placeholder domain. The checker enforces that equality.
- Lighthouse was not re-run after this expansion; the earlier 1.0 A11y/BP/SEO results apply only to the original three routes.
