import assert from "node:assert/strict";
import { test } from "node:test";
import { inVocabulary, searchDetailed } from "@/lib/search";
import { CANONICAL, corrections, editDistance, queryTerms, stem, SYNONYM_GROUPS } from "@/lib/text-search";
import { matchGuide } from "@/data/ask-guides";

const hrefsFor = (q: string) => Object.values(searchDetailed(q, 10).results).flat().map((h) => h.href);

test("query handling: stop words, stems and typos", () => {
  assert.deepEqual(queryTerms("how do I design the tables"), ["table"]);
  assert.equal(stem("requirements"), "requirement");
  assert.equal(stem("categories"), "category");
  assert.equal(editDistance("modal", "madal"), 1);
  assert.equal(editDistance("form", "from"), 1);
  assert.deepEqual(corrections("contarst", ["contrast", "context"]).slice(0, 1), ["contrast"]);
});

test("search finds V2 content by its own words", () => {
  const cases: [string, string][] = [
    ["modal or drawer", "/patterns/modal-drawer-page"],
    ["contrast checker", "/tools/contrast-checker"],
    ["card sorting", "/practice/methods/card-sorting"],
    ["approval workflow", "/enterprise/approval-workflows"],
    ["postal code", "/singapore/conventions#addresses"],
    ["conflicting feedback", "/in-practice/conflicting-feedback"],
    ["design brief", "/templates#design-brief"],
  ];
  for (const [q, href] of cases) assert.ok(hrefsFor(q).includes(href), `"${q}" should find ${href}`);
});

test("search tolerates a typo and reports the correction", () => {
  const out = searchDetailed("contarst");
  assert.ok(out.total > 0);
  assert.ok(out.corrected.some((c) => c.to.startsWith("contrast")));
});

test("empty and nonsense queries return nothing rather than everything", () => {
  assert.equal(searchDetailed("").total, 0);
  assert.equal(searchDetailed("zzqxv").total, 0);
});

test("Singapore context filter keeps only Singapore results", () => {
  const out = searchDetailed("postal code", 10, "sg");
  const hits = Object.values(out.results).flat();
  assert.ok(hits.length > 0);
  assert.ok(hits.every((h) => h.context === "sg"));
});

test("Ask UX guides match real questions and ignore vague ones", () => {
  assert.equal(matchGuide("When should I use a modal?")?.id, "when-modal");
  assert.equal(matchGuide("how do I design a big data table")?.id, "complex-table");
  assert.equal(matchGuide("is my text colour contrast ok")?.id, "colour-contrast");
  assert.equal(matchGuide("when should I use it"), null);
  assert.equal(matchGuide("tell me about AI"), null);
});

test("partial matches appear only when exact results are scarce", () => {
  // Plenty of exact matches: no related guidance.
  assert.equal(searchDetailed("form validation", 50).partial.length, 0);
  // One-word queries never produce partial matches.
  assert.equal(searchDetailed("zzqxv").partial.length, 0);
  // Fewer than three exact matches: related items are labelled with the word they lack.
  const out = searchDetailed("label placement", 50);
  assert.ok(out.total < 3);
  assert.ok(out.partial.length > 0 && out.partial.length <= 10);
  for (const hit of out.partial) assert.deepEqual(hit.missing, ["placement"]);
});

test("partial matches report the word as typed and never repeat exact results", () => {
  const out = searchDetailed("deleting something safely", 50);
  const exact = new Set(Object.values(out.results).flat().map((h) => h.href));
  for (const hit of out.partial) {
    assert.equal(hit.missing?.length, 1);
    assert.ok(["deleting", "something", "safely"].includes(hit.missing![0]));
    assert.ok(!exact.has(hit.href));
  }
});

test("exact results carry no missing words", () => {
  for (const hit of Object.values(searchDetailed("label placement", 50).results).flat()) assert.equal(hit.missing, undefined);
});

test("vocabulary: phrases, hyphens, abbreviations and question words", () => {
  assert.deepEqual(queryTerms("handing off designs to developers"), ["handoff", "developer"]);
  assert.deepEqual(queryTerms("hand-off"), ["handoff"]);
  assert.deepEqual(queryTerms("auto-save"), ["autosave"]);
  assert.deepEqual(queryTerms("IA"), ["information", "architecture"]);
  assert.deepEqual(queryTerms("where should form labels go"), ["form", "label"]);
  assert.deepEqual(queryTerms("how much space between sections"), ["spacing", "section"]);
  // A hyphenated title is found by the joined spelling, and the other way round.
  assert.ok(hrefsFor("autosave").includes("/patterns/autosave-explicit"));
  assert.ok(hrefsFor("auto-save").includes("/patterns/autosave-explicit"));
  assert.ok(hrefsFor("how much space between sections").includes("/cheat-sheets/spacing#section-spacing"));
});

test("every mapping lands on words the index actually contains", () => {
  for (const target of new Set(Object.values(CANONICAL))) assert.ok(inVocabulary(target), `canonical target "${target}" is not in the index`);
  for (const group of SYNONYM_GROUPS) assert.ok(group.some((w) => inVocabulary(stem(w))), `no word of [${group.join(", ")}] is in the index`);
});
