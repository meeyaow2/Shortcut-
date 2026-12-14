import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { areas, type AreaId } from "@/data/areas";

/*
 * The Shortcut deck: one card for each knowledge area, in the area's colour,
 * so the fan doubles as the key to the colours used across the site. Each card
 * shows one principle from its area as a small drawing in type and solid
 * shapes, and links to where that principle is explained. CSS only (see .fan).
 */

interface Card {
  area: AreaId;
  short: string;
  principle: string;
  href: string;
  art: ReactNode;
}

const cards: Card[] = [
  {
    area: "research",
    short: "Research",
    principle: "Group what you hear",
    href: "/practice/methods",
    art: (
      <span className="fan-art grid grid-cols-[repeat(2,auto)] gap-x-[0.5em] gap-y-[0.2em]">
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className="flex gap-[0.15em]">
            <span className="size-[0.7em] rounded-[0.15em] bg-current" />
            <span className="size-[0.7em] rounded-[0.15em] bg-current opacity-60" />
          </span>
        ))}
      </span>
    ),
  },
  {
    area: "ui",
    short: "UI fundamentals",
    principle: "Space in steps of 8",
    href: "/cheat-sheets/spacing",
    art: (
      <span className="fan-art flex items-end gap-[0.25em]">
        {[0.5, 1, 1.5, 2].map((h) => (
          <span
            key={h}
            className="w-[0.55em] rounded-[0.15em] bg-current"
            style={{ height: `${h}em` }}
          />
        ))}
      </span>
    ),
  },
  {
    area: "workspace",
    short: "Workspace",
    principle: "Know the next step",
    href: "/solo-designer",
    art: (
      <span className="fan-art flex w-full flex-col gap-[0.25em]">
        {[1, 1, 0].map((done, n) => (
          <span key={n} className="flex items-center gap-[0.3em]">
            <span
              className={`size-[0.7em] rounded-[0.18em] border-2 border-current ${done ? "bg-current" : ""}`}
            />
            <span
              className={`h-[0.3em] flex-1 rounded-full bg-current ${done ? "opacity-40" : ""}`}
            />
          </span>
        ))}
      </span>
    ),
  },
  {
    area: "a11y",
    short: "Accessibility",
    principle: "Body text at 4.5:1",
    href: "/cheat-sheets/accessibility",
    art: (
      <span className="fan-art flex items-baseline gap-[0.2em] leading-none">
        <span className="text-[2em] font-bold tracking-tight">Aa</span>
        <span className="text-[1.3em] font-bold tracking-tight opacity-75">
          Aa
        </span>
      </span>
    ),
  },
  {
    area: "patterns",
    short: "UX patterns",
    principle: "Keep context in a drawer",
    href: "/patterns/modal-drawer-page",
    art: (
      <span className="fan-art relative block h-[2.6em] w-full rounded-[0.3em] border-2 border-current">
        <span className="absolute inset-y-[0.2em] right-[0.2em] w-[40%] rounded-[0.18em] bg-current" />
      </span>
    ),
  },
  {
    area: "tools",
    short: "Tools",
    principle: "Scale type by a ratio",
    href: "/tools/type-scale",
    art: (
      <span className="fan-art flex items-baseline gap-[0.12em] font-bold leading-none tracking-tight">
        <span className="text-[0.75em]">A</span>
        <span className="text-[1.15em]">A</span>
        <span className="text-[1.75em]">A</span>
        <span className="text-[2.6em]">A</span>
      </span>
    ),
  },
];

export function Fan() {
  return (
    <nav aria-label="Areas of Shortcut" className="fan">
      {cards.map((card, i) => (
        <Link
          key={card.href}
          href={card.href}
          className={`fan-tile tone-${areas[card.area].tone}`}
          style={
            {
              "--i": i,
              zIndex: 6 - Math.round(Math.abs(i - 2.5)),
            } as CSSProperties
          }
        >
          <span className="block max-w-[4.75rem] text-xs font-medium leading-tight">
            {card.short}
          </span>
          <span className="mt-0.5 block max-w-[4.75rem] text-[0.8125rem] font-bold leading-tight">
            {card.principle}
          </span>
          <span
            aria-hidden
            className="mt-auto flex w-full max-w-[4.5rem] text-[0.85rem] sm:text-[1.05rem]"
          >
            {card.art}
          </span>
        </Link>
      ))}
    </nav>
  );
}
