"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValueEvent,
} from "motion/react";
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

  // The product drifts and settles across the pin. Without this the frame
  // is visually frozen between beats, which reads as "page over" — the
  // single biggest reason this section felt like the end.
  const artY = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const artScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.97]);

  return (
    <section className="bg-invert text-invert-fg">
      {/* Tall track: 4 annotation beats. Kept tighter than it looks —
          much longer and the pin outstays its welcome. */}
      <div ref={ref} className="relative h-[340vh]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="gutter">
            <div className="mb-4 md:mb-8">
              <Eyebrow tone="light">In detail — Pressure transmitter</Eyebrow>
              <h2 className="mt-5 max-w-2xl text-title font-medium tracking-[-0.03em] md:text-[2.6rem]">
                Built for the process, not the catalogue photo.
              </h2>

              {/* Progress lives up here with the copy, where the eye
                  already is — and clear of the floating CTA bar, which
                  was covering the old bottom-left cue. */}
              <ScrollCue progress={scrollYProgress} reduced={!!reduced} />
            </div>

            <motion.div
              style={reduced ? undefined : { y: artY, scale: artScale }}
              className="relative mx-auto w-full max-w-3xl"
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Each annotation owns a quarter of the track, but the bands deliberately
 * OVERLAP their neighbours: the previous one is still fading as the next
 * arrives. Without the overlap there was a dead frame between every beat
 * where nothing was lit, and a dead frame reads as "nothing more here".
 */
const bandFor = (i: number) => {
  const size = 1 / ANNOTATIONS.length;
  const start = i * size;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  return [
    clamp(start - size * 0.12),
    clamp(start + size * 0.2),
    clamp(start + size * 0.86),
    clamp(start + size * 1.12),
  ] as const;
};

/**
 * Explicit "there are four of these and you're on the first" affordance:
 * a step counter, a segmented bar that fills, and a nudging chevron that
 * retires once the visitor has actually started moving.
 */
function ScrollCue({
  progress,
  reduced,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  reduced: boolean;
}) {
  const [step, setStep] = useState(1);
  const [engaged, setEngaged] = useState(false);

  useMotionValueEvent(progress, "change", (p: number) => {
    setStep(Math.min(ANNOTATIONS.length, Math.floor(p * ANNOTATIONS.length) + 1));
    setEngaged(p > 0.06);
  });

  return (
    <div className="mt-7 flex items-center gap-4">
      <span className="label tabular-nums text-invert-fg/70">
        {String(step).padStart(2, "0")}
        <span className="text-invert-fg/30"> / {String(ANNOTATIONS.length).padStart(2, "0")}</span>
      </span>

      <span className="flex items-center gap-1.5" aria-hidden>
        {ANNOTATIONS.map((_, i) => (
          <Segment key={i} index={i} progress={progress} reduced={reduced} />
        ))}
      </span>

      <motion.span
        className="flex items-center gap-1.5 text-invert-fg/45"
        animate={{ opacity: engaged ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        <span className="label">Keep scrolling</span>
        <motion.svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
          animate={reduced ? undefined : { y: [0, 3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M6 1v9m0 0L2 6.5M6 10l4-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </motion.span>
    </div>
  );
}

/** One bar of the progress track — fills as its beat is reached. */
function Segment({
  index,
  progress,
  reduced,
}: {
  index: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  reduced: boolean;
}) {
  const size = 1 / ANNOTATIONS.length;
  const scaleX = useTransform(
    progress,
    [index * size, (index + 1) * size],
    [0, 1],
  );

  return (
    <span className="relative block h-[3px] w-9 overflow-hidden rounded-full bg-invert-fg/15">
      <motion.span
        style={reduced ? { transform: "scaleX(1)" } : { scaleX }}
        className="absolute inset-0 origin-left rounded-full bg-accent"
      />
    </span>
  );
}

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
