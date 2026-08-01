"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  themes,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/themes";

/**
 * The active theme lives on <html data-theme>, set by the pre-paint script
 * before React ever runs. Reading it through useSyncExternalStore (rather
 * than an effect that calls setState) keeps the picker in step with the DOM
 * and gives hydration a correct server snapshot.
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
  document.documentElement.getAttribute("data-theme") ?? DEFAULT_THEME;

// The server has no DOM, and the markup is always built with the default
const getServerSnapshot = () => DEFAULT_THEME;

/**
 * Theme picker for client review — lets them cycle palettes on the live
 * site rather than comparing screenshots.
 *
 * TODO: remove (or gate behind a query param) once a palette is signed
 * off. Shipping a public theme switcher on the final site would read as
 * indecision rather than polish.
 */
export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const active = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click and on Escape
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

  const apply = (theme: Theme) => {
    if (theme.id === DEFAULT_THEME) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme.id);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    } catch {
      // Private browsing — the theme still applies for this page view
    }
    emit();
    setOpen(false);
  };

  const current = themes.find((t) => t.id === active) ?? themes[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Theme: ${current.name}. Change theme`}
        className={`flex items-center gap-2.5 rounded-full border border-nav-border text-nav-fg transition-colors duration-300 hover:border-accent ${
          compact ? "px-3 py-2" : "px-3.5 py-2"
        }`}
      >
        <Swatches theme={current} />
        {!compact && (
          <span className="label hidden lg:inline">{current.name}</span>
        )}
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          aria-hidden
        >
          <path
            d="M1 3.5L5 7l4-3.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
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
            className="absolute right-0 top-[calc(100%+0.6rem)] z-50 w-72 origin-top-right overflow-hidden rounded-xl border border-line bg-paper p-1.5 shadow-[0_16px_50px_-12px_rgb(0_0_0/0.25)]"
          >
            <li className="label px-3 pb-2 pt-2.5 text-mist">
              Palette preview
            </li>
            {themes.map((theme) => {
              const isActive = theme.id === active;
              return (
                <li key={theme.id}>
                  <button
                    role="option"
                    aria-selected={isActive}
                    onClick={() => apply(theme)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                      isActive ? "bg-paper-cool" : "hover:bg-paper-cool"
                    }`}
                  >
                    <Swatches theme={theme} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9rem] tracking-[-0.01em] text-ink">
                        {theme.name}
                      </span>
                      <span className="block truncate text-[0.75rem] text-slate">
                        {theme.description}
                      </span>
                    </span>
                    {isActive && (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 14 14"
                        fill="none"
                        aria-hidden
                        className="shrink-0 text-accent"
                      >
                        <path
                          d="M2 7.5L5.5 11L12 3.5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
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

/** Three overlapping dots previewing surface / primary / accent. */
function Swatches({ theme }: { theme: Theme }) {
  return (
    <span className="flex shrink-0 items-center -space-x-1.5">
      {theme.swatches.map((color, i) => (
        <span
          key={i}
          className="h-3.5 w-3.5 rounded-full ring-1 ring-black/12"
          style={{ background: color, zIndex: 3 - i }}
        />
      ))}
    </span>
  );
}
