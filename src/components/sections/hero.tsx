"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { ButtonLink } from "@/components/site/ui";
import { ProximitySensorArt } from "@/components/art/sensor-art";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The whole hero recedes as the next section rises over it
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const [line1, line2] = hero.headlineLines;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-paper pt-28 md:pt-36 lg:pt-40"
    >
      {/* Faint technical grid — reads as engineering drawing paper */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-grid) 1px, transparent 1px), linear-gradient(to bottom, var(--color-grid) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, black 20%, transparent 75%)",
        }}
      />

      <motion.div
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
        className="gutter relative"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center justify-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-signal" />
            <span className="label text-slate">{hero.eyebrow}</span>
          </motion.div>

          <h1 className="mt-7 text-display font-medium text-ink">
            {[line1, line2].map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${line === hero.accentWord ? "text-accent" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.15, delay: 0.12 + i * 0.11, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
            className="mx-auto mt-8 max-w-2xl text-lead text-graphite"
          >
            {hero.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.58, ease: EASE }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      {/* Product render */}
      <motion.div
        style={reduced ? undefined : { y: artY, scale: artScale }}
        className="relative mt-4 md:-mt-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
        >
          <ProximitySensorArt className="mx-auto w-full max-w-5xl" />
        </motion.div>
      </motion.div>

      {/* Spec ticker along the bottom edge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="relative border-y border-line bg-paper/60 backdrop-blur-sm"
      >
        <div className="gutter flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-4">
          {hero.ticker.map((item) => (
            <span key={item} className="label flex items-center gap-2.5 text-slate">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
