import Link from "next/link";

/**
 * The Shortcut wordmark: the long way round (dotted), the shortcut across it,
 * and the one yellow dot where it arrives. A server component, so its SVG is
 * sent as markup rather than as JavaScript.
 */
export function Wordmark({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link href="/" aria-label="Shortcut home" className={`wordmark ${size === "lg" ? "wordmark-lg" : ""}`}>
      <svg viewBox="0 0 26 26" aria-hidden="true">
        <path className="wm-long" d="M4 22 V 4 H 21" />
        <path className="wm-cut" d="M4 22 L 19.4 6.6" />
        <circle className="wm-start" cx="4" cy="22" r="2" />
        <circle className="wm-dot" cx="22" cy="4" r="3.2" />
      </svg>
      <span>
        Short<em>cut</em>
      </span>
    </Link>
  );
}
