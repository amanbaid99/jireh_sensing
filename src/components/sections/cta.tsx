import { ctaBlock, company } from "@/lib/content";
import { Eyebrow, Section, ButtonLink } from "@/components/site/ui";
import { Reveal, RevealLines } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/parallax";
import { TemperatureSensorArt } from "@/components/art/sensor-art";

export function CtaBlock() {
  return (
    <Section className="relative overflow-hidden bg-paper">
      {/* Drifting product art, low contrast so it never fights the copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 hidden w-[42rem] -translate-y-1/2 opacity-[0.16] lg:block"
      >
        <Parallax speed={0.12}>
          <TemperatureSensorArt className="w-full" />
        </Parallax>
      </div>

      <div className="gutter relative">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>{ctaBlock.eyebrow}</Eyebrow>
          </Reveal>
          <RevealLines
            as="h2"
            className="mt-6 text-headline font-medium text-ink"
            lines={ctaBlock.headlineLines}
          />
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lead text-graphite">{ctaBlock.body}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href={ctaBlock.cta.href}>{ctaBlock.cta.label}</ButtonLink>
              <a
                href={`tel:${company.phone.replace(/\s/g, "")}`}
                className="link-underline text-[0.95rem] text-graphite"
              >
                or call {company.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
