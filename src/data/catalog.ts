import type { Level, ResourceType } from "@/lib/personal";

/**
 * A catalogue of Shortcut's main resources, with the metadata the Library
 * index, task hubs and filters need. It lists entry points, not every rule:
 * search covers the detail.
 *
 * Levels are Shortcut's editorial judgement of who gets most from a page,
 * not a gate. "Beginner" pages assume no prior knowledge; "advanced" pages
 * assume you already ship work and want depth.
 */

export type TaskId = "start" | "interface" | "review" | "research" | "handoff" | "stakeholders";

export type Area =
  | "Workspace"
  | "UI Reference"
  | "UX Patterns"
  | "Design Systems"
  | "UX Research & Methods"
  | "Design in Practice"
  | "Enterprise UX"
  | "AI & Design"
  | "Singapore UX";

export interface CatalogItem {
  href: string;
  title: string;
  summary: string;
  type: ResourceType;
  level: Level;
  area: Area;
  tasks: TaskId[];
}

export const catalog: CatalogItem[] = [
  // Workspace
  { href: "/solo-designer", title: "Solo Designer Kit", summary: "A project checklist from discovery to post-launch, saved in your browser, tailored to the kind of project.", type: "checklist", level: "beginner", area: "Workspace", tasks: ["start", "review", "handoff"] },
  { href: "/review", title: "Design Review workspace", summary: "Structured self-reviews: quick, comprehensive, accessibility, mobile, enterprise, AI product and handoff.", type: "checklist", level: "beginner", area: "Workspace", tasks: ["review", "handoff"] },
  { href: "/tools", title: "Design Tools", summary: "Ten working tools: contrast, type and spacing scales, touch targets, tokens, states, writing, heuristics and handoff.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface", "review", "handoff"] },
  { href: "/templates", title: "Templates", summary: "Editable briefs, scripts, logs and reports you can copy or download as Markdown.", type: "template", level: "beginner", area: "Workspace", tasks: ["start", "research", "handoff", "stakeholders"] },
  { href: "/checks/before-you-send-it", title: "Before You Send It", summary: "A last pass before a design goes to review or to engineering.", type: "checklist", level: "beginner", area: "Workspace", tasks: ["review", "handoff"] },

  // Tools
  { href: "/tools/contrast-checker", title: "Colour Contrast Checker", summary: "WCAG contrast ratio for text and non-text, with the nearest passing colour.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface", "review"] },
  { href: "/tools/type-scale", title: "Typography Scale Generator", summary: "A modular type scale with line heights, previews and CSS or JSON tokens.", type: "tool", level: "intermediate", area: "Workspace", tasks: ["interface"] },
  { href: "/tools/spacing-scale", title: "Spacing Scale Generator", summary: "A spacing scale from any base unit, with token names and exports.", type: "tool", level: "intermediate", area: "Workspace", tasks: ["interface"] },
  { href: "/tools/touch-targets", title: "Touch Target Checker", summary: "Checks a target's size against WCAG 2.2 for the web, or against iOS or Android guidance in their own units.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface", "review"] },
  { href: "/tools/responsive-preview", title: "Responsive Layout Preview", summary: "Example layouts at common viewport widths, with a reflow checklist.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface", "review"] },
  { href: "/tools/component-states", title: "Component State Generator", summary: "The states a component needs, with examples and an exportable checklist.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface", "handoff"] },
  { href: "/tools/ux-writing", title: "UX Writing Helper", summary: "Editable templates for errors, empty states, confirmations and more, with why they work.", type: "tool", level: "beginner", area: "Workspace", tasks: ["interface"] },
  { href: "/tools/design-tokens", title: "Design Token Generator", summary: "Colour, type, spacing, radius, shadow and border tokens, exported as CSS or JSON.", type: "tool", level: "advanced", area: "Workspace", tasks: ["interface", "handoff"] },
  { href: "/tools/heuristic-evaluation", title: "Heuristic Evaluator", summary: "Nielsen's ten heuristics with questions, findings, severity and export.", type: "tool", level: "intermediate", area: "Workspace", tasks: ["review"] },
  { href: "/tools/handoff-generator", title: "Developer Handoff Generator", summary: "A structured handoff document you fill in, edit and export.", type: "tool", level: "intermediate", area: "Workspace", tasks: ["handoff"] },

  // UI Reference
  { href: "/cheat-sheets", title: "Cheat Sheets", summary: "Quick references for spacing, type, colour, forms, tables, navigation and more, each rule sourced.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface"] },
  { href: "/cheat-sheets/spacing", title: "Spacing cheat sheet", summary: "Scales, rhythm and the values design systems actually use.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface"] },
  { href: "/cheat-sheets/typography", title: "Typography cheat sheet", summary: "Sizes, line height, line length and hierarchy.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface"] },
  { href: "/cheat-sheets/accessibility", title: "Accessibility cheat sheet", summary: "The WCAG criteria designers meet most often, in plain words.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface", "review"] },
  { href: "/cheat-sheets/forms", title: "Forms cheat sheet", summary: "Labels, validation, errors and mandatory fields, compared across sources.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface"] },
  { href: "/cheat-sheets/tables", title: "Tables cheat sheet", summary: "Alignment, density, sorting and responsive tables.", type: "reference", level: "intermediate", area: "UI Reference", tasks: ["interface"] },
  { href: "/cheat-sheets/responsive-design", title: "Responsive & Viewports", summary: "Breakpoints, test widths and how components change across screen sizes.", type: "reference", level: "intermediate", area: "UI Reference", tasks: ["interface", "review"] },
  { href: "/starting-points", title: "Safe Starting Points", summary: "Sensible defaults where no standard gives a hard answer, and what each depends on.", type: "reference", level: "beginner", area: "UI Reference", tasks: ["interface"] },
  { href: "/figma", title: "Figma Guide", summary: "Which Figma tool to open for which job, and a handover checklist.", type: "guide", level: "beginner", area: "UI Reference", tasks: ["interface", "handoff"] },

  // UX Patterns
  { href: "/patterns", title: "Pattern Decision Library", summary: "When to use a modal, a drawer or a page; a toast or a banner; tabs or a segmented control.", type: "pattern", level: "beginner", area: "UX Patterns", tasks: ["interface", "review"] },
  { href: "/patterns/modal-drawer-page", title: "Modal vs drawer vs full page", summary: "How much the task interrupts, and how much room it needs.", type: "pattern", level: "beginner", area: "UX Patterns", tasks: ["interface"] },
  { href: "/patterns/toast-banner-inline", title: "Toast vs banner vs inline alert", summary: "Where feedback appears decides whether people notice it.", type: "pattern", level: "beginner", area: "UX Patterns", tasks: ["interface"] },
  { href: "/patterns/table-cards-list", title: "Tables vs cards vs lists", summary: "Compare, browse or scan: the task decides the layout.", type: "pattern", level: "beginner", area: "UX Patterns", tasks: ["interface"] },
  { href: "/patterns/confirm-undo", title: "Confirmation dialog vs undo", summary: "Prevent the mistake or make it reversible.", type: "pattern", level: "intermediate", area: "UX Patterns", tasks: ["interface"] },
  { href: "/checks", title: "Design Checks", summary: "Common quality problems, why they matter and how to fix them.", type: "checklist", level: "beginner", area: "UX Patterns", tasks: ["review"] },
  { href: "/checks/ai-look", title: "Generated-UI quality check", summary: "Spacing, hierarchy, decoration, interaction, density and colour problems common in templated or generated interfaces.", type: "checklist", level: "intermediate", area: "UX Patterns", tasks: ["review"] },

  // Design systems
  { href: "/systems", title: "Design System Library", summary: "What each organisation publishes, with profiles and product design references.", type: "reference", level: "intermediate", area: "Design Systems", tasks: ["interface"] },
  { href: "/explorer", title: "Compare Design Systems", summary: "Nine systems side by side across 22 foundations and components.", type: "reference", level: "intermediate", area: "Design Systems", tasks: ["interface"] },

  // Research and methods
  { href: "/practice", title: "UX research and practice guides", summary: "Step-by-step guides for interviews, testing, workshops, critique and synthesis.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["research"] },
  { href: "/practice/methods", title: "Research Methods", summary: "Fourteen methods: when to use each, what it produces and a lightweight solo version.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["research", "start"] },
  { href: "/practice/discovery", title: "Discovery guide", summary: "Frame the problem before designing anything.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["start", "research"] },
  { href: "/practice/user-interview", title: "User interviews", summary: "Plan, run and avoid leading questions.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["research"] },
  { href: "/practice/usability-test", title: "Usability testing", summary: "Tasks, scripts, sample sizes and what to do with findings.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["research", "review"] },
  { href: "/practice/synthesis", title: "Synthesis and findings", summary: "From notes to evidence-backed findings.", type: "guide", level: "intermediate", area: "UX Research & Methods", tasks: ["research"] },
  { href: "/practice/prioritisation", title: "Prioritisation", summary: "Impact and effort, and the methods teams use to choose.", type: "guide", level: "intermediate", area: "UX Research & Methods", tasks: ["start", "stakeholders"] },
  { href: "/practice/presenting-findings", title: "Presenting findings", summary: "Turn research into decisions people act on.", type: "guide", level: "intermediate", area: "UX Research & Methods", tasks: ["research", "stakeholders"] },
  { href: "/practice/design-critique", title: "Design critique", summary: "Ask for and run feedback that improves the work.", type: "guide", level: "beginner", area: "UX Research & Methods", tasks: ["review", "stakeholders"] },
  { href: "/practice/workshop", title: "Workshop facilitation", summary: "Run a workshop that ends with a decision.", type: "guide", level: "intermediate", area: "UX Research & Methods", tasks: ["stakeholders", "start"] },

  // Design in practice
  { href: "/in-practice", title: "Design in Practice", summary: "Real workplace situations: vague briefs, conflicting feedback, design QA, working alone.", type: "guide", level: "beginner", area: "Design in Practice", tasks: ["stakeholders", "start", "handoff"] },
  { href: "/in-practice/vague-requirements", title: "Receiving vague requirements", summary: "Turn an unclear request into a brief you can design against.", type: "guide", level: "beginner", area: "Design in Practice", tasks: ["start", "stakeholders"] },
  { href: "/in-practice/conflicting-feedback", title: "Handling conflicting feedback", summary: "When two stakeholders want opposite things.", type: "guide", level: "intermediate", area: "Design in Practice", tasks: ["stakeholders"] },
  { href: "/in-practice/presenting-decisions", title: "Presenting design decisions", summary: "Explain the why, show the trade-off, ask for a decision.", type: "guide", level: "intermediate", area: "Design in Practice", tasks: ["stakeholders"] },
  { href: "/in-practice/design-qa", title: "Design QA with developers", summary: "Review the build without creating friction.", type: "guide", level: "intermediate", area: "Design in Practice", tasks: ["handoff", "review"] },
  { href: "/in-practice/reviewing-your-own-work", title: "Reviewing your own designs", summary: "Distance, structure and evidence when nobody else reviews.", type: "guide", level: "beginner", area: "Design in Practice", tasks: ["review"] },

  // Enterprise
  { href: "/enterprise", title: "Enterprise UX", summary: "Data-heavy screens, permissions, approvals, audit trails and long-running work.", type: "guide", level: "intermediate", area: "Enterprise UX", tasks: ["interface"] },
  { href: "/enterprise/complex-tables", title: "Complex tables", summary: "Freezing, density, column control and row actions.", type: "guide", level: "intermediate", area: "Enterprise UX", tasks: ["interface"] },
  { href: "/enterprise/roles-permissions", title: "Roles and permissions", summary: "Show people what they can do, and why they cannot.", type: "guide", level: "advanced", area: "Enterprise UX", tasks: ["interface"] },

  // AI
  { href: "/ai", title: "AI & Design", summary: "Designing with AI, designing for AI, and what changed recently.", type: "guide", level: "beginner", area: "AI & Design", tasks: ["interface", "start"] },
  { href: "/ai/designing-for-ai", title: "Designing for AI", summary: "Uncertainty, citations, review, agent permissions and recovering from AI errors.", type: "guide", level: "intermediate", area: "AI & Design", tasks: ["interface"] },
  { href: "/ai/workflow", title: "Designing with AI", summary: "Where AI helps each stage of design work, and what you still own.", type: "guide", level: "beginner", area: "AI & Design", tasks: ["start", "research"] },
  { href: "/ai/review", title: "AI design review", summary: "Review AI-assisted design work before anyone relies on it.", type: "checklist", level: "intermediate", area: "AI & Design", tasks: ["review"] },
  { href: "/futures", title: "Design Futures: 2027 and beyond", summary: "Where interfaces, the profession and workflows are heading, with evidence and what to learn next.", type: "guide", level: "intermediate", area: "AI & Design", tasks: ["start"] },
  { href: "/ai/prompts", title: "Prompt Library", summary: "Prompts for research, critique, writing and handoff, with what they produce.", type: "template", level: "beginner", area: "AI & Design", tasks: ["research", "review"] },

  // Singapore
  { href: "/singapore", title: "Singapore UX standards", summary: "Government controls, SGDS and how they relate to global guidance.", type: "reference", level: "intermediate", area: "Singapore UX", tasks: ["interface", "review"] },
  { href: "/singapore/conventions", title: "Singapore local conventions", summary: "Addresses, postal codes, phone numbers, currency, dates, languages and Singpass.", type: "reference", level: "beginner", area: "Singapore UX", tasks: ["interface"] },
  { href: "/singapore/cdxo", title: "GovTech CDXO and A11y Playground", summary: "GovTech's digital experience office, its products and a DSS-based accessibility checklist.", type: "reference", level: "beginner", area: "Singapore UX", tasks: ["review"] },
];

export function getCatalogItem(href: string): CatalogItem | undefined {
  return catalog.find((item) => item.href === href);
}

export const areas: Area[] = [...new Set(catalog.map((item) => item.area))];
