/**
 * Placeholder wordmark: a signal-emission mark plus the company name.
 * TODO: replace with the client's supplied logo asset when available.
 * Drawn as SVG so it stays crisp and inherits currentColor.
 */
export function Wordmark({
  className,
  mono = false,
}: {
  className?: string;
  /** Render the mark in currentColor instead of the accent (for dark footers). */
  mono?: boolean;
}) {
  const accent = mono ? "currentColor" : "var(--color-accent)";

  return (
    <svg
      viewBox="0 0 208 28"
      className={className}
      fill="none"
      role="img"
      aria-label="Jireh Sensing"
    >
      {/* Mark — a sensing element emitting three arcs */}
      <circle cx="9" cy="14" r="4" fill={accent} />
      <path d="M17 7a9.5 9.5 0 0 1 0 14" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22.5 3a15.5 15.5 0 0 1 0 22" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
      <path d="M28 0.5a21 21 0 0 1 0 27" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.25" />

      <text
        x="44"
        y="20"
        fontFamily="var(--font-geist-sans), Helvetica, Arial, sans-serif"
        fontSize="19"
        fontWeight="600"
        letterSpacing="-0.9"
        fill="currentColor"
      >
        JIREH
      </text>
      <text
        x="112"
        y="20"
        fontFamily="var(--font-geist-sans), Helvetica, Arial, sans-serif"
        fontSize="19"
        fontWeight="300"
        letterSpacing="-0.5"
        fill="currentColor"
        opacity="0.72"
      >
        SENSING
      </text>
    </svg>
  );
}
