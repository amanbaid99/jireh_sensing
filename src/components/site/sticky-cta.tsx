"use client";

import Link from "next/link";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { ArrowIcon } from "./ui";

/**
 * Floating status bar — the "P1 Batch III / Configure Now" device from the
 * reference. Appears once the visitor is committed (past the hero) and
 * retracts near the footer so it never covers the real footer CTA.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setVisible(p > 0.12 && p < 0.88);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 hidden md:block"
        >
          <div className="gutter pb-5">
            <div className="mx-auto flex max-w-3xl items-center justify-between gap-6 rounded-full border border-line bg-paper/90 py-2.5 pl-6 pr-2.5 shadow-[0_8px_40px_-12px_rgba(10,10,11,0.18)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-readout animate-signal" />
                <p className="text-[0.9rem] tracking-[-0.01em] text-graphite">
                  Engineers available now — most enquiries answered same day
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-[0.875rem] text-cta-fg transition-colors hover:bg-cta-hover hover:text-cta-hover-fg"
              >
                Request a quote
                <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Hairline scroll progress bar pinned to the very top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent"
    />
  );
}
