/**
 * Generates standalone brand assets into brand/ — SVGs and high-resolution
 * PNGs for each logo option, as the mark alone and as the full lockup.
 *
 * The site's <Wordmark> uses `currentColor` and CSS custom properties so it
 * can be themed at runtime; those don't survive outside the page, so this
 * script re-emits the same geometry with literal brand colours baked in.
 * Geometry here must stay in step with src/components/site/wordmark.tsx.
 *
 * PNGs are rasterised in headless Chromium so the lockup's Geist lettering
 * renders with the real font rather than a substitute.
 *
 *   npm i -D playwright        # not a runtime dependency
 *   node scripts/generate-brand.mjs
 */

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const NAVY = "#0B2D4D";
const GOLD = "#D4A72C";
const OUT = path.resolve("brand");

/** Mark geometry, in a 38x28 box. `A` = accent, `C` = the solid brand colour. */
const marks = {
  arcs: (C, A) => `
    <circle cx="9" cy="14" r="4" fill="${A}"/>
    <path d="M17 7a9.5 9.5 0 0 1 0 14" stroke="${A}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <path d="M22.5 3a15.5 15.5 0 0 1 0 22" stroke="${A}" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.55"/>
    <path d="M28 0.5a21 21 0 0 1 0 27" stroke="${A}" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.25"/>`,
  aperture: (C, A) => `
    <circle cx="19" cy="14" r="11" fill="none" stroke="${C}" stroke-width="2.4" stroke-dasharray="8 5.52"/>
    <circle cx="19" cy="14" r="11" fill="none" stroke="${A}" stroke-width="2.4" stroke-dasharray="8 61.11" transform="rotate(-93 19 14)"/>
    <circle cx="19" cy="14" r="3.6" fill="${A}"/>`,
  waveform: (C, A) => `
    <path d="M4 19h5V9h6v10h6V9h6v10h5" stroke="${C}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M21 19V9" stroke="${A}" stroke-width="2.4" stroke-linecap="round"/>`,
  caliper: (C, A) => `
    <path d="M13 3H6v22h7" stroke="${C}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M25 3h7v22h-7" stroke="${C}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="19" cy="14" r="4" fill="${A}"/>`,
  hex: (C, A) => `
    <path d="M30.5 14 24.75 23.96 13.25 23.96 7.5 14 13.25 4.04 24.75 4.04Z" stroke="${C}" stroke-width="2.2" stroke-linejoin="round" fill="none"/>
    <circle cx="19" cy="14" r="4.2" fill="${A}"/>`,
};

const names = {
  arcs: "signal-arcs",
  aperture: "aperture",
  waveform: "waveform",
  caliper: "caliper",
  hex: "hex-node",
};

/** Mark on its own, centred in a square canvas. */
const markSvg = (id, C = NAVY, A = GOLD) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40" role="img" aria-label="Jireh Sensing mark">
  <g transform="translate(1,6)">${marks[id](C, A)}
  </g>
</svg>
`;

/** Full lockup. Lettering stays as live text — see the note in brand/README. */
const lockupSvg = (id, C = NAVY, A = GOLD) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 28" width="210" height="28" role="img" aria-label="Jireh Sensing">
  <g>${marks[id](C, A)}
  </g>
  <text x="46" y="20" font-family="Geist, 'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="19" font-weight="600" letter-spacing="-0.9" fill="${C}">JIREH</text>
  <text x="114" y="20" font-family="Geist, 'Helvetica Neue', Helvetica, Arial, sans-serif" font-size="19" font-weight="300" letter-spacing="-0.5" fill="${C}" opacity="0.72">SENSING</text>
</svg>
`;

async function main() {
  await mkdir(path.join(OUT, "svg"), { recursive: true });
  await mkdir(path.join(OUT, "png"), { recursive: true });

  for (const id of Object.keys(marks)) {
    const n = names[id];
    await writeFile(path.join(OUT, "svg", `${n}-mark.svg`), markSvg(id));
    await writeFile(path.join(OUT, "svg", `${n}-lockup.svg`), lockupSvg(id));
    // One-colour variants for stamping, embroidery and TM filings
    await writeFile(
      path.join(OUT, "svg", `${n}-mark-black.svg`),
      markSvg(id, "#000000", "#000000"),
    );
  }
  console.log("SVGs written");

  // ---- Rasterise ----------------------------------------------------
  const { chromium } = await import("playwright");
  // CHROMIUM_PATH lets a sandbox point at a preinstalled browser instead of
  // downloading one; normal machines just use Playwright's bundled Chromium.
  const browser = await chromium.launch(
    process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {},
  );
  const page = await browser.newPage({ deviceScaleFactor: 1 });

  for (const id of Object.keys(marks)) {
    const n = names[id];

    // Mark: 1200x1200 on white, generous margin
    await page.setViewportSize({ width: 1200, height: 1200 });
    await page.setContent(
      `<body style="margin:0;background:#fff;display:flex;align-items:center;justify-content:center;height:1200px">
         <div style="width:820px">${markSvg(id).replace('width="40" height="40"', 'width="100%"')}</div>
       </body>`,
    );
    await page.screenshot({ path: path.join(OUT, "png", `${n}-mark-1200.png`) });

    // Lockup: wide, on white, with the real Geist webfont
    await page.setViewportSize({ width: 2000, height: 560 });
    await page.setContent(
      `<html><head>
         <link rel="preconnect" href="https://fonts.googleapis.com">
         <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
         <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;600&display=swap" rel="stylesheet">
       </head>
       <body style="margin:0;background:#fff;display:flex;align-items:center;justify-content:center;height:560px">
         <div style="width:1700px">${lockupSvg(id).replace('width="210" height="28"', 'width="100%"')}</div>
       </body></html>`,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.screenshot({
      path: path.join(OUT, "png", `${n}-lockup-2000.png`),
    });
    console.log("rendered", n);
  }

  // Contact sheet of all five marks, for side-by-side comparison
  await page.setViewportSize({ width: 1600, height: 460 });
  await page.setContent(
    `<html><head>
       <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;500;600&display=swap" rel="stylesheet">
     </head>
     <body style="margin:0;background:#fff;font-family:Geist,Arial,sans-serif;height:460px;display:flex;align-items:center;justify-content:center;gap:26px">
       ${Object.keys(marks)
         .map(
           (id) => `<div style="text-align:center;width:270px">
              <div style="width:160px;margin:0 auto">${markSvg(id).replace('width="40" height="40"', 'width="100%"')}</div>
              <div style="margin-top:22px;font-size:17px;font-weight:500;color:${NAVY}">${names[id].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</div>
            </div>`,
         )
         .join("")}
     </body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, "png", "all-marks.png") });

  await browser.close();
  console.log("done →", OUT);
}

main();
