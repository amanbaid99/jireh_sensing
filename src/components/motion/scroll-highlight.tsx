"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

/**
 * Big statement paragraph where each word lights from muted to full ink
 * as the block travels through the viewport — the effect on the Dronea
 * reference. Reading pace and scroll pace get coupled, which is what
 * makes people actually read the sentence instead of skimming past it.
 */
export function ScrollHighlightText({
  text,
  className = "",
  accentWords = [],
}: {
  text: string;
  className?: string;
  /** Words rendered in the accent colour once lit (match is case-insensitive). */
  accentWords?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    // Start once the block is well into view, finish before it exits
    offset: ["start 0.85", "start 0.28"],
  });

  const words = text.split(" ");
  // Normalise both sides so trailing punctuation ("downtime,") still matches
  const normalise = (w: string) => w.toLowerCase().replace(/[^a-z0-9-]/gi, "");
  const accentSet = new Set(accentWords.map(normalise));
  const isAccent = (w: string) => accentSet.has(normalise(w));

  if (reduced) {
    return (
      <p ref={ref} className={className}>
        {words.map((word, i) => (
          <span key={i} className={isAccent(word) ? "text-accent" : "text-ink"}>
            {word}{" "}
          </span>
        ))}
      </p>
    );
  }

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            accent={isAccent(word)}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      {/* Ghost copy holds the layout so nothing reflows as opacity animates */}
      <span className="opacity-0">{children}</span>
      <motion.span
        style={{ opacity }}
        className={`absolute inset-0 ${accent ? "text-accent" : "text-ink"}`}
      >
        {children}
      </motion.span>
    </span>
  );
}
