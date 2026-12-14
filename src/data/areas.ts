/**
 * Knowledge areas and their colours. Each area owns one hue of the playground
 * palette, so the same colour means the same kind of content everywhere: the
 * home fan, page headers, menus and links. Tones are defined in globals.css
 * (.tone-*); the same prefixes drive the menu colour keys there (.area-keys).
 */

export type Tone = "coral" | "mint" | "violet" | "sky" | "pink" | "sun";

export type AreaId =
  | "ui"
  | "a11y"
  | "patterns"
  | "research"
  | "tools"
  | "workspace"
  | "singapore";

export const areas: Record<AreaId, { label: string; tone: Tone }> = {
  ui: { label: "UI fundamentals", tone: "coral" },
  a11y: { label: "Accessibility", tone: "mint" },
  patterns: { label: "UX patterns and systems", tone: "sky" },
  research: { label: "Research and practice", tone: "pink" },
  tools: { label: "Tools and AI", tone: "violet" },
  workspace: { label: "Workspace", tone: "sun" },
  singapore: { label: "Singapore UX", tone: "coral" },
};

// Longest prefix wins, so /cheat-sheets/accessibility beats /cheat-sheets.
const prefixes: [string, AreaId][] = [
  ["/cheat-sheets/accessibility", "a11y"],
  ["/cheat-sheets/ux-research", "research"],
  ["/cheat-sheets", "ui"],
  ["/starting-points", "ui"],
  ["/figma", "ui"],
  ["/checks", "a11y"],
  ["/patterns", "patterns"],
  ["/systems", "patterns"],
  ["/explorer", "patterns"],
  ["/practice", "research"],
  ["/in-practice", "research"],
  ["/enterprise", "research"],
  ["/tools", "tools"],
  ["/ai", "tools"],
  ["/solo-designer", "workspace"],
  ["/review", "workspace"],
  ["/templates", "workspace"],
  ["/saved", "workspace"],
  ["/resources", "workspace"],
  ["/singapore", "singapore"],
];

export function areaFor(href: string): AreaId | undefined {
  let best: [string, AreaId] | undefined;
  for (const entry of prefixes) {
    const [prefix] = entry;
    if (
      (href === prefix || href.startsWith(prefix + "/")) &&
      (!best || prefix.length > best[0].length)
    )
      best = entry;
  }
  return best?.[1];
}

export function toneFor(href: string): Tone | undefined {
  const area = areaFor(href);
  return area ? areas[area].tone : undefined;
}
