import type { NextConfig } from "next";

/**
 * GitHub Pages serves this repo as a *project* page, at
 * https://amanbaid99.github.io/jireh_sensing/ — so every asset and link has
 * to be prefixed with that subpath. The deploy workflow sets
 * NEXT_PUBLIC_BASE_PATH; locally it's empty so `npm run dev` still serves
 * from the root, and it stays empty if the site later moves to a custom
 * domain at the apex.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Emit a plain HTML/CSS/JS bundle into out/ — no Node server on Pages.
  output: "export",

  basePath,
  assetPrefix: basePath || undefined,

  // Emit out/products/index.html rather than out/products.html. Pages serves
  // directory-style URLs most reliably.
  trailingSlash: true,

  // The optimizer needs a running server; there is none. We don't use
  // next/image today, but this keeps the export from failing if someone adds it.
  images: { unoptimized: true },
};

export default nextConfig;
