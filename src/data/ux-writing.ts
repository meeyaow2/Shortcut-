/**
 * UX writing templates. Shortcut editorial: common practice drawn from
 * public content guidelines, not rules. Adapt to your product's voice.
 */

export interface WritingField {
  key: string;
  label: string;
  example: string;
  hint?: string;
}

export interface WritingTemplate {
  id: string;
  title: string;
  use: string;
  fields: WritingField[];
  /** Builds the message from the fields. Empty fields fall back to the example. */
  build: (v: Record<string, string>) => { label: string; text: string }[];
  why: string[];
  before: string;
  after: string;
}

const val = (v: Record<string, string>, f: WritingField[], key: string) => (v[key]?.trim() || f.find((x) => x.key === key)!.example);
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const stop = (t: string) => (/[.!?]$/.test(t.trim()) ? t.trim() : `${t.trim()}.`);

const errorFields: WritingField[] = [
  { key: "what", label: "What went wrong, in the user's terms", example: "We could not save your changes" },
  { key: "why", label: "Why, if it helps them (optional)", example: "your connection dropped", hint: "Leave out codes and internal reasons." },
  { key: "fix", label: "What they can do next", example: "Check your connection and try again" },
  { key: "action", label: "Button label", example: "Try again" },
];

const emptyFields: WritingField[] = [
  { key: "what", label: "What will appear here", example: "invoices" },
  { key: "value", label: "Why it is worth adding one", example: "Send invoices and track who has paid" },
  { key: "action", label: "Button label: verb plus object", example: "Create an invoice" },
];

const confirmFields: WritingField[] = [
  { key: "action", label: "The action, as a verb", example: "Delete" },
  { key: "object", label: "The specific thing", example: "“Q3 report”" },
  { key: "consequence", label: "What happens, and whether it can be undone", example: "The report and its 4 comments will be removed. You cannot undo this" },
  { key: "keep", label: "Label for the safe option", example: "Keep report" },
];

const successFields: WritingField[] = [
  { key: "done", label: "What happened", example: "Invoice sent to Lumen Studio" },
  { key: "next", label: "What happens next (optional)", example: "We will remind them 3 days before it is due" },
  { key: "link", label: "Follow-up link (optional)", example: "View invoice" },
];

const hintFields: WritingField[] = [
  { key: "field", label: "Field label", example: "Postal code" },
  { key: "format", label: "Format or example", example: "6 digits, for example 238823" },
  { key: "why", label: "Why you ask (optional)", example: "We use it to find your address" },
];

const labelFields: WritingField[] = [
  { key: "label", label: "What you are asking for, as a noun", example: "Mobile number" },
  { key: "optional", label: "Is it optional? Type yes or leave empty", example: "" },
];

const loadingFields: WritingField[] = [
  { key: "doing", label: "What is happening, as a verb ending in -ing", example: "Importing 240 invoices" },
  { key: "time", label: "How long it might take (optional)", example: "This can take up to a minute" },
  { key: "leave", label: "Can they leave the page? (optional)", example: "You can leave this page; we will email you when it is done" },
];

const aiFields: WritingField[] = [
  { key: "what", label: "What the AI produced", example: "This summary" },
  { key: "limit", label: "The main way it can be wrong", example: "may miss details or misread figures" },
  { key: "check", label: "What to check before relying on it", example: "Check amounts against the original invoices" },
];

const permissionFields: WritingField[] = [
  { key: "what", label: "What you need access to", example: "your location" },
  { key: "benefit", label: "What it lets them do", example: "show clinics near you" },
  { key: "alternative", label: "What they can do instead", example: "search by postal code" },
];

const notificationFields: WritingField[] = [
  { key: "who", label: "Who or what", example: "Priya" },
  { key: "did", label: "Did what", example: "commented on" },
  { key: "on", label: "On what", example: "Checkout flow v3" },
];

export const writingTemplates: WritingTemplate[] = [
  {
    id: "error",
    title: "Error message",
    use: "Something failed, or the input cannot be accepted.",
    fields: errorFields,
    build: (v) => {
      const why = v.why?.trim() === "" ? "" : val(v, errorFields, "why");
      return [
        { label: "Message", text: `${stop(why ? `${cap(val(v, errorFields, "what"))} because ${why}` : cap(val(v, errorFields, "what")))} ${stop(cap(val(v, errorFields, "fix")))}` },
        { label: "Button", text: cap(val(v, errorFields, "action")) },
      ];
    },
    why: ["Says what happened in words the user would use, not system terms.", "Gives a way forward, so the message is useful, not just accurate.", "Does not blame the user or apologise at length."],
    before: "Error 500: Request failed. Operation unsuccessful.",
    after: "We could not save your changes because your connection dropped. Check your connection and try again.",
  },
  {
    id: "empty",
    title: "Empty state",
    use: "A list, page or area has nothing in it yet.",
    fields: emptyFields,
    build: (v) => [
      { label: "Heading", text: `No ${val(v, emptyFields, "what")} yet` },
      { label: "Body", text: stop(cap(val(v, emptyFields, "value"))) },
      { label: "Button", text: cap(val(v, emptyFields, "action")) },
    ],
    why: ["Explains what belongs here, so the empty space is not mistaken for an error.", "Gives a reason to act, then the action itself.", "Uses the same noun as the rest of the product."],
    before: "No data.",
    after: "No invoices yet. Send invoices and track who has paid. [Create an invoice]",
  },
  {
    id: "confirm",
    title: "Destructive confirmation",
    use: "Before an action that deletes, removes or cannot be undone.",
    fields: confirmFields,
    build: (v) => {
      const action = cap(val(v, confirmFields, "action"));
      const object = val(v, confirmFields, "object");
      return [
        { label: "Heading", text: `${action} ${object}?` },
        { label: "Body", text: stop(cap(val(v, confirmFields, "consequence"))) },
        { label: "Confirm button", text: `${action} ${object.replace(/[“”"]/g, "").split(" ").at(-1)?.toLowerCase() ?? ""}`.trim() },
        { label: "Cancel button", text: cap(val(v, confirmFields, "keep")) },
      ];
    },
    why: ["The heading asks one clear question that names the thing.", "The body says the consequence, including whether it can be undone.", "Buttons say what they do. “OK” and “Cancel” make people reread the question."],
    before: "Are you sure? [OK] [Cancel]",
    after: "Delete “Q3 report”? The report and its 4 comments will be removed. You cannot undo this. [Delete report] [Keep report]",
  },
  {
    id: "success",
    title: "Success message",
    use: "Confirming an action worked, when the result is not otherwise visible.",
    fields: successFields,
    build: (v) => {
      const out = [{ label: "Message", text: stop(cap(val(v, successFields, "done"))) }];
      if (v.next?.trim() !== "") out.push({ label: "Next", text: stop(cap(val(v, successFields, "next"))) });
      if (v.link?.trim() !== "") out.push({ label: "Link", text: cap(val(v, successFields, "link")) });
      return out;
    },
    why: ["Names the specific thing that happened, not just “Success!”.", "Says what happens next, which is often the real question.", "Short enough to read before it disappears, if it is a toast."],
    before: "Success!",
    after: "Invoice sent to Lumen Studio. We will remind them 3 days before it is due. [View invoice]",
  },
  {
    id: "hint",
    title: "Form field hint",
    use: "A field with a format, a constraint or a reason people might question.",
    fields: hintFields,
    build: (v) => {
      const out = [{ label: "Label", text: cap(val(v, hintFields, "field")) }, { label: "Hint", text: cap(val(v, hintFields, "format")) }];
      if (v.why?.trim() !== "") out[1].text = `${stop(out[1].text)} ${stop(cap(val(v, hintFields, "why")))}`;
      return out;
    },
    why: ["The hint sits outside the field, so it stays visible while typing.", "An example shows the format faster than a description.", "Saying why you ask reduces drop-off on personal questions."],
    before: "Placeholder text inside the field: “Enter postal code”",
    after: "Postal code. 6 digits, for example 238823. We use it to find your address.",
  },
  {
    id: "label",
    title: "Form label",
    use: "Every field needs a visible label that says what to enter.",
    fields: labelFields,
    build: (v) => [{ label: "Label", text: `${cap(val(v, labelFields, "label"))}${/^y/i.test(v.optional ?? "") ? " (optional)" : ""}` }],
    why: ["A short noun phrase is quicker to scan than a question or an instruction.", "The label stays visible while typing, unlike a placeholder.", "Mark the exception: if most fields are required, mark the optional ones."],
    before: "Placeholder only: “Please enter your mobile phone number here”",
    after: "Mobile number (optional)",
  },
  {
    id: "loading",
    title: "Loading message",
    use: "A wait longer than a second or two, especially when people do not know how long it will take.",
    fields: loadingFields,
    build: (v) => {
      const out = [{ label: "Message", text: `${cap(val(v, loadingFields, "doing"))}…` }];
      if (v.time?.trim() !== "") out.push({ label: "Detail", text: stop(cap(val(v, loadingFields, "time"))) });
      if (v.leave?.trim() !== "") out.push({ label: "Reassurance", text: stop(cap(val(v, loadingFields, "leave"))) });
      return out;
    },
    why: ["Says what is happening, so people know it has not frozen.", "An honest estimate is more reassuring than a spinner alone.", "Telling people they can leave saves them waiting on a page they do not need."],
    before: "Loading…",
    after: "Importing 240 invoices… This can take up to a minute. You can leave this page; we will email you when it is done.",
  },
  {
    id: "ai",
    title: "AI response notice",
    use: "Next to content generated by AI that people might rely on.",
    fields: aiFields,
    build: (v) => [{ label: "Notice", text: `${cap(val(v, aiFields, "what"))} was generated by AI and ${val(v, aiFields, "limit")}. ${stop(cap(val(v, aiFields, "check")))}` }],
    why: ["Specific to this output, so it is read rather than ignored like a blanket disclaimer.", "Names the likely failure, which helps people know what to check.", "Placed beside the content, not hidden in terms of service."],
    before: "AI can make mistakes.",
    after: "This summary was generated by AI and may miss details or misread figures. Check amounts against the original invoices.",
  },
  {
    id: "permission",
    title: "Permission request",
    use: "Before the system asks for camera, location, notifications and similar.",
    fields: permissionFields,
    build: (v) => [
      { label: "Heading", text: `Allow access to ${val(v, permissionFields, "what")}?` },
      { label: "Body", text: `This lets us ${val(v, permissionFields, "benefit")}. You can change this later in settings.` },
      { label: "Primary", text: "Continue" },
      { label: "Alternative", text: cap(`${val(v, permissionFields, "alternative")} instead`) },
    ],
    why: ["Explains the benefit before the system prompt appears, when people can still say yes.", "Offers another way, so saying no is not a dead end.", "Ask at the moment it is needed, not on first launch."],
    before: "This app would like to access your location.",
    after: "Allow access to your location? This lets us show clinics near you. You can change this later in settings. [Continue] [Search by postal code instead]",
  },
  {
    id: "notification",
    title: "Notification",
    use: "Telling someone about activity they did not trigger.",
    fields: notificationFields,
    build: (v) => [{ label: "Notification", text: `${cap(val(v, notificationFields, "who"))} ${val(v, notificationFields, "did")} ${val(v, notificationFields, "on")}` }],
    why: ["Leads with who and what, so it can be understood in a glance.", "Names the specific item, so people can decide whether to open it.", "No marketing in operational notifications."],
    before: "You have a new update!",
    after: "Priya commented on Checkout flow v3",
  },
];

export const buttonLabelGuide = {
  avoid: ["OK", "Submit", "Yes", "Proceed", "Click here"],
  prefer: ["Save changes", "Send invoice", "Delete report", "Continue to payment", "Download the report"],
};
