/**
 * Wordmark — a mark in a fixed 34×28 slot plus the company name.
 *
 * All five candidate marks are rendered and gated by CSS on
 * `<html data-logo>` (see globals.css). Rendering them all costs a few
 * hundred bytes and means the right one is correct on the first painted
 * frame rather than swapping in after hydration.
 *
 * Every mark is drawn inside the same 34-wide slot so the lockup — and
 * the x-position of "JIREH" — stays identical whichever is chosen.
 *
 * TODO: once a mark is signed off, delete the other four and drop the
 * data-logo CSS. See README → Logo options.
 */

export function Wordmark({
  className,
  mono = false,
}: {
  className?: string;
  /** Render the accent details in currentColor (for one-colour contexts). */
  mono?: boolean;
}) {
  const accent = mono ? "currentColor" : "var(--color-accent)";

  return (
    <svg
      viewBox="0 0 210 28"
      className={className}
      fill="none"
      role="img"
      aria-label="Jireh Sensing"
    >
      {/* ---- Mark options, one shown at a time via CSS ---- */}

      {/* 1. Signal Arcs — a sensing element emitting three arcs */}
      <g data-logo-mark="arcs">
        <circle cx="9" cy="14" r="4" fill={accent} />
        <path d="M17 7a9.5 9.5 0 0 1 0 14" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M22.5 3a15.5 15.5 0 0 1 0 22" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        <path d="M28 0.5a21 21 0 0 1 0 27" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.25" />
      </g>

      {/* 2. Aperture — segmented lens ring with one segment picked out */}
      <g data-logo-mark="aperture">
        <circle
          cx="19"
          cy="14"
          r="11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeDasharray="8 5.52"
          strokeLinecap="butt"
        />
        {/* Exactly one dash of the same ring, in the accent, at 12 o'clock */}
        <circle
          cx="19"
          cy="14"
          r="11"
          fill="none"
          stroke={accent}
          strokeWidth="2.4"
          strokeDasharray="8 61.11"
          transform="rotate(-93 19 14)"
        />
        <circle cx="19" cy="14" r="3.6" fill={accent} />
      </g>

      {/* 3. Waveform — a square-wave trace, one riser in the accent */}
      <g data-logo-mark="waveform">
        <path
          d="M4 19h5V9h6v10h6V9h6v10h5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M21 19V9" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 4. Caliper — measurement between two limits */}
      <g data-logo-mark="caliper">
        <path
          d="M13 3H6v22h7"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 3h7v22h-7"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="14" r="4" fill={accent} />
      </g>

      {/* 5. Hex Node — fitting profile around a sensing point */}
      <g data-logo-mark="hex">
        <path
          d="M30.5 14 24.75 23.96 13.25 23.96 7.5 14 13.25 4.04 24.75 4.04Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="19" cy="14" r="4.2" fill={accent} />
      </g>

      {/* ---- Wordmark ---- */}
      <text
        x="46"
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
        x="114"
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

/** Just the mark, at a given size — used by the picker's preview swatches. */
export function LogoMark({
  id,
  className,
  accent = "var(--color-accent)",
}: {
  id: string;
  className?: string;
  accent?: string;
}) {
  return (
    <svg viewBox="0 0 38 28" className={className} fill="none" aria-hidden>
      <g transform="translate(0,0)">{markFor(id, accent)}</g>
    </svg>
  );
}

function markFor(id: string, accent: string) {
  switch (id) {
    case "aperture":
      return (
        <>
          <circle cx="19" cy="14" r="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="8 5.52" />
          <circle cx="19" cy="14" r="11" fill="none" stroke={accent} strokeWidth="2.4" strokeDasharray="8 61.11" transform="rotate(-93 19 14)" />
          <circle cx="19" cy="14" r="3.6" fill={accent} />
        </>
      );
    case "waveform":
      return (
        <>
          <path d="M4 19h5V9h6v10h6V9h6v10h5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 19V9" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        </>
      );
    case "caliper":
      return (
        <>
          <path d="M13 3H6v22h7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25 3h7v22h-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="19" cy="14" r="4" fill={accent} />
        </>
      );
    case "hex":
      return (
        <>
          <path d="M30.5 14 24.75 23.96 13.25 23.96 7.5 14 13.25 4.04 24.75 4.04Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" fill="none" />
          <circle cx="19" cy="14" r="4.2" fill={accent} />
        </>
      );
    default:
      return (
        <>
          <circle cx="9" cy="14" r="4" fill={accent} />
          <path d="M17 7a9.5 9.5 0 0 1 0 14" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M22.5 3a15.5 15.5 0 0 1 0 22" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
          <path d="M28 0.5a21 21 0 0 1 0 27" stroke={accent} strokeWidth="1.8" strokeLinecap="round" opacity="0.25" />
        </>
      );
  }
}
