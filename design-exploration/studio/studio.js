{
  const LIVE = "https://meeyaow2.github.io/Shortcut-/";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

  document.querySelectorAll('a[href^="/"]').forEach((a) => { a.href = LIVE + a.getAttribute("href").slice(1); });

  // Context filter
  const ctxButtons = [...document.querySelectorAll(".ctx button")];
  const applyCtx = (v) => {
    ctxButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ctx === v)));
    document.querySelectorAll("[data-region]").forEach((el) => el.classList.toggle("dim", v !== "all" && el.dataset.region !== v));
  };
  ctxButtons.forEach((b) => b.addEventListener("click", () => { applyCtx(b.dataset.ctx); store.set("sc-ctx", b.dataset.ctx); }));
  applyCtx(store.get("sc-ctx") || "all");

  // Search hands off to the live Shortcut search.
  document.querySelectorAll("form.search").forEach((f) => f.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = f.querySelector("input").value.trim();
    const a = document.createElement("a");
    a.href = LIVE + "search/" + (q ? "?q=" + encodeURIComponent(q) : "");
    a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }));

  // Press G for the layout grid: a small discovery for designers, never in the way of typing.
  const ov = document.createElement("div");
  ov.className = "grid-ov"; ov.setAttribute("aria-hidden", "true");
  ov.innerHTML = "<div>" + "<span></span>".repeat(12) + "</div>";
  document.body.appendChild(ov);
  const toggleGrid = () => { ov.classList.toggle("on"); document.querySelectorAll("[data-grid-state]").forEach((el) => el.textContent = ov.classList.contains("on") ? "on" : "off"); };
  document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() !== "g" || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
    toggleGrid();
  });
  document.querySelectorAll("[data-grid-toggle]").forEach((b) => b.addEventListener("click", toggleGrid));

  window.__st = { LIVE, reduce, store };
}
