import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewModes } from "../src/data/review-modes.ts";
import { createProject, progressOf, projectItems, projectToMarkdown, sanitizeProjects, setStatus } from "../src/lib/projects.ts";
import { createReview, reviewToMarkdown, sanitizeReviews, summarise, updateItem } from "../src/lib/review.ts";
import { evaluationToMarkdown, handoffProgress, handoffSections, handoffToMarkdown, newFinding, sanitizeEvaluation, sortFindings } from "../src/lib/worksheets.ts";

test("every review mode has items with unique ids", () => {
  assert.equal(reviewModes.length, 7);
  for (const mode of reviewModes) {
    assert.ok(mode.items.length > 0, mode.id);
    assert.equal(new Set(mode.items.map((i) => i.id)).size, mode.items.length, mode.id);
  }
});

test("review statuses: severity only on items that need improvement", () => {
  const mode = reviewModes.find((m) => m.id === "quick")!;
  const [a, b, c] = mode.items;
  let r = createReview("  Checkout  ", "quick");
  assert.equal(r.name, "Checkout");
  r = updateItem(r, a.id, { status: "improve" });
  assert.equal(r.items[a.id].severity, "medium");
  r = updateItem(r, b.id, { status: "improve", severity: "critical", note: "Blocks payment" });
  r = updateItem(r, c.id, { status: "na" });
  r = updateItem(r, a.id, { status: "pass" });
  assert.equal(r.items[a.id].severity, undefined);
  const s = summarise(r);
  assert.equal(s.counts.pass, 1);
  assert.equal(s.counts.improve, 1);
  assert.equal(s.counts.na, 1);
  assert.equal(s.counts["not-reviewed"], mode.items.length - 3);
  assert.equal(s.improvements[0].severity, "critical");
});

test("review export says it is not a score and lists fixes", () => {
  const mode = reviewModes[0];
  const r = updateItem(createReview("Export test", mode.id), mode.items[0].id, { status: "improve", severity: "high", note: "Fix the label" });
  const md = reviewToMarkdown(r);
  assert.match(md, /^# Export test/);
  assert.match(md, /not a score/);
  assert.match(md, /\*\*HIGH\*\*/);
  assert.match(md, /Fix the label/);
  assert.doesNotMatch(md, /\d+\s*%|score: \d/i);
});

test("stored reviews and projects are sanitised", () => {
  assert.deepEqual(sanitizeReviews("garbage"), { reviews: [], activeId: null });
  assert.deepEqual(sanitizeReviews({ reviews: [{ mode: "no-such-mode" }] }).reviews, []);
  assert.deepEqual(sanitizeProjects(null), { projects: [], activeId: null });
});

test("project checklist: N/A tasks leave the total, progress and export follow", () => {
  let p = createProject("Booking flow", "feature");
  const items = projectItems(p);
  assert.ok(items.length > 0);
  const required = items.filter((i) => !i.optional);
  p = setStatus(p, required[0].id, "done");
  p = setStatus(p, required[1].id, "na");
  const prog = progressOf(projectItems(p));
  assert.equal(prog.done, 1);
  assert.equal(prog.na, 1);
  assert.equal(prog.total, required.length - 1);
  p = setStatus(p, required[0].id, null);
  assert.equal(progressOf(projectItems(p)).done, 0);
  assert.match(projectToMarkdown(p), /Booking flow/);
});

test("heuristic findings sort by severity and export with a judgement note", () => {
  const a = { ...newFinding("status"), severity: 1, description: "Minor issue" };
  const b = { ...newFinding("errors"), severity: 4, description: "Data loss" };
  assert.deepEqual(sortFindings([a, b]).map((f) => f.severity), [4, 1]);
  const e = sanitizeEvaluation({ product: "Portal", findings: [a, b], na: ["flexibility", "not-a-heuristic"] });
  assert.deepEqual(e.na, ["flexibility"]);
  const md = evaluationToMarkdown(e, new Date("2026-12-07"));
  assert.match(md, /Portal/);
  assert.match(md, /judgement/i);
  assert.ok(md.indexOf("Data loss") < md.indexOf("Minor issue"));
});

test("handoff progress counts filled sections and export includes them", () => {
  const h = { title: "Invoices", sections: { [handoffSections[0].id]: "Overview text", [handoffSections[1].id]: "   " } };
  assert.deepEqual(handoffProgress(h), { filled: 1, total: handoffSections.length });
  const md = handoffToMarkdown(h, new Date("2026-12-07"));
  assert.match(md, /Invoices/);
  assert.match(md, /Overview text/);
});
