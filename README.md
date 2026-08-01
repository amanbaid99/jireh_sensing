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

Tokens live in `src/app/globals.css` under `@theme`. The palette is strict
neutral plus one accent — **swap `--color-accent` alone to re-skin the whole
site** to the client's real brand colour.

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

## Deployment

Static-friendly — no server-side data fetching. Deploys to Vercel or Netlify
as-is. For shared hosting, add `output: "export"` to `next.config.ts` and serve
the `out/` directory.
