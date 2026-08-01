"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { PressureSensorArt } from "@/components/art/sensor-art";
import { Eyebrow } from "@/components/site/ui";

/**
 * Sticky annotated product callout.
 *
 * A tall scroll track pins the product render while four annotations
 * resolve one at a time — the technical-drawing device from the Dronea
 * reference, driven by scroll progress instead of a timer so the user
 * controls the pace.
 */

/**
 * `leader` runs from just outside the label block inward to the feature it
 * points at, in the art's 0–100 coordinate space — so left-hand labels
 * must start low and right-hand labels high, matching their own side.
 */
const ANNOTATIONS = [
  {
    label: "Ceramic measuring cell",
    body: "Dry cell with no fill fluid — survives overpressure and cavitation without a step change in output.",
    side: "left" as const,
    top: "14%",
    leader: { x1: 37, y1: 21, x2: 46, y2: 25 },
  },
  {
    label: "Backlit local display",
    body: "Readable at a glance from the walkway, rotatable through 330° so it faces the operator however it lands.",
    side: "right" as const,
    top: "30%",
    leader: { x1: 63, y1: 35, x2: 55, y2: 33 },
  },
  {
    label: "Hex process connection",
    body: "G½ and NPT½ as standard, flush diaphragm variants for viscous and crystallising media.",
    side: "left" as const,
    top: "60%",
    leader: { x1: 37, y1: 67, x2: 45, y2: 69 },
  },
  {
    label: "316L wetted parts",
    body: "Material certificates supplied on request, with Tri-clamp hygienic options for CIP circuits.",
    side: "right" as const,
    top: "78%",
    leader: { x1: 63, y1: 85, x2: 55, y2: 84 },
  },
];

export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section className="bg-invert text-invert-fg">
      {/* Tall track: 4 annotation beats + a lead-in and lead-out */}
      <div ref={ref} className="relative h-[420vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="gutter">
            <div className="mb-6 md:mb-10">
              <Eyebrow tone="light">In detail — Pressure transmitter</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-title font-medium tracking-[-0.03em] md:text-[2.6rem]">
                Built for the process, not the catalogue photo.
              </h2>
            </div>

            <div className="relative mx-auto w-full max-w-3xl">
              <PressureSensorArt className="w-full" />

              {/* Leader lines drawn over the art */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden
              >
                {ANNOTATIONS.map((a, i) => (
                  <Leader
                    key={i}
                    index={i}
                    progress={scrollYProgress}
                    line={a.leader}
                    reduced={!!reduced}
                  />
                ))}
              </svg>

              {/* Annotation blocks */}
              {ANNOTATIONS.map((a, i) => (
                <Annotation
                  key={i}
                  index={i}
                  progress={scrollYProgress}
                  data={a}
                  reduced={!!reduced}
                />
              ))}
            </div>
          </div>

          {/* Progress indicator */}
          <div className="gutter absolute inset-x-0 bottom-8 flex items-center gap-3">
            {ANNOTATIONS.map((_, i) => (
              <Tick key={i} index={i} progress={scrollYProgress} reduced={!!reduced} />
            ))}
            <span className="label ml-2 text-invert-fg/35">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Each annotation owns a quarter of the scroll track, with a short fade tail. */
const bandFor = (i: number) => {
  const size = 1 / ANNOTATIONS.length;
  const start = i * size;
  return [start, start + size * 0.3, start + size * 0.85, start + size] as const;
};

function Annotation({
  index,
  progress,
  data,
  reduced,
}: {
  index: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  data: (typeof ANNOTATIONS)[number];
  reduced: boolean;
}) {
  const [a, b, c, d] = bandFor(index);
  const opacity = useTransform(progress, [a, b, c, d], [0, 1, 1, 0]);
  const x = useTransform(
    progress,
    [a, b],
    [data.side === "left" ? -24 : 24, 0],
  );

  const positional =
    data.side === "left"
      ? "left-0 md:-left-4 lg:-left-16 items-start text-left"
      : "right-0 md:-right-4 lg:-right-16 items-end text-right";

  return (
    <motion.div
      style={
        reduced
          ? { opacity: 1, top: data.top }
          : { opacity, x, top: data.top }
      }
      className={`absolute z-10 flex w-[46%] max-w-[15rem] flex-col md:w-[38%] ${positional}`}
    >
      <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="mt-2 text-[0.95rem] font-medium tracking-[-0.02em] text-invert-fg md:text-[1.05rem]">
        {data.label}
      </h3>
      <p className="mt-1.5 text-[0.78rem] leading-relaxed text-invert-fg/50 md:text-[0.85rem]">
        {data.body}
      </p>
    </motion.div>
  );
}

function Leader({
  index,
  progress,
  line,
  reduced,
}: {
  index: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  line: { x1: number; y1: number; x2: number; y2: number };
  reduced: boolean;
}) {
  const [a, b, c, d] = bandFor(index);
  const opacity = useTransform(progress, [a, b, c, d], [0, 0.65, 0.65, 0]);
  const pathLength = useTransform(progress, [a, b], [0, 1]);

  return (
    <>
      <motion.line
        x1={line.x1}
        y1={line.y1}
        x2={line.x2}
        y2={line.y2}
        stroke="var(--color-accent)"
        strokeWidth="0.25"
        vectorEffect="non-scaling-stroke"
        style={reduced ? { opacity: 0.65 } : { opacity, pathLength }}
      />
      <motion.circle
        cx={line.x2}
        cy={line.y2}
        r="0.55"
        fill="var(--color-accent)"
        style={reduced ? { opacity: 1 } : { opacity }}
      />
    </>
  );
}

function Tick({
  index,
  progress,
  reduced,
}: {
  index: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  reduced: boolean;
}) {
  const [a, b, c, d] = bandFor(index);
  const width = useTransform(progress, [a, b, c, d], [14, 34, 34, 14]);
  const opacity = useTransform(progress, [a, b, c, d], [0.25, 1, 1, 0.25]);

  return (
    <motion.span
      style={reduced ? { width: 20, opacity: 0.5 } : { width, opacity }}
      className="h-px bg-accent"
    />
  );
}
