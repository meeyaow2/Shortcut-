import assert from "node:assert/strict";
import { test } from "node:test";
import { clearAll, createBackup, parseBackup, readJSON, restoreBackup, shortcutKeys, writeJSON, type KeyValueStore } from "../src/lib/local.ts";
import { addRecent, addSearch, MAX_RECENT, normaliseHref, toggleSaved } from "../src/lib/personal.ts";

/** An in-memory stand-in for localStorage. */
function memoryStorage(initial: Record<string, string> = {}): KeyValueStore & { dump: () => Record<string, string> } {
  const map = new Map(Object.entries(initial));
  return {
    get length() { return map.size; },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
    dump: () => Object.fromEntries(map),
  };
}

test("readJSON survives missing, corrupted and blocked storage", () => {
  const s = memoryStorage({ "shortcut.bad": "{not json", "shortcut.ok": "[1,2]" });
  const asList = (raw: unknown) => (Array.isArray(raw) ? raw : []);
  assert.deepEqual(readJSON(s, "shortcut.ok", asList, []), [1, 2]);
  assert.deepEqual(readJSON(s, "shortcut.bad", asList, []), []);
  assert.deepEqual(readJSON(s, "shortcut.missing", asList, []), []);
  assert.deepEqual(readJSON(null, "shortcut.ok", asList, []), []);
  assert.equal(writeJSON(null, "shortcut.x", 1), false);
});

test("only Shortcut keys are listed, backed up and cleared", () => {
  const s = memoryStorage({ "shortcut.saved.v1": "[]", "other.app": "1", "shortcut.probe": "1" });
  assert.deepEqual(shortcutKeys(s), ["shortcut.saved.v1"]);
  const backup = createBackup(s, new Date("2026-12-07T00:00:00Z"));
  assert.deepEqual(Object.keys(backup.data), ["shortcut.saved.v1"]);
  clearAll(s);
  assert.deepEqual(s.dump(), { "other.app": "1", "shortcut.probe": "1" });
});

test("backup round trip restores data; replace and merge differ", () => {
  const source = memoryStorage({ "shortcut.reviews.v1": JSON.stringify({ reviews: [{ id: "r1" }] }) });
  const parsed = parseBackup(JSON.stringify(createBackup(source)));
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const target = memoryStorage({ "shortcut.saved.v1": "[]" });
  restoreBackup(target, parsed.backup, "merge");
  assert.deepEqual(shortcutKeys(target), ["shortcut.reviews.v1", "shortcut.saved.v1"]);
  restoreBackup(target, parsed.backup, "replace");
  assert.deepEqual(shortcutKeys(target), ["shortcut.reviews.v1"]);
  assert.deepEqual(JSON.parse(target.getItem("shortcut.reviews.v1")!), { reviews: [{ id: "r1" }] });
});

test("parseBackup rejects invalid, foreign and newer files, and drops foreign keys", () => {
  assert.equal(parseBackup("nope").ok, false);
  assert.equal(parseBackup(JSON.stringify({ app: "other", version: 1, data: {} })).ok, false);
  assert.equal(parseBackup(JSON.stringify({ app: "shortcut", version: 999, data: {} })).ok, false);
  const r = parseBackup(JSON.stringify({ app: "shortcut", version: 1, data: { "shortcut.a": 1, "evil.key": 2 } }));
  assert.ok(r.ok && Object.keys(r.backup.data).join() === "shortcut.a");
});

test("saved pages toggle, recent pages dedupe and cap, searches dedupe", () => {
  const page = { href: "/patterns/modal-drawer-page/#x", title: "Modal" };
  assert.equal(normaliseHref(page.href), "/patterns/modal-drawer-page");
  const saved = toggleSaved([], page);
  assert.equal(saved.length, 1);
  assert.equal(toggleSaved(saved, page).length, 0);
  let recent: ReturnType<typeof addRecent> = [];
  for (let i = 0; i < 20; i++) recent = addRecent(recent, { href: `/p/${i}`, title: `P${i}` });
  recent = addRecent(recent, { href: "/p/5/", title: "P5" });
  assert.equal(recent.length, MAX_RECENT);
  assert.equal(recent[0].href, "/p/5");
  assert.equal(recent.filter((p) => p.href === "/p/5").length, 1);
  assert.deepEqual(addSearch(["Modal"], "  modal "), ["modal"]);
  assert.deepEqual(addSearch(["a"], "   "), ["a"]);
});
