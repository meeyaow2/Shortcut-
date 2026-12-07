import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { libraryGroups, moreLinks, nav, workspace } from "@/components/layout/nav";
import { agentChapters } from "@/data/agents";
import { askGuides } from "@/data/ask-guides";
import { catalog } from "@/data/catalog";
import { cheatSheets } from "@/data/cheat-sheets";
import { enterpriseTopics } from "@/data/enterprise";
import { explorerTopics } from "@/data/explorer";
import { figmaTools } from "@/data/figma";
import { situations } from "@/data/in-practice";
import { methods } from "@/data/methods";
import { patterns } from "@/data/patterns";
import { practiceGuides } from "@/data/practice";
import { systems } from "@/data/systems";
import { taskHubs } from "@/data/tasks";
import { templates } from "@/data/templates";

// Every dynamic route and the ids it is generated for.
const dynamic: Record<string, Set<string>> = {
  "ai/agents": new Set(agentChapters.map((c) => c.id)),
  "cheat-sheets": new Set(cheatSheets.map((s) => s.slug)),
  enterprise: new Set(enterpriseTopics.map((t) => t.id)),
  explorer: new Set(explorerTopics.filter((t) => t.status === "verified").map((t) => t.id)),
  figma: new Set(figmaTools.map((t) => t.id)),
  "in-practice": new Set(situations.map((s) => s.id)),
  patterns: new Set(patterns.map((p) => p.id)),
  practice: new Set(practiceGuides.map((g) => g.id)),
  "practice/methods": new Set(methods.map((m) => m.id)),
  systems: new Set(systems.filter((s) => s.status === "profiled").map((s) => s.id)),
  tasks: new Set(taskHubs.map((h) => h.slug)),
};
const templateIds = new Set(templates.map((t) => t.id));

/** True when a site-relative href is a page the static export will generate. */
function routeExists(href: string): boolean {
  const [pathAndQuery, hash] = href.split("#");
  const path = pathAndQuery.split("?")[0].replace(/\/+$/, "").replace(/^\//, "");
  if (path === "templates" && hash && !templateIds.has(hash)) return false;
  if (existsSync(new URL(`../src/app/${path ? path + "/" : ""}page.tsx`, import.meta.url))) return true;
  const cut = path.lastIndexOf("/");
  return cut > 0 && (dynamic[path.slice(0, cut)]?.has(path.slice(cut + 1)) ?? false);
}

function check(label: string, hrefs: string[]) {
  const broken = hrefs.filter((h) => h.startsWith("/") && !routeExists(h));
  assert.deepEqual(broken, [], `${label} links to pages that do not exist`);
}

test("the route checker itself rejects missing pages and template anchors", () => {
  assert.equal(routeExists("/patterns/modal-drawer-page"), true);
  assert.equal(routeExists("/no-such-page"), false);
  assert.equal(routeExists("/patterns/no-such-pattern"), false);
  assert.equal(routeExists("/templates#no-such-template"), false);
});

test("navigation menus only link to real pages", () => {
  const groups = [workspace, ...libraryGroups, { label: "More", links: moreLinks }];
  check("nav", [...nav.map((s) => s.href), ...groups.flatMap((g) => g.links.map((l) => l.href))]);
});

test("catalog and task hubs only link to real pages", () => {
  check("catalog", catalog.map((c) => c.href));
  check("task hubs", taskHubs.flatMap((h) => h.steps.flatMap((s) => ("href" in s ? [s.href as string] : []))));
});

test("related links in V2 content resolve", () => {
  check("patterns", patterns.flatMap((p) => p.related?.map((r) => r.href) ?? []));
  check("situations", situations.flatMap((s) => s.related?.map((r) => r.href) ?? []));
  check("enterprise", enterpriseTopics.flatMap((t) => t.related.map((r) => r.href)));
  check("methods", methods.flatMap((m) => [...(m.guide ? [m.guide.href] : []), ...(m.templates?.map((t) => t.href) ?? [])]));
  check("ask guides", askGuides.flatMap((g) => g.links.map((l) => l.href)));
});

test("content ids are unique within each collection", () => {
  for (const [name, list] of Object.entries({ patterns, situations, enterpriseTopics, methods, templates, askGuides })) {
    const ids = (list as { id: string }[]).map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `${name} has duplicate ids`);
  }
});

test("the V2 library sizes the brief asks for", () => {
  assert.ok(patterns.length >= 28, "28 pattern comparisons");
  assert.equal(methods.length, 14, "14 research methods");
  assert.ok(templates.length >= 17, "at least 17 templates");
});
