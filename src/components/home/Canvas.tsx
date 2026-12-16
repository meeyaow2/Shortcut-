import Link from "next/link";
import type { CSSProperties } from "react";
import { areas, type AreaId } from "@/data/areas";
import { areaArt } from "@/components/visual/AreaArt";

/*
 * The home canvas: one specimen per knowledge area, pinned to the hero like
 * work on a design board. Each states one principle, draws it, and on hover or
 * focus the drawing moves to show the principle at work. All CSS: the home
 * page sends no extra JavaScript for any of it.
 */

/** A multiplayer-style cursor with a name tag. Decorative. */
export function Cursor({ label, className = "", style }: { label: string; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden className={`cursor ${className}`} style={style}>
      <svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor">
        <path d="M1 1l13.5 7.2-6 1.4L5.6 16z" stroke="var(--color-paper)" strokeWidth="1.25" strokeLinejoin="round" />
      </svg>
      <span>
        <span>{label}</span>
      </span>
    </span>
  );
}

/** A redline with its value. `vertical` stands it up; size it with a class. */
export function Redline({ value, vertical, className = "", style }: { value: string; vertical?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden className={`rl ${vertical ? "rl-v" : ""} ${className}`} style={style}>
      <span className="rl-label">{value}</span>
    </span>
  );
}

interface Specimen {
  area: AreaId;
  short: string;
  href: string;
  /** Position and size on the desktop board, and a resting tilt. */
  at: { x: string; y: string; w: string; h: string; r: number };
}

const specimens: Specimen[] = [
  {
    area: "ui",
    short: "UI fundamentals",
    href: "/cheat-sheets/spacing",
    at: { x: "31%", y: "0rem", w: "12.5rem", h: "14rem", r: 3 },
  },
  {
    area: "a11y",
    short: "Accessibility",
    href: "/cheat-sheets/accessibility",
    at: { x: "66%", y: "2.75rem", w: "11.5rem", h: "13rem", r: 7 },
  },
  {
    area: "research",
    short: "Research",
    href: "/practice/methods",
    at: { x: "1%", y: "3.5rem", w: "10.5rem", h: "12.5rem", r: -6 },
  },
  {
    area: "patterns",
    short: "UX patterns",
    href: "/patterns/modal-drawer-page",
    at: { x: "5%", y: "19rem", w: "13rem", h: "12.5rem", r: 4 },
  },
  {
    area: "tools",
    short: "Tools",
    href: "/tools/type-scale",
    at: { x: "40%", y: "17rem", w: "11rem", h: "13.5rem", r: -5 },
  },
  {
    area: "workspace",
    short: "Workspace",
    href: "/solo-designer",
    at: { x: "71%", y: "19.5rem", w: "10.5rem", h: "12rem", r: -2 },
  },
];

export function Board() {
  return (
    <nav aria-label="Areas of Shortcut" className="relative min-w-0">
      <ul className="board" role="list">
        {specimens.map((s) => (
          <li key={s.area} className="flex-none">
            <Link
              href={s.href}
              className={`specimen sel-hover tone-${areas[s.area].tone}`}
              style={{ "--x": s.at.x, "--y": s.at.y, "--w": s.at.w, "--h": s.at.h, "--r": `${s.at.r}deg` } as CSSProperties}
            >
              <span className="sp-area">{s.short}</span>
              <span className="sp-name mt-1">{areaArt[s.area].principle}</span>
              <span aria-hidden className="sp-art">
                {areaArt[s.area].art}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Cursor
        label="Hover a card"
        className="absolute left-[56%] top-[13.5rem] z-10 hidden lg:inline-flex"
        style={{ "--cur": "var(--color-pink)", "--cur-on": "#16141f" } as CSSProperties}
      />
    </nav>
  );
}
