# docs/ui-ux/design.md

## Design concept / art direction

**Approved visual reference:** D1B3 — Construction Orange + Deep Navy.
**Owner decision:** “i accept D1B3 — Orange + Navy (Recommended) keep the mock up as referance, delte other, proceed with next step as per project plan, but before that mirage to next js and tailwind”.
**Reference file:** `docs/ui-ux/mockups/home-D1B3-construction-orange-deep-navy.html`.
**Status:** Owner-approved palette and type reference. Earlier D1 Field Office, D2, D3, D1A, D1C, and D1B1/D1B2/D1B4/D1B5 mockups are removed; only D1B3 remains as the active visual reference. Direction documents D1–D3 remain historical records only.
**ENH-01:** The owner approved the modern construction-company direction and before/after mockup on 2026-12-01. The D1B3 palette was the fixed visual constraint for that pass; the responsive layout and component compositions below reflect that approved mockup.
**ENH-02:** The owner approved the truthful Tectonic Editorial adaptation on 2026-12-01. It supersedes D1B3 on the Home route only; the shared header/footer and the other seven routes keep the D1B3 contract. Reference: `docs/ui-ux/mockups/ENH-02-home-before-after-mockup.html`.

**Character:** direct, practical, material; editorial spacing and photo-led proof.
**World:** the active site — concrete and paper surfaces, deep navy site signage, one construction-orange action colour, and licensed stand-in site photography.
**Signature detail:** the hero photograph stays beside its copy on wide screens; service rows sit alongside selected work, and the process stages sit with the statement. The orange hero corner rule and bracket from the approved D1B3 mockup were removed in the unslop polish pass at the owner's direction; orange is reserved for actions.

**Content truth rule:** No years in business, licences, insurance claims, awards, client names, testimonials, metrics, or contact details are invented. The footer discloses demonstration content. Project entries are representative scopes, not verified project histories.

**Reference materials:** No owner assets were supplied. Licensed stand-in photography came from Wikimedia Commons; fonts came from Google Fonts and are self-hosted. The home “A worksite culture, not a showroom” image and the About story image share a CC BY 2.0 photograph of two ironworkers by Paul Keleher. See `docs/IMAGE-CREDITS.md`.

---

## Design system / tokens

### Colour system

The approved 60/30/10 structure is implemented in `tailwind.config.ts`.

#### Dominant — warm concrete, approximately 60% of the surface area

| Token | Value | Use |
|---|---|---|
| `surface.DEFAULT` | `#f4f2ec` | Main page ground |
| `surface.raised` | `#fffdf8` | Raised panels and cards |
| `surface.tint` | `#e6e2d6` | Alternate section ground |
| `surface.muted` | `#6a6a60` | Secondary text on main/raised surfaces |
| `surface.muted-tint` | `#5c5c53` | Accessible nearer shade for secondary text on tinted surfaces |
| `surface.line` | `#c4c8c0` | Hairline borders |
| `surface.ink` | `#262521` | Primary text |
| `surface.deep` | `#111111` | Dark text on action surfaces |

`surface.muted-tint` is a required nearer shade from the dominant family. It was added after rendered Lighthouse verification showed `#6a6a60` on `#e6e2d6` at only 4.21:1; `#5c5c53` passes at 5.21:1.

#### Secondary — deep navy, approximately 30% of the surface area

| Token | Value | Use |
|---|---|---|
| `block.DEFAULT` | `#0b2545` | Statement and CTA bands |
| `block.raised` | `#173457` | Nearer shade for interactive navy surfaces |
| `block.deep` | `#06162b` | Deep navy panels |
| `block.ink` | `#f6f3ea` | Primary text on navy |
| `block.muted` | `#c6d0da` | Secondary text on navy |

#### Complementary — construction orange, approximately 10% of the surface area

| Token | Value | Use |
|---|---|---|
| `action.DEFAULT` | `#e85d04` | Primary CTA ground and the single hero rule |
| `action.hover` | `#f47c2a` | CTA hover only |
| `action.ink` | `#111111` | Dark text on both action shades |

The complementary colour has exactly two shades plus the borrowed dark-text token. It is used only for CTA buttons and limited elements.

**Verified contrast:** dominant ink on main ground 13.70:1; secondary text on navy 13.87:1; dark text on action 5.39:1; dark text on action hover 6.98:1; muted-tint on tinted ground 5.21:1.

#### Home-only ENH-02 — Tectonic Editorial

The Home route uses the `tectonic.*` group in `tailwind.config.ts`. These tokens are an approved exception to the D1B3 contract on `/` only.

| Token | Value | Use |
|---|---|---|
| `tectonic.night` | `#0c1421` | Hero ground |
| `tectonic.lowest` | `#070e1b` | Photo frame backing |
| `tectonic.low` | `#141c29` | Process ground |
| `tectonic.container` | `#18202d` | Hero badge and process cards |
| `tectonic.high` / `tectonic.highest` | `#222a38` / `#2d3543` | Hairline rules and borders |
| `tectonic.on` | `#dbe2f5` | Primary text on night surfaces |
| `tectonic.secondary` | `#cac6bd` | Metadata on night surfaces |
| `tectonic.warm` | `#e4beb4` | Hero supporting copy |
| `tectonic.sand` / `tectonic.sand-deep` | `#e7e2d8` / `#ebe6dc` | Inverted document sheets |
| `tectonic.sand-ink` / `tectonic.ink` | `#0b1320` / `#121d2f` | Text on sand sheets |
| `tectonic.muted` / `tectonic.line` / `tectonic.line-strong` | `#5f5b53` / `#d8d1c3` / `#cac3b5` | Sand metadata and ledgers |
| `tectonic.rule` | `#2a3b53` | Hairline rule |
| `tectonic.signal` | `#ff5722` | Small square signal only; CTAs keep `action.*` |

**Verified Home contrast:** `#dbe2f5` on `#0c1421` 14.25:1; `#cac6bd` on `#141c29` 10.04:1; `#e4beb4` on `#0c1421` 10.83:1; `#e7e2d8` on `#0c1421` 14.30:1; `#0b1320` on `#e7e2d8` 14.42:1; `#0b1320` on `#ff5722` 5.88:1. Depth is hairlines plus one hard offset; no glows or coloured shadows. The source mockup's invented metrics, statuses, square footage, coordinates, phone number, registration, and project counts were not copied.

### Type tokens

- **Approved mockup display stack:** `"Bahnschrift Condensed", "Arial Narrow", "DIN Alternate", sans-serif`.
- **Approved mockup body stack:** `"Segoe UI", system-ui, sans-serif`.
- **Implemented stack:** the approved mockup stack first, with self-hosted `Barlow Condensed` and `Source Sans 3` as portable fallbacks. The licensed local WOFF2 files remain in `public/fonts/` with OFL licence texts.
- Display: `clamp(3.4rem, 7vw, 6rem)`, line-height `1.04`, sentence case, tracking `-0.02em`, weight `500`.
- Section headings: `clamp(2.1rem, 4.6vw, 3.6rem)`, line-height `1.08`, tracking `-0.01em`.
- Body: `1rem`, line-height `1.6`.
- Lede: `1.125rem`, line-height `1.6`.
- Small metadata: `0.75rem`, normal tracking.
- Home-only ENH-02 display: `clamp(2.25rem, 4.4vw, 2.75rem)`, line-height `0.98`, tracking `-0.03em`, weight `600`; sentence case. Existing self-hosted Barlow Condensed and Source Sans 3 remain; no new font files were added.
- Home-only ENH-03 desktop scale: at 1440px and above, H1 becomes `4rem` / `0.98` / `-0.03em`, section headings `3.75rem` / `1.04` / `-0.02em`, and lead copy `1.125rem`; hero vertical padding becomes `5rem`. Laptop 1280px and below keep the ENH-02 values.

### Shape and depth

- No radius is required by the approved direction; cards and bands are squared off.
- Hairline borders use `surface.line`.
- No gradients, glows, glass, blobs, or coloured shadows.
- Motion is limited to colour/transform changes with named properties; no `transition: all`.

### Components

- **Header:** wordmark with flat `N/` mark, utility strip, five static primary links (Home, Services, Projects, Process, About) plus a separate Contact action, and an enhanced `<details>` menu on narrow screens. The header is not sticky. This current state differs from the older six-link ENH-01 baseline recorded in `ai-base/PROJECT_PLAN.md` §5.
- **Buttons:** primary, secondary, text, light, and outline-on-navy variants; 48px minimum height; hover, active, and focus states defined.
- **Text link:** underlined with 6px offset; used once per section at most.
- **Hero:** deep-navy field, licensed sunset-crane photograph, paired primary/outline actions, and responsive aspect ratios that keep the image aligned beside copy on wide screens.
- **Capability grid:** four fully bordered, equal-height cards remain on the full Services route; Home uses text-first service rows alongside selected work.
- **Home service/work composition:** direct service rows occupy a full-width scope section; selected-work photography and three representative scope rows occupy a separate full-width work section. The hero and culture sheets still pair at 861px+ and stack below that breakpoint.
- **Section heading:** heading and intro columns are optically centred with a hairline divider on the intro side.
- **Project card:** photograph plus heading, scope sentence, and quiet metadata. The Projects route retains six Malaysia plus six Taiwan cards in three-column groups; each is labelled representative with details pending. Home uses a paired photo preview and text rows.
- **Statement/process composition:** the Home statement sits above four concise process steps in the same navy section; the full `/process` route retains its card-based ordered list.
- **Footer:** grouped deep-navy directory, brand, demonstration disclosure, and Contact action. Photography credits live in `docs/IMAGE-CREDITS.md`, not as captions under images.
- **ENH-02 Home composition:** night ledger hero with one small signal square, sand scope and representative-work sheets, four slate process cards, and a sand culture/contact sheet. Three representative work rows, 12-entry register copy, prototype labels, and existing local photography keep the page truthful. ENH-04 keeps these tokens but gives scope and work separate full-width sections.

### Interaction and motion

- Colour changes use the crisp easing curve and 180ms duration.
- Active links translate 1px.
- `prefers-reduced-motion` removes animation and shortens transitions to near-zero.
- CSS defines `:focus-visible` rings appropriate to light and navy surfaces.

### Responsive behaviour

- At 861px and wider: the Home hero image stays beside copy at 4:3; the service/work and statement/process compositions use paired columns; process preview uses four columns.
- At 860px and narrower: the hero stacks copy before a 16:9 image; service/work columns stack; process preview uses two columns. The Home mobile menu replaces desktop navigation.
- Phone: 20px gutter; buttons remain at least 44px tall; images use aspect ratios.
- Equal edges are enforced by `.container-shell`, maximum width 1320px.
- ENH-02 Home keeps the same 861px pairing threshold and 860px stacking behavior for the hero and culture sheets; its hero, scope, work, process, and culture sections use the approved Tectonic tokens only on `/`.
- ENH-03 changes typography only at 1440px and above; laptop 1280px, mobile, column geometry, copy, and route structure are unchanged.
- ENH-04 changes only Home section composition: `#services` and `#work` are sequential full-width sheets with their own headings and no side-by-side scope/work grid.

### Accessibility standards

- Semantic `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`.
- Skip link is the first focusable element.
- Current page marked with `aria-current="page"`.
- One `h1` per route.
- Descriptive alt text on every photograph. ENH-02 Home adds short figcaptions that identify photographs as licensed stand-ins; other routes keep captions-free image treatment.
- Text/background pairs meet WCAG AA; measured ratios recorded above.
- No colour-only meaning; status is written in text.
- No form, modal, or dynamic content in scope.

### Formal gate status

Router v2.7 defines `design/taste` as a manual finish gate and `design/impeccable` as report-only. Manual craft rules and rendered Lighthouse checks were applied, but no scored critique, numeric score, band, or formal `GATE: PASS` verdict was produced. QA-04 and O-001 remain DEFERRED.
