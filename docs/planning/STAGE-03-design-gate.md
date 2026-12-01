# STAGE-03-design-gate.md — Design Direction and Systems

**Prompts:** `2.0 — Full Design Director Workflow`, `2.1 — UI/UX Design`, `2.2 — Approve Stage 3`, `2.3 — Accessibility Review`, `2.4 — Responsive & Component States`  
**Date:** 2026-11-30  
**Status:** SUPERSEDED IN PART — D1 was an AI selection; D1B3 was later explicitly owner-approved; formal craft gate deferred

## Direction proposals

Three genuinely different directions were written before implementation. Later mockup work produced the approved D1B3 variant.

| Direction | File | Character | Disposition |
|---|---|---|---|
| D1 — Field Office | `docs/ui-ux/directions/D1.md` | Jobsite signage, paper/ink neutrals, safety amber, photo-forward grids | AI-selected historically; superseded by D1B3 |
| D2 — Concrete Editorial | `docs/ui-ux/directions/D2.md` | Architectural press, editorial serif, full-bleed photography | Proposed, not selected |
| D3 — Blueprint Modern | `docs/ui-ux/directions/D3.md` | Drawing-office grid, navy/cyan, technical metadata | Proposed, not selected |
| D4 — owner-supplied | — | Not supplied | Skipped; no file created |
| D1B3 — Construction Orange + Deep Navy | `docs/ui-ux/mockups/home-D1B3-construction-orange-deep-navy.html` | Warm concrete dominant, deep navy secondary, construction orange action | **Owner-approved final reference** |

## Selection rationale

D1 was selected by the AI because it carried construction-site language without borrowing a generic “industrial” template, worked with licensed stand-in photography, and stayed legible on a phone at a site gate. D2 needed more original photography to feel credible; D3 made a small contractor read like a software product.

The owner later accepted D1B3 explicitly and asked to keep that mockup as the reference, delete the other mockups, and proceed with the plan after migrating to Next.js and Tailwind. D1B3 is the active visual contract. D1–D3 direction documents remain historical records only.

**Owner approval:** D1 was not owner-approved. D1B3 and the Next.js/Tailwind migration were explicitly approved by the owner. No other design approval is claimed.

## Design system derived from D1B3

- Tokens recorded in `docs/ui-ux/design.md`: dominant concrete surfaces, secondary deep-navy blocks, one construction-orange action colour, and `surface.muted-tint` for AA contrast on tinted surfaces.
- Complementary orange uses exactly two shades, `#e85d04` and `#f47c2a`, always with dark `#111111` text.
- Type uses the approved Bahnschrift/Arial Narrow/DIN display stack first, with self-hosted Barlow Condensed and Source Sans 3 as portable fallbacks.
- Spacing uses a 4–96px scale with equal page edges through `.container-shell`.
- Shape is squared off with hairline borders; no gradients, glows, glass, or pills.
- Components: header, native mobile menu, buttons, service rows, project cards, statement band, footer.
- Motion is limited to named colour/transform state changes; no GSAP or scroll-linked motion.

## Accessibility and responsive decisions

- Semantic landmarks, one `h1` per route, labelled primary/footer navigation, skip link, `aria-current`.
- Visible focus styling defined with `:focus-visible`; no `transition: all`.
- Text/background pairs meet WCAG AA. The original muted token failed at 4.21:1 on tinted ground; `surface.muted-tint` `#5c5c53` passes at 5.21:1.
- The 390px layout was verified on the baseline build. The Next.js rendered check used a 1000px viewport; a 390px re-check after migration remains O-004.
- Final rendered Lighthouse scores are 1.0 for Accessibility, Best Practices, and SEO on all three pages.

## Formal craft gates — honest status

`design/design-director`, `design/taste`, `design/visual-craft`, `design/ui-ux-principles`, `design/design-tokens`, `design/unslop`, `design/impeccable`, and `design/accessibility-wcag` were relevant to the original build and migration. Manual craft rules and rendered audits were applied, but no scored critique, numeric score, band, or formal `GATE: PASS` verdict was produced. QA-04 and O-001 remain DEFERRED.

The manual craft recheck adapted the unslop checklist from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Credit is retained in `docs/reviews/UI-CRAFT-RECHECK.md` and here.

## Reconciliation record

The eight design-director phases were reconciled with the current artifacts:

1. **Product understanding** — `docs/ui-ux/PRODUCT.md`, checked against the three routes and six stories.
2. **Creative exploration** — D1–D3 remain historical direction records; D1B3 is the single retained mockup.
3. **Direction selection** — D1 was an AI selection under the earlier full-auto waiver; D1B3 was later owner-approved.
4. **UX / information architecture** — `SITE_STRUCTURE.md` and `UX_FLOWS.md` match the three App Router routes and link-only journeys.
5. **Design system** — `design.md` is the single concept + D1B3 token contract; no second design-system file was created.
6. **Implementation preparation** — documented in `STAGE-04-implementation.md` and the migration records.
7. **Implementation** — the baseline HTML/CSS was migrated to Next.js components and Tailwind tokens.
8. **Review and refine** — manual craft review, rendered browser checks, and Lighthouse verification were saved under `docs/reviews/`.

## Gate record

Prompt `2.0` requires stopping at every phase gate and says “No code before Phase 3 approval.” Prompt `2.2` requires owner approval before Stage 4. Under full-auto, the AI proceeded after selecting D1; no owner approval was claimed at that time. The owner later explicitly accepted D1B3, which is the final visual reference. No formal scored design gate was run.

## Evidence

- `docs/ui-ux/directions/D1.md`, `D2.md`, `D3.md`
- `docs/ui-ux/design.md`
- `docs/ui-ux/mockups/home-D1B3-construction-orange-deep-navy.html`
- `docs/ui-ux/PRODUCT.md`
- `docs/ui-ux/SITE_STRUCTURE.md`
- `docs/ui-ux/UX_FLOWS.md`
- `docs/reviews/UI-CRAFT-RECHECK.md`
- `docs/reviews/NEXT-BROWSER-VERIFICATION.md`
- `docs/reviews/NEXT-LIGHTHOUSE-home.json`, `NEXT-LIGHTHOUSE-projects.json`, `NEXT-LIGHTHOUSE-about.json`
