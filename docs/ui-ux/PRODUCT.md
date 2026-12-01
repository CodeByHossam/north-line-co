# docs/ui-ux/PRODUCT.md

## Product overview

**Product name:** Northline Build Co. (demonstration identity)
**Tagline:** Construction for the people who use the space.
**Page kind:** `service` — a trade business explaining what it does and how it works.
**Primary action:** Start a conversation about a project.
**Current state:** Static demonstration site built with Next.js App Router, TypeScript, and Tailwind CSS, exported to `out/`. No real contact details, client records, testimonials, credentials, or performance claims are supplied.

## Mission and vision

**Mission:** Show a construction company's work and working method in plain language, without inventing facts.

**Vision:** A small static site that could be handed to a real contractor as a truthful starting point: replace the demo copy and licensed stand-in photography with verified material.

## Target audience

**Primary persona — prospective client**
- Role: Facilities lead, property owner, project manager, or community organiser with a building to deliver.
- Goals: Understand what the company takes on, see representative work, and judge whether the working method is credible.
- Pain points: Vague service copy, glossy but empty portfolios, unclear scope, and no idea what happens after the first call.

**Secondary persona — internal reviewer**
- Role: Owner or marketing reviewer checking whether the site is safe to publish.
- Goals: Find every unverified claim and know exactly what must be replaced.
- Pain points: Hidden assumptions, fake testimonials, and invented metrics.

## Product goals

1. Explain the service and project types within the first screen.
2. Give a representative but clearly non-fabricated view of project work.
3. Make the working method legible enough to support a first conversation.

**Success metrics:** Not set. No analytics, conversion tracking, or invented KPIs are included in this project.

## Problem statement

A construction site needs to show capability without pretending to have facts it does not have. The design must make generic process language concrete and keep stand-in photography honest.

## Key features

1. Home page with hero, capability strip, services, selected work, process, and contact route.
2. Projects page with three representative scope records and an image-led moment.
3. About page with working principles, capability list, and an explicit pre-publication checklist.
4. Responsive, semantic App Router pages implemented as small typed components with local assets and no data layer.

## Competitive landscape

- **Generic contractor templates:** often rely on stock photos, fake awards, and unverifiable statistics.
- **Architecture-led portfolios:** visually strong but can hide construction logistics and handover detail.
- **Directory listings:** easy to find, weak at explaining how work is actually run.

## Unique value proposition

The site shows the work as scopes, constraints, and outcomes, and states plainly which material is illustrative. That is more useful than a polished but unverifiable claim.

## Technology constraints

- Next.js 16.4.6 App Router with `output: "export"`; TypeScript 5.9.3 strict; Tailwind CSS 3.4.19.
- Three prerendered routes: `/`, `/projects`, and `/about`.
- Local self-hosted fonts and images; no third-party runtime asset host.
- No backend, API, database, authentication, Redux, analytics, or contact form.
- Node is used for typecheck, build, static checking, and the local static server only.
- No secrets or required environment variables. `NEXT_PUBLIC_SITE_URL` is optional and public.
- Public deployment is deferred until the owner supplies verified facts, contact methods, host, and domain.

## Notes and assumptions

- Company name, copy, and project scopes are demonstration material created for this test.
- Photography and fonts are licensed stand-ins with local attribution files.
- Full-auto execution initially allowed the AI to select D1 without an intermediate approval turn. The owner later explicitly approved D1B3 — Orange + Deep Navy as the final visual reference and explicitly chose the Next.js + Tailwind migration. Earlier directions and the framework-free scope are historical only.
- No scored or formal design-gate verdict is claimed; QA-04 and O-001 remain deferred.
