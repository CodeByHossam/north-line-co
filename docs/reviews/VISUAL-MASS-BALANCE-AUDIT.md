# Visual mass balance audit

- **Date:** 2026-11-30
- **Scope:** Home, `/projects`, `/about`
- **Method:** Rendered DOM geometry at 768 / 1000 / 1280 / 1440px plus a 390px mobile pass; Lighthouse; 160 static checks.
- **Constraints honoured:** no colour, font, or token changes; no new radius, shadow, or gradient; only the established 4/8/12/16/24/32/48/64/96 spacing rhythm and existing hairline border tokens.

## Summary

Before the pass, paired columns were frequently bottom- or top-aligned rather than optically centred, and the hero image was much shorter than the text column (426px vs 306px at 1000px). After the pass, every audited pair shares the same vertical centre, and the hero height gap is 15px at 1000px (422px vs 407px).

## 1. Hero

**Issue:** the left text/CTA block was 120px taller than the image at 1000px and 146px taller at 768px. Both columns shared a centre line, but the shorter image made the left side visually heavier.

**Fix:** keep `md:items-center`, reduce the CTA offset from 36px to 32px, use the 48/64/96 rhythm for the grid/section spacing, and give the image responsive aspect ratios that track the text height (`3/4` → `1/1` → `5/4`).

```tsx
<div className="container-shell grid gap-12 py-16 md:min-h-[620px] md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16 md:py-24">
  <div className="max-w-[56ch]">
    {/* ... */}
    <div className="mt-8 flex flex-wrap gap-3">{/* actions */}</div>
  </div>

  <figure className="relative m-0 border border-block-raised">
    <ResponsiveImage
      src="/img/hero-crane-sunset.jpg"
      alt="A tower crane silhouetted against an orange evening sky"
      loading="eager"
      className="aspect-[4/3] md:aspect-[3/4] min-[900px]:aspect-square xl:aspect-[5/4]"
    />
  </figure>
</div>
```

**Measured result:** left/right heights `439/395` at 768px, `422/407` at 1000px, `475/432` at 1280px, `492/453` at 1440px; centres matched at every width.

## 2. Work we take on

**Issue:** the heading column was only 44px tall while the intro column was 51px, bottom-aligned, and the numbered rows had relatively light 24px vertical padding. The right side did not carry enough structure against the large heading.

**Fix:** centre the heading/intro pair, change the columns to `1.05fr / 0.95fr`, add the existing `surface.line` hairline with 32px left padding, and increase row padding/gap to 32px.

```tsx
// components/SectionHeading.tsx
<div className="mb-12 grid items-end gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16">
  <h2 id={id} className="text-section">{title}</h2>
  <div className="md:border-l md:border-surface-line md:pl-8">
    <p className={cx("max-w-[56ch]", onTint ? "text-surface-muted-tint" : "text-surface-muted")}>
      {intro}
    </p>
  </div>
</div>

// components/NumberedServiceList.tsx
<li className="grid gap-6 border-b border-surface-line py-8 md:grid-cols-[64px_1fr_1.35fr] md:items-center md:gap-8">
  {/* number, title, description */}
</li>
```

**Measured result:** heading centres match exactly; each numbered row grew from 100px to 116px with the same hairline grid.

## 3. Selected work

**Issue:** the heading/intro pair was 20px off-centre. The three cards were already equal height and full width, so no structural redistribution was needed; only the rhythm gap needed tightening.

**Fix:** the shared `SectionHeading` centres the pair; the card grid uses explicit `items-stretch` and a 32px desktop gap so the row reaches the right edge without a heavy left cluster.

```tsx
<div className="grid items-stretch gap-6 md:grid-cols-3 md:gap-8">
  <ProjectCard {...projects[0]} />
  <ProjectCard {...projects[1]} />
  <ProjectCard {...projects[2]} />
</div>

// components/ProjectCard.tsx
<article className={cx(
  "group flex h-[27.5rem] flex-col border border-surface-line bg-surface-raised ... md:h-full",
  className,
)}>
```

**Measured result:** three cards at `286 × 386px`, equal tops and bottoms, centred on the same axis; no horizontal overflow.

## 4. Statement band

**Issue:** the navy band's 132px headline was paired with a 77px paragraph; the paragraph was centred but had no deliberate column edge, so it read as an afterthought.

**Fix:** use a full-height flex wrapper with `md:items-center`, the existing `block.raised` hairline, and 32px left padding. Section padding now uses 64/96px.

```tsx
<section aria-labelledby={id} className="bg-block py-16 text-block-ink md:py-24">
  <div className="container-shell grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-16">
    <h2 id={id} className="text-section">{title}</h2>
    <div className="md:flex md:h-full md:items-center md:border-l md:border-block-raised md:pl-8">
      <p className="max-w-[52ch] text-block-muted">{description}</p>
    </div>
  </div>
</section>
```

**Measured result:** headline and copy both occupy 132px with the same centre at 1000px.

## Subsequent pages

### `/projects`

- **Page intro:** heading/intro centres differed by 22px. `PageIntro` now uses `md:items-center`, `1.05fr / 0.95fr`, a 64px desktop gap, and the existing surface hairline. Both columns now centre at 294px.
- **Project records:** each image/fact pair is centred; desktop gap increased from 32px to 64px. Tinted-scope copy uses `text-surface-muted-tint` to preserve the verified 5.21:1 ratio.
- **Photo band:** the heading and paragraph were stacked in one column (centres 77px apart). They are now a two-column grid with the same full-height hairline treatment as the statement band; both centre at 2379px.
- **Record fields:** heading centres now match; fact cards use 24px top padding.

### `/about`

- **Page intro:** centres now match at 307px; copy column retains the hairline treatment.
- **Story and contact:** already centred; contact now uses the 64px desktop gap and 24px paragraph offsets.
- **Principles band:** uses the corrected `StatementBand`.
- **Rules/capabilities headings:** use the corrected `SectionHeading`.

## Verification

- `npm run verify`: typecheck clean, build clean, **160 passed / 0 failed**.
- Lighthouse: **Accessibility 1.0, Best Practices 1.0, SEO 1.0** on all three routes, zero failures.
- Console errors: **0** on all three routes. Failed/4xx/5xx requests: **0**.
- 390 × 844: no horizontal overflow; mobile menu contains all six destinations.
- Evidence: `NEXT-MIGRATION-VERIFY.txt`, `NEXT-LIGHTHOUSE-*.json`, `NEXT-home-balance-*.png`, `NEXT-home-mobile-390.png`.

No performance category score was returned, and no formal binary design-gate verdict is claimed.
