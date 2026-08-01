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

## Design system

**Palette: Navy & Gold** — deep navy `#0B2D4D`, royal blue `#1565C0` buttons,
gold `#D4A72C` as an accent only (never a surface), cool silver `#F1F4F7`
technical sections, charcoal body text. Solid navy header.

Tokens live in `src/app/globals.css` under `@theme`. **No component or SVG
hardcodes a hex value** — every colour resolves through a token, so re-skinning
means editing that one block and nothing else.

### The rejected palettes

Two other directions were built and reviewed: **Original** (signal orange on
warm neutral) and **Midnight** (dark chassis, signal cyan). Both are preserved
in full on the **`theme-options`** branch, together with a live dropdown that
switches between all three:

```bash
git checkout theme-options && npm install && npm run dev
```

That branch is a frozen snapshot for reference — don't build on it. To revive a
palette, copy its `:root[data-theme="…"]` block from that branch's
`globals.css` into `@theme` here.

Notable token groups beyond the neutral ramp and accent:

- `--color-cta*` — solid buttons, kept separate from `accent`: here that's a
  royal blue button with a gold hover, which `accent` alone couldn't express.
  Note the hover foreground is navy — white on gold fails contrast badly
- `--color-invert*` — the alternating navy sections (spotlight, stats, footer)
- `--color-art-*` — non-metal parts of the product SVGs (enclosures, tank
  walls, liquid), which need to track the palette rather than stay fixed
- `--nav-bg` / `--nav-bg-scrolled` — not flat colours, so they sit outside
  `@theme`

Type is Geist Sans with Geist Mono for the small uppercase technical labels
(`.label`). Section padding comes from `<Section>`, page gutters from the
`.gutter` utility — use those rather than one-off spacing so the rhythm holds.

## Logo options

Five candidate marks ship, switchable from the picker in the navbar:

| Mark | Idea |
| --- | --- |
| **Signal Arcs** | Emission radiating from a sensing point |
| **Aperture** | Segmented lens ring — vision, precision |
| **Waveform** | Square-wave trace — the signal itself |
| **Caliper** | Measurement between two limits |
| **Hex Node** | Fitting profile around a sensing point |

All five live in `wordmark.tsx`, each drawn inside the same 34×28 slot so the
lockup and the position of "JIREH" never shift between them. They are all in
the DOM and gated by CSS on `<html data-logo>`, set by a pre-paint script — so
the chosen mark is correct on the first painted frame rather than swapping in
after hydration.

**To lock one in:** delete the other four `<g data-logo-mark>` blocks from
`wordmark.tsx`, remove the `data-logo` CSS block from `globals.css`, drop
`<LogoSwitcher />` from `nav.tsx`, and delete `logo-switcher.tsx` /
`lib/logos.ts`. The picker is a review tool and should not ship.

### Can these be used legally?

Not legal advice — but the position is straightforward:

- **Copyright: clear.** Every mark is an original geometric construction drawn
  for this project (circles, arcs, a polygon, stroked paths). None is traced
  from or derived from an existing logo, so there is no third-party copyright
  to license. They are the client's to use.
- **Font: clear.** The wordmark is set in **Geist**, released by Vercel under
  the **SIL Open Font License 1.1**, which permits commercial use and
  explicitly covers logos. Converting the lettering to outlines (normal for a
  final logo) is fine. The only OFL restrictions that matter here are that you
  can't sell the font itself, and any *modified font files* you redistribute
  must stay under OFL and drop the reserved name — neither applies to using it
  in a logo.
- **Trademark: the actual open question.** Copyright covers whether you may
  *use* the artwork; trademark covers whether you may *own* it as a brand in
  your class of trade. "Jireh" is used by many businesses, so before printing
  it on anything, run a trademark search in the operating jurisdiction (in
  India, the IP India public search) for the relevant Nice class — Class 9
  covers measuring/sensing instruments. If the client wants exclusivity, that's
  a registration, and worth an attorney's hour.

The practical risk isn't the artwork, it's the name.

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
