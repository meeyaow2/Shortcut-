/**
 * The Solo Designer Kit's project workflow. Shortcut editorial (craft
 * guidance): a checklist of things a designer working alone tends to skip,
 * not a process to follow to the letter. Project types switch tasks on and
 * off, and mark some optional, so a landing page is not put through the same
 * list as a new product.
 *
 * Imports types only, so the project logic in src/lib/projects.ts can be
 * unit-tested with this data.
 */

export type ProjectType = "new-product" | "feature" | "redesign" | "poc" | "design-system" | "website" | "audit" | "custom";

export type StageId = "discovery" | "research" | "design" | "validation" | "handoff" | "post-launch";

export interface ProjectTypeInfo {
  id: ProjectType;
  label: string;
  hint: string;
}

export const projectTypes: ProjectTypeInfo[] = [
  { id: "new-product", label: "New product", hint: "Nothing exists yet. Every stage applies." },
  { id: "feature", label: "Feature enhancement", hint: "Adding to a live product. Lighter discovery, careful consistency." },
  { id: "redesign", label: "Product redesign", hint: "Replacing something people already use. Learn what works before changing it." },
  { id: "poc", label: "Proof of concept", hint: "Testing whether an idea is worth building. Fast, with explicit shortcuts." },
  { id: "design-system", label: "Design system", hint: "Building components and tokens other people will use." },
  { id: "website", label: "Website or landing page", hint: "Content-led pages. Messaging, structure and performance matter most." },
  { id: "audit", label: "Design audit", hint: "Reviewing something that exists and recommending changes." },
  { id: "custom", label: "Custom project", hint: "Every task shown. Mark what does not apply." },
];

export interface Stage {
  id: StageId;
  title: string;
  /** What this stage is for, in one line. */
  purpose: string;
}

export const stages: Stage[] = [
  { id: "discovery", title: "Discovery", purpose: "Understand the problem, the people and the constraints before choosing a solution." },
  { id: "research", title: "Research", purpose: "Fill the gaps that would change what you design." },
  { id: "design", title: "Design", purpose: "Explore, decide and detail, including the states nobody asks for." },
  { id: "validation", title: "Validation", purpose: "Find the problems before your users do." },
  { id: "handoff", title: "Handoff", purpose: "Give engineering everything they would otherwise have to guess." },
  { id: "post-launch", title: "Post-launch", purpose: "Check what shipped, and learn from how it is used." },
];

export interface StageTask {
  id: string;
  stage: StageId;
  title: string;
  /** Why it matters: what goes wrong when it is skipped. */
  why: string;
  link?: { href: string; label: string };
  /** Shown only for these project types (custom always shows everything). */
  only?: ProjectType[];
  /** Hidden for these project types. */
  skip?: ProjectType[];
  /** Optional for these project types: shown, but not counted against progress until done. */
  optionalFor?: ProjectType[];
}

export const stageTasks: StageTask[] = [
  // Discovery
  { id: "problem", stage: "discovery", title: "Write the problem in one or two sentences, without a solution in it", why: "A problem statement that names a solution (\"we need a dashboard\") closes off better options before you have looked.", link: { href: "/in-practice/vague-requirements", label: "Receiving vague requirements" } },
  { id: "users", stage: "discovery", title: "Name the target users and the situation they are in", why: "\"Everyone\" is not a user. Knowing who, where and under what pressure decides layout, language and density.", link: { href: "/practice/discovery", label: "Discovery guide" } },
  { id: "stakeholders", stage: "discovery", title: "Clarify what stakeholders need, and who decides", why: "Late feedback from someone you never asked is the most common cause of rework. Know who approves before you start.", link: { href: "/templates#stakeholder-interview", label: "Stakeholder interview template" } },
  { id: "business", stage: "discovery", title: "Write down the business objective this supports", why: "Design choices are easier to defend, and to trade off, when they are tied to a goal someone else already cares about.", skip: ["design-system"] },
  { id: "constraints", stage: "discovery", title: "List technical, time and policy constraints", why: "A constraint found during handoff costs a redesign. Found now, it is a design input.", link: { href: "/in-practice/technical-constraints", label: "Understanding technical constraints" } },
  { id: "success", stage: "discovery", title: "Define how you will know it worked", why: "Without a success condition, \"done\" means \"approved\", and nobody learns whether it helped.", link: { href: "/in-practice/success-metrics", label: "Defining success metrics" }, optionalFor: ["poc"] },
  { id: "assumptions", stage: "discovery", title: "Log your assumptions and mark the riskiest", why: "Everyone designs on assumptions. Writing them down turns them into things you can check instead of things you defend.", link: { href: "/templates#assumptions-log", label: "Assumptions log" } },
  { id: "current-state", stage: "discovery", title: "Review what exists today and how it is used", why: "Redesigns that ignore what works today break habits people rely on.", only: ["redesign", "feature", "audit"] },
  { id: "audit-scope", stage: "discovery", title: "Agree the audit's scope, criteria and audience", why: "An audit without agreed criteria reads as opinion. Agree what \"good\" means before you judge.", only: ["audit"] },
  { id: "component-inventory", stage: "discovery", title: "Inventory existing components, styles and their usage", why: "A system built without an inventory reinvents what teams already have, and nobody adopts it.", only: ["design-system"] },

  // Research
  { id: "gaps", stage: "research", title: "List what you do not know that could change the design", why: "Research is for decisions. If no answer would change what you do, skip the study.", link: { href: "/practice/methods", label: "Research methods" } },
  { id: "method", stage: "research", title: "Choose the lightest method that answers the riskiest question", why: "Five short interviews this week beat a perfect study that never happens.", link: { href: "/practice/methods", label: "Choosing a method" }, optionalFor: ["poc", "website"] },
  { id: "comparative", stage: "research", title: "Look at how others solve the same problem, and why", why: "Comparative research shows conventions users already know. Copying without knowing why imports someone else's constraints.", link: { href: "/practice/methods/competitive-analysis", label: "Competitive analysis" } },
  { id: "questions", stage: "research", title: "Prepare interview or test questions that do not lead", why: "Leading questions produce the answer you hoped for, which is worse than no answer.", link: { href: "/templates#interview-guide", label: "Interview guide template" }, optionalFor: ["poc", "website", "design-system"] },
  { id: "synthesis", stage: "research", title: "Synthesise findings, keeping observations apart from interpretation", why: "\"4 of 6 looked in the toolbar\" can be checked. \"Users find it confusing\" cannot.", link: { href: "/practice/synthesis", label: "Synthesis guide" }, optionalFor: ["poc", "website"] },
  { id: "opportunities", stage: "research", title: "Turn findings into opportunities and decide which to pursue", why: "Findings without a decision attached are a report nobody reads twice.", link: { href: "/practice/prioritisation", label: "Prioritisation" } },
  { id: "system-needs", stage: "research", title: "Talk to the designers and developers who will use the system", why: "A design system is a product whose users are your colleagues. Their workflow decides its shape.", only: ["design-system"] },

  // Design
  { id: "ia", stage: "design", title: "Sketch the information architecture", why: "Structure problems cannot be fixed with visual polish. Sort out what goes where first.", link: { href: "/practice/methods/card-sorting", label: "Card sorting" }, skip: ["design-system"], optionalFor: ["feature", "poc"] },
  { id: "flows", stage: "design", title: "Map the main user flows, including where people come from and go next", why: "Screens designed one at a time break at the joins between them.", link: { href: "/templates#user-flow-checklist", label: "User flow checklist" }, skip: ["design-system"] },
  { id: "alternatives", stage: "design", title: "Explore at least two real alternatives before choosing", why: "With one option, review becomes approval. Two options make the trade-off visible.", link: { href: "/patterns", label: "Pattern Decision Library" } },
  { id: "wireframes", stage: "design", title: "Wireframe the structure before styling it", why: "Feedback on low-fidelity work is about the right things: structure, content and flow.", optionalFor: ["feature", "design-system"] },
  { id: "hi-fi", stage: "design", title: "Develop high-fidelity designs with existing components first", why: "Every new component is something to build, test and maintain. Reuse before inventing.", link: { href: "/cheat-sheets", label: "Cheat sheets" } },
  { id: "responsive", stage: "design", title: "Design the narrowest and widest supported layouts", why: "The desktop layout squeezed onto a phone is not a mobile design.", link: { href: "/tools/responsive-preview", label: "Responsive Layout Preview" } },
  { id: "states", stage: "design", title: "Design loading, empty, error, success and edge-case states", why: "Engineers will build something for every state. If you do not design it, they will guess.", link: { href: "/tools/component-states", label: "Component State Generator" } },
  { id: "content", stage: "design", title: "Write real content, including the longest realistic text", why: "Lorem ipsum hides truncation, wrapping and tone problems until after launch.", link: { href: "/tools/ux-writing", label: "UX Writing Helper" } },
  { id: "tokens", stage: "design", title: "Define tokens for colour, type, spacing, radius and elevation", why: "Tokens are the contract between design and code. Without them, every value drifts.", link: { href: "/tools/design-tokens", label: "Design Token Generator" }, only: ["design-system", "new-product"] },
  { id: "docs", stage: "design", title: "Document each component: when to use, when not to, and its states", why: "A component without usage guidance gets used everywhere, including where it should not be.", only: ["design-system"] },
  { id: "decisions", stage: "design", title: "Record key decisions and the options you rejected", why: "Six months from now, someone will propose the option you rejected. The record saves the argument.", link: { href: "/templates#decision-record", label: "Design decision record" } },

  // Validation
  { id: "heuristic", stage: "validation", title: "Run a heuristic evaluation of the main flows", why: "A structured pass catches problems a casual look misses, and gives you words for them.", link: { href: "/tools/heuristic-evaluation", label: "Heuristic Evaluator" } },
  { id: "a11y", stage: "validation", title: "Review accessibility: contrast, focus order, labels, targets, errors", why: "Accessibility problems found in design take minutes to fix. Found after launch, they can take a sprint.", link: { href: "/review", label: "Accessibility review" } },
  { id: "journeys", stage: "validation", title: "Walk the key journeys end to end, as a user would", why: "Each screen can be fine while the journey between them is broken.", link: { href: "/review", label: "Design Review" } },
  { id: "usability", stage: "validation", title: "Test with representative users where feasible", why: "Stakeholder approval and internal review are not evidence that people can use it.", link: { href: "/practice/usability-test", label: "Usability testing" }, optionalFor: ["poc", "audit", "website"] },
  { id: "findings", stage: "validation", title: "Document findings with evidence and severity", why: "Findings without severity get fixed in the order they were written down, not the order they matter.", link: { href: "/templates#feedback-tracker", label: "Feedback tracker" } },
  { id: "revisions", stage: "validation", title: "Prioritise revisions and decide what ships as is", why: "Not everything can be fixed before launch. Choosing on purpose beats running out of time.", link: { href: "/practice/prioritisation", label: "Prioritisation" } },
  { id: "audit-report", stage: "validation", title: "Write up the audit with evidence, impact and recommendations", why: "An audit is judged by what changes because of it. Rank recommendations by impact and effort.", only: ["audit"] },

  // Handoff
  { id: "specs", stage: "handoff", title: "Prepare specifications next to the approved designs", why: "Engineers build from what they can find. Put the rules beside the frames, not in a chat thread.", link: { href: "/tools/handoff-generator", label: "Handoff Generator" }, skip: ["audit"] },
  { id: "state-docs", stage: "handoff", title: "Document every component state", why: "The default state is the one everyone designs. The others are where bugs live.", link: { href: "/tools/component-states", label: "Component states" }, skip: ["audit"] },
  { id: "interactions", stage: "handoff", title: "Describe interactions: what happens on click, hover, focus, submit and failure", why: "A static frame cannot show behaviour. Write it down or it will be invented.", skip: ["audit"] },
  { id: "responsive-rules", stage: "handoff", title: "Give responsive rules: what reflows, stacks, hides or scrolls", why: "Breakpoint screenshots do not say what happens between them.", skip: ["audit"], optionalFor: ["design-system"] },
  { id: "feasibility", stage: "handoff", title: "Review feasibility with developers before the build starts", why: "Ten minutes walking through the design avoids weeks of building the wrong thing.", link: { href: "/in-practice/implementation-trade-offs", label: "Negotiating implementation trade-offs" } },
  { id: "open-questions", stage: "handoff", title: "List unresolved requirements and who will answer them", why: "An open question with no owner becomes a decision made by whoever writes the code.", skip: ["audit"] },
  { id: "file-hygiene", stage: "handoff", title: "Tidy the file: naming, pages, detached instances, final versions", why: "Engineers should not have to ask which of four frames is the real one.", link: { href: "/figma#handover", label: "Figma handover checklist" }, skip: ["audit"] },

  // Post-launch
  { id: "build-review", stage: "post-launch", title: "Review the implemented product at your smallest and largest widths", why: "Without a QA team, this pass is yours. What you do not check, users will find.", link: { href: "/in-practice/design-qa", label: "Design QA" }, skip: ["audit"] },
  { id: "qa-log", stage: "post-launch", title: "Log implementation discrepancies, ranked by user impact", why: "A ranked log gets fixed. A list of everything gets argued about.", link: { href: "/templates#design-qa-report", label: "Design QA report" }, skip: ["audit"] },
  { id: "feedback-metrics", stage: "post-launch", title: "Look at feedback and metrics against your success definition", why: "This is where you learn whether the design worked, not just whether it shipped.", link: { href: "/templates#post-launch-review", label: "Post-launch review" }, optionalFor: ["poc"] },
  { id: "improvements", stage: "post-launch", title: "Record improvement opportunities for the next iteration", why: "Launch is the first time real users meet the design. Their behaviour is the best brief for version two." },
  { id: "adoption", stage: "post-launch", title: "Track adoption and collect requests from teams using the system", why: "A design system nobody uses has failed, however well designed.", only: ["design-system"] },
];

/** Tasks for a project type, in stage order. */
export function tasksFor(type: ProjectType): StageTask[] {
  if (type === "custom") return stageTasks;
  return stageTasks.filter((task) => (!task.only || task.only.includes(type)) && !task.skip?.includes(type));
}

export function isOptional(task: StageTask, type: ProjectType): boolean {
  return type !== "custom" && !!task.optionalFor?.includes(type);
}
