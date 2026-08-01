import { trustBar } from "@/lib/content";

/**
 * Infinite marquee of customer/principal names. The list is duplicated so
 * the -50% translate loops seamlessly; edge masks keep names from popping
 * in at the boundaries.
 */
export function TrustBar() {
  return (
    <section className="border-b border-line bg-paper py-12 md:py-16">
      <p className="gutter label mb-8 text-center text-mist">{trustBar.label}</p>

      <div
        className="relative flex overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16 md:gap-24 md:pr-24">
          {[...trustBar.logos, ...trustBar.logos].map((logo, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-lg font-medium tracking-[-0.02em] text-mist md:text-xl"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
