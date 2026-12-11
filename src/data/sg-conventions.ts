import type { Citation } from "@/types";

/**
 * Singapore local conventions. Each point is labelled by the authority it
 * carries, so a convention is never presented as a rule, and a government
 * requirement is never presented as applying to private products.
 * Not legal advice. Links carry dateVerified: null until checked.
 */

export type Authority = "Legal requirement" | "Government requirement" | "Official guidance" | "Local common practice" | "Context-dependent";

export const authorityInfo: Record<Authority, string> = {
  "Legal requirement": "Set out in Singapore law. Shortcut summarises and may simplify; check the law and get legal advice for your situation.",
  "Government requirement": "Set by the Singapore Government for its own digital services, for example in the Digital Service Standards. How it applies to a given project, including work by suppliers, depends on the agency and the contract. It does not apply to private products by default.",
  "Official guidance": "Published by a government body to explain how to comply or what it recommends. Not law in itself.",
  "Local common practice": "How things are commonly done or written in Singapore. Following it reduces surprise. No law or standard requires it.",
  "Context-dependent": "Shortcut’s recommendation, drawing on widely used design guidance. Check that it fits your service.",
};

export interface ConventionPoint {
  text: string;
  authority: Authority;
}

export interface Convention {
  id: string;
  title: string;
  summary: string;
  points: ConventionPoint[];
  /** Example of the format, written out. */
  examples?: string[];
  demo?: "phone" | "postal";
  references?: Citation[];
}

const ref = (sourceId: Citation["sourceId"], label: string, url: string): Citation => ({ sourceId, label, url, dateVerified: null });

export const conventions: Convention[] = [
  {
    id: "addresses",
    title: "Addresses and postal codes",
    summary: "Six-digit postal codes identify a building, so a postal code can often fill in the rest of the address.",
    points: [
      { text: "Postal codes have six digits. There are no states or provinces, and no separate city field: the city is Singapore.", authority: "Local common practice" },
      { text: "Addresses usually have a block or house number, street name, unit number written as #floor-unit (for example #05-123), an optional building name, and “Singapore” followed by the postal code.", authority: "Local common practice" },
      { text: "Ask for the postal code first and look up the street address, then let people edit the result and add the unit number.", authority: "Context-dependent" },
      { text: "Make the unit number optional: landed houses do not have one.", authority: "Context-dependent" },
      { text: "Do not use address forms designed for other countries, with required state and ZIP fields.", authority: "Context-dependent" },
    ],
    examples: ["Blk 123 Ang Mo Kio Avenue 6, #05-123, Singapore 560123", "10 Example Road, Singapore 238801 (landed property, no unit)"],
    demo: "postal",
  },
  {
    id: "phone",
    title: "Phone numbers",
    summary: "Eight-digit numbers with the +65 country code.",
    points: [
      { text: "Local numbers have eight digits. The country code is +65. There is no area code.", authority: "Local common practice" },
      { text: "Mobile numbers usually begin with 8 or 9, and fixed-line numbers with 6. Toll-free numbers start with 1800 and are written differently.", authority: "Local common practice" },
      { text: "Numbers are commonly written in two groups of four, such as 9123 4567.", authority: "Local common practice" },
      { text: "Accept spaces, dashes and an optional +65, and normalise them yourself rather than rejecting the input.", authority: "Context-dependent" },
      { text: "Allow overseas numbers if your users include foreigners or people who travel.", authority: "Context-dependent" },
    ],
    examples: ["9123 4567", "+65 6123 4567", "1800 123 4567 (toll-free)"],
    demo: "phone",
  },
  {
    id: "currency",
    title: "Currency",
    summary: "Singapore dollars, written S$ or SGD where other currencies may appear.",
    points: [
      { text: "The currency is the Singapore dollar (SGD), divided into 100 cents.", authority: "Local common practice" },
      { text: "Locally, prices are often written with just $. Use S$ or SGD where people may confuse it with other dollars, such as on cross-border services.", authority: "Context-dependent" },
      { text: "Use a comma for thousands and a full stop for decimals: S$1,234.50.", authority: "Local common practice" },
      { text: "Show whether prices include GST where it matters to the purchase. Check the current rules on price display for your business.", authority: "Context-dependent" },
    ],
    examples: ["S$1,234.50", "SGD 1,234.50", "$12.90 (local retail)"],
  },
  {
    id: "dates",
    title: "Dates and times",
    summary: "Day before month, and one time zone with no daylight saving.",
    points: [
      { text: "Dates are usually written day, month, year: 7/12/2026 is 7 December, not 12 July.", authority: "Local common practice" },
      { text: "Write the month as a word (7 Dec 2026) where the audience may be international, to avoid confusion with month-first formats.", authority: "Context-dependent" },
      { text: "Both 12-hour (2:30pm) and 24-hour (14:30) times are widely understood. Be consistent within a product.", authority: "Local common practice" },
      { text: "Singapore Standard Time is UTC+8 all year, with no daylight saving. State the time zone when users or systems span countries.", authority: "Local common practice" },
    ],
    examples: ["7 Dec 2026", "07/12/2026", "2:30pm SGT"],
  },
  {
    id: "languages",
    title: "Languages and names",
    summary: "Four official languages, and naming conventions that differ between communities.",
    points: [
      { text: "Singapore has four official languages: English, Malay, Mandarin Chinese and Tamil. English is the common working language; Malay is the national language.", authority: "Local common practice" },
      { text: "Decide which languages to support from your users and the stakes of the service, not by default. Older residents may be more comfortable in a language other than English.", authority: "Context-dependent" },
      { text: "When translating, allow for text length changes, test Tamil script at your line heights, and have translations reviewed by fluent speakers.", authority: "Context-dependent" },
      { text: "Naming conventions differ: Chinese names usually put the family name first, many Malay names use bin or binti with a father’s name rather than a family name, and some people have one name only. Use one “Full name” field rather than first and last name.", authority: "Context-dependent" },
      { text: "If a name must match an identity document, say so: “Name as shown on your NRIC or passport”.", authority: "Context-dependent" },
    ],
  },
  {
    id: "nric",
    title: "NRIC and identity numbers",
    summary: "Organisations should not collect NRIC numbers by default.",
    points: [
      { text: "The PDPC has published advisory guidelines limiting when private organisations may collect, use or disclose NRIC numbers and copies of NRIC: generally only where required by law or where needed to establish identity to a high degree of fidelity.", authority: "Official guidance" },
      { text: "The guidelines interpret obligations under the Personal Data Protection Act. Check the current guidelines and get advice for your case.", authority: "Legal requirement" },
      { text: "Do not use NRIC numbers as user names, membership numbers or passwords. Ask for something else, such as an email address or a number you generate.", authority: "Context-dependent" },
      { text: "Where identity must be verified, consider Singpass rather than asking people to type their NRIC.", authority: "Context-dependent" },
    ],
    references: [ref("pdpc", "PDPC: Personal Data Protection Commission", "https://www.pdpc.gov.sg/")],
  },
  {
    id: "singpass",
    title: "Singpass and Myinfo",
    summary: "National digital identity, available to government and approved private services.",
    points: [
      { text: "Singpass is Singapore’s national digital identity for residents. Myinfo lets people share verified personal data, with their consent, to fill in forms.", authority: "Local common practice" },
      { text: "Singpass publishes onboarding requirements and brand guidelines for organisations that integrate Singpass login or Myinfo, including how the Singpass button is shown. Check the current versions before you design the flow.", authority: "Official guidance" },
      { text: "Offer an alternative for people who cannot use Singpass, such as foreign visitors, unless the service is restricted to residents.", authority: "Context-dependent" },
      { text: "Show people which Myinfo data will be shared and why before they consent, and let them review pre-filled data.", authority: "Context-dependent" },
    ],
    references: [ref("singpass", "Singpass developer documentation", "https://docs.developer.singpass.gov.sg/")],
  },
  {
    id: "pdpa",
    title: "Personal data (PDPA)",
    summary: "What Singapore’s data protection law means for forms and consent. Not legal advice.",
    points: [
      { text: "The Personal Data Protection Act 2012 (PDPA) governs how private-sector organisations collect, use and disclose personal data in Singapore. Public agencies are covered by separate rules.", authority: "Legal requirement" },
      { text: "Organisations must generally get consent and tell people the purposes for collecting personal data, and must let people withdraw consent.", authority: "Legal requirement" },
      { text: "Rules on marketing messages to Singapore phone numbers include the Do Not Call (DNC) Registry.", authority: "Legal requirement" },
      { text: "The PDPC publishes guides that explain how to comply. Read the current versions rather than relying on summaries.", authority: "Official guidance" },
      { text: "In forms, state the purpose next to the fields it applies to, collect only what you need, and keep marketing consent separate and unticked.", authority: "Context-dependent" },
    ],
    references: [ref("pdpc", "PDPC: Personal Data Protection Commission", "https://www.pdpc.gov.sg/")],
  },
  {
    id: "government-standards",
    title: "Government standards and private products",
    summary: "What applies to government services, and what is only a useful reference.",
    points: [
      { text: "The Digital Service Standards (DSS) set standards for Singapore Government digital services. Which ones apply to a service, and how, is for the agency to decide.", authority: "Government requirement" },
      { text: "The Singapore Government Design System (SGDS) provides components and guidance for government services.", authority: "Official guidance" },
      { text: "Neither applies to private products by default. They are well-tested references, and following SGDS conventions can help where your users also use government services.", authority: "Context-dependent" },
      { text: "Do not make a private service look like a government service. People rely on visual cues to judge whether a site is official.", authority: "Context-dependent" },
      { text: "For accessibility, aim for WCAG 2.2 level AA whatever the legal position, and check with legal counsel which requirements apply to your product.", authority: "Context-dependent" },
    ],
    references: [ref("sgictss", "Digital Service Standards", "https://info.standards.tech.gov.sg/control-catalog/dss/"), ref("sgds", "Singapore Government Design System", "https://www.designsystem.tech.gov.sg/")],
  },
  {
    id: "payments",
    title: "Payments",
    summary: "Local payment methods people expect to see.",
    points: [
      { text: "PayNow lets people transfer money using a mobile number, NRIC or business registration number (UEN), and is widely used for person-to-person and business payments.", authority: "Local common practice" },
      { text: "SGQR is a unified QR code format that brings several payment schemes together on one code.", authority: "Local common practice" },
      { text: "Offer the payment methods your users actually use; check this with your payment provider’s data rather than assuming.", authority: "Context-dependent" },
    ],
  },
];
