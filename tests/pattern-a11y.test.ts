import assert from "node:assert/strict";
import { test } from "node:test";
import { patterns } from "@/data/patterns";

const requirementWords = /\b(must|has to|have to|required to)\b/i;

test("every pattern labels each accessibility point with what it rests on", () => {
  for (const p of patterns) {
    assert.ok(p.accessibility.length > 0, p.id);
    for (const a of p.accessibility) {
      assert.ok(["standard", "guidance", "platform", "shortcut"].includes(a.basis), `${p.id}: ${a.text}`);
      assert.ok(a.ref.trim().length > 0, `${p.id}: ${a.text}`);
    }
  }
});

test("only formal standards are worded as requirements", () => {
  for (const p of patterns)
    for (const a of p.accessibility) if (a.basis !== "standard") assert.doesNotMatch(a.text, requirementWords, `${p.id} (${a.basis}): ${a.text}`);
});

test("every criterion a formal point names is in the pattern's sources", () => {
  for (const p of patterns) {
    const cited = p.references.map((r) => r.label).join(" ");
    for (const a of p.accessibility.filter((x) => x.basis === "standard")) {
      const scs = a.ref.match(/\b\d\.\d\.\d+\b/g) ?? [];
      assert.ok(scs.length > 0, `${p.id}: ${a.ref}`);
      for (const sc of scs) assert.ok(cited.includes(`SC ${sc} `), `${p.id}: SC ${sc} is not in its sources`);
    }
  }
});

test("each quick-decision answer that names an option uses that option's name", () => {
  // Answers that are a mix or neither are allowed, but an answer that starts
  // like an option must use the option's own wording.
  for (const p of patterns)
    for (const d of p.decide) {
      const near = p.options.find((o) => d.choose.toLowerCase().startsWith(o.name.toLowerCase().slice(0, 5)));
      if (near) assert.ok(d.choose.toLowerCase().startsWith(near.name.toLowerCase().split(/[\s(]/)[0]), `${p.id}: "${d.choose}" vs "${near.name}"`);
    }
});
