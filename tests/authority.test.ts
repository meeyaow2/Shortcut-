import assert from "node:assert/strict";
import { test } from "node:test";
import { getSource, sources } from "@/data/sources";
import type { SourceId } from "@/types";
import { authorityLegend, editorialLegend, getAuthority } from "@/lib/authority";

const label = (id: SourceId) => {
  const source = getSource(id);
  return getAuthority(source.sourceType, source.requirementLevel).label;
};

test("platform owners are labelled as platform guidance, not as a design system or a standard", () => {
  assert.equal(label("apple"), "Platform guidance");
  assert.equal(label("material"), "Platform guidance");
});

test("organisations' design systems, standards and frameworks keep distinct types", () => {
  assert.equal(label("govuk"), "Design-system guidance");
  assert.equal(label("sgds"), "Design-system guidance");
  assert.equal(label("wcag"), "Formal standard");
  assert.equal(label("nist"), "Voluntary framework");
  assert.equal(label("grab"), "Company case study");
});

test("the legend separates published sources from Shortcut editorial", () => {
  const sourced = authorityLegend.map((a) => a.label);
  const editorial = editorialLegend.map((a) => a.label);
  assert.deepEqual(editorial, ["Common practice", "Context-dependent", "Emerging"]);
  assert.ok(sourced.includes("Platform guidance") && sourced.includes("Design-system guidance"));
  assert.equal(sourced.filter((l) => editorial.includes(l)).length, 0);
});

test("source badges fit the 5.5rem column beside each citation", () => {
  // The widest that fits is "Google PAIR" (11 characters, 86 of 88 px). The full name stays in the badge's tooltip.
  const tooLong = sources.filter((source) => source.short.length > 11).map((source) => source.short);
  assert.deepEqual(tooLong, []);
});
