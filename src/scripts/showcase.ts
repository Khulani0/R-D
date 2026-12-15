// Finished-work showcase.
// Large screens with motion allowed: sticky, one job at a time as you scroll.
// Everything else: a swipeable carousel with arrows and dots.
const root = document.getElementById("showcase");
const track = document.getElementById("sc-track");
if (root && track) {
  const slides = [...track.querySelectorAll<HTMLElement>(".sc-slide")];
  const dots = [...document.querySelectorAll<HTMLButtonElement>("#sc-dots button")];
  const n = slides.length;
  const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
  const outer = root.querySelector<HTMLElement>(".sc-outer")!;
  let idx = 0;

  const mark = (i: number) => {
    idx = i;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
    // Fetch the next two jobs' photos ahead of time so swiping never shows a blank frame.
    for (const k of [i + 1, i + 2]) slides[k]?.querySelectorAll("img").forEach((im) => { im.loading = "eager"; });
  };
  const sticky = () => root.classList.contains("sc-sticky");

  const onScrollSticky = () => {
    const r = outer.getBoundingClientRect();
    const range = outer.offsetHeight - window.innerHeight;
    const p = Math.min(0.9999, Math.max(0, -r.top / Math.max(1, range)));
    const i = Math.floor(p * n);
    if (i !== idx) mark(i);
  };
  const onScrollTrack = () => {
    const w = slides[0].offsetWidth + 16;
    const i = Math.max(0, Math.min(n - 1, Math.round(track.scrollLeft / w)));
    if (i !== idx) mark(i);
  };
  const go = (i: number) => {
    i = Math.max(0, Math.min(n - 1, i));
    if (sticky()) {
      const range = outer.offsetHeight - window.innerHeight;
      const top = outer.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + ((i + 0.5) / n) * range, behavior: "smooth" });
    } else {
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
    }
  };

  const apply = () => {
    root.classList.toggle("sc-sticky", mq.matches);
    track.scrollLeft = 0;
    mark(0);
    if (mq.matches) onScrollSticky(); else onScrollTrack();
  };
  mq.addEventListener("change", apply);
  window.addEventListener("scroll", () => { if (sticky()) onScrollSticky(); }, { passive: true });
  track.addEventListener("scroll", () => { if (!sticky()) onScrollTrack(); }, { passive: true });
  dots.forEach((d) => d.addEventListener("click", () => go(Number(d.dataset.i))));
  document.getElementById("sc-prev")?.addEventListener("click", () => go(idx - 1));
  document.getElementById("sc-next")?.addEventListener("click", () => go(idx + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
  });
  apply();
}
