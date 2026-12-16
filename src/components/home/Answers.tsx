import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cheatSheets } from "@/data/cheat-sheets";
import { e } from "@/data/craft";
import type { Rule } from "@/types";

/*
 * The home page's quick answers: a few questions designers ask every week,
 * each answered the way Shortcut answers it, in one figure with its source.
 * Every value and source is read from the cheat-sheet data, so the ledger can
 * never say something the reference does not.
 */

interface Answer {
  question: string;
  figure: string;
  unit?: string;
  source: string;
  href: string;
}

function findRule(id: string): { rule: Rule; slug: string } {
  for (const sheet of cheatSheets) {
    for (const section of sheet.sections) {
      const rule = section.rules.find((r) => r.id === id);
      if (rule) return { rule, slug: sheet.slug };
    }
  }
  throw new Error(`Home answers: no rule "${id}"`);
}

/** "320 px" becomes figure "320" and unit "px", so the unit can sit small beside the number. */
function split(value: string): { figure: string; unit?: string } {
  const match = value.match(/^(.*?)\s*(px|CSS px)$/);
  return match ? { figure: match[1], unit: "px" } : { figure: value };
}

function fromRule(question: string, id: string): Answer {
  const { rule, slug } = findRule(id);
  return {
    question,
    ...split(rule.value!),
    source: rule.citations[0].label,
    href: `/cheat-sheets/${slug}#${rule.id}`,
  };
}

const target = findRule("touch-target-size");
const targetRow = target.rule.comparison!.rows.find((row) => row.label === "WCAG 2.2 (AA)")!;

export const answers: Answer[] = [
  fromRule("What contrast does body text need?", "contrast-normal-text"),
  {
    question: "How small can a tap target be?",
    figure: targetRow.value,
    unit: targetRow.unit === "CSS px" ? "px" : targetRow.unit,
    source: targetRow.citation!.label,
    href: `/cheat-sheets/${target.slug}#${target.rule.id}`,
  },
  fromRule("How narrow must a page still work?", "reflow"),
  {
    question: "How tall should a text field be?",
    ...split(e.inputHeight.safeStartingPoint!),
    source: "Shortcut's starting point, not a standard",
    href: `/cheat-sheets/forms#${e.inputHeight.id}`,
  },
];

/*
 * Each chip draws its answer. Sizes are drawn at real size in CSS pixels,
 * except the 320 px page, drawn at a quarter of its size and labelled so.
 * The chip colours are fixed, like printed swatches, in both appearances.
 */
const chips: { bg: string; fg: string; art: ReactNode }[] = [
  {
    bg: "#0d5a3e",
    fg: "#fdfcfa",
    art: (
      <span className="flex flex-col items-center gap-2">
        <span className="display-x text-[3.5rem] font-bold leading-none tracking-[-0.03em]">Aa</span>
        <span className="rl-label">this text: 8.03:1</span>
      </span>
    ),
  },
  {
    bg: "#35c48f",
    fg: "#16141f",
    art: (
      <span className="relative grid size-[44px] place-items-center rounded-full border-2 border-dashed border-current">
        <span className="block size-[24px] rounded-[3px] bg-current" />
        <span className="rl absolute -top-5 left-1/2 w-[24px] -translate-x-1/2">
          <span className="rl-label">24</span>
        </span>
        <span className="absolute left-[calc(100%+6px)] top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-semibold">44 ring: AAA</span>
      </span>
    ),
  },
  {
    bg: "#1d1a3d",
    fg: "#fdfcfa",
    art: (
      <span className="flex flex-col items-center gap-1.5">
        <span className="rl w-[80px]">
          <span className="rl-label">320</span>
        </span>
        <span className="block h-[5.25rem] w-[80px] rounded-[8px] border-2 border-current p-1.5">
          <span className="block h-1.5 w-8 rounded-full bg-current" />
          <span className="mt-1.5 block h-6 rounded-[2px] bg-current opacity-50" />
          <span className="mt-1 block h-6 rounded-[2px] bg-current opacity-50" />
        </span>
        <span className="mono">drawn at 1:4</span>
      </span>
    ),
  },
  {
    bg: "#ff7a59",
    fg: "#16141f",
    art: (
      <span className="flex items-center gap-2">
        <span className="flex h-[48px] w-[7.5rem] items-center rounded-[6px] border-2 border-current bg-[#fdfcfa] px-2.5 text-sm text-[#4a4757]">Email</span>
        <span className="flex items-end gap-1">
          <span className="rl rl-v h-[40px]">
            <span className="rl-label">40</span>
          </span>
          <span className="rl rl-v h-[48px]">
            <span className="rl-label">48</span>
          </span>
        </span>
      </span>
    ),
  },
];

/** The home page's quick answers as a swatch book: one chip per answer, its value drawn on the chip. */
export function SwatchBook() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {answers.map((a, i) => (
        <li key={a.href}>
          <Link href={a.href} className="swatch group h-full" style={{ "--tone": chips[i].bg, "--tone-on": chips[i].fg } as CSSProperties}>
            <span aria-hidden className="swatch-ink">
              {chips[i].art}
            </span>
            <span className="flex flex-1 flex-col p-4">
              <span className="flex items-baseline gap-1">
                <span className="display-x text-[2.75rem] font-extrabold leading-none tracking-[-0.02em] tabular-nums">{a.figure}</span>
                {a.unit && <span className="text-sm font-medium text-ink-3">{a.unit}</span>}
              </span>
              <span className="mt-2 font-semibold group-hover:text-accent">{a.question}</span>
              <span className="mono mt-auto pt-3 text-ink-3">{a.source}</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
