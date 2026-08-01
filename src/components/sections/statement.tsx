import { statement } from "@/lib/content";
import { Eyebrow, Section } from "@/components/site/ui";
import { Reveal } from "@/components/motion/reveal";
import { ScrollHighlightText } from "@/components/motion/scroll-highlight";

/**
 * The scroll-coupled statement. Words light from muted to full ink at
 * reading pace as the block crosses the viewport — the single most
 * "premium-feeling" moment on the page, so it gets a lot of air.
 */
export function Statement() {
  return (
    <Section className="bg-paper-warm">
      <div className="gutter">
        <Reveal>
          <Eyebrow>{statement.eyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-10 max-w-5xl md:mt-14">
          <ScrollHighlightText
            text={statement.text}
            accentWords={statement.accentWords}
            className="text-[1.65rem] font-medium leading-[1.28] tracking-[-0.03em] sm:text-[2.15rem] md:text-[2.9rem] lg:text-[3.4rem]"
          />
        </div>
      </div>
    </Section>
  );
}
