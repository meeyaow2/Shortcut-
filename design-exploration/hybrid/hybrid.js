{
  const LIVE = "https://meeyaow2.github.io/Shortcut-/";
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

  // "/path/" links go to the live site; the three preview pages link to each other.
  document.querySelectorAll('a[href^="/"]').forEach((a) => { a.href = LIVE + a.getAttribute("href").slice(1); });

  // Context filter (All / Global / Singapore), remembered per browser like the live site.
  const ctx = [...document.querySelectorAll("[data-ctx]")];
  const applyCtx = (v) => {
    ctx.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ctx === v)));
    document.querySelectorAll("[data-region]").forEach((el) => el.classList.toggle("dim", v !== "all" && el.dataset.region !== v));
  };
  ctx.forEach((b) => b.addEventListener("click", () => { applyCtx(b.dataset.ctx); store.set("sc-ctx", b.dataset.ctx); }));
  applyCtx(store.get("sc-ctx") || "all");

  // Shared drawing parts: hatching for shadows and the rabbit who skips the rabbit hole.
  document.body.insertAdjacentHTML("afterbegin", `<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
    <pattern id="hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V4.5" stroke="var(--ink)" stroke-width=".9" opacity=".5"/></pattern>
    <symbol id="rabbit" viewBox="-8 -32 100 118" overflow="visible">
      <ellipse cx="34" cy="81" rx="36" ry="4.5" fill="url(#hatch)"/>
      <g fill="var(--paper,var(--canvas))" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 14 C 40 -4, 35 -23, 41 -27 C 47 -31, 56 -12, 59 8"/>
        <path d="M8 80 C 1 64, 6 44, 24 36 C 36 30, 48 30, 56 36 C 64 44, 64 62, 60 72 C 58 78, 54 80, 50 80 Z"/>
        <path d="M9 57 C 1 55, -4 63, 1 68 C 5 72, 11 69, 11 64"/>
        <path d="M14 80 C 12 66, 22 56, 34 60 C 42 63, 44 72, 41 80" fill="none"/>
        <path d="M47 26 C 47 14, 57 8, 67 10 C 77 12, 82 21, 80 28 C 78 34, 70 38, 60 37 C 52 36, 47 32, 47 26 Z"/>
        <path d="M58 13 C 56 -8, 60 -27, 67 -27 C 74 -27, 72 -6, 66 11"/>
        <path d="M62 5 C 61 -8, 63 -20, 66 -21 C 68.5 -20, 68 -8, 65 5" fill="var(--blush)" stroke="none"/>
        <path d="M50 80 C 50 72, 56 70, 60 74 M 22 44 C 28 40, 34 39, 40 40" fill="none" stroke-width="1"/>
        <path d="M78 30 L 91 27 M 78 32.5 L 90 35" fill="none" stroke-width=".9"/>
      </g>
      <circle cx="70" cy="21" r="1.8" fill="var(--ink)"/><circle cx="80.5" cy="27" r="1.5" fill="var(--terra)"/>
    </symbol></defs></svg>`);

  // Search: Ctrl K (or the Search button) opens a compact quick jump. Enter on the last row,
  // or the hero box, hands off to the live search, so its relevance and Ask UX stay as they are.
  const go = (q) => { const a = document.createElement("a"); a.href = LIVE + "search/" + (q ? "?q=" + encodeURIComponent(q) : ""); a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };
  document.querySelectorAll("form.ask").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); go(f.querySelector("input").value.trim()); }));
  const IDX = [
    ["Forms", "cheat sheet", "sheet.html", "labels validation error message mandatory optional input field"],
    ["Spacing", "cheat sheet", "/cheat-sheets/spacing/", "margin padding grid rhythm"],
    ["Accessibility", "cheat sheet", "/cheat-sheets/accessibility/", "wcag a11y contrast focus keyboard"],
    ["Modal vs drawer vs full page", "pattern", "compare.html", "popup dialog overlay side panel sheet"],
    ["Toast vs banner vs inline alert", "pattern", "/patterns/toast-banner-inline/", "notification feedback message snackbar"],
    ["Colour Contrast Checker", "tool", "tool.html", "wcag contrast ratio colour color"],
    ["Typography Scale Generator", "tool", "/tools/type-scale/", "type font size ratio"],
    ["Touch Target Checker", "tool", "/tools/touch-targets/", "tap size button mobile"],
    ["Component State Generator", "tool", "/tools/component-states/", "states hover focus disabled empty"],
    ["Developer Handoff Generator", "tool", "/tools/handoff-generator/", "handoff spec developer"],
    ["Heuristic Evaluator", "tool", "/tools/heuristic-evaluation/", "nielsen review usability"],
    ["Solo Designer Kit", "workspace", "workspace.html", "project checklist stages alone"],
    ["Design Review", "workspace", "/review/", "critique checklist qa"],
    ["Research Methods", "guide", "/practice/methods/", "research interview survey testing"],
    ["User interviews", "guide", "/practice/user-interview/", "research interview"],
    ["Usability testing", "guide", "/practice/usability-test/", "research test"],
    ["Receiving vague requirements", "in practice", "/in-practice/vague-requirements/", "brief stakeholder"],
    ["Presenting design decisions", "in practice", "/in-practice/presenting-decisions/", "stakeholder present"],
    ["Handling conflicting feedback", "in practice", "/in-practice/conflicting-feedback/", "stakeholder feedback"],
    ["Singapore local conventions", "singapore", "/singapore/conventions/", "postal address phone singpass nric"],
    ["Templates", "templates", "/templates/", "template document"],
  ];
  const url = (h) => (h.startsWith("/") ? LIVE + h.slice(1) : h);
  document.body.insertAdjacentHTML("beforeend", `<dialog class="qs" aria-label="Search Shortcut"><div class="qs-in"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12.5 12.5 L 16 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><input type="text" role="combobox" aria-expanded="true" aria-controls="qsList" aria-autocomplete="list" aria-label="Search Shortcut" placeholder="Jump to a page, or describe a problem" autocomplete="off"></div><ul class="qs-list" id="qsList" role="listbox" aria-label="Results"></ul><p class="qs-foot"><span>↑↓ to move · Enter to open · Esc to close</span><span id="qsCount"></span></p></dialog>`);
  const dlg = document.querySelector("dialog.qs"), qi = dlg.querySelector("input"), ql = dlg.querySelector("ul");
  let hits = [], sel = 0, opener = null;
  const render = () => {
    const q = qi.value.trim().toLowerCase();
    hits = (q ? IDX.filter(([t, k, , w]) => (t + " " + k + " " + w).toLowerCase().includes(q)) : IDX.slice(0, 6)).slice(0, 7);
    const rows = hits.map(([t, k], i) => `<li role="option" id="qs${i}" aria-selected="${i === sel}"><b>${t}</b><i>${k}</i></li>`);
    rows.push(`<li role="option" id="qs${hits.length}" class="all" aria-selected="${sel === hits.length}"><b>${q ? `Search everything for “${qi.value.trim().replace(/[<&]/g, "")}”` : "Open full search"}</b><i>live site ↗</i></li>`);
    ql.innerHTML = rows.join("");
    qi.setAttribute("aria-activedescendant", "qs" + sel);
    document.getElementById("qsCount").textContent = q ? `${hits.length} quick result${hits.length === 1 ? "" : "s"}` : "Most visited";
  };
  const choose = (i) => { if (i < hits.length) { const h = url(hits[i][2]); dlg.close(); location.href = h; } else { dlg.close(); go(qi.value.trim()); } };
  const openQs = () => { opener = document.activeElement; qi.value = ""; sel = 0; render(); dlg.showModal(); qi.focus(); };
  qi.addEventListener("input", () => { sel = 0; render(); });
  qi.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, hits.length); render(); ql.querySelector("[aria-selected=true]").scrollIntoView({ block: "nearest" }); }
    if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); ql.querySelector("[aria-selected=true]").scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter") { e.preventDefault(); choose(sel); }
  });
  ql.addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) choose(+li.id.slice(2)); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { if (opener && opener.focus) opener.focus(); });
  document.querySelectorAll("[data-search]").forEach((b) => b.addEventListener("click", openQs));
  document.addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : openQs(); } });

  // Tabs (lessons on the homepage): arrow keys move between tabs.
  document.querySelectorAll("[role=tablist]").forEach((tl) => {
    const tabs = [...tl.querySelectorAll("[role=tab]")];
    const pick = (t, focus) => { tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute("aria-controls")).hidden = !on; }); if (focus) t.focus(); };
    tabs.forEach((t, i) => { t.addEventListener("click", () => pick(t)); t.addEventListener("keydown", (e) => { const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } }); });
    pick(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
  });

  // Line drawings draw themselves once, on load.
  const draws = [...document.querySelectorAll(".draw")];
  draws.forEach((p) => { if (p.getTotalLength) p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1); if (!reduce) p.classList.add("wait"); });
  requestAnimationFrame(() => requestAnimationFrame(() => draws.forEach((p, i) => setTimeout(() => p.classList.remove("wait"), 120 * (+p.dataset.order || i % 4)))));

  // Step-through diagrams: each step adds a layer and explains it.
  const stepper = (root, steps) => {
    const k = root.querySelector(".k"), h = root.querySelector("h4"), p = root.querySelector(".txt p"), n = root.querySelector(".ctl span");
    const [prev, next] = root.querySelectorAll(".ctl button");
    const art = root.querySelector(".art");
    let i = 0;
    const show = () => {
      const s = steps[i];
      k.textContent = s.kicker; h.textContent = s.title; p.textContent = s.text; n.textContent = `${i + 1}/${steps.length}`;
      prev.disabled = i === 0; next.disabled = i === steps.length - 1;
      art.querySelectorAll("[data-step]").forEach((g) => { const at = +g.dataset.step; g.classList.toggle("in", at <= i); g.classList.toggle("now", at === i); });
      art.dataset.i = i;
    };
    prev.addEventListener("click", () => { if (i > 0) { i--; show(); } });
    next.addEventListener("click", () => { if (i < steps.length - 1) { i++; show(); } });
    root.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" && i < steps.length - 1) { i++; show(); } if (e.key === "ArrowLeft" && i > 0) { i--; show(); } });
    show();
    return { go(to) { i = to; show(); } };
  };

  // Reading pages: mark the section being read in the index.
  const idx = [...document.querySelectorAll(".index a[href^='#']")];
  if (idx.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) idx.forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + e.target.id))); }), { rootMargin: "-25% 0px -65% 0px" });
    idx.forEach((a) => { const t = document.querySelector(a.hash); if (t) spy.observe(t); });
  }

  window.__hy = { LIVE, reduce, store, stepper, url };
}
