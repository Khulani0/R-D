// Accessibility scan with axe on every page at phone and desktop size.
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
const base = process.env.BASE || "http://localhost:4322";
const pages = ["/", "/marine/", "/build/", "/our-work/", "/about/", "/contact/", "/privacy/", "/404.html"];
const b = await chromium.launch();
let total = 0;
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  for (const path of pages) {
    await p.goto(base + path, { waitUntil: "networkidle" });
    await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(800);
    const res = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    total += res.violations.length;
    console.log(`${w}px ${path}: ${res.violations.length} violation(s)`);
    for (const v of res.violations) console.log(`   - ${v.id} (${v.impact}): ${v.help}\n     ${v.nodes.slice(0, 3).map((n) => n.target.join(" ") + " :: " + (n.failureSummary || "").split("\n")[1]).join("\n     ")}`);
  }
  await ctx.close();
}
await b.close();
console.log(total ? `${total} violation(s)` : "axe: clean");
process.exit(total ? 1 : 0);
