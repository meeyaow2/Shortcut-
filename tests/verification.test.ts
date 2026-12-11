import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { contentChecks, contentCheckedOn } from "../src/data/verification.ts";
import { getFreshness } from "../src/lib/freshness.ts";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : [];
  });
}

test("no verification date is typed by hand", () => {
  for (const file of files("src")) {
    if (file.endsWith("verification.ts")) continue;
    const text = readFileSync(file, "utf8");
    assert.doesNotMatch(text, /dateVerified:\s*"\d{4}-/, file);
    assert.doesNotMatch(text, /\bVERIFIED\b/, file);
  }
});

test("every dated citation matches a recorded content check", async () => {
  const dir = "src/data";
  const modules = files(dir).filter((f) => f.endsWith(".ts"));
  let dated = 0;
  const seen = new Set<unknown>();
  const walk = (value: unknown) => {
    if (!value || typeof value !== "object" || seen.has(value)) return;
    seen.add(value);
    const record = value as Record<string, unknown>;
    if (typeof record.dateVerified === "string") {
      const url = (record.url ?? record.sourceUrl ?? record.officialUrl) as string;
      assert.equal(contentCheckedOn(url), record.dateVerified, url);
      dated++;
    }
    for (const child of Object.values(record)) walk(child);
  };
  for (const file of modules) walk(await import(join(process.cwd(), file)));
  assert.ok(dated > 0);
});

test("content checks are complete and dated in the past", () => {
  for (const check of contentChecks) {
    assert.match(check.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(check.scope.length > 20 && check.method.length > 20, check.url);
    assert.ok(!check.url.includes("#"), check.url);
  }
});

test("statuses separate content checks from link checks", () => {
  assert.equal(getFreshness(null, "2026-12-11").label, "Not yet checked");
  assert.equal(getFreshness(null, "2026-12-11", "2026-12-11").state, "link");
  assert.match(getFreshness(null, null, "2026-12-11").label, /^Link checked /);
  assert.equal(getFreshness("2026-08-01", "2026-12-11").label, "Potentially outdated: last checked 1 Aug 2026");
});

test("content-check labels always show the recorded date, never a relative day", () => {
  // Same day, later days, a viewer clock set earlier than the check, and server render.
  for (const today of ["2026-12-11", "2026-12-12", "2027-01-05", "2026-12-01", null]) {
    const { label } = getFreshness("2026-12-11", today, "2026-12-11");
    assert.equal(label, "Checked against source 11 Dec 2026", String(today));
    assert.doesNotMatch(label, /today|yesterday|days ago/);
  }
  assert.equal(getFreshness("2026-12-11", "2026-12-11").state, "today");
  assert.equal(getFreshness("2026-12-11", "2027-01-05").state, "recent");
  assert.equal(getFreshness("2026-12-11", "2027-02-20").state, "dated");
});
