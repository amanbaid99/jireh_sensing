"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { nav, company } from "@/lib/content";
import { Wordmark } from "./wordmark";
import { ThemeSwitcher } from "./theme-switcher";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    // Hide on the way down, reveal the moment the user scrolls back up —
    // keeps the CTA reachable without the bar sitting over the hero.
    setHidden(latest > previous && latest > 260 && !open);
  });

  // Lock body scroll behind the mobile sheet
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundColor:
            scrolled || open ? "var(--nav-bg-scrolled)" : "var(--nav-bg)",
        }}
        className={`fixed inset-x-0 top-0 z-50 text-nav-fg transition-colors duration-500 ${
          scrolled || open
            ? "border-b border-nav-border backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <div className="gutter flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="relative z-10" aria-label={`${company.name} home`}>
            <Wordmark className="h-6 w-auto md:h-7" />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-[0.9rem] tracking-[-0.01em] opacity-70 transition-opacity hover:opacity-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />

            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-[0.85rem] text-cta-fg transition-colors hover:bg-cta-hover hover:text-cta-hover-fg md:inline-flex"
            >
              Request a quote
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="M1 6h9M6.5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-6">
                <motion.span
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 top-0 h-[1.5px] bg-nav-fg"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-nav-fg"
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-paper pt-16 lg:hidden"
          >
            <nav className="gutter flex flex-col pt-8">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-5 text-3xl tracking-[-0.03em]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="pt-8"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-cta px-6 py-4 text-cta-fg"
                >
                  Request a quote
                </Link>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-6 block label text-slate">
                  {company.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
