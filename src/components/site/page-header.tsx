import { Eyebrow } from "./ui";
import { Reveal, RevealLines } from "@/components/motion/reveal";

/** Shared masthead for inner pages — keeps the entry rhythm consistent. */
export function PageHeader({
  eyebrow,
  titleLines,
  lead,
}: {
  eyebrow: string;
  titleLines: string[];
  lead?: string;
}) {
  return (
    <header className="gutter border-b border-line pb-14 pt-32 md:pb-20 md:pt-44">
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <RevealLines
        as="h1"
        className="mt-6 max-w-4xl text-headline font-medium text-ink"
        lines={titleLines}
      />
      {lead && (
        <Reveal delay={0.2}>
          <p className="mt-7 max-w-2xl text-lead text-graphite">{lead}</p>
        </Reveal>
      )}
    </header>
  );
}
