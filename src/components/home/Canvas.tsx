import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { areas, type AreaId } from "@/data/areas";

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
  principle: string;
  href: string;
  art: ReactNode;
  /** Position and size on the desktop board, and a resting tilt. */
  at: { x: string; y: string; w: string; h: string; r: number };
}

const note = (n: string, x0: string, y0: string, a0: string, x1: string, y1: string) =>
  ({ "--n": n, "--x0": x0, "--y0": y0, "--a0": a0, "--x1": x1, "--y1": y1 }) as CSSProperties;

const specimens: Specimen[] = [
  {
    area: "ui",
    short: "UI fundamentals",
    principle: "Space in steps of 8",
    href: "/cheat-sheets/spacing",
    at: { x: "31%", y: "0rem", w: "12.5rem", h: "14rem", r: 3 },
    art: (
      <span className="stack8 grid">
        <i style={{ "--wd": "100%", "--m0": "0px", "--m1": "0px" } as CSSProperties} />
        <i style={{ "--wd": "70%", "--m0": "5px", "--m1": "8px" } as CSSProperties} />
        <i style={{ "--wd": "100%", "--m0": "13px", "--m1": "24px" } as CSSProperties} />
        <i style={{ "--wd": "55%", "--m0": "7px", "--m1": "8px" } as CSSProperties} />
        <span className="mono relative mt-2 block h-4">
          <span className="off absolute inset-0">gaps 5 · 13 · 7</span>
          <span className="on absolute inset-0">gaps 8 · 24 · 8</span>
        </span>
      </span>
    ),
  },
  {
    area: "a11y",
    short: "Accessibility",
    principle: "Body text at 4.5:1",
    href: "/cheat-sheets/accessibility",
    at: { x: "66%", y: "2.75rem", w: "11.5rem", h: "13rem", r: 7 },
    art: (
      <span className="contrast-art relative">
        <span className="aa">Aa</span>
        <span className="before rl-label absolute bottom-1.5 right-1.5">1.97:1</span>
        <span className="after rl-label absolute bottom-1.5 right-1.5">17.75:1</span>
      </span>
    ),
  },
  {
    area: "research",
    short: "Research",
    principle: "Group what you hear",
    href: "/practice/methods",
    at: { x: "1%", y: "3.5rem", w: "10.5rem", h: "12.5rem", r: -6 },
    art: (
      <span className="notes block">
        <span style={note("#fff4a8", "4%", "10%", "-12deg", "0%", "0%")} />
        <span style={note("#ffffff", "58%", "4%", "9deg", "58%", "0%")} />
        <span style={note("#fff4a8", "30%", "50%", "14deg", "22%", "0%")} />
        <span style={note("#ffffff", "70%", "56%", "-8deg", "80%", "0%")} />
        <span style={note("#fff4a8", "2%", "62%", "6deg", "0%", "44%")} />
        <span style={note("#ffffff", "40%", "14%", "-4deg", "58%", "44%")} />
      </span>
    ),
  },
  {
    area: "patterns",
    short: "UX patterns",
    principle: "Keep the list in view",
    href: "/patterns/modal-drawer-page",
    at: { x: "5%", y: "19rem", w: "13rem", h: "12.5rem", r: 4 },
    art: (
      <span className="mini-page block">
        <span className="rows">
          <i />
          <i />
          <i style={{ width: "70%" }} />
          <i />
          <i style={{ width: "55%" }} />
        </span>
        <span className="drawer" />
      </span>
    ),
  },
  {
    area: "tools",
    short: "Tools",
    principle: "Scale type by a ratio",
    href: "/tools/type-scale",
    at: { x: "40%", y: "17rem", w: "11rem", h: "13.5rem", r: -5 },
    art: (
      <span className="scale-art">
        {[
          ["1rem", "1rem"],
          ["1.35rem", "1.5rem"],
          ["1.8rem", "2.25rem"],
          ["2.4rem", "3.375rem"],
        ].map(([s0, s1]) => (
          <span key={s0} style={{ "--s0": s0, "--s1": s1 } as CSSProperties}>
            A
          </span>
        ))}
      </span>
    ),
  },
  {
    area: "workspace",
    short: "Workspace",
    principle: "Know the next step",
    href: "/solo-designer",
    at: { x: "71%", y: "19.5rem", w: "10.5rem", h: "12rem", r: -2 },
    art: (
      <span className="ticks">
        {[true, true, false, false].map((done, i) => (
          <span key={i}>
            <b className={done ? "done" : ""} />
            <i style={{ width: `${[90, 70, 80, 60][i]}%`, flex: "none" }} />
          </span>
        ))}
      </span>
    ),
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
              <span className="sp-name mt-1">{s.principle}</span>
              <span aria-hidden className="sp-art">
                {s.art}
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
