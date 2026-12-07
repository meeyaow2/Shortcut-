import type { Situation } from "./types";

const G = "Working with developers" as const;

export const developerSituations: Situation[] = [
  {
    id: "interaction-requirements",
    group: G,
    title: "Communicating interaction requirements",
    summary: "Describe behaviour that static frames cannot show.",
    level: "beginner",
    scenario: "Your search screen is built from your frames. The results appear only after pressing Enter, the filters reset when you go back, and there is no loading state, because none of that was in the design file.",
    problem: "Frames show moments, not behaviour. Developers fill the gaps with reasonable guesses, and those guesses differ from what you imagined.",
    approach: [
      "For each interactive element, write what triggers it, what happens and what happens if it fails.",
      "Annotate next to the frame, not in a separate document nobody opens.",
      "Use short recordings or clickable prototypes for timing and motion, with the exact values written down.",
      "Write rules, not just examples: “Results update 300 ms after typing stops”, not “results update as you type”.",
      "Walk the developer through it before they start, and invite questions.",
    ],
    questions: [
      "What happens when this is clicked, focused, submitted, or fails?",
      "What happens on back, refresh and when the page is shared as a link?",
      "What is remembered between visits, and what resets?",
    ],
    conversation: [
      { who: "Developer", says: "Should the filters stay when someone goes into a result and comes back?" },
      { who: "You", says: "Yes, keep them and the scroll position. I'll add that to the annotations so it's written down." },
    ],
    template: {
      title: "Interaction annotation",
      body: `ELEMENT: [name]
Trigger: [click / typing / page load / ...]
What happens: [result, including timing in ms]
While waiting: [loading state]
If it fails: [error state and recovery]
Keyboard: [keys and focus behaviour]
Remembered: [what persists on back, refresh, next visit]`,
    },
    mistakes: [
      "Assuming the prototype explains itself.",
      "Describing behaviour in vague words such as “smooth” or “quickly”.",
      "Forgetting back, refresh and deep links.",
    ],
    escalate: [
      "Behaviour depends on a product decision nobody has made: raise it with the product owner before build starts.",
    ],
    related: [{ href: "/tools/handoff-generator", label: "Developer Handoff Generator" }],
  },
  {
    id: "technical-constraints",
    group: G,
    title: "Understanding constraints and negotiating trade-offs",
    summary: "When the design cannot be built as drawn.",
    level: "intermediate",
    scenario: "A developer tells you the live search you designed is not possible, because the system can only return results in batches every few seconds.",
    problem: "A constraint stated as “not possible” often means “not possible this way, in this time”. Accepting it without understanding it, or insisting on the original design, both lead to a worse product.",
    approach: [
      "Ask what makes it hard: the system, the time, or the risk. Each has different solutions.",
      "Restate the user need behind the design: “People need to know their search is working and see results soon.”",
      "Explore alternatives together, ranked by how well they meet that need.",
      "Agree what is built now and what is a later improvement, and write it down.",
      "Learn the constraint for next time, and design within it earlier.",
    ],
    questions: [
      "What part is hard: data, performance, time, or something else?",
      "What could we do in the time we have?",
      "What would it take to do the original design later?",
    ],
    conversation: [
      { who: "Developer", says: "Live search isn't possible with this API." },
      { who: "You", says: "Okay. The need is that people see results quickly and know it's working. If we search on Enter and show a loading state, would results come back in a few seconds? Then we could add suggestions later." },
    ],
    template: {
      title: "Trade-off note",
      body: `TRADE-OFF: [feature]

Original design: [what was designed]
Constraint: [what makes it hard, in plain words]
User need it served: [the need]

Agreed for now: [what will be built]
How well it meets the need: [fully / partly / not]
Later improvement: [what, and what it depends on]
Agreed by: [names], [date]`,
    },
    mistakes: [
      "Taking “not possible” at face value without asking why.",
      "Insisting on the original design without understanding the cost.",
      "Agreeing a compromise verbally and not writing it down.",
    ],
    escalate: [
      "The compromise would break an accessibility or legal requirement: raise it with the product owner before build.",
    ],
  },
  {
    id: "design-qa",
    group: G,
    title: "Design QA with developers",
    summary: "Review the build, log discrepancies and prioritise fixes without blame.",
    level: "intermediate",
    scenario: "The new booking flow is in testing. You find 40 differences from the design, from a missing error message to a button that is 2 px too low. Release is in three days.",
    problem: "Forty issues sent as one list overwhelms the developer, and the important ones are fixed in the same order as the trivial ones, or not at all.",
    approach: [
      "Review at the narrowest and widest supported widths, with a keyboard, and with real data.",
      "Rank each issue by impact on users, not by how different it looks from the design.",
      "Group: must fix before release, should fix soon, polish later.",
      "Describe what happens and what was expected, with a screenshot, not “this is wrong”.",
      "Go through the list together. Some differences are better than the design: keep them.",
    ],
    questions: [
      "Does this stop someone completing the task, or cause errors?",
      "Is it an accessibility failure?",
      "Would a user notice, or only a designer?",
    ],
    conversation: [
      { who: "You", says: "I've grouped the QA findings. Five need fixing before release: the missing error message and four focus problems. The rest can go in the backlog. Can we go through the five together?" },
      { who: "Developer", says: "Thanks, that's much easier than a long list." },
    ],
    template: {
      title: "QA issue",
      body: `Where: [screen], [width], [browser]
What happens: [observed behaviour]
Expected: [designed behaviour, with link to frame]
Impact: [high: blocks a task or accessibility failure / medium / low]
Screenshot: [attach]`,
    },
    mistakes: [
      "Sending every pixel difference with the same priority.",
      "Reviewing only on your own large screen with a mouse.",
      "Wording issues as the developer's mistakes.",
    ],
    escalate: [
      "High-impact issues will ship unfixed: tell the product owner in writing before release, with the user impact.",
    ],
    related: [{ href: "/templates#design-qa-report", label: "Design QA report" }],
  },
  {
    id: "collaborating-without-friction",
    group: G,
    title: "Collaborating with developers without friction",
    summary: "Build a working relationship before you need one.",
    level: "beginner",
    scenario: "Developers on your team see designs for the first time in the sprint planning meeting, and the first comments are always about what cannot be built.",
    problem: "When developers meet the design only at handoff, problems that would have taken a minute to avoid become rework, and the relationship becomes defensive.",
    approach: [
      "Show rough work to a developer early, and ask what would be hard.",
      "Invite developers to research sessions or share recordings.",
      "Learn the basics of how your product is built, so you design with the grain of it.",
      "Use the same names for components as the code does.",
      "Thank people for catching problems, so they keep doing it.",
    ],
    questions: [
      "What part of this would be hardest to build?",
      "Is there an existing component we should use instead?",
      "What would you like to see in handoffs that you do not get now?",
    ],
    conversation: [
      { who: "You", says: "This is very rough, but before I go further: is there anything here that would be much harder to build than it looks?" },
      { who: "Developer", says: "The drag-and-drop list would be a lot of work. Would up and down buttons do?" },
    ],
    template: {
      title: "Message: early feasibility check",
      body: `Hi [name],

I'm early in designing [feature]. Could you spare 15 minutes this week to look at rough sketches?

I'd especially like to know:
- Anything that would be much harder to build than it looks
- Existing components I should reuse
- Data we can't get easily

Thanks,
[your name]`,
    },
    mistakes: [
      "Treating handoff as the first conversation.",
      "Inventing new components when an existing one would do.",
      "Taking technical questions as criticism of the design.",
    ],
    escalate: [
      "Process prevents designers and developers talking before build: raise it with whoever runs the team's process.",
    ],
  },
];
