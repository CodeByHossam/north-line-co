# UI-CRAFT-RECHECK.md — Manual Craft and Unslop Recheck

**Date:** 2026-11-30  
**Purpose:** Stage 3 / Stage 6 craft evidence for the planning re-run under toolkit router v2.7.  
**Status:** Manual source review complete; no scored verdict claimed.

## Scope and method

Checked `index.html`, `projects.html`, `about.html`, and `assets/css/styles.css` against:

- `design/design-director` — product-linked visual decisions and three-direction requirement.
- `design/taste` — service-site rules, equal edges, one hero entrance, no slop copy.
- `design/unslop/references/signs.md` — AI-tell checklist.
- `design/impeccable/reference/craft-floor.md` — measurable craft floor.
- `static-web-ai-base/protocols/SKILL_ROUTER.md` v2.7 — manual lanes and precedence.

This is a **source review plus prior browser/Lighthouse evidence review**. No new browser run,
no scored impeccable critique, and no runnable taste finish-gate verdict was executed during
this documentation refresh. Existing browser evidence is in `BROWSER-VERIFICATION.md`.

## Unslop signs checklist

| Group | Result | Evidence / note |
|---|---|---|
| Surfaces and color | No listed tell found | No gradients, glows, glass, radial washes, violet/lavender, neon borders, or five-tint text ramp in `styles.css`. One accent (`--accent`) used for action and the single hero rule. The `999px` radius at line 149 is the native scrollbar thumb, not a component pill. |
| Type | No listed tell found | Two self-hosted families; weights 400/600/700 only. Display tracking is `-0.01em`; no 800/900 headings, no wide-tracked uppercase label system in production HTML. |
| Icons | N/A / clean | No emoji or sparkle badges in the three pages. The brand mark is a flat `N/` text mark. |
| Spacing | No listed tell found | 4–96px scale, `.wrap` equal edges, one gutter per breakpoint, consistent section padding. |
| Copy | No listed tell found | No hype words, greeting headline, exclamation marks, fake figures, placeholders, or invented social proof. Representative project language is explicitly labelled. |
| Components | No listed tell found | No glowing pills, `New ✨` badges, card wall of equal tiles, gradient logo tile, or glossy orb. Service rows are definition-style text blocks. |
| Landing pages and heroes | No listed tell found | One primary and at most one secondary hero action; asymmetric hero; no trusted-by claim, avatar dots, star row, floating blobs, or scroll parallax. |
| Visuals | No listed tell found | Real licensed stand-in construction photography, listed in `docs/IMAGE-CREDITS.md`; no captions, baked-in text, or repeated view presented as a client project. |
| Motion | No listed tell found | One hero entrance, short hover/press transitions, `prefers-reduced-motion` reset. No `transition: all`, pulse, ping, tilt, or scroll-linked reveal. |
| RTL | N/A | English-only site; root `lang="en"`. No Arabic or Hebrew content. |
| Template look | Direction-specific | Paper/ink/safety-orange world from D1, not the grey-page/Inter/default-brand fallback. |

## Craft floor spot-check

| Check | Result | Evidence / note |
|---|---|---|
| Contrast | Pass for documented pairs | Ratios recorded in `docs/ui-ux/design.md`; Lighthouse A11y 1.0 on all pages. |
| Depth/spacing/type | Pass by source review | One neutral hover shadow, balanced section rhythm, display cap 6rem, body measure capped at 52–70ch. |
| Motion restraint | Pass | One authored entrance; reduced-motion end state present. |
| States | Pass for static subset | Hover, active, focus-visible defined; no form, loading, error, or empty state in scope. |
| Browser surfaces | Pass | Scrollbar, selection, focus ring, and underline offset themed from the palette rather than left at defaults. |
| Copy and coverage | Pass | Three routes and all six user needs are findable through the documented structure. |
| Responsive | Prior evidence only | 390px browser checks passed; no fresh 1440/1024/820/768 run in this refresh. |

## Open items

- No numeric impeccable score, band, or formal `GATE: PASS` is claimed. QA-04 / O-001 stays DEFERRED.
- The prior browser check could not verify a physical Tab/Enter capture; do not claim one.
- No Performance Lighthouse category score was returned; do not claim one.

## Credit

Unslop checklist adapted from [unslop](https://github.com/heydamir/unslop) by
Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Credit retained.
