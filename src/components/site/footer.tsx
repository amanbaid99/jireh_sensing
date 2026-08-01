import Link from "next/link";
import { company, nav, products } from "@/lib/content";
import { Wordmark } from "./wordmark";

export function Footer() {
  const year = new Date().getFullYear();
  const { address } = company;

  return (
    <footer className="bg-invert text-invert-fg">
      <div className="gutter py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Wordmark className="h-7 w-auto" mono />
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-invert-fg/55">
              Sensors, transmitters and signal conditioning for process and
              factory automation — specified by engineers, supported for a
              decade.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-readout animate-signal" />
              <span className="label text-invert-fg/45">Enquiries answered same day</span>
            </div>
          </div>

          <FooterCol title="Site">
            {nav.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Range">
            {products.slice(0, 6).map((p) => (
              <FooterLink key={p.slug} href={`/products#${p.slug}`}>
                {p.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <address className="not-italic text-[0.95rem] leading-relaxed text-invert-fg/55">
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.city} {address.postcode}
              <br />
              {address.state}, {address.country}
            </address>
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="link-underline mt-4 block text-[0.95rem] text-invert-fg/85"
            >
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="link-underline block text-[0.95rem] text-invert-fg/85"
            >
              {company.email}
            </a>
            <p className="mt-4 label text-invert-fg/35">{company.hours}</p>
          </FooterCol>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-invert-fg/12 pt-8 text-[0.8rem] text-invert-fg/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p className="label text-invert-fg/30">{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="label text-invert-fg/35">{title}</h3>
      <div className="mt-5 flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="link-underline w-fit text-[0.95rem] text-invert-fg/60 transition-colors hover:text-invert-fg"
    >
      {children}
    </Link>
  );
}
