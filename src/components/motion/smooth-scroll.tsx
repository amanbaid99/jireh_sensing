"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Momentum scrolling. Everything else on the page is driven by scroll
 * progress, so easing the scroll itself is what makes the reveals feel
 * physical rather than snappy.
 *
 * Bails out entirely for users who ask for reduced motion — they get
 * plain native scrolling and the static end-state of every animation.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 1.6,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // Let in-page anchors ride the same easing.
    // Matching on the resolved pathname rather than a literal `href^="#"`
    // matters once basePath is set: a link written as `/#capabilities`
    // renders as `/jireh_sensing/#capabilities`, which no longer starts
    // with a hash but is still the same page.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;

      const anchor = (e.target as HTMLElement)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank") return;

      const hash = anchor.hash;
      if (!hash || hash === "#") return;
      // `anchor.pathname`/`origin` are the browser-resolved absolute values
      if (
        anchor.origin !== window.location.origin ||
        anchor.pathname.replace(/\/$/, "") !==
          window.location.pathname.replace(/\/$/, "")
      ) {
        return;
      }

      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -80 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
