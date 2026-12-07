import type { Situation } from "./types";

const G = "Working with stakeholders" as const;

export const stakeholderSituations: Situation[] = [
  {
    id: "vague-requirements",
    group: G,
    title: "Receiving vague requirements",
    summary: "Turn an unclear request into a brief you can design against.",
    level: "beginner",
    scenario: "A department head messages you: “We need a dashboard for the operations team. Can you have something by next Friday?” There is no brief, no data list and no named users.",
    problem: "The request names a solution, not a problem. If you design the dashboard as asked, you will be judged against expectations nobody has written down, and the feedback will be “that's not what I meant”.",
    approach: [
      "Do not open a design tool yet. Reply that you are keen to start, and ask for 30 minutes to understand the need.",
      "Ask about the decision or task the dashboard should support, not about charts.",
      "Find out who will use it and what they do today without it. Ask to talk to one of them.",
      "Write a one-page brief from what you heard and send it back: “Here is what I understood. What did I get wrong?”",
      "Agree what “by next Friday” means: a sketch to react to, a clickable prototype, or a build-ready design.",
    ],
    questions: [
      "What decision will someone make differently because of this?",
      "Who will use it, how often, and what do they do today instead?",
      "What happens if we do nothing?",
      "How will we know it is working?",
      "Who else needs to agree before this is final?",
      "What does “done” look like for next Friday?",
    ],
    conversation: [
      { who: "Department head", says: "We need a dashboard for the operations team." },
      { who: "You", says: "Happy to take this on. So I design the right thing: what do the team need to decide or spot each day that they can't easily see now?" },
      { who: "Department head", says: "Mostly which orders are stuck. They find out too late." },
      { who: "You", says: "That's useful. So the goal is catching stuck orders early, rather than a general overview. Could I spend half an hour with someone on the team to see how they find them today?" },
    ],
    template: {
      title: "Message: playing back what you heard",
      body: `Hi [name],

Thanks for the time today. Here is what I understood, so we can check we agree before I start designing.

Problem: [what is going wrong today, for whom]
Goal: [what should be true when this works]
Main users: [who, and how often they use it]
Out of scope for now: [what we are not doing]
Next Friday you will see: [a rough sketch / a clickable prototype / final designs]

Open questions:
1. [question]
2. [question]

Could you reply with anything I've got wrong by [day]? If I don't hear back, I'll go ahead on this basis.

Thanks,
[your name]`,
    },
    mistakes: [
      "Designing the requested solution straight away, then defending it.",
      "Asking “What do you want it to look like?”, which invites more solutions instead of the problem.",
      "Agreeing a deadline without agreeing what will be delivered by it.",
      "Keeping the brief in your head instead of writing it down and sending it.",
    ],
    escalate: [
      "Nobody can tell you who the users are or what problem it solves: ask whoever owns the product or budget whether the work should go ahead.",
      "Two senior people describe different goals: get them in the same conversation before designing.",
    ],
    related: [{ href: "/templates#design-brief", label: "Design brief template" }, { href: "/templates#discovery-questionnaire", label: "Discovery questionnaire" }],
  },
  {
    id: "conflicting-feedback",
    group: G,
    title: "Handling conflicting feedback",
    summary: "When two stakeholders want opposite things.",
    level: "intermediate",
    scenario: "In the same review, the sales lead asks for the sign-up form to collect company size and industry “for lead scoring”. The product owner wants the form cut to email and password to improve completion.",
    problem: "Both requests are reasonable for different goals. If you pick one, the other person feels overruled by the designer. If you try to satisfy both, the design becomes a compromise that serves neither.",
    approach: [
      "Write down each request with the goal behind it, in their words.",
      "Show the conflict as a trade-off between goals, not between people: “More fields give sales better data; fewer fields get more sign-ups.”",
      "Look for an option that serves both goals, such as asking for company details after sign-up, during onboarding.",
      "If there is no option that serves both, the person who owns the goal of the product decides. Your job is to make the trade-off clear, not to choose.",
      "Record the decision and tell both people the outcome and why.",
    ],
    questions: [
      "What is each request trying to achieve?",
      "Which goal matters more for this release, and who decides that?",
      "Is there evidence for either position, such as current completion rates?",
      "Could we meet one goal at a different point in the journey?",
      "What would we measure to see whether the decision was right?",
    ],
    conversation: [
      { who: "Sales lead", says: "We need company size on the form, or we can't prioritise leads." },
      { who: "You", says: "That makes sense. Product's concern is that each extra field costs sign-ups. What if we ask for company size in the first onboarding step, after the account exists? You'd still get it for most accounts." },
      { who: "Sales lead", says: "As long as we get it for most of them." },
      { who: "You", says: "I'll check with the product owner, then share the decision with you both." },
    ],
    template: {
      title: "Message: laying out a trade-off for a decision",
      body: `Hi [decision-maker],

We have two requests for [screen or feature] that pull in different directions, and I need a decision.

Option A: [request 1], from [person]
- Goal: [their goal]
- Cost: [what it makes worse]

Option B: [request 2], from [person]
- Goal: [their goal]
- Cost: [what it makes worse]

Option C (my suggestion): [an option that serves both, if there is one]
- How it meets both goals: [explain]

Evidence so far: [data, research, or "none yet"]

Could you let me know which way to go by [date]? I'll share the outcome with [people].

Thanks,
[your name]`,
    },
    mistakes: [
      "Treating it as a personal disagreement and taking sides.",
      "Splitting the difference: a design that half-serves both goals.",
      "Making the decision yourself without the authority to, then having it overturned.",
      "Not telling the person whose request was not chosen.",
    ],
    escalate: [
      "Nobody owns the decision: ask your manager who should.",
      "A decision is made and then reversed in later reviews: raise the pattern, not just the instance.",
    ],
    related: [{ href: "/templates#feedback-tracker", label: "Feedback tracker" }, { href: "/templates#decision-record", label: "Design decision record" }],
  },
  {
    id: "presenting-decisions",
    group: G,
    title: "Presenting design decisions and trade-offs",
    summary: "Explain the why, show the trade-off, ask for a decision.",
    level: "intermediate",
    scenario: "You present a redesigned settings page to managers. Ten minutes in, the discussion is about whether the header should be blue, and nobody has commented on the new structure you spent two weeks on.",
    problem: "Without a frame, people comment on what they can see and judge: colour, wording, taste. The decisions you need are about structure and trade-offs, and you have not told them that.",
    approach: [
      "Open with the problem and the decision you need from this meeting, before showing any screens.",
      "Walk through the design as a user doing a task, not screen by screen.",
      "Show the option you rejected and why. People trust a decision more when they can see the alternatives.",
      "Name the trade-off plainly: what this design makes worse, as well as better.",
      "When discussion drifts to detail, note it and steer back: “Good point, I'll take that away. For today, I need a decision on the structure.”",
      "End by repeating the decision and the next step, then send a written summary.",
    ],
    questions: [
      "What exactly do I need from this audience: a decision, feedback or awareness?",
      "What will they most likely push back on, and what is my evidence?",
      "Which detail questions can wait for a later review?",
    ],
    conversation: [
      { who: "Manager", says: "I'm not sure about this blue." },
      { who: "You", says: "Noted, I'll look at colour separately. The bigger change is that settings are now grouped by task instead of by system. Does that grouping match how your team looks for them?" },
    ],
    template: {
      title: "Opening for a design review",
      body: `Today I'd like to get [a decision on / feedback on] [the specific thing].

The problem: [one sentence: what is wrong today, for whom].
What we learned: [one or two findings that shaped the design].

I'll walk through it as [user] doing [task]. Then I'll show the alternative we considered and why we didn't choose it.

Please focus on: [structure / flow / content].
We'll cover later: [visual details, copy], so feel free to note those for me.`,
    },
    mistakes: [
      "Opening with screens instead of the problem.",
      "Presenting only the chosen option, so the design looks arbitrary.",
      "Defending every comment in the room instead of noting it.",
      "Leaving without a clear decision or next step.",
    ],
    escalate: [
      "The same decision is reopened in every review: ask the decision-maker to confirm it in writing.",
    ],
    related: [{ href: "/templates#presentation-outline", label: "Presentation outline" }, { href: "/templates#decision-record", label: "Decision record" }],
  },
  {
    id: "unrealistic-expectations",
    group: G,
    title: "Managing unrealistic expectations",
    summary: "When the scope, quality and deadline cannot all be met.",
    level: "intermediate",
    scenario: "You are asked to redesign the whole customer portal in three weeks, including research, while also supporting two live projects.",
    problem: "Saying yes to everything means each part gets done badly, or late, and the shortfall looks like your failure. Saying no without options sounds unhelpful.",
    approach: [
      "Break the request into parts and estimate each honestly, including reviews and handoff.",
      "Offer options that trade scope, depth or time, rather than a flat no.",
      "Make the cost of each option clear: what is not done, and what risk that carries.",
      "Ask the person who set the deadline to choose. Write down what was agreed.",
      "Raise new risks as soon as you see them, not at the deadline.",
    ],
    questions: [
      "What is driving the deadline? Is it fixed, or a target?",
      "Which part matters most if we cannot do it all?",
      "Which of my other projects can move, and who decides?",
      "What is the minimum that would be useful by that date?",
    ],
    conversation: [
      { who: "Manager", says: "Can we get the portal redesign done in three weeks?" },
      { who: "You", says: "All of it, with research, would take about eight. In three weeks I could redesign the two most-used journeys, using the support data we already have. Or the whole portal visually, without changing structure. Which helps most?" },
    ],
    template: {
      title: "Message: offering options instead of a no",
      body: `Hi [name],

I've looked at what's needed for [project] by [date]. Doing all of it well would take about [estimate], so here are some options:

1. [Reduced scope]: [what's included]. Ready by [date]. Not included: [what's left out].
2. [Less depth]: [e.g. no new research, use existing data]. Ready by [date]. Risk: [what could go wrong].
3. [More time]: everything, ready by [later date].

I'd suggest option [x] because [reason]. Could you let me know which you'd prefer by [day]?

Thanks,
[your name]`,
    },
    mistakes: [
      "Agreeing, then working unsustainable hours to meet it.",
      "Silently cutting quality instead of agreeing what to cut.",
      "Raising the problem only when the deadline is missed.",
    ],
    escalate: [
      "Every option is refused and the deadline stays: tell your manager in writing what will and will not be ready.",
      "You are asked to skip accessibility or legal requirements to meet a date: raise it with whoever is accountable for compliance.",
    ],
  },
  {
    id: "facilitating-discussions",
    group: G,
    title: "Facilitating design discussions",
    summary: "Run a workshop or critique that ends in decisions, not opinions.",
    level: "intermediate",
    scenario: "You run a one-hour session with product, engineering and customer support to agree the new onboarding flow. The most senior person talks for most of it, and the session ends with no decisions.",
    problem: "Without structure, discussions follow the loudest or most senior voice. Quieter people with useful knowledge, such as support staff, do not get heard.",
    approach: [
      "Send the goal and agenda beforehand: what this session will decide.",
      "Start with silent individual work, such as writing ideas or problems on notes, before group discussion.",
      "Go round the room so everyone speaks once before anyone speaks twice.",
      "Keep a visible “parking lot” for important topics that are off-agenda.",
      "Timebox each part, and close by reading back decisions, owners and dates.",
    ],
    questions: [
      "What must be decided by the end, and who can decide it?",
      "Who has knowledge we need but might not speak up?",
      "What will I do if the session runs out of time?",
    ],
    conversation: [
      { who: "Senior manager", says: "I think the answer is obvious, we should…" },
      { who: "You", says: "Let's hold that for two minutes. First, could everyone write down the biggest problem they see in onboarding today, one per note? Then we'll go round." },
    ],
    template: {
      title: "Session agenda",
      body: `[Session name], [date], [length]

Goal: by the end we will have decided [decision].

1. Context (5 min): the problem and what we know.
2. Silent writing (5 min): everyone notes problems or ideas, one per note.
3. Share (15 min): each person presents theirs; group similar notes.
4. Discuss (15 min): the top three themes.
5. Decide (10 min): decision, owner, date.
6. Close (5 min): read back decisions and the parking lot.

Please bring: [data, examples, nothing].`,
    },
    mistakes: [
      "Starting with open discussion, so the first idea anchors everyone.",
      "Letting the session overrun without decisions.",
      "Not sending a written summary afterwards.",
    ],
    escalate: [
      "A participant repeatedly derails sessions: talk to them privately first, then to whoever invited them.",
    ],
    related: [{ href: "/templates#workshop-agenda", label: "Workshop agenda" }],
  },
  {
    id: "competitor-copies",
    group: G,
    title: "When stakeholders ask you to copy a competitor",
    summary: "Turn “make it like theirs” into learning what works and why.",
    level: "beginner",
    scenario: "A director sends a screenshot of a competitor's checkout and writes: “Can we just do this? It's much cleaner than ours.”",
    problem: "Copying a screen copies the surface without the reasons behind it. The competitor's users, constraints and business model may differ, and copying distinctive work can raise intellectual property concerns.",
    approach: [
      "Treat the screenshot as a useful signal: ask what they like about it.",
      "Separate conventions people expect (a progress indicator, a summary before payment) from distinctive brand choices.",
      "Look at several examples, not one, to find the common pattern.",
      "Apply the principle to your own users and constraints, and show the reasoning.",
      "If the request is to reproduce distinctive visual design, copy or illustrations, say plainly that you will not, and offer the alternative.",
    ],
    questions: [
      "What specifically do you like: fewer steps, the layout, the tone?",
      "What problem with ours does it seem to solve?",
      "Do we know it works for them, or does it just look good?",
    ],
    conversation: [
      { who: "Director", says: "Can we just copy this checkout?" },
      { who: "You", says: "It does look calmer than ours. Is it the single page, or fewer fields, that stands out to you? I'll look at a few checkouts that do this well and bring back what they have in common." },
    ],
    template: {
      title: "Comparative review notes",
      body: `COMPARATIVE REVIEW: [feature]

Examples looked at: [product 1], [product 2], [product 3]

What they have in common (likely conventions):
-
-

Where they differ, and why that might be:
-

What applies to our users and constraints:
-

What does not apply, and why:
-

Recommendation:`,
    },
    mistakes: [
      "Refusing outright, which reads as defensive.",
      "Copying one product without checking whether it works for them.",
      "Reproducing distinctive visuals, illustrations or copy.",
    ],
    escalate: [
      "You are asked to reproduce another company's distinctive design, content or assets: raise it with your manager or legal contact.",
    ],
    related: [{ href: "/practice/methods/competitive-analysis", label: "Competitive analysis" }],
  },
];
