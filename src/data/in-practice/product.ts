import type { Situation } from "./types";

const G = "Product thinking" as const;

export const productSituations: Situation[] = [
  {
    id: "business-objectives",
    group: G,
    title: "Understanding business objectives",
    summary: "Connect your design work to what the organisation is trying to achieve.",
    level: "intermediate",
    scenario: "You argue for a simpler onboarding flow because it is better for users. The product owner agrees but prioritises a referral feature instead, because referrals are this quarter's target.",
    problem: "Design arguments made only in terms of user experience lose to arguments made in terms of the organisation's goals, even when they serve the same end.",
    approach: [
      "Find out what the organisation is measured on this year: revenue, retention, cost, compliance, reach.",
      "Learn how your product contributes to those goals.",
      "Frame design work in those terms: “Simpler onboarding should raise activation, which is the biggest drop in our funnel.”",
      "Be honest when a user need and a business goal conflict, and raise it rather than hiding it.",
    ],
    questions: [
      "What is the team measured on this quarter?",
      "How does this feature contribute to that?",
      "Where do user needs and business goals align, and where do they conflict?",
    ],
    conversation: [
      { who: "You", says: "Most new sign-ups never complete setup, so they never get far enough to refer anyone. Fixing onboarding could help the referral target too. Could we look at the setup completion numbers together?" },
    ],
    template: {
      title: "Linking design to goals",
      body: `Organisation goal: [goal]
Product measure that supports it: [measure]
Current value: [value, if known]
User problem that affects it: [problem]
Design change: [change]
Expected effect: [what should move, and why]
How we will check: [measure, timeframe]`,
    },
    mistakes: [
      "Arguing for design in terms only designers value.",
      "Assuming business goals are always against users.",
      "Promising specific numbers you cannot back up.",
    ],
    escalate: [
      "A business goal would harm users, for example through misleading design: raise it with the product owner, and in writing if it continues.",
    ],
  },
  {
    id: "problem-before-solution",
    group: G,
    title: "Defining the problem and user needs before designing",
    summary: "Make sure you are solving the right problem, for the right people.",
    level: "beginner",
    scenario: "You are asked to add a chatbot to the help centre. Looking at support tickets, you find that most questions are about one confusing billing page.",
    problem: "Requests usually arrive as solutions. Designing the solution without defining the problem risks building something that does not help, while the real cause stays.",
    approach: [
      "Ask what problem the requested solution is meant to solve, and what evidence there is.",
      "Look at existing evidence: support tickets, analytics, reviews, sales notes.",
      "Write the problem in one or two sentences, with no solution in it.",
      "Describe user needs as what people are trying to do, not features: “I need to know why my bill changed.”",
      "Then compare solutions against the problem, including the one requested.",
    ],
    questions: [
      "What problem does this solve, for whom?",
      "What evidence do we have that it is a problem?",
      "What are people trying to do when they hit it?",
      "What else could solve it?",
    ],
    conversation: [
      { who: "Manager", says: "Let's add a chatbot to reduce support calls." },
      { who: "You", says: "Reducing calls makes sense. I looked at last month's tickets: over half are about the billing page. Should we look at fixing that first, and then see whether a chatbot is still needed?" },
    ],
    template: {
      title: "Problem statement",
      body: `[Who] needs to [do what] because [why],
but today [what gets in the way],
which leads to [consequence].

We know this because: [evidence]
We will know it is solved when: [signal]`,
    },
    mistakes: [
      "A problem statement that names a solution.",
      "Describing needs as features.",
      "Relying on one stakeholder's view of the problem.",
    ],
    escalate: [
      "The requested solution is fixed regardless of evidence: deliver it, but record the evidence and the risk.",
    ],
    related: [{ href: "/templates#design-brief", label: "Design brief" }],
  },
  {
    id: "prioritising-features",
    group: G,
    title: "Prioritising features: impact versus effort",
    summary: "Decide what to do first, and explain why.",
    level: "intermediate",
    scenario: "Your backlog has 30 design requests from five teams. Everyone says theirs is urgent.",
    problem: "Without a shared way to compare requests, priority goes to whoever asks loudest or most recently, and the most valuable work waits.",
    approach: [
      "Agree with your manager or product owner what matters most this quarter.",
      "Rate each request on impact on that goal, and on effort, with rough numbers.",
      "Do quick wins first, plan big bets, and challenge low-value, high-effort work.",
      "Share the list and the reasoning, so people can see why their request is where it is.",
      "Revisit regularly; priorities change.",
    ],
    questions: [
      "What happens if we do not do this?",
      "How many people does it affect, and how often?",
      "How confident are we in the impact and effort estimates?",
    ],
    conversation: [
      { who: "Team lead", says: "Our request is urgent." },
      { who: "You", says: "I understand. Here's how I've ranked the current requests against this quarter's goal. Yours is fourth. If something has changed that makes it more urgent, let's look at it with the product owner." },
    ],
    template: {
      title: "Prioritisation note",
      body: `Goal this quarter: [goal]

| Request | From | Impact on goal (1-3) | Effort (1-3) | Confidence (1-3) | Priority |
|---------|------|----------------------|--------------|------------------|----------|
|         |      |                      |              |                  |          |

Agreed with: [name], [date]
Next review: [date]`,
    },
    mistakes: [
      "Prioritising in private and announcing the result.",
      "Treating scores as precise.",
      "Never saying no, so everything is half-done.",
    ],
    escalate: [
      "Two teams' priorities conflict and nobody can decide: ask whoever owns both teams' goals.",
    ],
    related: [{ href: "/templates#prioritisation-matrix", label: "Feature prioritisation matrix" }],
  },
  {
    id: "defining-mvp",
    group: G,
    title: "Defining a minimum viable product",
    summary: "The smallest thing that tests whether the idea works, not a worse version of everything.",
    level: "intermediate",
    scenario: "The team agrees to build an MVP of a booking feature. Every meeting adds “just one more” option, until the MVP is the full feature with fewer tests.",
    problem: "“MVP” is often used to mean “first release”. Its purpose is learning: the smallest product that tells you whether the main idea works for real users.",
    approach: [
      "Name the riskiest assumption the MVP should test.",
      "Include only what is needed to test it, and do that part well.",
      "Cut breadth, not quality: fewer features, each usable and accessible.",
      "Decide in advance what result would mean continue, change or stop.",
      "Keep a visible list of what was deliberately left out, so it is not forgotten or snuck in.",
    ],
    questions: [
      "What is the one thing we need to learn?",
      "What is the least we can build to learn it?",
      "What result would make us stop?",
    ],
    conversation: [
      { who: "Product owner", says: "Can we add recurring bookings to the MVP?" },
      { who: "You", says: "What we need to learn first is whether people book online at all instead of calling. Recurring bookings don't help us learn that. Let's add it to the later list." },
    ],
    template: {
      title: "MVP definition",
      body: `Idea: [idea]
Riskiest assumption: [what must be true]
What the MVP includes: [list]
What it leaves out (for now): [list]
What we will measure: [signal]
Continue if: [result]   Change if: [result]   Stop if: [result]
Review date: [date]`,
    },
    mistakes: [
      "An MVP that is the full product, just later.",
      "Cutting accessibility, error states or content to save time.",
      "No agreed measure of success.",
    ],
    escalate: [
      "The MVP's scope grows every week: ask the product owner to confirm the riskiest assumption and cut to it.",
    ],
    related: [{ href: "/singapore/cdxo#in-practice", label: "A 30-minute accessibility pass before handoff" }],
  },
  {
    id: "success-metrics",
    group: G,
    title: "Defining success metrics and understanding adoption",
    summary: "Decide how you will know the design worked, before launch.",
    level: "intermediate",
    scenario: "Your redesigned report builder launches. A month later someone asks whether it was a success. Nobody agreed what success meant, and usage data was not set up.",
    problem: "Without agreed measures, success is decided by opinion. Adoption also takes time: low early use may mean people have not found the feature, not that it does not work.",
    approach: [
      "Before launch, agree two or three measures linked to the goal: task completion, time on task, errors, support contacts, retention.",
      "Make sure the data will exist: ask for events to be tracked as part of the build.",
      "Record the baseline before launch.",
      "Look at adoption in stages: did people find it, try it, succeed, and come back?",
      "Combine numbers with qualitative signals: support tickets, feedback, observation.",
    ],
    questions: [
      "What should change for users if this works?",
      "What do we measure today, and what do we need to add?",
      "How long before we can expect to see a change?",
    ],
    conversation: [
      { who: "You", says: "Before we launch, can we agree how we'll judge this? I'd suggest the share of reports completed without help, and support tickets about reports. Could we add tracking for report completion?" },
    ],
    template: {
      title: "Success measures",
      body: `Feature: [feature]   Launch: [date]

| Measure | Why it matters | Baseline | Target | Source | Check on |
|---------|----------------|----------|--------|--------|----------|
|         |                |          |        |        |          |

Adoption stages:
- Found it: [measure]
- Tried it: [measure]
- Succeeded: [measure]
- Came back: [measure]`,
    },
    mistakes: [
      "Measuring page views instead of whether people succeed.",
      "No baseline, so there is nothing to compare against.",
      "Judging success in the first week.",
    ],
    escalate: [
      "The team cannot track anything: agree a qualitative alternative, such as a short survey or reviewing support tickets.",
    ],
    related: [{ href: "/templates#post-launch-review", label: "Post-launch review" }],
  },
  {
    id: "communicating-impact",
    group: G,
    title: "Communicating design impact",
    summary: "Show what design changed, in terms others value.",
    level: "advanced",
    scenario: "At the end of the year, your manager asks what design contributed. You have a portfolio of screens, but no record of what changed because of them.",
    problem: "Design impact is often invisible: problems avoided, rework prevented, confusion removed. Without a record, the work is judged by how many screens were delivered.",
    approach: [
      "Keep a simple log: the problem, what you changed, and what happened.",
      "Use the measures agreed before launch, and be honest when results are mixed.",
      "Include avoided costs: issues found before build, support contacts reduced.",
      "Credit the team. Outcomes come from design, engineering and product together.",
      "Do not claim causation you cannot show; say “after the change” rather than “because of”.",
    ],
    questions: [
      "What was the problem before, and what is different now?",
      "What evidence do I have, and how strong is it?",
      "What would have happened without the design work?",
    ],
    conversation: [
      { who: "Manager", says: "What did design achieve this year?" },
      { who: "You", says: "Three examples. After the billing page redesign, billing-related tickets fell from about 400 to 250 a month. Usability testing found two problems before build that would have meant rework. And the new form reduced errors at submission." },
    ],
    template: {
      title: "Impact log entry",
      body: `Project: [name]   Date: [date]
Problem before: [problem, with evidence]
What changed: [design change]
Result: [measure before -> after, timeframe]
Strength of evidence: strong / some / anecdotal
Other factors that may have contributed: [list]
Team: [who was involved]`,
    },
    mistakes: [
      "Reporting outputs (screens delivered) instead of outcomes.",
      "Claiming all credit for a team result.",
      "Overstating weak evidence.",
    ],
    escalate: [
      "Design work is consistently not measured: propose adding success measures to the team's standard brief.",
    ],
  },
];
