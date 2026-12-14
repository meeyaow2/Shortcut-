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

  // Search hands off to the live search, so its relevance and Ask UX stay as they are.
  const go = (q) => { const a = document.createElement("a"); a.href = LIVE + "search/" + (q ? "?q=" + encodeURIComponent(q) : ""); a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };
  document.querySelectorAll("form.ask").forEach((f) => f.addEventListener("submit", (e) => { e.preventDefault(); go(f.querySelector("input").value.trim()); }));
  document.querySelectorAll("[data-search]").forEach((b) => b.addEventListener("click", () => { const i = document.querySelector("form.ask input"); if (i) { i.focus(); i.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); } else go(""); }));
  document.addEventListener("keydown", (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); const i = document.querySelector("form.ask input"); i ? i.focus() : go(""); } });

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

  window.__hy = { LIVE, reduce, store, stepper };
}
