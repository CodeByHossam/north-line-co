# STAGE-02-app-structure.md — App Shape and Routing

**Prompts:** `1.5 — App Shape & Routing`, `1.6 — SPA vs MPA`, `1.7 — Approve Stage 2`, `1.8 — Route & Component Plan Review`  
**Date:** 2026-11-30  
**Status:** SUPERSEDED — baseline architecture record; current architecture is in `ai-base/PROJECT_MAP.md`

## Decision: static multi-page export

A static multi-page site was selected over a SPA. That delivery shape was retained after the owner chose Next.js: App Router prerenders three routes into `out/`, with no client-side router, API, or data layer. The original hand-written HTML files remain at the root as a comparison baseline but are not the build input.

Reason: three small, content-led pages get direct URLs, per-page metadata, and crawlability. The owner's later Next.js + Tailwind decision changed the implementation stack, not the page inventory or the static export requirement.

## Route inventory

| Route | Source | Export | Purpose | Story |
|---|---|---|---|---|
| `/` | `app/page.tsx` | `out/index.html` | Hero, capabilities, services, selected work, process, about teaser, CTA | US-01, US-02, US-03 |
| `/projects` | `app/projects/page.tsx` | `out/projects.html` | Three representative project records, photo band, record fields, CTA | US-02 |
| `/about` | `app/about/page.tsx` | `out/about.html` | Approach, four rules, capabilities, contact pre-publication checklist | US-03, US-04 |

Navigation is repeated in a labelled desktop `<nav>` and a native `<details>` mobile disclosure with the same three links. The footer adds a link to `docs/IMAGE-CREDITS.md`. All internal links use `prefetch={false}` so a plain static host does not request RSC payloads that are not present in `out/`.

## File and asset layout

```text
Northline-Build-Co/
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   ├── page.tsx
│   ├── projects/page.tsx
│   └── about/page.tsx
├── components/
├── lib/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── docs/IMAGE-CREDITS.md
│   ├── fonts/
│   └── img/
├── tools/
│   ├── serve.mjs
│   └── check-static.mjs
├── out/                       # generated static export
├── ai-base/                   # canonical live memory
├── docs/                      # generated documentation and review evidence
├── index.html, projects.html, about.html, assets/  # retained baseline; not build input
├── next.config.mjs, tsconfig.json, postcss.config.mjs, tailwind.config.ts
├── package.json, .env.example
└── static-web-ai-base/        # disposable factory copied by setup.ps1
```

## Data and state

- No application state, API, database, auth, or server-side runtime.
- Next.js emits small framework client chunks, but the pages have no data fetching or interactive UI state.
- No required environment variables; `.env.example` documents an optional public `NEXT_PUBLIC_SITE_URL`.
- The mobile menu uses native `<details>`/`<summary>`.
- Node is used only for typecheck, build, static checking, and local serving.

## Prompt deviations recorded

- Prompt `1.8` originally used component language intended for React projects and was interpreted as a page/template inventory. After the owner's migration decision, it also maps to the typed components under `components/`.
- React, TypeScript, and Tailwind were originally excluded by the brief; that scope was explicitly superseded by the later owner decision.
- RTK Query, Axios, MERN state, backend, and database skills remain non-applicable.
- Sitemap and robots use `http://127.0.0.1:4173/` as a local placeholder. They must be changed to the real domain before publication.

## Reconciliation record

An earlier refresh described three root-level HTML pages, one local stylesheet, and no framework. That was accurate before the migration and is preserved here as history. The current tree is the Next.js App Router source described above; `docs/reviews/NEXT-MIGRATION-VERIFY.txt` records the verified static export.

`engineering/web-project-planning` was reapplied to verify the SPA/static-export decision and page inventory. Frontend React/Tailwind conventions were applied during the migration, while backend and data-layer skills remained out of scope.

## Gate record

Prompt `1.7` says to wait for commit/push confirmation before Stage 3. Under full-auto, the AI proceeded without that confirmation. No owner approval is claimed for the original Stage 2 decision; the later Next.js/Tailwind migration was explicitly approved by the owner. No commit or push was performed.

## Evidence

- `docs/ui-ux/SITE_STRUCTURE.md`
- `docs/ui-ux/UX_FLOWS.md`
- `ai-base/FILE_MAP.md`
- `ai-base/PROJECT_MAP.md` → `[ARCHITECTURE]`
- `docs/reviews/NEXT-MIGRATION-VERIFY.txt`
- `docs/reviews/NEXT-BROWSER-VERIFICATION.md`
