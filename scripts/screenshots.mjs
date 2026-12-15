// Screenshots every page at six widths and checks for sideways scrolling and small tap targets.
// Run: npm run build && npx astro preview --port 4322, then BASE=http://localhost:4322 node scripts/screenshots.mjs
import { chromium } from "playwright";
import fs from "node:fs";
const base = process.env.BASE || "http://localhost:4322";
const pages = ["", "marine/", "build/", "our-work/", "about/", "contact/", "privacy/"];
const widths = (process.env.WIDTHS || "360,390,430,768,1024,1440").split(",").map(Number);
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
fs.mkdirSync("screenshots", { recursive: true });
const b = await chromium.launch();
let problems = 0;
for (const w of widths) {
  const h = w >= 1024 ? 900 : w >= 768 ? 1024 : 800;
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1024 });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push("pageerror: " + e.message));
  p.on("console", (m) => { if (["error", "warning"].includes(m.type())) errs.push(m.type() + ": " + m.text()); });
  for (const path of pages) {
    const name = `${w}-${path.replace("/", "") || "home"}`;
    if (only && !only.includes(path.replace("/", "") || "home")) continue;
    await p.goto(`${base}/${path}`, { waitUntil: "networkidle" });
    await p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 140)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(500);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const small = await p.evaluate(() => [...document.querySelectorAll("a,button,input,select,textarea,summary")].filter((e) => {
      const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
      if (r.width === 0 || r.height === 0 || cs.visibility === "hidden" || e.closest("[inert]") || e.classList.contains("sr-only")) return false;
      if (e.tagName === "A" && cs.display === "inline" ) return false; // inline text links in sentences
      return r.height < 47.5 || r.width < 47.5;
    }).map((e) => ((e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 24)) + ` ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
    await p.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    if (over > 0 || small.length) problems++;
    console.log(name, "overflowX:", over, small.length ? "SMALL: " + small.join(" | ") : "");
  }
  if (errs.length) { console.log("CONSOLE", w, [...new Set(errs)]); problems++; }
  await ctx.close();
}
await b.close();
console.log(problems ? `${problems} item(s) need a look` : "clean");
