import type { Situation } from "./types";

const G = "Working without a design team" as const;

export const soloSituations: Situation[] = [
  {
    id: "reviewing-your-own-work",
    group: G,
    title: "Reviewing your own designs",
    summary: "Distance, structure and evidence when nobody else reviews.",
    level: "beginner",
    scenario: "You are the only designer. Your work goes from your file straight to development, and problems are found by users after release.",
    problem: "You cannot see your own work fresh. You know what everything is meant to do, so you do not notice where it is unclear.",
    approach: [
      "Create distance: review the next morning, not straight after designing.",
      "Change the view: look at it on a phone, in greyscale, or from across the room.",
      "Use a structured checklist so you look at things you would otherwise skip.",
      "Do the task yourself in the prototype, out loud, as a new user would.",
      "Ask one person outside design to try a task while you watch silently.",
    ],
    questions: [
      "If I saw this for the first time, what would I do first?",
      "What did I design last, and therefore check least?",
      "Which states and edge cases have I not designed?",
    ],
    conversation: [
      { who: "You", says: "Could you try to change your delivery address in this prototype? I won't help, I just want to see where it's unclear. Please think out loud." },
    ],
    template: {
      title: "Self-review routine",
      body: `SELF-REVIEW: [screen or flow], [date]

1. Wait at least a few hours after designing.
2. Squint test: what stands out first? Is it the main action?
3. Greyscale: is anything shown only by colour?
4. Narrowest width: does it still work?
5. Keyboard: can I reach and use everything?
6. Real content: longest names, empty data, errors.
7. Do the main task out loud as a new user.
8. One person outside design tries one task.

Found:
-`,
    },
    mistakes: [
      "Reviewing straight after designing.",
      "Only checking the happy path at one screen size.",
      "Asking “Does this look good?” instead of watching someone use it.",
    ],
    escalate: [
      "High-risk work, such as payments or health information, has no review at all: ask for a review from a designer in another team or an external reviewer.",
    ],
    related: [{ href: "/review", label: "Design Review workspace" }],
  },
  {
    id: "finding-credible-references",
    group: G,
    title: "Finding credible design references",
    summary: "Tell guidance from opinion when nobody can tell you which to trust.",
    level: "beginner",
    scenario: "You search for how to design a date picker and find a dozen articles that contradict each other, two of them written to sell a product.",
    problem: "Design advice online ranges from standards to opinion to marketing. Without a mentor, it is hard to tell which carries weight.",
    approach: [
      "Start with standards and established design systems: WCAG, platform guidelines, government design systems with published research.",
      "Prefer sources that show evidence: research findings, usability test results, documented reasoning.",
      "Check the date. Guidance on fast-moving topics goes stale.",
      "Look for agreement across several credible sources; treat a single source as one opinion.",
      "Note where you got guidance, so you can explain your decision later.",
    ],
    questions: [
      "Is this a standard, a recommendation, a convention or an opinion?",
      "What evidence does the source give?",
      "Who wrote it, and what do they gain if I follow it?",
      "Is it current?",
    ],
    conversation: [
      { who: "Product owner", says: "Why did you use three separate fields for the date?" },
      { who: "You", says: "For dates people know, like a birthday, the GOV.UK Design System recommends separate day, month and year fields. A calendar picker suits dates people need to choose, like a booking." },
    ],
    template: {
      title: "Reference note",
      body: `DECISION: [what you decided]
Source: [name, link]
Type: standard / design system guidance / research / convention / opinion
Evidence given: [what supports it]
Date checked: [date]
Does it fit our context? [why or why not]`,
    },
    mistakes: [
      "Treating a popular article as a standard.",
      "Using guidance from one design system as if it applies everywhere.",
      "Not keeping a note of where a decision came from.",
    ],
    escalate: [
      "Credible sources disagree on something high-risk: test it with users rather than choosing a source.",
    ],
    related: [{ href: "/library", label: "Knowledge Library" }, { href: "/patterns", label: "Pattern Decision Library" }],
  },
  {
    id: "deciding-without-mentorship",
    group: G,
    title: "Making decisions without mentorship",
    summary: "Build confidence in your judgement when there is nobody to ask.",
    level: "intermediate",
    scenario: "You have to choose between a wizard and a single long form for a new application process. There is no senior designer to ask, and you keep going back and forth.",
    problem: "Without someone to check with, decisions either stall or are made on gut feeling without reasons, which makes them hard to defend.",
    approach: [
      "Write down the options and what each is good and bad at.",
      "Decide what matters most for this case: speed, error rate, flexibility, build effort.",
      "Make the decision reversible where you can, and test the riskiest part cheaply.",
      "Set a time limit for deciding. Most interface decisions can be changed later.",
      "Find peers outside your company: design communities, meet-ups or a mentor from another organisation.",
    ],
    questions: [
      "What would make each option fail?",
      "How expensive is it to change later?",
      "What is the smallest test that would tell me which is better?",
    ],
    conversation: [
      { who: "You", says: "I'm leaning towards the multi-step form because answers change later questions. I'll test both with three people this week before we commit." },
    ],
    template: {
      title: "Decision checklist",
      body: `DECISION: [question]
Options: [A], [B], [C]
What matters most here: [criteria, in order]
Best option on those criteria: [option]
Biggest risk with it: [risk]
Cheapest way to test that risk: [test]
Cost of changing later: low / medium / high
Decide by: [date]`,
    },
    mistakes: [
      "Waiting for certainty that will not come.",
      "Deciding without writing down why.",
      "Treating every decision as permanent.",
    ],
    escalate: [
      "The decision is expensive to reverse and you have no evidence either way: ask for time and budget for a small test.",
    ],
    related: [{ href: "/patterns", label: "Pattern Decision Library" }],
  },
  {
    id: "inconsistent-requirements",
    group: G,
    title: "Managing inconsistent requirements",
    summary: "When requirements change, contradict or arrive from several places.",
    level: "intermediate",
    scenario: "Requirements for a feature arrive in a ticket, a chat thread, two meetings and a spreadsheet. Some contradict each other, and the latest change came after the design was approved.",
    problem: "Without one place for requirements, everyone works from a different version. You become the person who notices conflicts, without the authority to resolve them.",
    approach: [
      "Keep one written list of requirements you are designing against, with the source and date of each.",
      "When something conflicts, ask the owner to resolve it before you design both versions.",
      "When requirements change after approval, say what it affects: design, build time, other features.",
      "Share the list with the team and ask them to point out anything wrong.",
    ],
    questions: [
      "Which version is current, and who confirmed it?",
      "What does this change affect that is already done?",
      "Who should approve a change at this stage?",
    ],
    conversation: [
      { who: "You", says: "The ticket says managers approve all requests, but Tuesday's meeting said only requests over S$500. Which should I design for?" },
    ],
    template: {
      title: "Requirements list",
      body: `REQUIREMENTS: [feature]   Last updated: [date]

| # | Requirement | Source | Date | Confirmed by | Status |
|---|-------------|--------|------|--------------|--------|
| 1 |             |        |      |              |        |

Conflicts to resolve:
- [requirement] vs [requirement]. Owner: [name]. By: [date]

Changes after approval:
- [change], [date], affects: [what]`,
    },
    mistakes: [
      "Designing both conflicting versions to avoid asking.",
      "Accepting late changes without saying what they cost.",
      "Keeping the definitive list in your head.",
    ],
    escalate: [
      "Requirements keep changing after approval: raise the pattern and its cost with whoever owns delivery.",
    ],
  },
  {
    id: "lightweight-process",
    group: G,
    title: "Creating a lightweight design process",
    summary: "Enough process to be consistent, not so much that it slows you down.",
    level: "intermediate",
    scenario: "Every project you work on runs differently. Sometimes there is research, sometimes not. Handoff is a different format each time, and you forget steps.",
    problem: "Without a repeatable process, quality depends on how busy you are, and stakeholders do not know what to expect from you.",
    approach: [
      "Write down the stages you go through, and the one output of each.",
      "For each stage, decide the minimum you always do and what you add for bigger projects.",
      "Share it with the people you work with, so they know when to expect what.",
      "Use the same templates each time: brief, decision record, handoff.",
      "Review the process every few months and remove what nobody uses.",
    ],
    questions: [
      "What did I skip last time that caused a problem?",
      "What do stakeholders and developers need from me at each stage?",
      "What can I drop for a small change?",
    ],
    conversation: [
      { who: "You", says: "For any new feature I'll send a one-page brief for agreement, share sketches for early feedback, and walk the developer through the design before build. Small changes skip the brief." },
    ],
    template: {
      title: "One-page process",
      body: `HOW I WORK

1. Understand: one-page brief, agreed with [who]
2. Explore: sketches shared with [who] for early feedback
3. Design: decisions recorded; review with [who]
4. Check: self-review, accessibility check, one user test where possible
5. Hand over: handoff document and walkthrough with developers
6. After release: design QA, then a short review against the brief

Small changes: steps 3 to 5 only.`,
    },
    mistakes: [
      "Copying a large company's process that needs a team to run.",
      "Keeping the process in your head, so others cannot plan around it.",
      "Never removing steps that stopped being useful.",
    ],
    escalate: [
      "The organisation's delivery process leaves no room for design: raise it with your manager with a specific example of what it cost.",
    ],
    related: [{ href: "/solo-designer", label: "Solo Designer Kit" }],
  },
  {
    id: "design-system-from-scratch",
    group: G,
    title: "Establishing a design system from scratch",
    summary: "Start with the foundations that stop inconsistency, not a component library.",
    level: "advanced",
    scenario: "Your product has five shades of blue, eleven font sizes and three kinds of button. A manager asks you to “build a design system”.",
    problem: "A full design system is a long-term product with its own users and maintenance. Started too big, it is never finished; started without developers, it diverges from the code.",
    approach: [
      "Audit what exists: list every colour, size, spacing value and button style in use.",
      "Define tokens first: colour by role, a type scale, a spacing scale.",
      "Build the few components that appear most, with developers, in code and design together.",
      "Document when to use each component, not just how it looks.",
      "Grow it as projects need new components, rather than building everything up front.",
    ],
    questions: [
      "What inconsistency causes the most problems today?",
      "Who will maintain it, and with how much time?",
      "Can we build on an existing open-source system instead?",
    ],
    conversation: [
      { who: "Manager", says: "Can you build us a design system?" },
      { who: "You", says: "I'd start with tokens and the five most-used components, built with a developer so design and code match. That fixes most of the inconsistency in a few weeks. We can add more as projects need them." },
    ],
    template: {
      title: "Design system audit",
      body: `AUDIT: [product], [date]

Colours in use: [count]  Proposed roles: [count]
Font sizes in use: [count]  Proposed scale: [count]
Spacing values in use: [count]  Proposed scale: [count]
Button styles in use: [count]  Proposed variants: [count]

Most-used components:
1.
2.
3.

Biggest inconsistency problem:

First release will include:`,
    },
    mistakes: [
      "Designing a full component library before anyone uses it.",
      "Building it in the design tool only.",
      "Naming colours by appearance instead of role.",
    ],
    escalate: [
      "Nobody can be given time to maintain it: discuss whether adopting an existing open-source system is a better choice.",
    ],
    related: [{ href: "/templates#design-system-checklist", label: "Design system starter checklist" }, { href: "/tools/design-tokens", label: "Design Token Generator" }],
  },
  {
    id: "documenting-assumptions",
    group: G,
    title: "Documenting assumptions",
    summary: "Turn what you are guessing into things you can check.",
    level: "beginner",
    scenario: "Halfway through a project you realise the design assumes users will have their policy number to hand. Nobody checked, and the support team says most do not.",
    problem: "Every design rests on assumptions. Unwritten ones are never tested, and the riskiest ones are found by users after launch.",
    approach: [
      "As you work, write down every belief the design depends on.",
      "Rate each on how bad it would be if wrong, and how sure you are.",
      "Check the high-risk, low-confidence ones first, with the cheapest method: ask support, look at data, test with a few people.",
      "Share the list with stakeholders; they often know which assumptions are wrong.",
    ],
    questions: [
      "What must be true for this design to work?",
      "Which of those do we actually know, and how?",
      "Who could tell us quickly whether this is true?",
    ],
    conversation: [
      { who: "You", says: "The design assumes people have their policy number ready. Do you know how often callers have it?" },
      { who: "Support lead", says: "Maybe a third. Most look it up by phone number." },
    ],
    template: {
      title: "Assumption entry",
      body: `We assume: [belief]
If wrong: [what breaks]
Risk: high / medium / low
Confidence: high / medium / low
How we will check: [method]
Owner: [name]    By: [date]
Result: [confirmed / disproved / untested]`,
    },
    mistakes: [
      "Only writing down assumptions you are confident about.",
      "Writing them down and never checking them.",
    ],
    escalate: [
      "A critical assumption cannot be checked before launch: make the risk visible to the product owner.",
    ],
    related: [{ href: "/templates#assumptions-log", label: "Assumptions log" }],
  },
  {
    id: "feedback-from-non-designers",
    group: G,
    title: "Requesting useful feedback from non-designers",
    summary: "Ask questions people can actually answer.",
    level: "beginner",
    scenario: "You share a design with the team and ask, “Any thoughts?” You get “looks good” from most and a long list of colour preferences from one person.",
    problem: "Open questions invite opinions about appearance. People outside design have valuable knowledge, about customers, rules and systems, but they need a specific question to share it.",
    approach: [
      "Ask about what they know: customers, rules, data, edge cases.",
      "Ask them to do a task, not to judge the design.",
      "Ask specific questions: “What would confuse a new customer here?”",
      "Say what stage it is at, so they know what is still changeable.",
      "Thank people and tell them what changed because of their feedback.",
    ],
    questions: [
      "What would a customer most likely get wrong here?",
      "Is there a rule or exception I have missed?",
      "What do customers ask you about this today?",
    ],
    conversation: [
      { who: "You", says: "This is an early draft. I'm not after visual feedback yet. From your calls, what part of renewing do customers ask about most, and is that covered here?" },
    ],
    template: {
      title: "Message: asking for focused feedback",
      body: `Hi [name],

I'd value your input on [feature]. It's at [early sketch / near-final] stage.

Link: [link]

Three questions:
1. [specific question about their knowledge]
2. [question about a task or edge case]
3. Is there anything here that would be a problem for [their area]?

At this stage I'm not looking for feedback on [colours / final wording].

Could you reply by [day]? Ten minutes is plenty.

Thanks,
[your name]`,
    },
    mistakes: [
      "Asking “What do you think?”",
      "Treating every comment as a change request.",
      "Not telling people what happened with their feedback.",
    ],
    escalate: [
      "Feedback from a senior person conflicts with research: show them the evidence before changing the design.",
    ],
  },
];
