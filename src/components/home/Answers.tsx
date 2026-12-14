import Link from "next/link";
import { cheatSheets } from "@/data/cheat-sheets";
import { e } from "@/data/craft";
import type { Rule } from "@/types";

/*
 * The home page's answer ledger: a few questions designers ask every week,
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
  return { question, ...split(rule.value!), source: rule.citations[0].label, href: `/cheat-sheets/${slug}#${rule.id}` };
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

export function Answers() {
  return (
    <figure className="min-w-0">
      <figcaption className="kicker border-b border-ink pb-2">The question, the answer, and where it comes from</figcaption>
      <ol>
        {answers.map((a) => (
          <li key={a.href} className="border-b border-line">
            <Link href={a.href} className="answer group grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-6 gap-y-1 py-4 md:py-5">
              <span className="text-[0.9375rem] text-ink-2 group-hover:text-ink">{a.question}</span>
              <span className="answer-figure row-span-2 self-center whitespace-nowrap text-right font-display text-[2.75rem] font-light leading-none tracking-[-0.03em] md:text-[3.5rem]">
                <span className="answer-mark">{a.figure}</span>
                {a.unit && <span className="ml-1 align-top font-sans text-sm font-normal tracking-normal text-ink-3">{a.unit}</span>}
              </span>
              <span className="font-mono text-[0.6875rem] text-ink-3">{a.source}</span>
            </Link>
          </li>
        ))}
      </ol>
    </figure>
  );
}
