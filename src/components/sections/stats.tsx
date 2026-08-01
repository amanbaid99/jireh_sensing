import { stats, process } from "@/lib/content";
import { Eyebrow, Section } from "@/components/site/ui";
import { Counter } from "@/components/motion/counter";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";
import { DrawLine } from "@/components/motion/parallax";

/** Count-up stat row plus the four-step engagement process. */
export function Stats() {
  return (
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

        <div className="mt-24 md:mt-32">
          <Reveal>
            <Eyebrow tone="light">How an enquiry runs</Eyebrow>
          </Reveal>
          <RevealLines
            as="h2"
            className="mt-6 max-w-2xl text-headline font-medium"
            lines={["From question", "to commissioned."]}
          />

          <Stagger className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4" gap={0.09}>
            {process.map((step) => (
              <StaggerItem key={step.index}>
                <div>
                  <DrawLine className="!bg-invert-fg/20" />
                  <span className="label mt-5 block text-accent">{step.index}</span>
                  <h3 className="mt-3 text-lg font-medium tracking-[-0.025em] md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-invert-fg/50">
                    {step.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
