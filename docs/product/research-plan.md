# Research and usability evaluation plan

**Status: planned research.** No participants have been recruited, no sessions have been run and no findings exist. Nothing in this file is a result.

It replaces the outline in the December 2026 audit. The changes:

- a sharper focus on junior and solo designers
- interview questions written to avoid leading the participant
- tasks updated for the credibility changes in meeyaow2/Shortcut-#4

## Goals

The study tests assumptions A1 to A6, A8 and A9 in [assumptions.md](assumptions.md). It answers six research questions:

1. How do junior and solo designers find design guidance today?
2. How do they judge whether it is credible?
3. Which real tasks do they need guidance for?
4. Does Shortcut help them find relevant guidance?
5. Do they understand the difference between standards and recommendations?
6. Which features are useful to them?

## Who to recruit

- **Primary group, 5 to 6 people:** designers with up to about 3 years' experience, or designers who are the only designer on their team or in their company.
- **Optional comparison, 1 to 2 people:** experienced designers, to see whether Shortcut is still useful to them.
- **Recruit from:** your own network and design communities. Keep people you manage or work with closely to a minimum, because they may tell you what you want to hear.
- **Screener, 5 questions:**
  1. Role
  2. Years in design
  3. How many designers on the team
  4. Country (this tests A6, the Singapore content)
  5. Where they last looked up a design question

A sample this small can surface major usability problems but cannot measure them. Report counts ("3 of 5"), never percentages.

## Part 1: interview (30 minutes, no site shown)

The interview is about their work, not about Shortcut. Ask about recent, specific events rather than general habits or opinions about future features.

1. Tell me about your role and the team around you.
2. Think of the last time you had a design question you could not answer straight away. What was it?
3. What did you do next? Walk me through it step by step.
4. Where did you end up finding an answer, if you did? How long did it take?
5. How did you decide whether that answer was right?
6. Has a source ever turned out to be wrong or out of date? What happened?
7. When you use AI tools for design questions, if you do, what do you use them for? What do you do with the answer?
8. Tell me about a time someone questioned a design decision of yours. How did you respond?
9. When you need a number, such as a size, a spacing value or a contrast ratio, where do you get it?
10. Is there anything about finding design guidance that we haven't covered?

**Avoid:**

- leading questions, such as "Would a site that does X help?" or "Do you find it hard to…?"
- asking people to predict what they would use
- naming Shortcut before Part 2

## Part 2: usability evaluation (30 to 40 minutes, live site, think-aloud)

### Task design

- **Scenarios.** Each task is a short scenario in the participant's language. It does not use page names from the site.
- **Starting point.** Start each task from the home page unless stated otherwise.
- **Record for every task:**
  - completion: yes, yes with help, or no
  - time
  - the first click or first search
  - the words they searched with
  - confidence in the answer, from 1 to 5, as they report it
- **Pass criteria.** Each task's pass criterion is written down before the sessions start, below.

| # | Scenario | Pass when the participant… |
|---|---|---|
| 1 | Look at this page for 10 seconds. What is it for, and who is it for? | Describes a design reference or companion for designers. Any audience is acceptable; record what they say |
| 2 | Your product manager wants a pop-up asking people to confirm before they delete a project. Find guidance on whether that is the right approach. | Reaches the confirmation or undo guidance and can explain a reason for the choice |
| 3 | You are designing a small icon button for a mobile website. Find out how big it needs to be. How sure are you, and why? | Finds the WCAG 2.5.8 (AA) minimum of 24 × 24 CSS px and that it has exceptions, and can say that 44 × 44 is the stricter AAA level (2.5.5) and a platform recommendation, not the AA minimum |
| 4 | Before you hand off a sign-up form, check it for accessibility problems. Use the example form we give you. | Uses a review checklist or check, and records at least one issue |
| 5 | A stakeholder wants to copy a competitor's feature. Find advice on how to respond. | Reaches relevant workplace guidance and names one thing they would say |
| 6 | You have three days and no budget to learn why people drop off during sign-up. Choose how you would find out. | Chooses a suitable method and gives a reason |
| 7 | Where should the labels go on a form? Find out using whatever you would normally type. | Reaches the forms guidance. This is a known search failure, included to see real search wording |
| 8 | Save two pages you would come back to, then find them again. | Saves and refinds both |
| 9 | On the page you found in task 3, what does the label next to each source tell you? | Can explain the difference between a formal standard and a platform or design-system recommendation |

After the tasks, ask:

- Which of the things you saw today would you use again, if any? What would you use it for?
- Was there anything you didn't trust? What made you doubt it?

### Materials

- **Example sign-up form for task 4.** A fictional form with a few planted issues, such as a missing label, low contrast and a placeholder used as a label. Do not use any real product or employer material.
- **Run on the live site,** at a fixed commit. Note the commit hash in the session log.

## Consent and data handling

- **Before booking.** Send a short information sheet and consent form. It should say:
  - the purpose of the study
  - whether the session is recorded
  - how long notes and recordings are kept (suggested: deleted 6 months after the study ends)
  - that participants can stop or withdraw at any time without giving a reason
- **At the start of every session,** ask participants not to share confidential employer work or screens.
- **Storage.** Keep consent forms, recordings, notes and screener answers in private storage, never in this repository. `research/private/` is in `.gitignore` as a safety net only.
- **Participant codes.** Refer to participants as P1, P2 and so on. Keep the key linking codes to names only in private storage.
- **What may be published here:** anonymised, aggregated findings, with no quotes that could identify someone or their employer.
- **No incentives** are assumed. If any are offered, record what and why.

## Analysis

1. **Notes.** Write up each session the same day.
2. **Grouping.** Affinity-map observations across sessions. Keep what people did separate from what they said.
3. **Assumptions.** Mark each assumption **supported**, **weakened** or **unclear**, with the number of participants and a short reason.
4. **Decisions.** Record any product decision that follows in [decisions.md](decisions.md), with a link to the anonymised summary.
5. **Summary.** Add an anonymised summary to this file under "Completed research". Leave this section empty until then.

## What this research will not claim

- No statistics or percentages from 5 to 8 sessions.
- No persona until a pattern appears across several participants.
- No claim about the wider market or about people outside the sample.
- Automated checks, such as the search benchmark, are reported separately and are never counted as user research.

## Completed research

None yet.
