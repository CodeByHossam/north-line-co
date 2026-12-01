# docs/INDEX.md — Generated Documentation Index

Link index for generated documentation under `docs/`. It is not a document body store.

Status values: `Expected — not created` · `Draft` · `In review` · `Approved` · `Superseded` · `Skipped`. In this project, **In review** means AI-verified and complete but **not owner-approved**. Full-auto waived pauses; it did not grant approvals. The D1B3 visual reference, Next.js/Tailwind migration decision, and ENH-01 direction/mockup carry explicit owner approval.

---

## User needs

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| User stories + acceptance criteria | `docs/USER_STORIES.md` | Prompt `1.3` — Stage 1 analysis | In review — migration-reconciled | No — AI-verified | REQ-02, DOC-04 |

`docs/USER_STORIES.md` is the single source of user needs and is linked from `ai-base/PROJECT_PLAN.md` by story ID.

---

## Planning / control artifacts

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| Protocol acknowledgement | `docs/planning/PROTOCOL-ACK.md` | Prompt `0.2` — First Message | In review | No — full-auto waiver | PLN-01 |
| Stage 1 analysis | `docs/planning/STAGE-01-analysis.md` | Prompt `1.3` | In review — migration-reconciled | No — full-auto waiver; later owner decisions recorded separately | REQ-01, DOC-04 |
| Stage 2 app structure | `docs/planning/STAGE-02-app-structure.md` | Prompts `1.5`–`1.8` | Superseded — baseline record reconciled with Next static export | No | ARC-01, ARC-02 |
| Stage 3 design gate | `docs/planning/STAGE-03-design-gate.md` | Prompts `2.0`–`2.4` | Superseded in part — D1 historical; D1B3 owner-approved | D1B3 approved; no formal gate verdict | UI-01, UI-02 |
| Stage 4 implementation | `docs/planning/STAGE-04-implementation.md` | Prompts `3.1`–`3.7` | Superseded — baseline record reconciled with migration | No — full-auto waiver; migration owner-approved | FE-01…FE-11 |
| Content expansion plan | `docs/planning/CONTENT-EXPANSION-PLAN.md` | Owner request for more pages/content | In review — implemented and verified | No — AI-verified; owner approved the expansion choices, not this document | PLN-03, FE-12…FE-16, QA-07 |

---

## UI/UX direction documents

D1–D3 are historical direction records. D4 exists only when an owner supplies a ready design; none was supplied. D1B3 remains the approved color reference; the ENH-01 modern construction direction and mockup were approved on 2026-12-01.

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| Direction D1 — Field Office | `docs/ui-ux/directions/D1.md` | Stage 3 design gate | Superseded — historical | No — AI-selected under full-auto | UI-01 |
| Direction D2 — Concrete Editorial | `docs/ui-ux/directions/D2.md` | Stage 3 design gate | Superseded — proposed only | No | UI-01 |
| Direction D3 — Blueprint Modern | `docs/ui-ux/directions/D3.md` | Stage 3 design gate | Superseded — proposed only | No | UI-01 |
| Direction D4 — owner-supplied | `docs/ui-ux/directions/D4.md` | Owner-supplied ready design | Skipped | N/A | — |
| Approved mockup D1B3 — Orange + Deep Navy | `docs/ui-ux/mockups/home-D1B3-construction-orange-deep-navy.html` | Owner design acceptance | Approved | Yes — explicit owner acceptance | UI-02 |
| ENH-01 modern construction before/after mockup | `docs/ui-ux/mockups/ENH-01-modern-construction-before-after.html` | Owner-approved modern direction, 2026-12-01 | Approved | Yes — explicit owner approval, 2026-12-01 | ENH-01 |

All other D1A/D1C and D1B1/D1B2/D1B4/D1B5 mockups were removed. The D1B3 mockup and local `assets/` folder remain alongside the ENH-01 review mockup.

---

## UI/UX documentation

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| Product brief | `docs/ui-ux/PRODUCT.md` | `ui_ux_design_prompt.md`; migration refresh | In review — migration-reconciled | No | UI-03 |
| Design concept + design system | `docs/ui-ux/design.md` | `ui_ux_design_prompt.md`; ENH-01 update | In review — approved direction and mockup documented; implementation verified | D1B3 palette, modern direction, and ENH-01 mockup approved 2026-12-01 | UI-02, ENH-01 |
| Site structure | `docs/ui-ux/SITE_STRUCTURE.md` | `ui_ux_design_prompt.md`; migration refresh | In review — migration-reconciled | No | UI-03, ARC-01 |
| UX flows | `docs/ui-ux/UX_FLOWS.md` | `ui_ux_design_prompt.md`; migration refresh | In review — migration-reconciled | No | UI-03 |

`docs/ui-ux/design.md` is the single design file. No separate design-system file was created.

---

## Review and verification artifacts

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| Image and font credits | `docs/IMAGE-CREDITS.md` | Stage 4 assets / prompt `3.2` | In review | No | FE-07, DOC-01 |
| Prompt test results | `docs/reviews/PROMPT-TEST-RESULTS.md` | Full 44-card catalogue; migration addendum | In review — migration-reconciled | No | PLN-02 |
| Toolkit rule output | `docs/reviews/TOOLKIT-CHECK-OUTPUT.txt` | Prompt `0.1` / `check-rules.ps1` | In review | N/A | OPS-01 |
| Toolkit self-test output | `docs/reviews/TOOLKIT-SELFTEST-OUTPUT.txt` | Prompt `0.1` / `selftest.ps1` | In review | N/A | OPS-01 |
| Setup output | `docs/reviews/SETUP-OUTPUT.txt` | Prompt `0.1` / `setup.ps1` | In review | N/A | OPS-01 |
| Final toolkit check output | `docs/reviews/FINAL-TOOLKIT-CHECK-OUTPUT.txt` | Prompt `4.6` / `check-rules.ps1` | In review | N/A | QA-01, DOC-02 |
| Planning re-run static check | `docs/reviews/PLANNING-RERUN-STATIC-CHECK.txt` | Toolkit v2.7 refresh | In review | N/A | DOC-02 |
| Planning re-run toolkit check | `docs/reviews/PLANNING-RERUN-TOOLKIT-CHECK.txt` | Toolkit v2.7 refresh | In review | N/A | DOC-02 |
| Planning re-run self-test | `docs/reviews/PLANNING-RERUN-SELFTEST.txt` | Toolkit v2.7 refresh | In review | N/A | DOC-02 |
| Factory upgrade output | `docs/reviews/FACTORY-UPGRADE-OUTPUT.txt` | Factory upgrade | In review | N/A | DOC-02 |
| UI craft recheck | `docs/reviews/UI-CRAFT-RECHECK.md` | Manual taste/craft review | Superseded — baseline craft recheck; D1B3 later approved | No | UI-02 |
| Baseline browser verification | `docs/reviews/BROWSER-VERIFICATION.md` | Prompts `4.1`–`4.4` | Superseded — baseline static build | No | QA-02, QA-03 |
| Baseline raw browser checks | `docs/reviews/browser-checks.json` | Prompts `4.1`–`4.4` | Superseded — baseline static build | No | QA-02 |
| Baseline static check output | `docs/reviews/STATIC-CHECK-OUTPUT.txt` | Prompt `4.1` / `npm run check` | Superseded — baseline source checker | No | QA-01 |
| Next migration verify output | `docs/reviews/NEXT-MIGRATION-VERIFY.txt` | `npm run verify` | In review | No | QA-05, OPS-02 |
| Next browser verification | `docs/reviews/NEXT-BROWSER-VERIFICATION.md` | Rendered Next static export | In review | No | QA-06 |
| Content expansion verify output | `docs/reviews/NEXT-CONTENT-EXPANSION-VERIFY.txt` | `npm run verify` after eight-route expansion | In review | No | QA-07 |
| Content expansion rendered check | `docs/reviews/NEXT-CONTENT-EXPANSION-CHECK.json` | Eight-route DOM/HTTP pass at 1440 / 1024 / 768 / 390 | In review | No | QA-07 |

---

## Visual evidence

| Artifact | Path | Source prompt/stage | Status | Approved by owner | Linked plan task |
|---|---|---|---|---|---|
| Baseline desktop viewport | `docs/reviews/screenshots/home-desktop-viewport.png` | Prompt `4.4` | Superseded | No | QA-02 |
| Baseline full desktop | `docs/reviews/screenshots/home-desktop-full.png` | Prompt `4.4` | Superseded | No | QA-02 |
| Baseline 390px mobile viewport | `docs/reviews/screenshots/home-mobile-390.png` | Prompt `2.4` / `4.4` | Superseded — baseline only | No | FE-06, QA-02 |
| Baseline full 390px mobile | `docs/reviews/screenshots/home-mobile-full.png` | Prompt `2.4` / `4.4` | Superseded | No | FE-06, QA-02 |
| Baseline Lighthouse — Home | `docs/reviews/screenshots/lighthouse-home.json` | Prompt `4.4` | Superseded | No | QA-03 |
| Baseline Lighthouse — Projects | `docs/reviews/screenshots/lighthouse-projects.json` | Prompt `4.4` | Superseded | No | QA-03 |
| Baseline Lighthouse — About | `docs/reviews/screenshots/lighthouse-about.json` | Prompt `4.4` | Superseded | No | QA-03 |
| Next Lighthouse — Home | `docs/reviews/NEXT-LIGHTHOUSE-home.json` | Rendered Next export | In review | No | QA-06 |
| Next Lighthouse — Projects | `docs/reviews/NEXT-LIGHTHOUSE-projects.json` | Rendered Next export | In review | No | QA-06 |
| Next Lighthouse — About | `docs/reviews/NEXT-LIGHTHOUSE-about.json` | Rendered Next export | In review | No | QA-06 |
| Next screenshot — Home | `docs/reviews/screenshots/NEXT-home.png` | Rendered Next export | In review | No | QA-06 |
| Next screenshot — Projects | `docs/reviews/screenshots/NEXT-projects.png` | Rendered Next export | In review | No | QA-06 |
| Next screenshot — About | `docs/reviews/screenshots/NEXT-about.png` | Rendered Next export | In review | No | QA-06 |
| Expansion screenshots — eight routes | `docs/reviews/screenshots/` | Content expansion pass; `NEXT-expansion-*-desktop-1440.png` and `NEXT-expansion-*-mobile-390.png` | In review | No | QA-07 |

HTML Lighthouse reports sit beside each baseline JSON file with the same base name. Fresh Next reports were saved as JSON only.

---

## Rules

- Update this index whenever a generated document is created, moved, approved, or superseded.
- Link only; do not copy document bodies here.
- Use exact paths from `ai-base/FILE_MAP.md`.
- Never index a file stored inside the factory; only generated docs at the project root belong here.
- Do not change an `In review` row to `Approved` without an explicit owner approval. D1B3 is the recorded exception because the owner explicitly accepted it.
