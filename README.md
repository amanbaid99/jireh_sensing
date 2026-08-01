# Jireh Sensing

Marketing site for Jireh Sensing — industrial sensors and instrumentation.
Next.js 16 (App Router) · TypeScript · Tailwind v4 · Motion · Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## ⚠️ Read this before showing the client

**The reference site (jirehautomation.com) was blocked by the build
environment's network egress policy and could not be read.** Nothing on this
site is copied from it. The structure and visual language come from the design
references supplied in the brief; all copy, product data, figures and contact
details are **realistic placeholders written for a generic industrial sensing
business**.

Everything that needs replacing is in one file — `src/lib/content.ts` — and the
items that must not ship as-is are marked `TODO` there:

| What | Where | Status |
| --- | --- | --- |
| Company name, legal entity, founding year | `company` | placeholder |
| Phone, email, postal address, opening hours | `company` | **placeholder — must replace** |
| Customer / principal brand names in the trust bar | `trustBar.logos` | **invented — must replace** |
| Product names, specs, ranges, accuracies | `products` | plausible but invented |
| Stats (years, units commissioned, OTD %) | `stats` | **invented — must replace** |
| Certification claims (NABL, ATEX, 3-A, EHEDG, IP69K) | throughout | **unverified — must confirm** |
| Logo | `src/components/site/wordmark.tsx` | placeholder mark |
| Product imagery | `src/components/art/sensor-art.tsx` | SVG stand-ins for photography |

The invented figures and certification claims are the risky ones — they read as
factual and would be a real problem if published unchanged.

## Structure

```
src/
  app/                    routes: / /products /industries /about /contact
  lib/content.ts          ALL site copy and product data
  components/
    art/sensor-art.tsx    technical SVG product renders
    motion/               scroll-animation primitives
    sections/             homepage sections
    site/                 nav, footer, form, shared UI
```

## Design system & themes

Tokens live in `src/app/globals.css`. **No component or SVG hardcodes a hex
value** — every colour resolves through a token, which is what lets the site
re-skin at runtime.

Three palettes ship, switchable from the dropdown in the navbar:

| Theme | Character |
| --- | --- |
| **Original** | Signal orange on warm neutral — bold, modern, product-led |
| **Navy & Gold** | Deep navy + royal blue + gold accent, solid navy header |
| **Midnight** | Dark chassis with signal cyan; renders lit against dark |

The picker writes `data-theme` on `<html>` and persists to `localStorage`. An
inline script in `layout.tsx` re-applies it before first paint, so navigating
between pages never flashes the default palette.

**To add a theme:** copy a `:root[data-theme="…"]` block in `globals.css`,
change the values, and register it in `src/lib/themes.ts`. Nothing else.

**To lock one in:** move the winning block's values into `@theme`, delete the
others, and remove `<ThemeSwitcher />` from `nav.tsx`. A public theme switcher
on the final client site reads as indecision, so it should not ship.

Notable token groups beyond the neutral ramp and accent:

- `--color-cta*` — solid buttons, kept separate from `accent` so a theme can
  have blue buttons with a gold hover
- `--color-invert*` — the dark alternating sections. In Midnight this is a
  *lighter* panel rather than a flip to white, so the rhythm survives
- `--color-art-*` — non-metal parts of the product SVGs (enclosures, tank
  walls, liquid). Without these the level sensor's tank glares white on dark
- `--nav-bg` / `--nav-bg-scrolled` — not flat colours, so they sit outside
  `@theme`

Type is Geist Sans with Geist Mono for the small uppercase technical labels
(`.label`). Section padding comes from `<Section>`, page gutters from the
`.gutter` utility — use those rather than one-off spacing so the rhythm holds.

## Scroll animation

`src/components/motion/` holds the reusable pieces:

- `SmoothScroll` — Lenis momentum scrolling, mounted once in the layout
- `Reveal` / `Stagger` / `StaggerItem` — fade-and-rise on entering the viewport
- `RevealLines` — masked line-by-line headline reveal
- `Parallax` / `ScrollScale` / `DrawLine` — scroll-linked transforms
- `ScrollHighlightText` — words light up at reading pace as you scroll
- `Counter` — spring count-up for stats

The pinned annotated product callout is `sections/spotlight.tsx`: a tall scroll
track pins the render while four annotations resolve in sequence.

**Every primitive checks `prefers-reduced-motion` and renders the static final
state when set** — Lenis doesn't mount at all in that case. Keep that contract
if you add new animated components.

## Enquiry form

`components/site/enquiry-form.tsx` has no backend. Submitting composes a
prefilled `mailto:` to `company.email`, so it works on any host with nothing
configured and no enquiry is ever silently dropped. When a real handler exists
(Formspree, Resend, an API route), replace `handleSubmit` with a fetch to it and
keep the mailto as the failure fallback.

## Deployment — GitHub Pages

`.github/workflows/deploy.yml` builds a static export and publishes it to
GitHub Pages on every push to `claude/jireh-sensing-website-ncispe` (the repo's
default branch), or on demand via **Actions → Deploy to GitHub Pages → Run
workflow**.

Live URL: **https://amanbaid99.github.io/jireh_sensing/**

### One-time setup (must be done in the GitHub UI)

**Settings → Pages → Build and deployment → Source: _GitHub Actions_.**

The workflow cannot set this itself. Until it's switched from "Deploy from a
branch" to "GitHub Actions", the deploy job fails with a "Pages site not
found"-style error even though the build succeeds.

### How the subpath works

Pages serves this as a *project* site under `/jireh_sensing/`, so assets and
links need that prefix. `actions/configure-pages` reports the correct
`base_path`, the workflow passes it in as `NEXT_PUBLIC_BASE_PATH`, and
`next.config.ts` applies it as `basePath`/`assetPrefix`.

Nothing is hardcoded to the repo name — renaming the repo, or moving to a
custom domain at the apex (where `base_path` is empty), needs no code change.
Locally the variable is unset, so `npm run dev` still serves from `/`.

`trailingSlash: true` makes the export emit `products/index.html` rather than
`products.html`, which is what Pages resolves most reliably.

### Deploying elsewhere

The export is a plain folder of static files. `npm run build` then upload
`out/` to any host — Netlify, S3, cPanel. For a host serving at the domain
root, leave `NEXT_PUBLIC_BASE_PATH` unset. Vercel works too, and you can drop
`output: "export"` there if you later want server features.
