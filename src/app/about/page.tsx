import type { Metadata } from "next";
import { company, stats, capabilities } from "@/lib/content";
import { PageHeader } from "@/components/site/page-header";
import { Section, Eyebrow } from "@/components/site/ui";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ScrollHighlightText } from "@/components/motion/scroll-highlight";
import { Counter } from "@/components/motion/counter";
import { DrawLine, Parallax } from "@/components/motion/parallax";
import { VisionSensorArt } from "@/components/art/sensor-art";
import { CtaBlock } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About",
  description: `${company.name} supplies and supports industrial sensing and instrumentation — application engineering, calibration and on-site commissioning.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        titleLines={["Engineers who have", "stood on the floor."]}
        lead={`${company.name} exists because too much instrumentation is sold on price and part number, then abandoned at the gate. We specify against the process, we calibrate what we ship, and we turn up when it's being commissioned.`}
      />

      <Section>
        <div className="gutter">
          <Reveal>
            <Eyebrow>Our position</Eyebrow>
          </Reveal>
          <div className="mt-10 max-w-4xl">
            <ScrollHighlightText
              text="We are not the cheapest supplier on any given line item, and we don't try to be. What we sell is the confidence that the number on the screen is the number in the pipe."
              accentWords={["confidence", "pipe."]}
              className="text-[1.5rem] font-medium leading-[1.3] tracking-[-0.03em] sm:text-[2rem] md:text-[2.6rem]"
            />
          </div>
        </div>
      </Section>

      <Section className="bg-invert text-invert-fg">
        <div className="gutter">
          <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="border-t border-invert-fg/15 pt-6">
                  <div className="text-[2.75rem] font-medium tracking-[-0.045em] md:text-[3.5rem]">
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.value % 1 !== 0 ? 1 : 0}
                    />
                  </div>
                  <p className="mt-2 max-w-[16rem] text-[0.9rem] leading-relaxed text-invert-fg/50">
                    {stat.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-1/3 hidden w-[36rem] opacity-[0.14] lg:block"
        >
          <Parallax speed={0.14}>
            <VisionSensorArt className="w-full" />
          </Parallax>
        </div>

        <div className="gutter relative">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>What we hold ourselves to</Eyebrow>
              </Reveal>
              <RevealLines
                as="h2"
                className="mt-6 text-headline font-medium text-ink"
                lines={["Six commitments,", "not slogans."]}
              />
            </div>
            <Reveal delay={0.15} className="lg:pt-4">
              <p className="max-w-xl text-lead text-graphite">
                These are the things a customer can hold us to on a bad day —
                which is the only day the promises matter.
              </p>
            </Reveal>
          </div>

          <Stagger className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2" gap={0.09}>
            {capabilities.map((item) => (
              <StaggerItem key={item.index}>
                <div className="grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[4rem_1fr]">
                  <span className="label pt-5 text-mist">{item.index}</span>
                  <div>
                    <DrawLine />
                    <h3 className="mt-5 text-xl font-medium tracking-[-0.025em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-slate">
                      {item.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
