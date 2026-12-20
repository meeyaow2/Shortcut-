import type { EditorialKind } from "@/types";

export const editorial: Record<EditorialKind, { label: string; meaning: string }> = {
  "industry-convention": {
    label: "Common practice",
    meaning: "What many shipping products do. No standard or organisation requires it.",
  },
  "craft-guidance": {
    label: "Context-dependent",
    meaning: "Judgement that depends on your product, users and constraints. Reasonable designers may disagree.",
  },
};

/**
 * Marks guidance that Shortcut wrote itself. It never shows "Verified",
 * because there is no official page to verify it against.
 *
 * Kept in its own module so pages that only need the label (Ask UX) do not
 * load the drawings that Craft.tsx imports.
 */
export function EditorialLabel({ kind }: { kind: EditorialKind }) {
  const { label, meaning } = editorial[kind];
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 text-sm text-ink-2" title={meaning}>
      <span className="inline-flex h-6 items-center whitespace-nowrap rounded-sm border border-dashed border-line-strong px-2 text-xs font-semibold text-ink-2">
        {label}
      </span>
      <span className="whitespace-nowrap text-ink-3">Shortcut editorial</span>
    </span>
  );
}
