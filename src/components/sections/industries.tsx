"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { industries } from "@/lib/content";
import { Eyebrow, Section } from "@/components/site/ui";
import { Reveal, RevealLines } from "@/components/motion/reveal";

/**
 * Accordion-style industry list. Rows expand on hover (pointer) or tap
 * (touch) rather than all showing at once — keeps the section quiet until
 * the visitor points at the sector that's actually theirs.
 */
export function Industries() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <Section className="bg-paper">
      <div className="gutter">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>Where we work</Eyebrow>
            </Reveal>
            <RevealLines
              as="h2"
              className="mt-6 text-headline font-medium text-ink"
              lines={["Sectors we", "know well."]}
            />
            <Reveal delay={0.2}>
              <p className="mt-7 max-w-md text-[1rem] leading-relaxed text-slate">
                Each of these brings its own failure mode — washdown chemistry,
                weld fields, radiant heat, submersion. Knowing them in advance
                is most of the specification work.
              </p>
            </Reveal>
          </div>

          <div className="border-t border-line">
            {industries.map((industry, i) => (
              <Reveal key={industry.name} delay={i * 0.05} amount={0.4}>
                <div
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(active === i ? null : i)}
                  className="group cursor-pointer border-b border-line py-6"
                >
                  <div className="flex items-baseline justify-between gap-6">
                    <div className="flex items-baseline gap-5">
                      <span className="label text-mist">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`text-xl font-medium tracking-[-0.03em] transition-colors duration-300 md:text-2xl ${
                          active === i ? "text-ink" : "text-graphite"
                        }`}
                      >
                        {industry.name}
                      </h3>
                    </div>
                    <motion.span
                      animate={{ rotate: active === i ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="shrink-0 text-mist"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                        <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      </svg>
                    </motion.span>
                  </div>

                  <AnimatePresence initial={false}>
                    {active === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-0 pt-4 md:pl-[3.6rem]">
                          <p className="max-w-lg text-[0.95rem] leading-relaxed text-slate">
                            {industry.blurb}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {industry.points.map((point) => (
                              <li
                                key={point}
                                className="label rounded-full border border-line px-3 py-1.5 text-slate"
                              >
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
