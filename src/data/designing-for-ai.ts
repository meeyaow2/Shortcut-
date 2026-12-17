import type { Citation } from "@/types";
import { contentCheckedOn } from "./verification";

/**
 * Designing for AI: guidance for products that include AI features.
 * Shortcut editorial. Each principle says whether it reflects established
 * practice (documented in several published human-AI guidelines) or emerging
 * practice (still changing, with little consensus). Links carry
 * dateVerified: null until opened and checked.
 */

export type Maturity = "Established" | "Emerging";

export interface AiPrinciple {
  id: string;
  title: string;
  maturity: Maturity;
  /** Why the maturity label was given. */
  maturityNote: string;
  why: string;
  doThis: string[];
  avoid: string[];
  example: { weak: string; better: string };
  review: string[];
  /** Ids from aiReferences that cover this principle. */
  refs: string[];
}

const ref = (sourceId: Citation["sourceId"], label: string, url: string): Citation => ({ sourceId, label, url, dateVerified: null });

export const aiReferences: Record<string, Citation & { note: string }> = {
  // Opened and checked on 7 Dec 2026: 18 guidelines in four groups, from the CHI 2019 paper.
  msr: { ...ref("msr", "Guidelines for Human-AI Interaction (Amershi et al., CHI 2019)", "https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/"), dateVerified: contentCheckedOn("https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/"), note: "18 guidelines grouped by when they apply: initially, during interaction, when wrong, and over time. Peer-reviewed." },
  pair: { ...ref("pair", "People + AI Guidebook", "https://pair.withgoogle.com/guidebook/"), note: "Chapters on user needs, mental models, explainability and trust, feedback and control, and errors." },
  apple: { ...ref("apple", "Human Interface Guidelines: Machine learning", "https://developer.apple.com/design/human-interface-guidelines/machine-learning"), note: "Platform guidance on explicit and implicit feedback, mistakes, corrections and attribution." },
  nist: { ...ref("nist", "AI Risk Management Framework (AI RMF 1.0)", "https://www.nist.gov/itl/ai-risk-management-framework"), note: "A voluntary framework for managing AI risk. Organisational rather than interface guidance, but defines characteristics such as transparency and explainability." },
};

export const aiPrinciples: AiPrinciple[] = [
  {
    id: "set-expectations",
    title: "Say what the AI can and cannot do",
    maturity: "Established",
    maturityNote: "Covered in the Microsoft, Google PAIR and Apple guidance.",
    why: "People form expectations quickly. If they expect too much, they trust wrong answers; if they expect too little, they never find the value.",
    doThis: ["Say plainly that a feature uses AI, where that affects how people should treat the output", "Describe what it is good at and what it is not, in the product, at the point of use", "Give example requests that work well", "Say what data it uses, and whether it can see the person’s own data"],
    avoid: ["Marketing language (“knows everything”, “never wrong”)", "Hiding AI involvement in output people will rely on", "Humanising the assistant in ways that suggest understanding it does not have"],
    example: { weak: "Ask me anything!", better: "Summarises your meeting notes and drafts follow-up emails. It can miss details and does not see your calendar. Check anything important." },
    review: ["Is it clear where AI is used?", "Are limits stated where people make decisions?", "Do the examples show realistic uses?"],
    refs: ["msr", "pair", "apple"],
  },
  {
    id: "uncertainty",
    title: "Communicate uncertainty honestly",
    maturity: "Emerging",
    maturityNote: "The guidance agrees that uncertainty should be communicated, but there is little consensus on how, especially for generative output.",
    why: "AI output can be wrong while sounding confident. People need cues about when to check, without being overwhelmed by caveats they learn to ignore.",
    doThis: ["Tie the cue to what people should do: “Check the figures against the source”", "Show the evidence: sources, quoted passages, the data used", "Distinguish what the system retrieved from what it generated", "Be specific about known weak spots, such as dates, numbers and names"],
    avoid: ["Confidence percentages unless you can say what they measure and know they are calibrated (that 80% really means right about 80% of the time)", "The same generic disclaimer on every answer", "Visual polish that makes uncertain output look authoritative"],
    example: { weak: "Confidence: 92%", better: "Based on 3 of your documents (linked below). The contract dates were not found in them, so they are left blank for you to fill in." },
    review: ["Does every uncertainty cue tell people what to do?", "Are numbers shown only if they are calibrated and explained?", "Can people see where the answer came from?"],
    refs: ["pair", "msr"],
  },
  {
    id: "sources",
    title: "Show sources and let people check them",
    maturity: "Established",
    maturityNote: "Attribution and explanation appear across published guidance; specific citation UI patterns are still developing.",
    why: "When output is based on documents or data, sources let people verify claims and decide how much to trust them.",
    doThis: ["Link each claim to the passage it came from, not just the document", "Say when an answer is not based on any source", "Let people open the source in context", "Show when sources are out of date"],
    avoid: ["Citations that do not support the claim they are attached to", "A list of sources with no link to individual claims", "Inventing source titles or links"],
    example: { weak: "Sources: Policy.pdf, Handbook.pdf", better: "Refunds are allowed within 30 days [Refund policy, section 2.1]. The handbook does not mention exceptions for sale items." },
    review: ["Can people get from a claim to its source in one step?", "Is ungrounded output marked?", "Has someone checked that citations support the claims?"],
    refs: ["pair", "apple"],
  },
  {
    id: "human-control",
    title: "Keep people in control of the output",
    maturity: "Established",
    maturityNote: "Efficient correction, dismissal and invocation are core guidelines in the Microsoft and Apple guidance.",
    why: "AI output is a draft. People should be able to accept, edit, regenerate or reject it easily, and nothing important should happen without their decision.",
    doThis: ["Present output as a suggestion people can edit before using", "Make accept, edit and reject equally easy", "Let people undo AI changes", "Let people turn the feature off or choose not to use it"],
    avoid: ["Applying AI changes automatically to important content", "Making “accept” the only easy option", "Losing the person’s original when AI rewrites it"],
    example: { weak: "Your email has been rewritten.", better: "Suggested rewrite shown beside your draft. Use it, edit it, or keep your original." },
    review: ["Can every AI change be undone?", "Is the original kept?", "Is it equally easy to reject as to accept?"],
    refs: ["msr", "apple"],
  },
  {
    id: "errors",
    title: "Design for AI being wrong",
    maturity: "Established",
    maturityNote: "Every major guideline set includes guidance on failure, correction and feedback.",
    why: "AI features will make mistakes, some of them confident and plausible. The product should make mistakes easy to notice, cheap to fix and useful to learn from.",
    doThis: ["Design the error and correction states before the success state", "Make it easy to report a wrong answer, with a reason", "Offer a non-AI path for the task", "Put higher-stakes outputs through review steps"],
    avoid: ["Assuming the happy path", "Feedback buttons that go nowhere", "Blaming the person for their prompt"],
    example: { weak: "Something went wrong. Try rephrasing.", better: "I could not find an invoice matching “Harbour March”. Try the invoice number, or search invoices directly." },
    review: ["What happens when the output is wrong and looks right?", "Is there a way to finish the task without AI?", "Does feedback reach someone who acts on it?"],
    refs: ["msr", "pair", "apple"],
  },
  {
    id: "agent-actions",
    title: "Agents: scope, confirm and log actions",
    maturity: "Emerging",
    maturityNote: "AI agents that take actions are recent. Patterns are borrowed from permissions and automation design and are still settling.",
    why: "When AI acts for people (sending, booking, deleting, buying), mistakes have real consequences. People need to know what it may do, approve what matters, and see what it did.",
    doThis: ["Ask for the narrowest permissions the task needs, and say what each allows", "Show the plan before acting, and ask for confirmation before irreversible or costly steps", "Log every action in plain language, with undo where possible", "Let people stop the agent at any point"],
    avoid: ["Broad permissions granted once and forgotten", "Silent actions on the person’s behalf", "Confirmation for every trivial step, which teaches people to approve without reading"],
    example: { weak: "Done! I’ve handled your inbox.", better: "I archived 18 newsletters and drafted 3 replies (not sent). Review the drafts, or undo the archive." },
    review: ["What can the agent do without asking?", "Is there a record of every action?", "Can people stop and undo?"],
    refs: ["msr"],
  },
  {
    id: "memory",
    title: "Make memory visible and editable",
    maturity: "Emerging",
    maturityNote: "Microsoft's guidelines cover remembering, learning cautiously and global controls (G12–G14, G17, G18); long-term memory UI is recent.",
    why: "A wrong or outdated memory silently shapes later answers, and people cannot fix what they cannot see.",
    doThis: ["Say when something is remembered", "Let people see, edit and delete each memory", "Offer a way to work without memory", "State the scope: this file, project or everything"],
    avoid: ["Remembering sensitive details silently", "Clear-all as the only control"],
    example: { weak: "Got it! I'll remember that.", better: "Saved to this project: “Primary buttons are filled blue.” Edit in Settings." },
    review: ["Can people find and delete one memory?", "Is the scope stated?"],
    refs: ["msr", "pair"],
  },
  {
    id: "long-running",
    title: "Long tasks: show progress, allow steering, report what changed",
    maturity: "Emerging",
    maturityNote: "Agents that work for minutes or hours are recent; patterns borrow from background jobs.",
    why: "People leave and return. Without progress and a report, they wait anxiously or trust a result they never saw made.",
    doThis: ["Show the current step and what is left", "Let people stop or add instructions", "Notify on finish or when a decision is needed", "End with what was done, not done, and to check"],
    avoid: ["“Done!” with no summary", "Queued instructions applied without confirmation"],
    example: { weak: "Working on it…", better: "Step 3 of 5: checking contrast on 12 screens. 2 need your decision." },
    review: ["Can people stop or steer it?", "Does the report say what to check?"],
    refs: ["msr"],
  },
  {
    id: "data-privacy",
    title: "Be clear about data",
    maturity: "Established",
    maturityNote: "Transparency about data use is in the guidelines and in data protection law in many places, including Singapore’s PDPA.",
    why: "People want to know what an AI feature can see, whether their content is stored or used for training, and how to remove it.",
    doThis: ["Say what data the feature uses, at the point of use", "Say whether inputs are stored and for how long, and whether they are used to train models", "Give controls to opt out and to delete", "Warn before people paste sensitive information, where relevant"],
    avoid: ["Burying data use in a general privacy policy", "Defaults that share more than people expect"],
    example: { weak: "By using this feature you agree to our terms.", better: "Your prompts are stored for 30 days to improve answers and are not used to train models. Delete your history in Settings." },
    review: ["Is data use explained where it happens?", "Are defaults the least sharing that works?", "Has someone checked the legal requirements that apply?"],
    refs: ["pair", "nist"],
  },
  {
    id: "accessible-ai",
    title: "Make AI interfaces accessible",
    maturity: "Emerging",
    maturityNote: "WCAG applies as to any interface, but specific patterns for streaming and conversational output are still developing.",
    why: "Chat and streaming interfaces introduce new problems: text that changes while being read, unlabelled controls, and long unstructured answers.",
    doThis: ["Announce when a response is complete rather than every streamed word", "Structure long answers with headings and lists", "Label every control, including regenerate, copy and feedback", "Keep keyboard focus stable while content streams in"],
    avoid: ["Live regions that read every token", "Answers as one long paragraph", "Icon-only controls without names"],
    example: { weak: "A live region that announces every word as it streams.", better: "A status message “Answer ready” when streaming finishes, with focus left where the person was." },
    review: ["Is streaming output usable with a screen reader?", "Do all controls have names?", "Does focus stay stable?"],
    refs: [],
  },
];

/** Interface patterns for AI features. Labelled by maturity. */
export const aiPatterns: { name: string; maturity: Maturity; use: string; watch: string }[] = [
  { name: "Inline suggestion", maturity: "Established", use: "Small completions inside an existing task (autocomplete, suggested replies).", watch: "Easy to accept by accident; make dismissal effortless." },
  { name: "Side panel assistant", maturity: "Emerging", use: "Help alongside a document or record, where the context is on screen.", watch: "Be clear what the assistant can see." },
  { name: "Chat", maturity: "Established", use: "Open-ended questions and multi-step help.", watch: "Hard to discover capabilities; a blank box gives no guidance. Offer starting points." },
  { name: "Generated draft for review", maturity: "Established", use: "Documents, emails, summaries people will edit.", watch: "Keep the original; mark what was generated." },
  { name: "Agent with plan and approval", maturity: "Emerging", use: "Multi-step actions on the person’s behalf.", watch: "Permissions, confirmations and logs are essential." },
  { name: "Tool result as an interactive view", maturity: "Emerging", use: "A form, chart or picker an agent tool returns in the chat (MCP Apps, A2UI).", watch: "Host support differs; design its states." },
  { name: "Generative UI", maturity: "Emerging", use: "Interfaces assembled around the request.", watch: "Consistency and predictability suffer; people cannot learn a layout that changes." },
];
