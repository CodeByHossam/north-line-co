# docs/ui-ux/UX_FLOWS.md

## Primary journeys

### 1. Evaluate the company from the home page

**Goal:** Decide whether the company's scope and working method are relevant.

1. Land on Home and read the hero statement within the first screen.
2. Use the capability strip or service blocks to identify relevant work.
3. Open Selected work, then choose Projects for the full representative records.
4. Open About to read the working principles.
5. Use the CTA to reach the contact section.

**Success condition:** All five steps work with links only, on desktop and mobile, without application state or data calls.

### 2. Inspect project evidence

**Goal:** Understand what a project record contains without being shown invented client facts.

1. Enter Projects from the header or home card grid.
2. Read three records arranged as scope, constraint, and outcome.
3. Use the photo/statement band to understand documentation practice.
4. Read the four record fields.
5. Return to Home or move to About.

**Success condition:** Each record is visible in one scrolling pass and does not imply a verified client or metric.

### 3. Prepare the site for publication

**Goal:** Identify every item an owner must replace.

1. Open About and read the contact section.
2. Follow the four-item pre-publication checklist.
3. Open `docs/IMAGE-CREDITS.md` from the footer for asset licensing.
4. Replace demonstration copy, project records, photography, and contact details.

**Success condition:** No fabricated fact remains in the shipped content.

## Interaction patterns

### Navigation

- Three top-level destinations only, following Hick's Law.
- Current page is marked with text decoration and `aria-current`.
- Mobile menu uses native `<details>`/`<summary>` so state is exposed by the browser.
- Internal links disable Next prefetch so a static host does not request missing RSC payload paths.

### Buttons and links

- One primary action per section; at most two actions in the hero.
- Buttons name an action and object: `See the work`, `Start a conversation`.
- Hover changes colour; active presses 1px; focus ring is always visible.

### Images

- No captions under photographs.
- Alt text describes what is visible without claiming it is a Northline project.
- Credits are collected in one linked file.

### Motion

- Short colour and transform state changes only.
- No entrance animation, scroll-linked motion, parallax, loops, carousels, or timed tabs.
- `prefers-reduced-motion` removes movement.

## Accessibility flow requirements

- Skip link reaches `main` first.
- Heading order is h1 → h2 → h3 without skipped levels.
- All controls are native links or `<summary>` elements.
- Focus order matches visual order.
- Text is never conveyed by colour alone.
- Body and secondary text meet WCAG AA contrast as measured in `docs/ui-ux/design.md`.

## Notes and trade-offs

- The static multi-page shape was chosen over a client-routed SPA because the content is small and static; real prerendered pages give clearer titles and crawlable URLs. The owner later chose Next.js as a build/composition tool, but static export preserves the multi-page delivery shape.
- A full-screen mobile menu was rejected in favour of a small native disclosure because there are only three links.
- No contact form was added: without a real backend or verified destination, a form would imply a working channel that does not exist.
- No Performance Lighthouse category score was returned in the rendered verification; no performance score is claimed.
