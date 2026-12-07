import assert from "node:assert/strict";
import { test } from "node:test";
import { searchDetailed } from "@/lib/search";
import { corrections, editDistance, queryTerms, stem } from "@/lib/text-search";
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
