# Northline Build Co.

A static, multi-page construction-company website built with Next.js (App Router), TypeScript, and Tailwind CSS. It presents company details, services, representative project scopes, the delivery process, safety & quality approach, and contact information — as a truthful demonstration build (no invented metrics, client names, or contact methods).

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, scope register, selected work, process, worksite culture |
| `/services` | Scope areas and what a scope document contains |
| `/projects` | 12 representative entries (Malaysia & Taiwan) |
| `/process` | Four delivery stages, outputs, decision gates |
| `/safety` | Site controls, pre-start checks, records |
| `/about` | Company culture, capabilities, company details |
| `/contact` | Owner-supplied company details + contact status |
| `/faq` | Common questions before the first brief |

## Tech stack

- **Framework:** Next.js 16 (static export, App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3
- **Fonts:** self-hosted Barlow Condensed + Source Sans 3 (OFL)
- **Icons:** lucide-react
- **Images:** licensed stand-in photography (see `docs/IMAGE-CREDITS.md`)

## Getting started

```bash
# Install dependencies
npm install

# Run the dev server
npm run dev

# Type-check
npm run typecheck

# Production build (static export to /out)
npm run build

# Serve the exported site locally
npm run serve

# Full verification (typecheck + build + static checks)
npm run verify
```

## Project structure

```
app/            # Next.js App Router routes + layout
components/     # Shared UI components (header, footer, cards, etc.)
lib/            # Content data and helpers
public/         # Static assets (fonts, images, favicon, sitemap, robots)
tools/          # Static checker and local server
docs/           # Project documentation and image credits
ai-base/        # Project memory, plans, and user-supplied assets
```

## Design notes

- **Tectonic Editorial** palette: deep night heroes (`#0c1421`), sand content sheets (`#e7e2d8`/`#ebe6dc`), slate panels, hairline rules, and a single signal-orange accent (`#ff5722`) used only for small markers.
- Sentence case, weights 400–600, self-hosted fonts, no gradients/glows, respects `prefers-reduced-motion`.
- Header is fixed with a scroll-triggered blur; one `h1` per route; skip link and `aria-current="page"` on the active nav item.

## Truth rule

This is a demonstration build. Project entries, photography, and contact details are representative/stand-in material and are labelled as such. No phone number or email is published because none were supplied. Verified records are required before any claim appears as real company work.

## Image & font credits

See [`docs/IMAGE-CREDITS.md`](docs/IMAGE-CREDITS.md) and [`public/docs/IMAGE-CREDITS.md`](public/docs/IMAGE-CREDITS.md).

## License

Private project. All rights reserved. Fonts and photography are used under their respective open licences (OFL / CC BY 2.0 / CC0 / CC BY-SA 4.0 / Unsplash License).
