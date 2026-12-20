import type { Authority } from "@/data/sg-conventions";

/** The authority a Singapore point carries, from law down to Shortcut's own advice. */
export function AuthorityTag({ a }: { a: Authority }) {
  const strong = a === "Legal requirement" || a === "Government requirement";
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border px-2 py-0.5 text-xs font-semibold ${strong ? "border-ink bg-ink text-paper" : a === "Official guidance" ? "border-ink text-ink" : "border-line-strong text-ink-2"}`}
    >
      {a}
    </span>
  );
}
