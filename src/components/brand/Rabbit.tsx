/**
 * The rabbit who skips the rabbit hole. Drawn in one ink line with a hatched
 * ground shadow. Used sparingly: the home page, and a few places where a
 * reader has just taken a shortcut. Decorative, so hidden from assistive tech.
 */
export function Rabbit({ className = "", flip = false, id = "rabbit" }: { className?: string; flip?: boolean; id?: string }) {
  const hatch = `${id}-hatch`;
  return (
    <svg viewBox="-8 -32 100 118" aria-hidden="true" className={`rabbit ${className}`} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <defs>
        <pattern id={hatch} width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0 V4.5" stroke="currentColor" strokeWidth=".9" opacity=".5" />
        </pattern>
      </defs>
      <ellipse cx="34" cy="81" rx="36" ry="4.5" fill={`url(#${hatch})`} />
      <g fill="var(--color-paper)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 14 C 40 -4, 35 -23, 41 -27 C 47 -31, 56 -12, 59 8" />
        <path d="M8 80 C 1 64, 6 44, 24 36 C 36 30, 48 30, 56 36 C 64 44, 64 62, 60 72 C 58 78, 54 80, 50 80 Z" />
        <path d="M9 57 C 1 55, -4 63, 1 68 C 5 72, 11 69, 11 64" />
        <path d="M14 80 C 12 66, 22 56, 34 60 C 42 63, 44 72, 41 80" fill="none" />
        <path d="M47 26 C 47 14, 57 8, 67 10 C 77 12, 82 21, 80 28 C 78 34, 70 38, 60 37 C 52 36, 47 32, 47 26 Z" />
        <path d="M58 13 C 56 -8, 60 -27, 67 -27 C 74 -27, 72 -6, 66 11" />
        <path d="M62 5 C 61 -8, 63 -20, 66 -21 C 68.5 -20, 68 -8, 65 5" fill="var(--color-blush)" stroke="none" />
        <path d="M50 80 C 50 72, 56 70, 60 74 M 22 44 C 28 40, 34 39, 40 40" fill="none" strokeWidth="1" />
        <path d="M78 30 L 91 27 M 78 32.5 L 90 35" fill="none" strokeWidth=".9" />
      </g>
      <circle cx="70" cy="21" r="1.8" fill="currentColor" />
      <circle cx="80.5" cy="27" r="1.5" fill="var(--color-terra)" />
    </svg>
  );
}
