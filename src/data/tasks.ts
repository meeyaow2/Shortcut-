import type { TaskId } from "./catalog";

/**
 * "What do you need help with?" The six entry points on Home. Each hub lists
 * a short ordered path, then everything else tagged with the task in the
 * catalogue. Editorial: the order is Shortcut's suggestion, not a process.
 */

export interface TaskStep {
  href: string;
  /** Why this resource, at this point. */
  why: string;
}

export interface TaskHub {
  id: TaskId;
  slug: string;
  title: string;
  question: string;
  summary: string;
  steps: TaskStep[];
}

export const taskHubs: TaskHub[] = [
  {
    id: "start",
    slug: "start-a-project",
    title: "Start a project",
    question: "Where do I start, and what should I know before I design anything?",
    summary: "Discovery, requirements, planning and the first research. Most problems found late were knowable early.",
    steps: [
      { href: "/in-practice/vague-requirements", why: "Turn the request into a problem you can test against." },
      { href: "/practice/discovery", why: "Find out what is already known, by whom, and how." },
      { href: "/templates", why: "Use the design brief and assumptions log to write it down." },
      { href: "/practice/methods", why: "Pick the cheapest research that answers your riskiest question." },
      { href: "/solo-designer", why: "Create a project so nothing between discovery and launch is forgotten." },
    ],
  },
  {
    id: "interface",
    slug: "design-an-interface",
    title: "Design an interface",
    question: "Which pattern, which component, what values?",
    summary: "UI patterns, components, layout and the guidelines behind them.",
    steps: [
      { href: "/patterns", why: "Choose between patterns by the task, not by habit." },
      { href: "/cheat-sheets", why: "Check spacing, type, colour and component rules, each with its source." },
      { href: "/explorer", why: "See how established design systems solve the same component." },
      { href: "/tools/component-states", why: "List every state before you call a component done." },
      { href: "/tools/contrast-checker", why: "Check text and control contrast as you choose colours." },
    ],
  },
  {
    id: "review",
    slug: "review-my-design",
    title: "Review my design",
    question: "Is this good enough to show, and how would I know?",
    summary: "Accessibility checks, heuristic evaluation and design QA, for when nobody else reviews your work.",
    steps: [
      { href: "/in-practice/reviewing-your-own-work", why: "Get distance from your own work before judging it." },
      { href: "/review", why: "Run a structured review in the mode that fits: quick, accessibility, mobile and more." },
      { href: "/tools/heuristic-evaluation", why: "Log usability issues against the ten heuristics, with severity." },
      { href: "/checks", why: "Look up why a problem matters and how others fix it." },
      { href: "/checks/before-you-send-it", why: "A last pass before it leaves your hands." },
    ],
  },
  {
    id: "research",
    slug: "conduct-research",
    title: "Conduct research",
    question: "How do I learn what users need, with little time and no research team?",
    summary: "Research methods, interviews, usability testing and synthesis, with lightweight versions for one person.",
    steps: [
      { href: "/practice/methods", why: "Choose a method by what you need to learn." },
      { href: "/practice/user-interview", why: "Plan and run interviews without leading people." },
      { href: "/practice/usability-test", why: "Watch people try the design, and count what happens." },
      { href: "/practice/synthesis", why: "Turn notes into findings someone can check." },
      { href: "/templates", why: "Interview scripts, test plans and synthesis templates, ready to edit." },
    ],
  },
  {
    id: "handoff",
    slug: "prepare-for-handoff",
    title: "Prepare for handoff",
    question: "What does engineering need from me so nothing is guessed?",
    summary: "Specifications, component states, responsive rules and design QA after the build.",
    steps: [
      { href: "/tools/handoff-generator", why: "Write the handoff document section by section." },
      { href: "/tools/component-states", why: "Make sure every state is designed, not just the default." },
      { href: "/figma", why: "Tidy the file so it can be read without you." },
      { href: "/review", why: "Run the developer handoff review." },
      { href: "/in-practice/design-qa", why: "Review the build and log differences without blame." },
    ],
  },
  {
    id: "stakeholders",
    slug: "work-with-stakeholders",
    title: "Work with stakeholders",
    question: "How do I explain, defend and change design decisions with other people?",
    summary: "Design decisions, feedback, trade-offs and communication.",
    steps: [
      { href: "/in-practice/presenting-decisions", why: "Show the decision, the options and the trade-off." },
      { href: "/in-practice/conflicting-feedback", why: "Resolve opposing feedback with the goal, not with taste." },
      { href: "/in-practice", why: "Scenarios, scripts and when to escalate." },
      { href: "/templates", why: "Decision records and feedback trackers keep the reasons written down." },
      { href: "/practice/workshop", why: "Run a session that ends with a decision." },
    ],
  },
];

export function getTaskHub(slug: string): TaskHub | undefined {
  return taskHubs.find((hub) => hub.slug === slug);
}
