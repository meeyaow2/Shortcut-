/**
 * Shortcut's information architecture, used by the header, the mobile menu
 * and the Library index. Every URL that existed before V2 still works; this
 * only decides what the menus show.
 */

export interface NavLink {
  href: string;
  label: string;
  /** One line shown in the larger menus. */
  hint?: string;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export interface NavSection {
  label: string;
  href: string;
  groups?: NavGroup[];
}

export const workspace: NavGroup = {
  label: "Workspace",
  links: [
    { href: "/solo-designer", label: "Solo Designer Kit", hint: "Your project, stage by stage" },
    { href: "/review", label: "Design Review", hint: "Review your own work before sharing it" },
    { href: "/tools", label: "Design Tools", hint: "Contrast, type scales, tokens, handoff" },
    { href: "/templates", label: "Templates", hint: "Briefs, scripts, decision records" },
  ],
};

export const libraryGroups: NavGroup[] = [
  {
    label: "UI Reference",
    links: [
      { href: "/cheat-sheets", label: "Cheat Sheets" },
      { href: "/starting-points", label: "Safe Starting Points" },
      { href: "/cheat-sheets/responsive-design", label: "Responsive & Viewports" },
      { href: "/figma", label: "Figma Guide" },
    ],
  },
  {
    label: "UX Patterns",
    links: [
      { href: "/patterns", label: "Pattern Decision Library" },
      { href: "/checks", label: "Design Checks" },
    ],
  },
  {
    label: "Design Systems",
    links: [
      { href: "/systems", label: "Design System Library" },
      { href: "/explorer", label: "Compare Design Systems" },
    ],
  },
  {
    label: "UX Research & Methods",
    links: [
      { href: "/practice", label: "Research & Practice Guides" },
      { href: "/practice/methods", label: "Research Methods" },
      { href: "/practice/library", label: "Open Design Library" },
    ],
  },
  {
    label: "Working Practice",
    links: [
      { href: "/in-practice", label: "Design in Practice" },
      { href: "/enterprise", label: "Enterprise UX" },
    ],
  },
  {
    label: "AI & Design",
    links: [
      { href: "/ai", label: "AI & Design Overview" },
      { href: "/ai/designing-for-ai", label: "Designing for AI" },
      { href: "/ai/workflow", label: "Designing with AI" },
      { href: "/ai/prompts", label: "Prompt Library" },
      { href: "/futures", label: "Design Futures" },
    ],
  },
  {
    label: "Singapore UX",
    links: [
      { href: "/singapore", label: "Singapore Standards" },
      { href: "/singapore/conventions", label: "Local Conventions" },
    ],
  },
];

export const moreLinks: NavLink[] = [
  { href: "/library", label: "Browse everything" },
  { href: "/resources", label: "External resources" },
];

export const nav: NavSection[] = [
  { label: "Home", href: "/" },
  { label: "Workspace", href: "/solo-designer", groups: [workspace] },
  { label: "Library", href: "/library", groups: [...libraryGroups, { label: "More", links: moreLinks }] },
  { label: "Updates", href: "/updates" },
  { label: "Ask UX", href: "/ask" },
];

const allHrefs = [
  "/",
  "/updates",
  "/ask",
  "/saved",
  "/ai/updates",
  ...nav.flatMap((section) => (section.groups ?? []).flatMap((g) => g.links.map((l) => l.href))),
];

/** The nav entry for a page: the longest menu link that the path sits under. */
export function currentHref(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  let best: string | null = null;
  for (const href of allHrefs) {
    const matches = href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
    if (matches && (!best || href.length > best.length)) best = href;
  }
  return best;
}

/** The top-level section a page belongs to. */
export function currentSection(pathname: string): string | null {
  const href = currentHref(pathname);
  if (!href) return null;
  if (href === "/ai/updates") return "Updates";
  for (const section of nav) {
    if (section.href === href && !section.groups) return section.label;
    if (section.groups?.some((g) => g.links.some((l) => l.href === href))) return section.label;
  }
  return null;
}
