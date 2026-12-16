// Lighthouse on every page, mobile and desktop, several runs each, in a clean headless Chrome (no extensions).
// Run against the PRODUCTION build: npm run build && npx astro preview --port 4322, then
//   BASE=http://localhost:4322 RUNS=3 node tests/lighthouse.mjs
// Prints the worst score per category, plus every audit that lost points.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
const base = process.env.BASE || "http://localhost:4322";
const runs = Number(process.env.RUNS || 3);
const pages = (process.env.PAGES || "/,/marine/,/build/,/our-work/,/contact/,/privacy/").split(",");
const modes = (process.env.MODES || "mobile,desktop").split(",");
const chrome = execFileSync("bash", ["-c", 'find ~/.cache/ms-playwright -name chrome -path "*chromium-*" -type f | head -1']).toString().trim();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "lh-"));
const cats = ["performance", "accessibility", "best-practices", "seo"];
let below = 0;
for (const mode of modes) for (const p of pages) {
  const worst = { performance: 100, accessibility: 100, "best-practices": 100, seo: 100 };
  const lost = new Map(); let lcp = "", tbt = "", cls = "";
  for (let i = 0; i < runs; i++) {
    const out = path.join(tmp, "r.json");
    const args = [base + p, `--only-categories=${cats.join(",")}`, "--chrome-flags=--headless=new --no-sandbox", "--output=json", `--output-path=${out}`, "--quiet"];
    if (mode === "desktop") args.push("--preset=desktop");
    execFileSync("npx", ["-y", "lighthouse", ...args], { env: { ...process.env, CHROME_PATH: chrome }, stdio: "ignore" });
    const r = JSON.parse(fs.readFileSync(out, "utf8"));
    for (const c of cats) worst[c] = Math.min(worst[c], Math.round(r.categories[c].score * 100));
    for (const c of cats) for (const ref of r.categories[c].auditRefs) {
      const a = r.audits[ref.id];
      if (a.score !== null && a.score < 1 && ref.weight > 0) lost.set(`${c}: ${a.id} (${a.score})`, a.displayValue || "");
    }
    lcp = r.audits["largest-contentful-paint"].displayValue; tbt = r.audits["total-blocking-time"].displayValue; cls = r.audits["cumulative-layout-shift"].displayValue;
  }
  const line = cats.map((c) => c.slice(0, 4) + ":" + worst[c]).join(" ");
  if (Object.values(worst).some((v) => v < 100)) below++;
  console.log(`${mode.padEnd(8)} ${p.padEnd(12)} ${line}  LCP ${lcp} TBT ${tbt} CLS ${cls}`);
  for (const [k, v] of lost) console.log(`           lost: ${k} ${v}`);
}
console.log(below === 0 ? "ALL 100" : `${below} page/mode combinations below 100`);
