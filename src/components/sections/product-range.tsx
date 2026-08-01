"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { products } from "@/lib/content";
import { SENSOR_ART } from "@/components/art/sensor-art";
import { Eyebrow, Section, CircleArrowLink } from "@/components/site/ui";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The product grid, modelled on the "Own your production" tiles: art on a
 * tinted panel, a hairline meta row underneath with a datasheet chip, and
 * a hover state that lifts the art rather than the whole card.
 */
export function ProductRange() {
  const featured = products.filter((p) => p.featured);

  return (
    <Section id="products" className="bg-paper">
      <div className="gutter">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <Eyebrow>The range</Eyebrow>
            </Reveal>
            <RevealLines
              as="h2"
              className="mt-6 text-headline font-medium text-ink"
              lines={["Measure anything", "on the line."]}
            />
          </div>
          <Reveal delay={0.2}>
            <CircleArrowLink href="/products" label="View the full catalogue" />
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3" gap={0.08}>
          {featured.map((product) => {
            const Art = SENSOR_ART[product.art];
            return (
              <StaggerItem key={product.slug}>
                <Link href={`/products#${product.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-lg bg-paper-cool">
                    {/* Accent dot, top-right — mirrors the reference tiles */}
                    <span className="absolute right-4 top-4 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-ink/5 transition-colors duration-500 group-hover:bg-accent">
                      <span className="h-1.5 w-1.5 rounded-full bg-ink/40 transition-colors duration-500 group-hover:bg-paper" />
                    </span>
                    <span className="label absolute left-4 top-5 z-10 text-mist">
                      {product.category}
                    </span>

                    <motion.div
                      className="px-2 pb-2 pt-10"
                      whileHover={{ scale: 1.045, y: -6 }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Art className="w-full" />
                    </motion.div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                    <div className="flex items-center gap-3">
                      <h3 className="text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
                        {product.name}
                      </h3>
                      <span className="label rounded-sm bg-paper-cool px-2 py-1 text-[0.6rem] text-slate">
                        Datasheet
                      </span>
                    </div>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden
                      className="text-mist transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-ink"
                    >
                      <path d="M7 1v10m0 0 4-4m-4 4L3 7M1 13h12" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>

                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate">
                    {product.summary}
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
