# docs/ui-ux/SITE_STRUCTURE.md

## Site type

Static-export multi-page site. Next.js App Router prerenders eight public routes into real HTML files in `out/`, so each page has its own title, description, and metadata without a backend or client-side data layer. The hand-written HTML files at the project root are a retained baseline, not the build input.

## Page map

### `app/page.tsx` — `/` (Home)

1. Hero: category statement, two actions, licensed crane photograph. Header + hero equals one screen at `lg` and above.
2. What the work covers: four scope cards with a route to Services.
3. Work we take on: three scope rows from shared content.
4. Selected work: three representative entries with a **See all 12 projects** button.
5. Statement band: clear scope, visible progress, no theatre.
6. How a build runs: four stages with a route to Process.
7. About teaser: licensed labour photograph and company approach.
8. Brief preparation: four cards and a route to Process.
9. CTA: route to the Contact page.

### `app/services/page.tsx` — `/services` (Services)

1. Page intro using the approved company description.
2. Four connected streams and cross-links.
3. Three work stages in a numbered list.
4. Scope-definition fields.
5. Service area and the 12-entry published project set.
6. CTA to Contact.

### `app/projects/page.tsx` — `/projects` (Projects)

1. Page intro: 12 representative entries, six in Malaysia and six in Taiwan.
2. Representative-by-design notice.
3. Malaysia group: six cards.
4. Taiwan group: six cards.
5. Photo/statement band and record fields.
6. CTA to Contact.

### `app/process/page.tsx` — `/process` (Process)

1. Page intro: Look, Plan, Build, Hand over.
2. Four stages and cross-links.
3. Statement band.
4. Stage outputs and decision gates.
5. CTA to Contact.

### `app/safety/page.tsx` — `/safety` (Safety & Quality)

1. Page intro: approach, not certification claim.
2. Statement band.
3. Site controls, pre-start checks, and records.
4. CTA to Process.

### `app/about/page.tsx` — `/about` (About)

1. Page intro with the approved company description and disclosure.
2. Close to the work: image and narrative.
3. Four working rules and capability list.
4. Full owner-supplied company details.
5. Contact summary and pre-publication checklist.

### `app/contact/page.tsx` — `/contact` (Contact)

1. Page intro and registered-address summary.
2. Full owner-supplied company details.
3. Honest contact-status section: no phone and no email supplied.
4. Brief-preparation cards and routes to FAQ and Services.

### `app/faq/page.tsx` — `/faq` (FAQ)

1. Page intro.
2. Nine native `<details>` questions.
3. Four next-step links.
4. CTA to Contact.

## Navigation structure

### Desktop

Primary: Home · Services · Projects · Process · About · Contact. The shared header is **static** on every route: it scrolls away with the page. Contact appears once in each responsive nav. Current page uses `aria-current="page"` in the header or footer. Every internal `next/link` uses `prefetch={false}` because a plain static export does not contain Next's RSC prefetch payloads.

### Mobile

Native `<details>` labelled `Menu`, expanding to the same six primary links including Contact. No application JavaScript is needed for the disclosure.

### Footer

Explore: Home · Services · Projects · Process.  
Company: Safety & Quality · About · Contact · FAQ.  
Site notes: Contact status · Image credits. The footer also marks the current route with `aria-current="page"`.

## URL and asset layout

```text
app/
  layout.tsx
  globals.css
  page.tsx
  services/page.tsx
  projects/page.tsx
  process/page.tsx
  safety/page.tsx
  about/page.tsx
  contact/page.tsx
  faq/page.tsx
components/
  SiteHeader.tsx, SiteFooter.tsx, PageShell.tsx, ActionLink.tsx,
  CompanyDetails.tsx, FaqList.tsx, ResponsiveImage.tsx, SectionHeading.tsx,
  CapabilityGrid.tsx, CtaBand.tsx, StatementBand.tsx, PageIntro.tsx,
  NumberedServiceList.tsx, PlainServiceList.tsx, ProcessList.tsx,
  ProjectCard.tsx, ProjectDetail.tsx, FactList.tsx
lib/
  site.ts, content.ts, cx.ts
public/
  favicon.svg
  robots.txt
  sitemap.xml
  docs/IMAGE-CREDITS.md
  fonts/*.woff2 + OFL texts
  img/*.jpg
tools/
  serve.mjs
  check-static.mjs
out/               # generated static export
  index.html, services.html, projects.html, process.html, safety.html,
  about.html, contact.html, faq.html, 404.html, _next/, public assets
```

`robots.txt` and `sitemap.xml` still use `http://127.0.0.1:4173/` and now list all eight public routes. They must be updated before public deployment.

## Notes and decisions

- The 12 project entries are representative scope studies across Malaysia and Taiwan, not verified client histories. No client names, dates, values, or outcomes are invented.
- No phone number or email address is published; those values were not supplied.
- The original hand-written HTML/CSS baseline is retained for comparison only and is not served by `npm run serve`.
- Next.js emits small framework client chunks, but the site has no application state, API calls, auth, or data fetching.
