import { assurance } from "@/lib/content";
import { Eyebrow, Section } from "@/components/site/ui";
import { Reveal, RevealLines, Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * Two bordered panels with icon + checklist rows — the "Safety & Security"
 * layout from the P1 reference, repurposed as before/after the sale.
 */
export function Assurance() {
  return (
    <Section className="bg-paper-warm">
      <div className="gutter">
        <Reveal>
          <Eyebrow>{assurance.eyebrow}</Eyebrow>
        </Reveal>
        <RevealLines
          as="h2"
          className="mt-6 max-w-3xl text-headline font-medium text-ink"
          lines={[assurance.title]}
        />

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2">
          {assurance.panels.map((panel, i) => (
            <Reveal key={panel.title} delay={i * 0.12}>
              <div className="h-full rounded-lg border border-line bg-paper">
                <div className="grid gap-5 border-b border-line p-7 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-7 md:p-9">
                  <PanelIcon kind={panel.icon} />
                  <div>
                    <h3 className="text-title font-medium text-ink">{panel.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                      {panel.lead}
                    </p>
                  </div>
                </div>

                <Stagger className="divide-y divide-line-soft" gap={0.06}>
                  {panel.items.map((item) => (
                    <StaggerItem key={item} distance={12}>
                      <div className="flex items-start gap-4 px-7 py-4 md:px-9">
                        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full border border-accent" />
                        <p className="text-[0.9rem] leading-relaxed text-graphite">
                          {item}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function PanelIcon({ kind }: { kind: "spec" | "support" }) {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-md bg-paper-cool">
      {kind === "spec" ? (
        // Calipers measuring a part
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
          <path d="M6 4v20M26 4v20" stroke="var(--color-ink)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 24h6M20 24h6" stroke="var(--color-ink)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="12" y="18" width="8" height="10" rx="1.5" fill="var(--color-accent)" />
          <path d="M6 9h4M6 14h4M22 9h4M22 14h4" stroke="var(--color-mist)" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      ) : (
        // Shield with a signal tick
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
          <path
            d="M16 3l11 4v9c0 7-4.6 11.4-11 13-6.4-1.6-11-6-11-13V7l11-4z"
            stroke="var(--color-ink)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M11 16l3.5 3.5L21 13" stroke="var(--color-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
