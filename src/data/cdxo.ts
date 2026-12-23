import type { Citation } from "@/types";
import { wcag } from "./citations";
import type { Authority } from "./sg-conventions";
import { loggedCheckedOn as contentCheckedOn } from "./verification-log";

/**
 * GovTech's Chief Digital Experience Office (CDXO) and the official sites it
 * links to, for /singapore/cdxo.
 *
 * Fields named `official`, `uses` and `quote` restate the source and are never
 * edited for style. `reading`, `takeaways` and `practice` are Shortcut's words
 * and are labelled that way on the page. Every point in `fit` carries the
 * authority label used on Singapore local conventions, so a government
 * requirement is never presented as applying to every product.
 *
 * This module is imported by the page only, not by search, so the page's
 * detail adds no JavaScript to Search or Ask UX. Search and Ask UX link here.
 */

const ref = (label: string, url: string, sourceId: Citation["sourceId"] = "cdxo"): Citation => ({
  sourceId,
  label,
  url,
  dateVerified: contentCheckedOn(url),
});

const HOME = "https://experience.tech.gov.sg/";
const A11Y = "https://a11y.tech.gov.sg/";

export const cdxoCite = {
  home: ref("CDXO homepage", HOME),
  products: ref("CDXO products", "https://experience.tech.gov.sg/products"),
  idw: ref("Inclusive Design Week 2026", "https://experience.tech.gov.sg/initiatives/idw-2026"),
  idc: ref("Inclusive Design Challenge 2026", "https://experience.tech.gov.sg/initiatives/idc-2026"),
  about: ref("A11y Playground: About", "https://a11y.tech.gov.sg/about"),
  checklist: ref("A11y Playground: Accessibility checklist", "https://a11y.tech.gov.sg/checklist"),
  resources: ref("A11y Playground: Resources", "https://a11y.tech.gov.sg/resources"),
  empathy: ref("A11y Playground: Empathy lab", "https://a11y.tech.gov.sg/learn/empathy-lab"),
  sgdsStart: ref("SGDS: Get started", "https://www.designsystem.tech.gov.sg/get-started/", "sgds"),
  easyTranslate: ref("EasyTranslate", "https://www.easytranslate.gov.sg/"),
};

/** The day the CDXO pages were read, taken from the content-check record. */
export const cdxoReviewed = contentCheckedOn(HOME);

export const cdxoAbout = {
  official:
    "We are the Chief Digital Experience Office, part of GovTech. We help public officers across government build accessible, usable digital services through shared standards, evidence, and tools. Digital services that work for everyone in Singapore.",
  reading: [
    "CDXO is an office in GovTech, not a standard. The standards themselves are the Digital Service Standards; CDXO's products are the practical layer that helps government teams design and build to them.",
    "Its sites are public. A11y Playground in particular is written for anyone working on digital services, so it is useful well beyond government work.",
  ],
};

export const cdxoPrinciples: { title: string; official: string }[] = [
  {
    title: "Build in the open",
    official: "We publish our standards, methods, and findings, so anyone can see how digital public services are built and checked.",
  },
  {
    title: "Enable, not audit",
    official: "We give public officers tested blueprints, sandboxes, and monitoring tools, so teams can build faster with us beside them.",
  },
  {
    title: "Empathy before compliance",
    official: "We start with the people who use a service and what gets in their way. Meeting the standard follows from that.",
  },
];

export const cdxoPrinciplesReading =
  "The same order works on a team of one: start from the person and the barrier, use the standard to check you have covered it, and write down what you learned so the next project starts further ahead.";

export interface CdxoProduct {
  id: string;
  name: string;
  href: string;
  official: string;
  uses: string[];
}

export const cdxoProducts: CdxoProduct[] = [
  {
    id: "a11y-playground",
    name: "A11y Playground",
    href: A11Y,
    official: "A11y Playground is a space by GovTech for anyone who cares about creating better digital experiences. It’s our commitment to inclusion.",
    uses: [
      "Check your web service against an accessibility checklist",
      "Find tools for testing accessibility and simulating disabilities",
      "Learn about accessibility through quizzes and interactive activities",
    ],
  },
  {
    id: "sgds",
    name: "Singapore Government Design System",
    href: "https://www.designsystem.tech.gov.sg/",
    official:
      "A unified and accessible design foundation that enables government teams to build trusted digital services with clarity, consistency, and confidence.",
    uses: [
      "Build pages from ready-made templates, blocks and components",
      "Apply shared colour, spacing and typography tokens across services",
      "Keep Figma designs and code aligned using one token model",
    ],
  },
  {
    id: "a11y-consult",
    name: "A11y Consult",
    href: "https://experience.tech.gov.sg/products",
    official: "Accessibility specialists who advise teams on their services, so issues can be fixed before they reach people.",
    uses: [],
  },
  {
    id: "easytranslate",
    name: "EasyTranslate",
    href: "https://www.easytranslate.gov.sg/",
    official:
      "EasyTranslate lets you view supported Singapore Government websites in Chinese, Bahasa Melayu, or Tamil, while keeping the same page layout, links, forms, and service experience.",
    uses: [
      "Translate the page you’re on without copying or pasting",
      "Send feedback on a translation that looks wrong",
      "Check which government websites support EasyTranslate",
    ],
  },
];

/** A11y Playground's checklist, as it was shown when read. */
export const a11yChecklist = {
  basedOn: "Based on the Digital Service Standards (DSS).",
  sortBy: ["Priority", "Project phase", "Site component", "Accessibility principle"],
  groups: [
    { label: "Essential", count: 10, official: "Addresses 96% of all web accessibility errors - a good starting point to an accessible and inclusive website." },
    { label: "Level A", count: 21, official: "The minimum level of accessibility defined by WCAG - covers the most basic requirements to make content usable." },
    { label: "Level AA", count: 21, official: "" },
    { label: "Level AAA", count: 2, official: "" },
  ],
  /** The ten Essential checks and the project phase each is tagged with. */
  essential: [
    { title: "Minimum contrast for text", phase: "Design" },
    { title: "Text alternatives for non-text content", phase: "Design, Develop" },
    { title: "Presentation of info and relationships", phase: "Design, Develop" },
    { title: "Headings and labels", phase: "Design" },
    { title: "Name, Role, Value", phase: "Design, Develop" },
    { title: "Link text and purpose", phase: "Design" },
    { title: "Page title and purpose", phase: "Design, Develop" },
    { title: "Language of page", phase: "Develop" },
    { title: "Bypass repeating content", phase: "Develop" },
    { title: "Keyboard equivalent", phase: "Design, Develop" },
  ],
  itemPage: "Every check links to its own page. The two Shortcut read in full have an overview, why it is important, how to implement it with examples and sample code, and tools and references.",
  reading: [
    "The checklist's page addresses use the same family codes as the DSS WCAG controls: WP (Perceivable), WO (Operable), WU (Understandable) and WR (Robust), for example /checklist/wp1 for text alternatives.",
    "The 96% figure is A11y Playground's, and it cites WebAIM for it. Treat the Essential group as the place to start, not as proof that a page is accessible.",
  ],
  /** A difference between two GovTech pages, kept visible rather than resolved by Shortcut. */
  levelNote: {
    summary:
      "A11y Playground's checklist tags “Headings and labels” Level A. The CDXO homepage's preview of the same check shows Level AA. The difference comes from the check covering two WCAG 2.2 success criteria at different levels:",
    criteria: [
      { sc: "SC 3.3.2 Labels or Instructions", level: "Level A", covers: "Form inputs have a label or instructions. It applies wherever a page asks for input." },
      { sc: "SC 2.4.6 Headings and Labels", level: "Level AA", covers: "Headings and labels, where a page has them, describe their topic or purpose. It does not require a page to have headings." },
    ],
    reporting:
      "A Level AA target, such as the DSS's Levels A and AA, includes both. When you report an issue, name the success criterion rather than the checklist item, so the level is not in doubt.",
    citations: [wcag("3.3.2"), wcag("2.4.6")],
  },
};

export const a11yPlayground = {
  official:
    "A11y Playground is a space by GovTech for anyone working on digital services to learn, explore and build accessibility into their work.",
  goals: [
    "Foster awareness and empathy for accessibility among GovTechies and public service officers",
    "Strengthen technical competency in creating accessible web experiences",
    "Embed accessibility into product development by design",
  ],
  target:
    "GovTech is committed to the Ministry of Social and Family Development (MSF)’s Enabling Masterplan, with a focus on Area 8: Inclusive Communications (Recommendation 14). Our target: 100% of high-traffic Government websites to be accessible by 2030.",
  empathyLab: {
    official: "Learn about accessibility through quizzes and interactive activities, and develop a better understanding of what people with different access needs experience online.",
    kinds: ["Accessibility games", "Accessibility quizzes", "Team activities"],
    govtech: [
      { name: "Empathy Playground Game", by: "GovTech", text: "Interact with diverse characters with access needs and experience the impact of inaccessibility!" },
      { name: "A11y Mamak", by: "A11y Playground", text: "Try our gamified mamak-style inaccessibility simulator and experience common accessibility barriers. Best viewed on mobile." },
    ],
  },
  /** A selection from the Resources page, grouped as it groups them. */
  tools: [
    { group: "Automated testing", items: ["Oobee by GovTech: an open-source accessibility tool that helps software development teams identify and fix accessibility issues in websites and applications"] },
    { group: "Manual testing", items: ["Screen Reader Simulator, a Chrome extension by Silktide", "Easy Checks, a first review of web accessibility, by W3C"] },
    { group: "Disability simulators", items: ["Web Disability Simulator by Metamatrix", "Color Oracle, a colour blindness simulator"] },
    { group: "Site builders for government agencies", items: ["DIY GoWhere by GovTech", "Isomer by Open Government Products", "Optical by GovTech, a headless CMS for DSS-compliant government websites"] },
    { group: "Fonts", items: ["Atkinson Hyperlegible Next", "Inclusive Sans", "Lexend"] },
  ],
  disclaimer:
    "GovTech does not guarantee the accuracy, reliability, or suitability of these external tools, and is not responsible for any outcomes arising from their use.",
};

/** What applies to whom. Each point carries an authority label. */
export const cdxoFit: { text: string; authority: Authority }[] = [
  {
    text: "The Digital Service Standards set the standards for government digital services, including WCAG Levels A and AA. Which apply to a service, and how, is for the agency to decide.",
    authority: "Government requirement",
  },
  {
    text: "A11y Playground's checklist says it is based on the DSS. It breaks the WCAG controls into checks, each linking to a page of guidance.",
    authority: "Official guidance",
  },
  {
    text: "CDXO lists SGDS as one of its products. SGDS v3 says its components are designed to meet government accessibility standards by default, and that one token model serves both Figma and code.",
    authority: "Official guidance",
  },
  {
    text: "Accessible components do not make a page accessible on their own. Headings, link text and alt text are still the designer's and writer's work, which is why the checklist tags checks like these for design as well as development.",
    authority: "Context-dependent",
  },
  {
    text: "None of this applies to a private product by default. The checklist is still a free, plain-language route into WCAG for any team.",
    authority: "Context-dependent",
  },
];

/** CDXO's homepage, as observed on the day it was read. */
export const cdxoDemo = {
  controls: [
    { name: "Readability", does: "Uses sentence case and left-aligned hero text. Use browser zoom to enlarge all content." },
    { name: "High contrast", does: "Changes the hero text to black for stronger contrast." },
    { name: "Reading text size", does: "Scales the hero text from 100% to 200%. Activate to cycle sizes or use arrow keys. Use browser zoom for all content." },
    { name: "Screen reader", does: "Outlines one line of the hero at a time and shows the words being announced in a caption." },
  ],
  observed:
    "The first three descriptions are the site's own, read by assistive technology with each control. The Screen reader description is Shortcut's, from using it. A Pause animation button sits in the header. Three controls are switches; the size control is a button that also responds to the arrow keys.",
  techniques: [
    { title: "Change the real thing", text: "The controls change the page's own headline, not a sample box, so the effect is impossible to miss." },
    { title: "One change per control", text: "Each control does one thing and says so in a sentence, including what it does not do: the size control points to browser zoom for the rest of the page." },
    { title: "Make the invisible visible", text: "A caption shows what a screen reader announces, so sighted people can follow the experience." },
    { title: "Use native, keyboard-ready controls", text: "Switches and a stepper with arrow-key support mean the demonstration is itself accessible." },
  ],
};

export const cdxoInitiatives = [
  {
    id: "idw-2026",
    title: "Inclusive Design Week 2026",
    dates: "21 to 23 October 2026",
    official:
      "Inclusive Design Week, formerly A11y Week, is GovTech’s annual digital inclusion learning festival.",
    detail: "Days 1 and 2 were for public officers only. Day 3 was virtual, on Microsoft Teams, and open to members of the public.",
    citation: cdxoCite.idw,
  },
  {
    id: "idc-2026",
    title: "Inclusive Design Challenge 2026",
    dates: "14 August to 23 September 2026",
    official: "Teams of public officers and students took on real accessibility problems over four sessions, from kick-off to prototype.",
    detail:
      "The sessions were a kick-off briefing, user research, ideation and prototyping. Problem statements covered digital payments and finance; wayfinding and mobility; workplace, employment and lifelong learning; content, communication and public service administration; and digital safety and assistive frameworks.",
    citation: cdxoCite.idc,
  },
];

/** Shortcut editorial, for junior and solo designers. */
export const cdxoTakeaways: string[] = [
  "Start with the ten Essential checks before polishing anything. Sort the checklist by project phase: fix the Design checks in your file, and list the Develop checks in your handoff notes.",
  "On a government service, use SGDS components rather than restyling them, then spend your review time on what components cannot do for you: headings, link text, alt text and content order.",
  "Run an automated scan such as Oobee or axe, then the manual checks. A scan finds some problems quickly; it cannot judge whether alt text or link text makes sense.",
  "Use the Empathy lab games and disability simulators to build awareness in your team, not as evidence. They are not research with people with disabilities.",
  "Before you plan a usability test, read one of the people stories, and recruit people who use assistive technology when the service has to work for them.",
  "For a private product the DSS do not apply by default, but the checklist is still a free, well-organised reference you can share with developers.",
];

/** A 30-minute pass before handoff. Shortcut editorial. */
export const cdxoPractice: string[] = [
  "Open the checklist sorted by project phase and go through the Design checks against your screens.",
  "Fix what is yours: contrast, headings and labels, link text, and text alternatives for meaningful images.",
  "Copy the Develop checks, such as language of page and bypass repeating content, into the handoff notes so they are reviewed in the build.",
  "Write down anything you could not check, and who will check it.",
];
