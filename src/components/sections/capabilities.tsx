import { capabilities } from "@/lib/content";
import { Eyebrow, Section } from "@/components/site/ui";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";
import { DrawLine } from "@/components/motion/parallax";

/**
 * Numbered capability grid — the 001/002 index treatment from the
 * Digital Casting reference. Each cell has its own drawn rule so the
 * grid assembles row by row as you scroll into it.
 */
export function Capabilities() {
  return (
    <Section id="capabilities" className="bg-paper">
      <div className="gutter">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow>What you get</Eyebrow>
            </Reveal>
            <RevealLines
              as="h2"
              className="mt-6 text-headline font-medium text-ink"
              lines={["Fewer surprises", "on the plant floor."]}
            />
          </div>
          <Reveal delay={0.15} className="lg:pt-4">
            <p className="max-w-xl text-lead text-graphite">
              Anyone can ship a part number against a datasheet. The value is in
              knowing which part will still be reading true after two years of
              caustic washdown, and being there when it isn&rsquo;t.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-24" gap={0.09}>
          {capabilities.map((item) => (
            <StaggerItem key={item.index}>
              <div className="grid grid-cols-[3rem_1fr] gap-4 md:grid-cols-[4rem_1fr]">
                <span className="label pt-5 text-mist">{item.index}</span>
                <div>
                  <DrawLine />
                  <h3 className="mt-5 text-xl font-medium tracking-[-0.025em] text-ink md:text-[1.4rem]">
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
  );
}
