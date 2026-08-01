import type { Metadata } from "next";
import { industries, process } from "@/lib/content";
import { PageHeader } from "@/components/site/page-header";
import { Section, Eyebrow } from "@/components/site/ui";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";
import { DrawLine } from "@/components/motion/parallax";
import { CtaBlock } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Instrumentation for food and beverage, pharmaceutical, automotive, water, steel and packaging — specified around each sector's real failure modes.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sectors"
        titleLines={["Every plant fails", "in its own way."]}
        lead="A sensor that runs for a decade in a packaging hall will die in a month on a caustic CIP circuit. These are the sectors we specify for most often, and what actually drives the choice in each."
      />

      <Section>
        <div className="gutter">
          <Stagger className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3" gap={0.08}>
            {industries.map((industry, i) => (
              <StaggerItem key={industry.name}>
                <div>
                  <DrawLine />
                  <span className="label mt-5 block text-mist">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 text-xl font-medium tracking-[-0.03em] text-ink md:text-2xl">
                    {industry.name}
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                    {industry.blurb}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {industry.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full border border-accent" />
                        <span className="text-[0.9rem] text-graphite">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section className="bg-paper-warm">
        <div className="gutter">
          <Reveal>
            <Eyebrow>How an enquiry runs</Eyebrow>
          </Reveal>
          <RevealLines
            as="h2"
            className="mt-6 max-w-2xl text-headline font-medium text-ink"
            lines={["From question", "to commissioned."]}
          />
          <Stagger className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4" gap={0.09}>
            {process.map((step) => (
              <StaggerItem key={step.index}>
                <DrawLine />
                <span className="label mt-5 block text-accent">{step.index}</span>
                <h3 className="mt-3 text-lg font-medium tracking-[-0.025em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9rem] leading-relaxed text-slate">
                  {step.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <CtaBlock />
    </>
  );
}
