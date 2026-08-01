import Link from "next/link";
import type { ReactNode } from "react";

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" className={className} aria-hidden>
      <path
        d="M1 6h9M6.5 2l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Filled pill CTA. The arrow slides on hover. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
}) {
  const styles = {
    solid:
      "bg-cta text-cta-fg hover:bg-cta-hover hover:text-cta-hover-fg",
    outline: "border border-line text-ink hover:border-ink",
    light:
      "bg-paper text-ink hover:bg-cta-hover hover:text-cta-hover-fg",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-[0.925rem] tracking-[-0.01em] transition-colors duration-300 ${styles} ${className}`}
    >
      {children}
      <ArrowIcon className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" />
    </Link>
  );
}

/** Small circular arrow button used beside category headings. */
export function CircleArrowLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
        <ArrowIcon className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
      </span>
      <span className="text-[0.925rem] text-graphite transition-colors group-hover:text-ink">
        {label}
      </span>
    </Link>
  );
}

/** Eyebrow label with the small leading rule, used to open every section. */
export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className="h-px w-8 bg-accent" />
      <span
        className={`label ${
          tone === "dark" ? "text-slate" : "text-invert-fg/50"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

/** Consistent vertical rhythm for every page section. */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 lg:py-36 ${className}`}>
      {children}
    </section>
  );
}
