# FILE_MAP.md — Canonical Factory / Production File Map

This is the exact path contract for the generated project. It was updated on 2026-11-30 after the Next.js App Router + TypeScript + Tailwind migration and the expansion to eight static routes.

---

## Factory boundary

`static-web-ai-base/` is a disposable factory: prompts, protocols, skills, templates, tools, and examples. `setup.ps1` copied it into this target. Project memory is never written inside it. The owner may delete it when finished.

`.static-web-ai-base-backup-20261130-132231/` is a retained upgrade backup. It is not project source.

Everything produced for the project lives at the root under `ai-base/`, `docs/`, `app/`, `components/`, `lib/`, `public/`, `tools/`, and root config files.

---

## Canonical layout

```text
Northline-Build-Co/
├── static-web-ai-base/          # DISPOSABLE FACTORY
│   ├── protocols/               # MASTER_AI_PROTOCOL.md, AGENTS.md, SKILL_ROUTER.md, ...
│   ├── skills/                  # routed skill library only
│   ├── templates/               # source templates; read-only
│   ├── prompts/                 # PROMPTS.html, ENHANCEMENT.html, ...
│   ├── tools/                   # setup.ps1, check-rules.ps1, selftest.ps1, upgrade.ps1
│   ├── examples/
│   └── README.md
├── .static-web-ai-base-backup-20261130-132231/
│                                # retained factory upgrade backup; not project source
├── ai-base/                     # PRODUCTION MEMORY — kept
│   ├── FILE_MAP.md              # this file
│   ├── PROJECT_MAP.md           # actual technical state; exactly one
│   ├── PROJECT_PLAN.md          # work board; exactly one
│   ├── SESSION_END_STATE.md     # last-session recap / new-agent orientation
│   ├── USER_DEFAULTS.md         # owner preferences
│   └── user_defualt_assets/     # owner default assets, if supplied
├── docs/                        # GENERATED DOCUMENTATION — kept
│   ├── INDEX.md                 # generated artifact index
│   ├── README.md                # docs-layer guide
│   ├── USER_STORIES.md          # single source of user needs and AC
│   ├── IMAGE-CREDITS.md
│   ├── planning/
│   │   ├── PROTOCOL-ACK.md
│   │   ├── STAGE-01-analysis.md
│   │   ├── STAGE-02-app-structure.md
│   │   ├── STAGE-03-design-gate.md
│   │   ├── STAGE-04-implementation.md
│   │   └── CONTENT-EXPANSION-PLAN.md
│   ├── ui-ux/
│   │   ├── PRODUCT.md
│   │   ├── design.md            # single design + D1B3 token contract
│   │   ├── SITE_STRUCTURE.md
│   │   ├── UX_FLOWS.md
│   │   ├── directions/
│   │   │   ├── D1.md            # historical direction record
│   │   │   ├── D2.md            # historical direction record
│   │   │   └── D3.md            # historical direction record
│   │   └── mockups/
│   │       ├── home-D1B3-construction-orange-deep-navy.html  # only retained reference
│   │       └── assets/          # local mockup images
│   └── reviews/
│       ├── TOOLKIT-CHECK-OUTPUT.txt
│       ├── TOOLKIT-SELFTEST-OUTPUT.txt
│       ├── SETUP-OUTPUT.txt
│       ├── FINAL-TOOLKIT-CHECK-OUTPUT.txt
│       ├── PLANNING-RERUN-STATIC-CHECK.txt
│       ├── PLANNING-RERUN-TOOLKIT-CHECK.txt
│       ├── PLANNING-RERUN-SELFTEST.txt
│       ├── FACTORY-UPGRADE-OUTPUT.txt
│       ├── UI-CRAFT-RECHECK.md
│       ├── PROMPT-TEST-RESULTS.md
│       ├── BROWSER-VERIFICATION.md          # baseline static build
│       ├── browser-checks.json              # baseline static build
│       ├── STATIC-CHECK-OUTPUT.txt          # baseline static build
│       ├── NEXT-MIGRATION-VERIFY.txt        # Next typecheck/build/check
│       ├── NEXT-BROWSER-VERIFICATION.md     # rendered Next export
│       ├── NEXT-CONTENT-EXPANSION-VERIFY.txt # eight-route typecheck/build/check
│       ├── NEXT-CONTENT-EXPANSION-CHECK.json # eight-route DOM/HTTP evidence
│       ├── NEXT-LIGHTHOUSE-home.json
│       ├── NEXT-LIGHTHOUSE-projects.json
│       ├── NEXT-LIGHTHOUSE-about.json
│       └── screenshots/
│           ├── home-desktop-viewport.png    # baseline
│           ├── home-desktop-full.png        # baseline
│           ├── home-mobile-390.png          # baseline
│           ├── home-mobile-full.png         # baseline
│           ├── lighthouse-home.json / .html # baseline
│           ├── lighthouse-projects.json / .html
│           ├── lighthouse-about.json / .html
│           ├── NEXT-home.png                # migrated export
│           ├── NEXT-projects.png
│           ├── NEXT-about.png
│           └── NEXT-expansion-*.png          # eight routes × 1440/390 expansion pass
├── app/                         # NEXT.JS APP ROUTER SOURCE
│   ├── layout.tsx               # metadata, viewport, root HTML shell
│   ├── globals.css              # Tailwind layers, font faces, base rules
│   ├── page.tsx                 # /
│   ├── services/
│   │   └── page.tsx             # /services
│   ├── projects/
│   │   └── page.tsx             # /projects
│   ├── process/
│   │   └── page.tsx             # /process
│   ├── safety/
│   │   └── page.tsx             # /safety
│   ├── about/
│   │   └── page.tsx             # /about
│   ├── contact/
│   │   └── page.tsx             # /contact
│   └── faq/
│       └── page.tsx             # /faq
├── components/                  # typed presentational components
│   ├── ActionLink.tsx
│   ├── Brand.tsx
│   ├── CompanyDetails.tsx
│   ├── FaqList.tsx
│   ├── CapabilityGrid.tsx
│   ├── CtaBand.tsx
│   ├── FactList.tsx
│   ├── NumberedServiceList.tsx
│   ├── PageIntro.tsx
│   ├── PageShell.tsx
│   ├── PlainServiceList.tsx
│   ├── ProcessList.tsx
│   ├── ProjectCard.tsx
│   ├── ProjectDetail.tsx
│   ├── ResponsiveImage.tsx
│   ├── SectionHeading.tsx
│   ├── SiteFooter.tsx
│   ├── SiteHeader.tsx
│   └── StatementBand.tsx
├── lib/                         # small typed helpers/config and shared content
│   ├── content.ts               # owner facts, copy arrays, routes, 12 project entries
│   ├── cx.ts
│   └── site.ts
├── public/                      # static assets copied into out/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── docs/IMAGE-CREDITS.md
│   ├── fonts/                   # WOFF2 + OFL texts
│   └── img/                     # five local stand-in photographs (including hero-crane-sunset.jpg)
├── tools/
│   ├── serve.mjs                # serves out/ on 127.0.0.1:4173
│   └── check-static.mjs         # static-export + source invariant checker
├── out/                         # GENERATED static export; ignored; npm run build
├── .next/                       # GENERATED Next cache; ignored
├── node_modules/                # GENERATED dependencies; ignored
├── index.html                   # RETAINED baseline home page; not build input
├── projects.html                # RETAINED baseline projects page; not build input
├── about.html                   # RETAINED baseline about page; not build input
├── assets/                      # RETAINED baseline CSS/fonts/images; source for public/
├── next.config.mjs              # output: "export"
├── tsconfig.json
├── next-env.d.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── package.json
├── package-lock.json
├── .env.example
├── .gitignore
├── robots.txt                   # source for public/robots.txt
└── sitemap.xml                  # source for public/sitemap.xml
```

No `src/` folder exists. No D4 file exists because the owner did not supply a ready design. Only the D1B3 mockup remains under `docs/ui-ux/mockups/`.

---

## Layer responsibilities

| Path | Holds | Agent writes |
|---|---|---|
| `static-web-ai-base/` | Factory rules, skills, templates, prompts, tools, examples | No — read-only inputs |
| `ai-base/` | FILE_MAP, PROJECT_MAP, PROJECT_PLAN, SESSION_END_STATE, USER_DEFAULTS | Yes — only these files; FILE_MAP only for layout changes |
| `docs/` | Generated project docs and review evidence | Yes — every generated project document goes here |
| `app/`, `components/`, `lib/` | Next.js source and reusable typed UI | Yes, as directed by the plan |
| `public/`, `tools/`, root config | Static assets, local build/serve/check tooling | Yes, as directed by the plan |
| `out/`, `.next/`, `node_modules/` | Generated artifacts | No — regenerate with npm commands |

---

## Rules

1. Factory boundary: never place project memory or generated docs inside `static-web-ai-base/`.
2. One map, one plan, one stories file: `ai-base/PROJECT_MAP.md`, `ai-base/PROJECT_PLAN.md`, `docs/USER_STORIES.md`. Never recreate or relocate them.
3. Read `static-web-ai-base/protocols/SKILL_ROUTER.md` first; load only routed skills for the current activity. A new agent should also read `ai-base/SESSION_END_STATE.md` before touching code.
4. Use exact paths from this map in prompt inputs/outputs and in `docs/INDEX.md`.
5. Update `docs/INDEX.md` whenever a generated doc is created, moved, approved, or superseded.
6. `docs/ui-ux/design.md` is the single design file; do not create a second design-system file.
7. D1B3 is the owner-approved visual reference. Do not reintroduce removed mockups.
8. Root HTML/CSS files and `assets/` are a retained baseline. Do not delete or archive them without owner authorization.
9. `robots.txt` and `sitemap.xml` use a local placeholder URL and must be changed before public deployment.
10. All internal links use `prefetch={false}`; do not remove it while using a plain static host.
