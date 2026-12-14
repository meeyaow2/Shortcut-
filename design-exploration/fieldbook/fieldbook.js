{
  const LIVE = "https://meeyaow2.github.io/Shortcut-/";
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Links written as "/path/" point at the live site; preview pages link to each other relatively.
  document.querySelectorAll('a[href^="/"]').forEach((a) => { a.href = LIVE + a.getAttribute("href").slice(1); });

  // Context filter (All / Global / Singapore), remembered per viewer like the live site.
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const ctxButtons = [...document.querySelectorAll(".ctx button")];
  const applyCtx = (v) => {
    ctxButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ctx === v)));
    document.documentElement.dataset.ctx = v;
    document.querySelectorAll("[data-region]").forEach((el) => { el.classList.toggle("dim", v !== "all" && el.dataset.region !== v); });
  };
  ctxButtons.forEach((b) => b.addEventListener("click", () => { applyCtx(b.dataset.ctx); store.set("sc-ctx", b.dataset.ctx); }));
  applyCtx(store.get("sc-ctx") || "all");

  // Search goes to the live Shortcut search, so relevance and Ask UX stay exactly as they are.
  document.querySelectorAll("form.find").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = f.querySelector("input").value.trim();
    const a = document.createElement("a");
    a.href = LIVE + "search/" + (q ? "?q=" + encodeURIComponent(q) : "");
    a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }));

  // Marker highlights sweep in once they are on screen; drawn strokes draw themselves.
  const prep = () => {
    document.querySelectorAll(".draw-on").forEach((p) => {
      if (p.getTotalLength) { const l = Math.ceil(p.getTotalLength()); p.style.setProperty("--len", l); }
      if (!reduce) p.classList.add("pending");
    });
  };
  prep();
  const reveal = (el) => { el.classList.add("on"); el.querySelectorAll?.(".draw-on").forEach((p) => p.classList.remove("pending")); if (el.classList.contains("draw-on")) el.classList.remove("pending"); };
  if ("IntersectionObserver" in window && !reduce) {
    const seen = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { setTimeout(() => reveal(en.target), +(en.target.dataset.delay || 0)); seen.unobserve(en.target); } }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".mk, .reveal").forEach((el) => seen.observe(el));
  } else {
    document.querySelectorAll(".mk, .reveal").forEach(reveal);
  }
  // Nothing waits on scroll for long: anything not yet revealed appears shortly after load.
  setTimeout(() => document.querySelectorAll(".mk:not(.on), .reveal:not(.on)").forEach(reveal), 1600);
  window.__fb = { LIVE, reduce, store, reveal };
}
