"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  logoOptions,
  DEFAULT_LOGO,
  LOGO_STORAGE_KEY,
  type LogoOption,
} from "@/lib/logos";
import { LogoMark } from "./wordmark";

/**
 * Logo picker for client review — swaps the mark live so options can be
 * judged in place rather than on a moodboard.
 *
 * TODO: remove once a mark is signed off, and delete the unused marks
 * from wordmark.tsx. See README → Logo options.
 */

let listeners: Array<() => void> = [];

function subscribe(callback: () => void) {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((l) => l !== callback);
  };
}

function emit() {
  for (const l of listeners) l();
}

const getSnapshot = () =>
  document.documentElement.getAttribute("data-logo") ?? DEFAULT_LOGO;
const getServerSnapshot = () => DEFAULT_LOGO;

export function LogoSwitcher() {
  const active = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const apply = (option: LogoOption) => {
    document.documentElement.setAttribute("data-logo", option.id);
    try {
      localStorage.setItem(LOGO_STORAGE_KEY, option.id);
    } catch {
      // Private browsing — the choice still applies for this page view
    }
    emit();
    setOpen(false);
  };

  const current = logoOptions.find((o) => o.id === active) ?? logoOptions[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Logo: ${current.name}. Change logo`}
        className="flex items-center gap-2 rounded-full border border-nav-border px-3 py-1.5 text-nav-fg transition-colors duration-300 hover:border-accent"
      >
        <LogoMark id={current.id} className="h-4 w-auto" />
        <span className="label hidden xl:inline">Logo</span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden
        >
          <path d="M1 3.5L5 7l4-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+0.6rem)] z-50 w-80 origin-top-right overflow-hidden rounded-xl border border-line bg-paper p-1.5 text-ink shadow-[0_16px_50px_-12px_rgb(0_0_0/0.25)]"
          >
            <li className="label px-3 pb-2 pt-2.5 text-mist">Logo options</li>
            {logoOptions.map((option) => {
              const isActive = option.id === active;
              return (
                <li key={option.id}>
                  <button
                    role="option"
                    aria-selected={isActive}
                    onClick={() => apply(option)}
                    className={`flex w-full items-center gap-3.5 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive ? "bg-paper-cool" : "hover:bg-paper-cool"
                    }`}
                  >
                    <LogoMark id={option.id} className="h-6 w-auto shrink-0" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9rem] tracking-[-0.01em]">
                        {option.name}
                      </span>
                      <span className="block truncate text-[0.75rem] text-slate">
                        {option.description}
                      </span>
                    </span>
                    {isActive && (
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0 text-accent">
                        <path d="M2 7.5L5.5 11L12 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
