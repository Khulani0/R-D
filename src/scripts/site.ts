// Small site script: mobile menu, scroll reveal, floating pill, process line.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu
const menu = document.getElementById("menu");
const openBtn = document.getElementById("menu-open");
const closeBtn = document.getElementById("menu-close");
function setMenu(open: boolean) {
  if (!menu || !openBtn) return;
  menu.dataset.open = String(open);
  openBtn.setAttribute("aria-expanded", String(open));
  if (open) { menu.removeAttribute("inert"); document.documentElement.style.overflow = "hidden"; closeBtn?.focus(); }
  else { menu.setAttribute("inert", ""); document.documentElement.style.overflow = ""; openBtn.focus(); }
}
openBtn?.addEventListener("click", () => setMenu(true));
closeBtn?.addEventListener("click", () => setMenu(false));
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { document.documentElement.style.overflow = ""; }));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.dataset.open === "true") setMenu(false); });
window.matchMedia("(min-width: 1024px)").addEventListener("change", (m) => { if (m.matches && menu?.dataset.open === "true") setMenu(false); });

// Scroll reveal
const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
if (reduce || !("IntersectionObserver" in window)) reveals.forEach((el) => el.classList.add("in"));
else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  reveals.forEach((el) => { const d = el.dataset.delay; if (d) el.style.setProperty("--d", d + "ms"); io.observe(el); });
}

// Floating pill: shows after the first screen. Hides near the closing call to action,
// the footer, and while a form field is being used, so it never covers them.
const pill = document.getElementById("pill");
if (pill) {
  const blockers = new Set<Element>();
  let typing = false;
  const update = () => {
    const past = window.scrollY > window.innerHeight * 0.55;
    pill.dataset.show = String(past && blockers.size === 0 && !typing);
  };
  const watch = document.querySelectorAll("[data-pill-hide], footer");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => (en.isIntersecting ? blockers.add(en.target) : blockers.delete(en.target)));
      update();
    }, { threshold: 0.15 });
    watch.forEach((el) => io.observe(el));
  }
  document.addEventListener("focusin", (e) => { if ((e.target as HTMLElement).matches("input, textarea, select")) { typing = true; update(); } });
  document.addEventListener("focusout", () => { typing = false; update(); });
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// Process line fills as you scroll
const steps = document.querySelector<HTMLElement>(".steps");
if (steps) {
  const fill = steps.querySelector<HTMLElement>(".fill");
  const items = [...steps.querySelectorAll<HTMLElement>(".step")];
  const tick = () => {
    const vh = window.innerHeight, line = vh * 0.62;
    const r = steps.getBoundingClientRect();
    const h = Math.max(0, Math.min(r.height - 38, line - r.top - 19));
    if (fill) fill.style.height = reduce ? "calc(100% - 2.4rem)" : h + "px";
    items.forEach((s) => s.classList.toggle("on", reduce || s.getBoundingClientRect().top < line));
  };
  window.addEventListener("scroll", tick, { passive: true });
  window.addEventListener("resize", tick);
  tick();
}
