import type { Citation } from "@/types";
import { loggedCheckedOn } from "./verification-log";

/**
 * Design Futures (/futures): where interfaces, the profession and design work
 * are heading, with the evidence for each trend.
 *
 * Each trend is one record, so it can be reviewed and updated on its own.
 * `changing`, `evidence[].text` with a citation and the citations themselves
 * restate sources. `implications`, `opportunities`, `risks`, `example` and
 * `skills` are Shortcut's reading and are labelled that way on the page.
 * A trend's review date is the latest content check among its citations,
 * so it is never typed by hand.
 *
 * Maturity says how far a development has got today; horizon says when it is
 * likely to matter in everyday design work. Neither is a forecast, and there
 * are no confidence percentages.
 *
 * Page-only: Search and Ask UX link here but do not import this module.
 */

export type Maturity = "Established" | "Emerging" | "Experimental" | "Speculative";
export type Horizon = "2027" | "2028–2030" | "Later";
export type FutureCategory = "interfaces" | "designer" | "ai-tech" | "workflows" | "inclusive";

export const maturityMeaning: Record<Maturity, string> = {
  Established: "Already in meaningful use.",
  Emerging: "Growing evidence and adoption.",
  Experimental: "Early demonstrations or limited applications.",
  Speculative: "A plausible direction without enough evidence yet.",
};

/** Horizons are Shortcut's estimates, not forecasts from any source. */
export const horizonMeaning: Record<Horizon, string> = {
  "2027": "Near term: Shortcut expects it in everyday design work in 2027.",
  "2028–2030": "Medium term: Shortcut thinks it possible within a few years.",
  Later: "Longer-term speculation.",
};

export const categories: { id: FutureCategory; title: string; intro: string }[] = [
  { id: "interfaces", title: "Future interfaces", intro: "Who, or what, is using the interface, and through which senses." },
  { id: "designer", title: "Future of the designer", intro: "How roles, entry-level work and valued skills are changing." },
  { id: "ai-tech", title: "AI and emerging technology", intro: "Oversight, trust and agents in enterprise and government work." },
  { id: "workflows", title: "Future design workflows", intro: "Specs, context and prototypes in AI-assisted product development." },
  { id: "inclusive", title: "Inclusive digital futures", intro: "Accessibility, sustainability and public services as AI spreads." },
];

const ref = (sourceId: Citation["sourceId"], label: string, url: string): Citation => ({ sourceId, label, url, dateVerified: loggedCheckedOn(url) });

export const futureCite = {
  nngXd: ref("nng", "NN/g, Experience Design: Dropping the “User” (30 Oct 2026)", "https://www.nngroup.com/articles/ux-vs-experience-design/"),
  nngHarness: ref("nng", "NN/g, Agent Harness: Definition (6 Nov 2026)", "https://www.nngroup.com/articles/agent-harness/"),
  nngFactories: ref("nng", "NN/g, The Role of UX in Agentic Software Factories (30 Oct 2026)", "https://www.nngroup.com/articles/ux-agentic-software-factories/"),
  aiIndex: ref("hai", "Stanford HAI, 2026 AI Index Report", "https://hai.stanford.edu/ai-index/2026-ai-index-report"),
  openai: ref("openai", "OpenAI API changelog (11, 14 and 18 Dec 2026)", "https://developers.openai.com/changelog"),
  imdaRobot: ref("imda", "IMDA, Robot Precinct factsheet (11 Dec 2026)", "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/robot-precinct"),
  figmaAi: ref("figma", "Figma's 2026 AI Report (24 Jun 2026)", "https://www.figma.com/blog/2026-ai-report/"),
  wti: ref("worklab", "Microsoft Work Trend Index 2026 (5 May 2026)", "https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization"),
  stack: ref("govtech", "GovTech STACK 2026, opening address, Day 2 (5 Nov 2026)", "https://www.tech.gov.sg/media/opening-address-by-sms-tan-kiat-how-at-govtech-stack-conference-2026-day-2/"),
  imdaMgf: ref("imda", "IMDA, Model AI Governance Framework for Agentic AI, v1.5 (20 May 2026, updated 5 Jun 2026)", "https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf"),
  imdaLaunch: ref("imda", "IMDA, launch of the agentic AI framework (22 Jan 2026)", "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/new-model-ai-governance-framework-for-agentic-ai"),
  dsa: ref("govtech", "GovTech, Digital Services Awards 2026 (20 Nov 2026)", "https://www.tech.gov.sg/media/digital-services-awards-2026-spotlights-citizen-centric-government-digital-services/"),
  pango: ref("govtech", "GovTech, AntiScam Pango beta (4 Nov 2026)", "https://www.tech.gov.sg/media/govtech-launches-antiscam-pango-beta-to-help-users-spot-suspicious-scam-messages-/"),
  tokens: ref("w3c", "Design Tokens Community Group, first stable specification 2025.10 (28 Oct 2025)", "https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/"),
  authoring: ref("wai", "W3C WAI blog, The multiplier effect (10 Nov 2026)", "https://www.w3.org/blog/2026/the-multiplier-effect-how-authoring-tools-can-transform-web-accessibility/"),
  adapt: ref("wai", "W3C WAI-Adapt overview (Working Drafts)", "https://www.w3.org/WAI/adapt/"),
  wsg: ref("w3c", "W3C Web Sustainability Guidelines, Group Note (14 Dec 2026)", "https://www.w3.org/TR/web-sustainability-guidelines/"),
};

/** One piece of evidence: the source's finding, or a pointer to where Shortcut already covers it. */
export interface Evidence {
  text: string;
  cite?: Citation;
  href?: string;
}

export interface Trend {
  id: string;
  category: FutureCategory;
  title: string;
  maturity: Maturity;
  horizon: Horizon;
  /** What is changing, from the sources. */
  changing: string;
  evidence: Evidence[];
  /** Shortcut's reading from here down. */
  implications: string;
  opportunities: string;
  risks: string;
  example: string;
  skills: string[];
  related: { href: string; label: string }[];
}

const c = futureCite;

export const trends: Trend[] = [
  // Future interfaces
  {
    id: "agents-as-users",
    category: "interfaces",
    title: "Agents acting on people's behalf",
    maturity: "Emerging",
    horizon: "2027",
    changing: "People are starting to hand tasks such as booking, complaining or cancelling to AI agents, so the immediate user of a service can be software acting for a person.",
    evidence: [
      { text: "NN/g argues that agents acting for people widen UX into experience design, still centred on people's goals.", cite: c.nngXd },
      { text: "On OSWorld, a benchmark of real computer tasks across operating systems, agents' success rose from 12% to about 66% in 2025, against a human baseline of 72.35%. The AI Index notes they still fail roughly one in three attempts on structured benchmarks.", cite: c.aiIndex },
      { text: "What an agent may do, and when it must ask the person, is set by the software around the model, its harness.", cite: c.nngHarness },
    ],
    implications: "Design for two audiences at once: the person, who sets goals and limits and reviews results, and the agent, which needs clear, structured and predictable services.",
    opportunities: "Services that agents use correctly first time; clearer confirmations, receipts and undo for everyone.",
    risks: "Agents acting on wrong assumptions, and people losing track of what was done in their name.",
    example: "A cancel flow that works the same for a person, a screen reader and an agent, and sends a plain receipt of what changed.",
    skills: ["Service design across channels", "Confirmations, receipts and undo", "Structured, unambiguous content"],
    related: [
      { href: "/ai/designing-for-ai", label: "Designing for AI" },
      { href: "/ai/agents", label: "AI agents for designers" },
    ],
  },
  {
    id: "multimodal-live",
    category: "interfaces",
    title: "Voice, camera and screen in one conversation",
    maturity: "Emerging",
    horizon: "2027",
    changing: "Developer platforms now support conversations that mix speech, live video and text, so people can show as well as tell.",
    evidence: [
      { text: "On 18 Dec 2026 OpenAI's GPT-Live-1.2 began accepting live video during a voice conversation, with new voices including Mandarin, Korean and Indian English. This is a developer API, not a finished consumer product.", cite: c.openai },
    ],
    implications: "Designers will specify turn-taking, interruptions, what is seen and kept, and how to switch to text without losing context.",
    opportunities: "Support and guidance where showing is faster than describing, in more languages.",
    risks: "Camera privacy, and excluding people who cannot speak, hear or see unless every step has a text equivalent.",
    example: "A support flow where someone shows a device's warning light on camera, with a text-only route that reaches the same help.",
    skills: ["Conversation design", "Captions and text equivalents", "Consent for recording"],
    related: [{ href: "/cheat-sheets/accessibility", label: "Accessibility cheat sheet" }],
  },
  {
    id: "generative-adaptive",
    category: "interfaces",
    title: "Generated and adaptive interfaces",
    maturity: "Experimental",
    horizon: "2028–2030",
    changing: "Agents are starting to compose interface pieces on the fly, such as a form to confirm or a chart, instead of every screen being designed in advance.",
    evidence: [
      { text: "Shortcut's Generative UI page covers the protocols that let agents show interactive pieces in a conversation, including MCP Apps and A2UI 1.0.", href: "/ai/generative-ui" },
      { text: "W3C's work on content that adapts to each person's needs (WAI-Adapt) is still at Working Draft stage.", cite: c.adapt },
    ],
    implications: "The design system becomes the vocabulary an agent composes from, so its components, rules and limits need to be explicit.",
    opportunities: "Interfaces that fit the task in front of someone, not the average case.",
    risks: "Layouts nobody tested, inconsistent behaviour from one session to the next, and accessibility that depends on generation getting it right.",
    example: "An agent that shows a compact comparison table only when someone is choosing between options, built from approved components.",
    skills: ["Component rules and constraints", "Designing for variation", "Evaluating generated output"],
    related: [
      { href: "/ai/generative-ui", label: "Generative UI" },
      { href: "/ai/review", label: "AI design review" },
    ],
  },
  {
    id: "memory-personal",
    category: "interfaces",
    title: "Personalisation and AI memory",
    maturity: "Emerging",
    horizon: "2027",
    changing: "AI products increasingly remember preferences and past decisions across sessions.",
    evidence: [
      { text: "Saved preferences help only if the harness passes them to the model for the task at hand.", cite: c.nngHarness },
      { text: "Figma's agent added memory of design preferences and decisions within a file in December 2026.", href: "/updates#figma-agent-december-2026" },
    ],
    implications: "Memory needs a visible model: what is remembered, why, and how to see, correct or delete it.",
    opportunities: "Less repetition, and help that fits how someone works.",
    risks: "Wrong memories that quietly shape results, personal data kept without clear consent, and surprises when memory carries into the wrong context.",
    example: "A settings page that lists what the assistant remembers in plain sentences, each with Edit and Forget.",
    skills: ["Privacy and consent design", "Explaining system state", "Data minimisation"],
    related: [{ href: "/singapore/conventions", label: "Singapore conventions (PDPA)" }],
  },
  {
    id: "spatial-ambient",
    category: "interfaces",
    title: "Ambient and robotic services in public spaces",
    maturity: "Experimental",
    horizon: "2028–2030",
    changing: "Some services are moving off screens into shared spaces, delivered by robots and sensors.",
    evidence: [
      { text: "IMDA announced a Robot Precinct in Punggol to deploy everyday robotics services at scale, with robot rules that put public safety and comfort first.", cite: c.imdaRobot },
    ],
    implications: "Interaction design extends to physical behaviour: signalling intent, giving way and handing over to people.",
    opportunities: "Services for people who find screens hard to use, delivered where they are.",
    risks: "Unclear accountability when something goes wrong, and spaces that become harder to use for some residents.",
    example: "A delivery robot that signals where it will go next, stops for wheelchairs and prams, and has a number to call.",
    skills: ["Service blueprints", "Designing for shared spaces", "Observational research"],
    related: [{ href: "/practice/methods", label: "Research methods" }],
  },

  // Future of the designer
  {
    id: "blurred-roles",
    category: "designer",
    title: "Designers build, developers design",
    maturity: "Emerging",
    horizon: "2027",
    changing: "The line between design and development work is moving in both directions.",
    evidence: [
      { text: "Figma's 2026 AI Report (8,403 survey responses and 639 interviews with designers, developers and product managers, gathered over three years, ten markets this year): designers taking part in development doubled to 41% in a year, and developers doing design work rose from 44% to 60%. 76% of respondents do at least half their work on the canvas.", cite: c.figmaAi },
    ],
    implications: "Expect to prototype with real components and review built interfaces, while the canvas stays where teams compare and decide.",
    opportunities: "Fewer handoff losses, and designers who can test ideas in code-like prototypes.",
    risks: "Shipping untested UI because it was quick to build, and design craft thinning when everyone designs.",
    example: "A designer adjusts spacing tokens in a coded prototype, then runs a five-person test before the change ships.",
    skills: ["Reading front-end code", "Design tokens", "Reviewing built UI"],
    related: [
      { href: "/tools/design-tokens", label: "Design tokens tool" },
      { href: "/templates", label: "Handoff templates" },
    ],
  },
  {
    id: "judgement-premium",
    category: "designer",
    title: "Judgement and quality control become the job",
    maturity: "Emerging",
    horizon: "2027",
    changing: "As AI produces drafts quickly, deciding what is worth building and checking output gain weight.",
    evidence: [
      { text: "Microsoft surveyed 20,000 workers who use AI, in ten markets (February to April 2026). Asked which human skills matter more as AI takes on work, they put quality control of AI output (50%) and critical thinking (46%) first. These are people who already use AI, surveyed by a company that sells it.", cite: c.wti },
      { text: "Figma's report (same sample as above): AI can build almost anything; what it cannot do is decide what is worth building. 90% of respondents said design is at least as important as before AI.", cite: c.figmaAi },
    ],
    implications: "Less differentiated over time: first-draft screens, placeholder copy, asset variations and routine documentation. More valuable: framing problems, synthesis, critique, accessibility judgement and original art direction.",
    opportunities: "Designers who can explain why one option is better, with evidence, become the people teams rely on.",
    risks: "Reviewing becomes rubber-stamping when volume rises.",
    example: "Instead of producing ten variants, a designer writes three criteria from research and rejects the variants that fail them.",
    skills: ["Critique with criteria", "Research synthesis", "Art direction"],
    related: [
      { href: "/review", label: "Design Review" },
      { href: "/ai/review", label: "AI design review" },
    ],
  },
  {
    id: "junior-learning",
    category: "designer",
    title: "Entry-level work changes, so learning must be designed in",
    maturity: "Emerging",
    horizon: "2027",
    changing: "Routine tasks that once taught juniors the craft are increasingly done by AI.",
    evidence: [
      { text: "At GovTech's STACK conference: \u201cWe should automate the task, not the learning\u201d, keeping chances to review consequential decisions, learn from failures and receive mentorship.", cite: c.stack },
    ],
    implications: "Juniors need deliberate practice and critique, not only faster output; teams need to keep reviewable work for them.",
    opportunities: "Juniors who use AI to explore more options, then defend choices in critique, learn faster.",
    risks: "A gap where nobody learns to spot poor structure because AI always drafted it.",
    example: "A junior designs one flow by hand, compares it with an AI draft, and writes down three differences for their lead.",
    skills: ["Fundamentals: hierarchy, spacing, type", "Asking for and using critique", "Explaining decisions"],
    related: [
      { href: "/cheat-sheets", label: "Cheat sheets" },
      { href: "/in-practice", label: "Design in Practice" },
    ],
  },

  // AI and emerging technology
  {
    id: "oversight",
    category: "ai-tech",
    title: "Agent permissions and approvals become design work",
    maturity: "Emerging",
    horizon: "2027",
    changing: "As agents act for longer and with more access, deciding what they may do alone, and what needs a person, moves into the interface.",
    evidence: [
      { text: "IMDA's framework (official guidance, voluntary) asks organisations to define checkpoints that need human approval: high-stakes, irreversible, outlier and user-defined actions. It also asks for short approval requests that make the risk clear, training for overseers to spot common agent failures, and audits of oversight, since a low override rate may signal rubber-stamping.", cite: c.imdaMgf },
      { text: "GovTech's ARC Framework links an agent's capabilities to safeguards, with human approval for actions such as payments, official communications and data deletion. GovHarness, shared monitoring and evaluation infrastructure, was announced as in development.", cite: c.stack },
      { text: "OpenAI added an evaluator that checks an agent's work against stated criteria (public beta, 14 Dec) and reasoning runs of up to 24 hours per turn (beta, 11 Dec).", cite: c.openai },
    ],
    implications: "Approval requests, activity logs and the ability to retrace an agent's steps become standard parts of AI products.",
    opportunities: "Clear, well-timed approvals build trust and let agents do more safely.",
    risks: "Approval fatigue: too many requests and people approve without reading.",
    example: "An expenses agent that files claims under $50 on its own, asks before anything above it, and keeps a plain log of every action.",
    skills: ["Permission models", "Writing approval requests people can judge", "Audit-trail design"],
    related: [
      { href: "/ai/designing-for-ai#imda-checkpoints", label: "IMDA's approval checkpoints" },
      { href: "/ai/agents", label: "AI agents for designers" },
    ],
  },
  {
    id: "trust-fallback",
    category: "ai-tech",
    title: "Trust needs evidence and a human route",
    maturity: "Established",
    horizon: "2027",
    changing: "People's willingness to use AI services runs ahead of their trust in what those services say.",
    evidence: [
      { text: "GovTech's survey of 450 members of the public (April 2026, State of Singapore Government Digital Services Report 2026): 87.6% were somewhat comfortable using AI-powered government chat, 50.9% trusted AI to give useful information, and close to 70% said access to a human officer would increase their trust.", cite: c.dsa },
      { text: "The AI Index counts 362 documented AI incidents in 2025, up from 233 in 2024. In its 2025 chart of trust in government regulation of AI by country, Singapore is highest at 91% of respondents and the US lowest at 31%.", cite: c.aiIndex },
      { text: "AntiScam Pango explains why a conversation looks risky, leaves the decision to the person, cannot block messages and analyses them on the device.", cite: c.pango },
    ],
    implications: "Show sources, say what the system cannot do, and make the route to a person visible before it is needed.",
    opportunities: "Services that earn trust by being clear about limits.",
    risks: "Hiding the human route to save cost, which erodes trust in the whole service.",
    example: "A government chat service that cites the page each answer comes from and offers \u201cTalk to an officer\u201d on every reply.",
    skills: ["Explaining uncertainty", "Citing sources in the UI", "Escalation design"],
    related: [{ href: "/ai/designing-for-ai", label: "Designing for AI" }],
  },
  {
    id: "enterprise-agents",
    category: "ai-tech",
    title: "Agents in enterprise and government work",
    maturity: "Emerging",
    horizon: "2027",
    changing: "AI is moving from answering questions to taking part in document-heavy, multi-step business processes.",
    evidence: [
      { text: "In Microsoft's privacy-preserving analysis of more than 100,000 Microsoft 365 Copilot chats, 49% supported cognitive work such as analysis and problem-solving. These are Microsoft's own figures about its own product.", cite: c.wti },
      { text: "GovTech's assistant for public officers, Desk, will gain agentic capabilities, with a standard deciding which actions proceed automatically and which need approval.", cite: c.stack },
    ],
    implications: "Most design effort goes into exceptions, hand-offs between people and agents, and showing the evidence behind a suggested decision.",
    opportunities: "Natural-language access to complex systems for people who are not power users.",
    risks: "Decisions that look automated but have unclear owners; errors repeated at scale.",
    example: "A claims workflow where the agent drafts a decision with the three documents it relied on, and a person approves or sends it back.",
    skills: ["Workflow and exception mapping", "Decision-support displays", "Designing for audit"],
    related: [{ href: "/enterprise", label: "Enterprise UX" }],
  },

  // Future design workflows
  {
    id: "lifecycle",
    category: "workflows",
    title: "AI-native development lifecycles",
    maturity: "Emerging",
    horizon: "2027",
    changing: "AI companies describe lifecycles where agents turn intent files into specs, plans and code, with people approving at gates.",
    evidence: [
      { text: "NN/g reviews the versions published by Anthropic, Google and OpenAI. In Anthropic's, UX owns no stage or gate. NN/g recommends defining when a UX review is needed, adding user signals to monitoring and owning the UX context.", cite: c.nngFactories },
    ],
    implications: "Design input has to be written down as context and review rules, or it is left out.",
    opportunities: "Designers who own the UX context shape every generated spec.",
    risks: "Products that pass technical checks but fail people, because nobody monitors user signals.",
    example: "A team adds task abandonment and support-ticket spikes to the same alerting as server errors.",
    skills: ["Writing design context files", "Acceptance criteria from user needs", "UX metrics"],
    related: [
      { href: "/ai/agents", label: "Context files for agents" },
      { href: "/ai/workflow", label: "Designing with AI" },
    ],
  },
  {
    id: "machine-readable-systems",
    category: "workflows",
    title: "Design systems as machine-readable context",
    maturity: "Emerging",
    horizon: "2027",
    changing: "Design systems are increasingly read by agents as well as people.",
    evidence: [
      { text: "The Design Tokens Community Group released the first stable version of its specification (2025.10). It is a community group report, not a W3C standard.", cite: c.tokens },
      { text: "NN/g recommends making research insights and design components machine-readable, so agents use them instead of inventing their own.", cite: c.nngFactories },
      { text: "Figma added more ways to manage library guidelines for its agent in December 2026.", href: "/updates#figma-guidelines-management" },
    ],
    implications: "Usage rules, do and don't examples and token names need to be explicit enough for an agent to follow.",
    opportunities: "Consistency at the scale agents produce.",
    risks: "Rules that are vague or out of date get applied everywhere, fast.",
    example: "A button guideline rewritten as three testable rules, then checked against ten agent-generated screens.",
    skills: ["Token architecture", "Writing testable guidelines", "Design system governance"],
    related: [
      { href: "/systems", label: "Design System Library" },
      { href: "/tools/design-tokens", label: "Design tokens tool" },
    ],
  },
  {
    id: "functional-prototypes",
    category: "workflows",
    title: "From static mockups to working prototypes",
    maturity: "Emerging",
    horizon: "2027",
    changing: "Prototypes that run with real components and data are becoming as quick to make as static mockups.",
    evidence: [
      { text: "NN/g warns that AI-generated mockups that have not been tested with users are UI work, not validated design.", cite: c.nngFactories },
      { text: "Figma's survey still finds most product work happening on the canvas (76% do at least half their work there).", cite: c.figmaAi },
    ],
    implications: "Speed moves the bottleneck to research: testing has to keep pace with building.",
    opportunities: "Testing realistic behaviour, such as errors and loading, much earlier.",
    risks: "Mistaking a working prototype for a tested one.",
    example: "A working sign-up prototype tested with five people before any production code is merged.",
    skills: ["Rapid usability testing", "Prototyping with real components", "Defining what \u201cdone\u201d means"],
    related: [
      { href: "/practice/methods/usability-testing", label: "Usability testing" },
      { href: "/updates#nng-research-in-the-loop", label: "NN/g: research in the loop" },
    ],
  },

  // Inclusive digital futures
  {
    id: "a11y-generated",
    category: "inclusive",
    title: "Accessibility in AI-generated content and interfaces",
    maturity: "Emerging",
    horizon: "2027",
    changing: "More content and interfaces are produced by AI builders, so their defaults decide how accessible they are.",
    evidence: [
      { text: "W3C WAI: tools that draft alt text for authors to confirm, offer only colours that meet WCAG and ship accessible templates would multiply accessible content. The post quotes a figure of 74% of new web pages in April 2025 containing AI-generated content, without giving the study or sample.", cite: c.authoring },
      { text: "Personalised, adaptable content (WAI-Adapt) is still at Working Draft stage.", cite: c.adapt },
    ],
    implications: "Accessibility moves upstream into the tools, templates and prompts that generate interfaces.",
    opportunities: "Accessible-by-default output at a scale no manual review could reach.",
    risks: "Barriers multiplied just as fast when defaults are wrong.",
    example: "An AI page builder that refuses low-contrast colour pairs and asks the author to confirm each drafted alt text.",
    skills: ["WCAG fundamentals", "Accessible component defaults", "Testing generated output"],
    related: [
      { href: "/cheat-sheets/accessibility", label: "Accessibility cheat sheet" },
      { href: "/singapore/cdxo", label: "GovTech CDXO and A11y Playground" },
    ],
  },
  {
    id: "sustainable",
    category: "inclusive",
    title: "Sustainable digital design",
    maturity: "Emerging",
    horizon: "2027",
    changing: "Environmental and social impact is becoming a design consideration with its own published guidance.",
    evidence: [
      { text: "W3C published the Web Sustainability Guidelines as a Group Note on 14 Dec 2026, with a section on user experience design. They are recommendations, not a standard, and have no implementation reports yet.", cite: c.wsg },
    ],
    implications: "Lighter pages, fewer steps and less unnecessary media count as sustainability work as well as good UX.",
    opportunities: "Faster, cheaper services for people on slow connections or limited data.",
    risks: "Treating sustainability as a badge rather than measurable change.",
    example: "Replacing an autoplay hero video with a still image and a play button.",
    skills: ["Performance budgets", "Content strategy", "Measuring page weight"],
    related: [{ href: "/updates#w3c-web-sustainability-guidelines", label: "Update: Web Sustainability Guidelines" }],
  },
  {
    id: "inclusive-public",
    category: "inclusive",
    title: "Inclusive public services, designed with the public",
    maturity: "Established",
    horizon: "2027",
    changing: "Governments are rewarding services built with their users and keeping human support beside AI.",
    evidence: [
      { text: "GovTech's new Best User Engagement award went to a youth portal shaped by more than 2,100 young people. GovTech's April 2026 survey of 450 members of the public found people want a more consistent experience across agencies.", cite: c.dsa },
      { text: "The AI Index singles out Singapore's population adoption of generative AI (61%) as higher than expected, since adoption generally tracks GDP per capita.", cite: c.aiIndex },
    ],
    implications: "High adoption raises the stakes for people who do not use AI or digital services easily.",
    opportunities: "Co-design and consistent cross-agency patterns.",
    risks: "Leaving behind people who need assisted or offline routes.",
    example: "A service that offers the same task online, through an AI assistant and at a counter, with the same outcome.",
    skills: ["Co-design", "Accessibility and plain language", "Assisted digital routes"],
    related: [
      { href: "/singapore", label: "Singapore UX" },
      { href: "/singapore/cdxo", label: "GovTech CDXO" },
    ],
  },
];

/** The latest check among a trend's citations. Trends whose evidence is all inside Shortcut take the edition date. */
export const editionDate = loggedCheckedOn("https://www.w3.org/TR/web-sustainability-guidelines/");

export function trendReviewed(trend: Trend): string | null {
  const dates = trend.evidence.map((e) => e.cite?.dateVerified).filter((d): d is string => Boolean(d));
  return dates.sort().at(-1) ?? editionDate;
}

/** On the radar: directions Shortcut is watching but has not found enough evidence for. Each title is a short lead, then a plain description. */
export const watching: { title: string; why: string; wouldChange: string }[] = [
  {
    title: "Talk, no screen: voice-first and screenless products",
    why: "Live voice and video are available to developers, but this review found no evidence of screenless products replacing screens for everyday tasks.",
    wouldChange: "Published usage data showing tasks completed without a screen at scale.",
  },
  {
    title: "Headsets at the desk: spatial computing in everyday work",
    why: "No new evidence was reviewed for this edition.",
    wouldChange: "Adoption figures from a credible independent source, or design guidance from major platforms showing broad use.",
  },
  {
    title: "Agent meets agent: AI agents negotiating with each other",
    why: "Discussed in research and protocols, with few public services built for it.",
    wouldChange: "Government or major retail services publishing agent-facing interfaces.",
  },
  {
    title: "Reading the silence: lip reading and other inferences from video",
    why: "Press reports in December 2026 claimed OpenAI's GPT-6.3 Astra reads lips and guesses phone PINs from video. Independent tests reported about 8% word accuracy from the model alone, and much higher only with separate lip-reading software. OpenAI's own documentation, as reported, does not mention lip reading. If it improves, it raises the privacy stakes of any camera or screen recording, and could help with silent input and captioning.",
    wouldChange: "OpenAI or another developer documenting the capability, with published accuracy; or independent evaluations showing reliable results without added tools.",
  },
  {
    title: "Silver services: AI designed around an ageing population",
    why: "Relevant to Singapore, but no specific evidence was reviewed for this edition.",
    wouldChange: "Research or official programmes on older adults using AI services.",
  },
];

/** Lasting or passing? Shortcut's reading of visual and interaction trends. */
export const visualTrends: { trend: string; verdict: "Likely to last" | "Likely to fade" | "Depends on use"; why: string }[] = [
  { trend: "Purposeful motion that shows what changed", verdict: "Likely to last", why: "It explains state and cause, and respects reduced-motion settings." },
  { trend: "Microinteractions that confirm an action", verdict: "Likely to last", why: "Feedback is a usability need, not a style." },
  { trend: "Interactive storytelling", verdict: "Depends on use", why: "Lasting when it explains complex information; passing when it only decorates." },
  { trend: "Original art direction and visible craft", verdict: "Likely to last", why: "When generating assets is cheap, distinctiveness is what sets work apart." },
  { trend: "Generic AI-look styling: soft gradients, glass, interchangeable illustrations", verdict: "Likely to fade", why: "Easy to generate, so it stops signalling quality." },
];

/** What should I learn next? By career stage. Shortcut editorial. */
export const learnNext: { stage: string; focus: string; learn: string[]; links: { href: string; label: string }[] }[] = [
  {
    stage: "Junior",
    focus: "Fundamentals and judgement you can explain",
    learn: ["Hierarchy, spacing and type until they are automatic", "WCAG basics: contrast, labels, focus, headings", "Running a small usability test", "Critiquing AI drafts against criteria"],
    links: [
      { href: "/cheat-sheets", label: "Cheat sheets" },
      { href: "/practice/methods/usability-testing", label: "Usability testing" },
    ],
  },
  {
    stage: "Mid-level",
    focus: "Owning outcomes, not screens",
    learn: ["Writing design context and guidelines agents can follow", "Prototyping with real components", "UX metrics and user signals", "Designing approvals, logs and undo for AI features"],
    links: [
      { href: "/ai/agents", label: "Context files for agents" },
      { href: "/ai/designing-for-ai", label: "Designing for AI" },
    ],
  },
  {
    stage: "Senior and lead",
    focus: "Shaping how the team works with AI",
    learn: ["Where UX reviews sit in an agent-led lifecycle", "Design system governance for agents", "AI risk and oversight frameworks", "Keeping learning in juniors' work"],
    links: [
      { href: "/updates#nng-ux-agentic-software-factories", label: "NN/g: UX in agentic software factories" },
      { href: "/enterprise", label: "Enterprise UX" },
    ],
  },
  {
    stage: "Solo and small teams",
    focus: "Doing more without skipping checks",
    learn: ["Using agents for drafts, never for sign-off", "A short accessibility pass before every handoff", "Testing with five people", "Keeping a decision log"],
    links: [
      { href: "/solo-designer", label: "Solo Designer Kit" },
      { href: "/singapore/cdxo#in-practice", label: "A 30-minute accessibility pass" },
    ],
  },
];

/** How Shortcut's understanding changed, newest first. */
export const changeLog: { date: string | null; text: string }[] = [
  { date: "2026-12-23", text: "Added \u201cReading the silence\u201d (lip reading from video) to On the radar, from press reports. Not treated as evidence until it is officially documented." },
  { date: editionDate, text: `First edition: ${trends.length} trends from sources checked on this date. There are no earlier predictions to compare against yet.` },
];

/** IMDA's checkpoints that need human approval, for Designing for AI. Official guidance, voluntary. */
export const imdaCheckpoints = [
  { kind: "High-stakes", example: "Editing sensitive data, final decisions in high-risk domains such as healthcare or legal, actions that may trigger liability." },
  { kind: "Irreversible", example: "Permanently deleting data, sending communications, making payments." },
  { kind: "Outlier behaviour", example: "An agent accessing a system or database outside its work scope, or choosing a delivery route twice as long as the median distance." },
  { kind: "User-defined", example: "Limits people set for themselves, such as approval for purchases above an amount." },
];
