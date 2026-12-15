// Takes screenshots of every page at phone and desktop size, and checks for sideways scrolling.
// Run the site first (npm run preview), then: node scripts/screenshots.mjs
import { chromium } from "playwright";
import fs from "node:fs";
const base = process.env.BASE || "http://localhost:4321";
const pages = ["", "marine/", "build/", "our-work/", "about/", "contact/", "privacy/"];
const sizes = [["mobile", 390, 844], ["desktop", 1440, 900]];
fs.mkdirSync("screenshots", { recursive: true });
const b = await chromium.launch();
for (const [label, w, h] of sizes) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: label === "mobile" });
  const p = await ctx.newPage();
  for (const path of pages) {
    await p.goto(`${base}/${path}`, { waitUntil: "networkidle" });
    // scroll to trigger lazy images
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(300);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const small = await p.evaluate(() => [...document.querySelectorAll("a,button,input,select,textarea")].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 47.5 || r.width < 47.5) && getComputedStyle(e).display !== "none" && !e.closest("[inert]") && !e.classList.contains("sr-only"); }).map(e => (e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30) + ` ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`));
    const name = `${label}-${path.replace("/", "") || "home"}`;
    await p.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    console.log(name, "overflowX:", over, small.length ? "small targets: " + small.join(" | ") : "");
  }
  await ctx.close();
}
await b.close();
