import type { Metadata } from "next";
import { Suspense } from "react";
import { company } from "@/lib/content";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/ui";
import { Reveal } from "@/components/motion/reveal";
import { EnquiryForm } from "@/components/site/enquiry-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Send ${company.name} your application — media, range, environment and output — and get an engineered recommendation back.`,
};

export default function ContactPage() {
  const { address } = company;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        titleLines={["Tell us what you", "need to measure."]}
        lead="The more of the application you can give us — media, range, process temperature, environment, output — the more useful the answer comes back."
      />

      <Section>
        <div className="gutter">
          <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:gap-24">
            <Reveal>
              <Suspense fallback={<div className="h-96" />}>
                <EnquiryForm />
              </Suspense>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="space-y-10">
                <div className="border-t border-line pt-6">
                  <h2 className="label text-mist">Direct</h2>
                  <a
                    href={`tel:${company.phone.replace(/\s/g, "")}`}
                    className="link-underline mt-4 block text-xl tracking-[-0.025em] text-ink"
                  >
                    {company.phone}
                  </a>
                  <a
                    href={`mailto:${company.email}`}
                    className="link-underline mt-1.5 block text-[1rem] text-graphite"
                  >
                    {company.email}
                  </a>
                  <p className="mt-4 text-[0.875rem] text-slate">{company.hours}</p>
                </div>

                <div className="border-t border-line pt-6">
                  <h2 className="label text-mist">Works &amp; office</h2>
                  <address className="mt-4 not-italic text-[1rem] leading-relaxed text-graphite">
                    {address.line1}
                    <br />
                    {address.line2}
                    <br />
                    {address.city} {address.postcode}
                    <br />
                    {address.state}, {address.country}
                  </address>
                </div>

                <div className="rounded-lg bg-paper-cool p-6">
                  <div className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent animate-signal" />
                    <p className="label text-slate">What happens next</p>
                  </div>
                  <p className="mt-4 text-[0.9rem] leading-relaxed text-graphite">
                    An application engineer reads every enquiry. Straightforward
                    specifications come back the same day; anything needing a
                    sizing calculation or a sample takes two to three.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
