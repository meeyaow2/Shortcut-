import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Tone } from "./Lessons";

/*
 * The home hero's fan of specimen cards: each card is a tiny working example
 * of one thing Shortcut helps with, drawn in type and solid shapes, and links
 * to the page about it. CSS only (see .fan in globals.css).
 */

interface Card {
  href: string;
  label: string;
  tone: Tone;
  art: ReactNode;
}

const cards: Card[] = [
  {
    href: "/cheat-sheets/spacing",
    label: "Spacing",
    tone: "mint",
    art: (
      <span className="flex w-full flex-col gap-[0.3em]">
        {[30, 55, 80].map((w) => (
          <span key={w} className="block h-[0.55em] rounded-full bg-current opacity-90" style={{ width: `${w}%` }} />
        ))}
      </span>
    ),
  },
  {
    href: "/tools/contrast-checker",
    label: "Contrast",
    tone: "coral",
    art: (
      <span className="leading-none">
        <span className="block text-[2.1em] font-bold tracking-tight">Aa</span>
        <span className="mt-[0.2em] block text-[0.8em] font-semibold tabular-nums">4.5 : 1</span>
      </span>
    ),
  },
  {
    href: "/tools/touch-targets",
    label: "Tap targets",
    tone: "sky",
    art: (
      <span className="relative grid size-[3.4em] place-items-center">
        <span className="absolute inset-0 rounded-[40%] border-2 border-dashed border-current opacity-70" />
        <span className="size-[1.6em] rounded-[0.35em] bg-current" />
      </span>
    ),
  },
  {
    href: "/cheat-sheets/forms",
    label: "Forms",
    tone: "sun",
    art: (
      <span className="flex w-full flex-col gap-[0.3em]">
        <span className="block h-[0.4em] w-[45%] rounded-full bg-current" />
        <span className="block h-[1.5em] rounded-[0.35em] border-2 border-current bg-white/50" />
        <span className="block h-[1.5em] w-[60%] rounded-[0.35em] bg-current" />
      </span>
    ),
  },
  {
    href: "/tools/type-scale",
    label: "Type scale",
    tone: "violet",
    art: (
      <span className="flex items-baseline gap-[0.15em] font-bold leading-none tracking-tight">
        <span className="text-[0.8em]">A</span>
        <span className="text-[1.3em]">A</span>
        <span className="text-[2em]">A</span>
      </span>
    ),
  },
  {
    href: "/patterns/modal-drawer-page",
    label: "Patterns",
    tone: "pink",
    art: (
      <span className="relative block h-[3em] w-full rounded-[0.35em] bg-white/45">
        <span className="absolute inset-y-[0.3em] right-[0.3em] w-[40%] rounded-[0.25em] bg-current" />
      </span>
    ),
  },
];

export function Fan() {
  return (
    <nav aria-label="Start with a topic" className="fan">
      {cards.map((card, i) => (
        <Link key={card.href} href={card.href} className={`fan-tile tone-${card.tone}`} style={{ "--i": i } as CSSProperties}>
          <span className="text-[0.8125rem] font-semibold leading-tight sm:text-sm">{card.label}</span>
          <span aria-hidden className="flex w-full max-w-[4.75rem] flex-1 items-end text-[0.95rem] sm:text-[1.2rem]">
            {card.art}
          </span>
        </Link>
      ))}
    </nav>
  );
}
