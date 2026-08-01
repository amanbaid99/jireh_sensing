import type { Metadata } from "next";
import { products } from "@/lib/content";
import { SENSOR_ART } from "@/components/art/sensor-art";
import { PageHeader } from "@/components/site/page-header";
import { Section, ButtonLink } from "@/components/site/ui";
import { Reveal } from "@/components/motion/reveal";
import { DrawLine } from "@/components/motion/parallax";
import { CtaBlock } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Proximity and photoelectric sensors, pressure and temperature transmitters, level and flow measurement, vision systems and signal conditioning.",
};

/** Group the flat product list into its categories, preserving order. */
function byCategory() {
  const groups = new Map<string, typeof products>();
  for (const product of products) {
    const existing = groups.get(product.category);
    if (existing) existing.push(product);
    else groups.set(product.category, [product]);
  }
  return [...groups.entries()];
}

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The catalogue"
        titleLines={["Instrumentation,", "specified to the duty."]}
        lead="Every line below is stocked, calibrated and supported in-house. Ranges and options shown are indicative — send us the application and we'll come back with the exact part number and the reasoning behind it."
      />

      {byCategory().map(([category, items], groupIndex) => (
        <Section key={category} className="!py-16 md:!py-20">
          <div className="gutter">
            <Reveal>
              <div className="flex items-baseline gap-5">
                <span className="label text-mist">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
                <h2 className="text-title font-medium text-ink">{category}</h2>
              </div>
            </Reveal>

            <div className="mt-10 space-y-16 md:space-y-20">
              {items.map((product) => {
                const Art = SENSOR_ART[product.art];
                return (
                  <article key={product.slug} id={product.slug} className="scroll-mt-28">
                    <DrawLine />
                    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
                      <Reveal direction="right">
                        <div className="overflow-hidden rounded-lg bg-paper-cool p-4">
                          <Art className="w-full" />
                        </div>
                      </Reveal>

                      <Reveal delay={0.12}>
                        <div>
                          <h3 className="text-title font-medium text-ink">
                            {product.name}
                          </h3>
                          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-graphite">
                            {product.summary}
                          </p>

                          <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                            {product.specs.map((spec) => (
                              <div
                                key={spec.label}
                                className="border-t border-line pt-3"
                              >
                                <dt className="label text-mist">{spec.label}</dt>
                                <dd className="mt-1.5 text-[0.95rem] text-ink">
                                  {spec.value}
                                </dd>
                              </div>
                            ))}
                          </dl>

                          <div className="mt-8">
                            <p className="label text-mist">Typical applications</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                              {product.applications.map((app) => (
                                <li
                                  key={app}
                                  className="rounded-full border border-line px-3.5 py-1.5 text-[0.8rem] text-slate"
                                >
                                  {app}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-8">
                            <ButtonLink
                              href={`/contact?product=${product.slug}`}
                              variant="outline"
                            >
                              Enquire about {product.name.toLowerCase()}
                            </ButtonLink>
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Section>
      ))}

      <CtaBlock />
    </>
  );
}
