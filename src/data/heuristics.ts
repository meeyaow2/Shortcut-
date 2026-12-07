import type { Citation } from "@/types";

/**
 * Jakob Nielsen's ten usability heuristics, as published by Nielsen Norman
 * Group. The names follow NN/g's article; the questions are Shortcut's own
 * prompts for applying each one.
 */

export interface Heuristic {
  n: number;
  id: string;
  name: string;
  /** Shortcut's one-line paraphrase. */
  meaning: string;
  questions: string[];
}

export const heuristics: Heuristic[] = [
  { n: 1, id: "status", name: "Visibility of system status", meaning: "Keep people informed about what is going on, through timely feedback.", questions: ["After every action, is there a visible response?", "Can people tell what is loading, saving or processing?", "Do people know where they are in a multi-step process?"] },
  { n: 2, id: "match", name: "Match between the system and the real world", meaning: "Use words, concepts and order that are familiar to users, not internal jargon.", questions: ["Would a new user understand every label without training?", "Does the order of steps match how people do the task offline?", "Are icons and metaphors ones your users actually know?"] },
  { n: 3, id: "control", name: "User control and freedom", meaning: "Give people a clear way out of mistakes: undo, cancel, back.", questions: ["Can people cancel or go back from every step?", "Can mistaken actions be undone?", "Are people ever trapped in a flow or a dialog?"] },
  { n: 4, id: "consistency", name: "Consistency and standards", meaning: "Follow platform and industry conventions; the same thing should look and work the same.", questions: ["Do the same words always mean the same thing?", "Do similar components behave the same on every screen?", "Does it follow the platform's conventions where people expect them?"] },
  { n: 5, id: "prevention", name: "Error prevention", meaning: "Prevent problems before they happen, with good defaults, constraints and confirmation.", questions: ["Are risky actions protected by confirmation or undo?", "Do inputs prevent invalid values where possible?", "Are defaults the safe and common choice?"] },
  { n: 6, id: "recognition", name: "Recognition rather than recall", meaning: "Make options and information visible, so people do not have to remember them.", questions: ["Do people need to remember something from a previous screen?", "Are recent items, suggestions or examples offered?", "Is help shown where it is needed, not in a separate place?"] },
  { n: 7, id: "flexibility", name: "Flexibility and efficiency of use", meaning: "Support both new and expert users, with shortcuts and customisation that do not get in the way.", questions: ["Can frequent users go faster, with shortcuts or bulk actions?", "Can people tailor what they see to their task?", "Are frequent actions a short distance away?"] },
  { n: 8, id: "minimalist", name: "Aesthetic and minimalist design", meaning: "Remove what does not support the task; every extra element competes for attention.", questions: ["Is there anything on the screen nobody needs for this task?", "Does visual emphasis match importance?", "Is the most important information easy to find at a glance?"] },
  { n: 9, id: "errors", name: "Help users recognise, diagnose, and recover from errors", meaning: "Error messages in plain language that say what went wrong and how to fix it.", questions: ["Do error messages say what happened in plain words?", "Do they say how to fix it?", "Is the error shown next to the problem, and is input kept?"] },
  { n: 10, id: "help", name: "Help and documentation", meaning: "Ideally not needed, but when it is, easy to find, focused on the task and concise.", questions: ["Can people find help at the moment they are stuck?", "Is help written as steps for a task, not a feature tour?", "Is there a way to reach a person when needed?"] },
];

export const heuristicSources: Citation[] = [
  { sourceId: "nng", label: "NN/g: 10 Usability Heuristics for User Interface Design", url: "https://www.nngroup.com/articles/ten-usability-heuristics/", dateVerified: null },
  { sourceId: "nng", label: "NN/g: Severity Ratings for Usability Problems", url: "https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/", dateVerified: null },
];

/** NN/g's 0 to 4 severity scale. */
export const severityScale = [
  { value: 0, label: "0 · Not a usability problem" },
  { value: 1, label: "1 · Cosmetic: fix if time allows" },
  { value: 2, label: "2 · Minor: low priority" },
  { value: 3, label: "3 · Major: important to fix" },
  { value: 4, label: "4 · Catastrophe: fix before release" },
] as const;
