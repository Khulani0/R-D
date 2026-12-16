// End-to-end checks with real clicks. Run against a preview: npx astro preview --port 4322
// node tests/e2e.mjs
import { chromium } from "playwright";
const base = process.env.BASE || "http://localhost:4322";
const pages = ["/", "/marine/", "/build/", "/our-work/", "/contact/", "/privacy/"];
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log("  ok   ", m); } else { fail++; console.log("  FAIL ", m); } };
const b = await chromium.launch();
const consoleIssues = [];
const mk = async (w, h, touch) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch });
  const p = await ctx.newPage();
  p.on("console", (m) => { if (["error", "warning"].includes(m.type())) consoleIssues.push(`${w}px ${p.url()} ${m.type()}: ${m.text()}`); });
  p.on("pageerror", (e) => consoleIssues.push(`${w}px ${p.url()} pageerror: ${e.message}`));
  p.on("requestfailed", (r) => { const e = r.failure()?.errorText || ""; if (e.includes("ERR_ABORTED") || r.url().includes("wa.me")) return; consoleIssues.push(`${w}px requestfailed: ${r.url()} ${e}`); });
  p.on("response", (r) => { if (r.status() >= 400) consoleIssues.push(`${w}px HTTP ${r.status()}: ${r.url()}`); });
  return p;
};
const go = async (p, path) => { await p.goto(base + path, { waitUntil: "networkidle" }); await p.waitForTimeout(300); };
const slowScroll = (p) => p.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 350) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });

// ---------- PHONE ----------
console.log("\n== Phone (390x844) ==");
let p = await mk(390, 844, true);
await go(p, "/");
console.log("Mobile menu");
ok(await p.locator("#menu").getAttribute("data-open") === "false", "menu starts closed");
ok(await p.locator("#menu").evaluate((e) => e.hasAttribute("inert")), "closed menu is inert");
await p.tap("#menu-open"); await p.waitForTimeout(450);
ok(await p.locator("#menu").getAttribute("data-open") === "true", "menu opens");
ok(await p.locator("#menu-open").getAttribute("aria-expanded") === "true", "aria-expanded true");
ok(await p.locator("#menu a.menu-link").count() === 4, "menu has 4 links (no About page)");
await p.tap("#menu-close"); await p.waitForTimeout(450);
ok(await p.locator("#menu").getAttribute("data-open") === "false", "menu closes with close button");
await p.tap("#menu-open"); await p.waitForTimeout(400); await p.keyboard.press("Escape"); await p.waitForTimeout(400);
ok(await p.locator("#menu").getAttribute("data-open") === "false", "Escape closes menu");
await p.tap("#menu-open"); await p.waitForTimeout(400);
await Promise.all([p.waitForURL("**/marine/"), p.tap('#menu a[href="/marine/"]')]);
ok(p.url().endsWith("/marine/"), "menu link navigates to Marine");
ok(await p.evaluate(() => document.documentElement.style.overflow !== "hidden"), "page can scroll after menu navigation");

console.log("Floating pill");
await go(p, "/");
ok(await p.locator("#pill").getAttribute("data-show") === "false", "pill hidden on first screen");
await p.evaluate(() => window.scrollTo(0, 1200)); await p.waitForTimeout(600);
ok(await p.locator("#pill").getAttribute("data-show") === "true", "pill shows after scrolling");
const tel = await p.locator("#pill a").first().getAttribute("href"), wa = await p.locator("#pill a").nth(1).getAttribute("href");
ok(tel === "tel:+27680844926", "pill Call link is the right number");
ok(wa.startsWith("https://wa.me/27680844926"), "pill WhatsApp link is the right number");
const box = await p.locator("#pill .btn").first().boundingBox();
ok(box.height >= 48, `pill Call button tall enough (${Math.round(box.height)}px)`);
const wbox = await p.locator("#pill .wa").boundingBox();
ok(wbox.width >= 48 && wbox.height >= 48, `pill WhatsApp button is a round 48px button (${Math.round(wbox.width)}x${Math.round(wbox.height)})`);
ok((await p.locator("#pill .wa").getAttribute("aria-label")) === "WhatsApp us", "pill WhatsApp button has a label");
ok((await p.locator("#pill .btn").count()) === 1, "pill has exactly one text button");
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(700);
ok(await p.locator("#pill").getAttribute("data-show") === "false", "pill hides at the closing panel and footer");
const lastLink = await p.locator("footer a").last().boundingBox(); 
ok(lastLink.y + lastLink.height <= 844, "footer content not covered (pill hidden)");

console.log("FAQ accordion");
await p.locator(".faq").scrollIntoViewIfNeeded();
const sums = p.locator(".faq summary");
await sums.nth(0).tap(); await p.waitForTimeout(300);
ok(await p.locator(".faq details").nth(0).evaluate((e) => e.open), "FAQ item opens");
await sums.nth(1).tap(); await p.waitForTimeout(300);
ok(await p.locator(".faq details").nth(1).evaluate((e) => e.open) && !(await p.locator(".faq details").nth(0).evaluate((e) => e.open)), "opening another closes the first");
await sums.nth(1).tap(); await p.waitForTimeout(200);
ok(!(await p.locator(".faq details").nth(1).evaluate((e) => e.open)), "FAQ item closes");
ok((await sums.count()) === 5, "5 FAQ items");

console.log("Showcase carousel (phone)");
await p.locator("#showcase").scrollIntoViewIfNeeded();
ok(!(await p.locator("#showcase").evaluate((e) => e.classList.contains("sc-sticky"))), "phone uses carousel, not sticky mode");
await p.locator("#sc-dots button").nth(1).tap(); await p.waitForTimeout(900);
ok(await p.locator("#sc-dots button").nth(1).getAttribute("aria-current") === "true", "dot jumps to job 2");
await p.evaluate(() => { document.getElementById("sc-track").scrollTo({ left: 0 }); }); await p.waitForTimeout(500);
ok(await p.locator("#sc-dots button").nth(0).getAttribute("aria-current") === "true", "swiping back returns to job 1");
const dotBox = await p.locator("#sc-dots button").first().boundingBox();
ok(dotBox.width >= 47 && dotBox.height >= 47, `dots are 48px tap targets (${Math.round(dotBox.width)}x${Math.round(dotBox.height)})`);

console.log("Selected Work: no filters, lightbox (touch)");
await go(p, "/our-work/");
ok((await p.locator("#grid li").count()) === 6, "6 photos shown");
ok((await p.locator("[data-filter]").count()) === 0, "no filter chips");
await p.locator("#grid li .open").first().tap(); await p.waitForSelector("#lb.flex");
ok((await p.textContent("#lb-n")).trim() === "1 of 6", "lightbox opens on first photo");
ok((await p.locator("#lb-img").getAttribute("alt")).length > 10, "lightbox photo has alt text");
const swipe = (dx) => p.evaluate((dx) => { const lb = document.getElementById("lb"); const mk = (t, x) => new TouchEvent(t, { bubbles: true, changedTouches: [new Touch({ identifier: 1, target: lb, clientX: x, clientY: 400 })] }); lb.dispatchEvent(mk("touchstart", 200)); lb.dispatchEvent(mk("touchend", 200 + dx)); }, dx);
await swipe(-140); ok((await p.textContent("#lb-n")).trim() === "2 of 6", "swipe left goes to next");
await swipe(140); ok((await p.textContent("#lb-n")).trim() === "1 of 6", "swipe right goes back");
await swipe(-10); ok((await p.textContent("#lb-n")).trim() === "1 of 6", "tiny movement is ignored");
await p.tap("#lb-close"); ok(await p.locator("#lb").isHidden(), "close button closes lightbox");
ok(await p.evaluate(() => document.documentElement.style.overflow === ""), "page scroll restored after closing");

console.log("Contact form");
await go(p, "/contact/");
await p.tap('#enq button[type=submit]');
ok(await p.locator("#name-err").isVisible() , "empty name shows an error");
ok(await p.locator("#name").getAttribute("aria-invalid") === "true", "name marked invalid");
await p.fill("#name", "Test Person"); await p.tap('#enq button[type=submit]');
ok(!(await p.locator("#name-err").isVisible()) && await p.locator("#msg-err").isVisible(), "name error clears, message error shows");
await p.fill("#msg", "Need two batteries and an inverter fitted."); await p.fill("#phone", "082 000 0000");
await p.selectOption("#type", { label: "Marine electrical work" });
await p.locator("#name").focus(); await p.waitForTimeout(500);
ok(await p.locator("#pill").getAttribute("data-show") === "false", "pill hides while typing in a form field");
ok((await p.textContent("#enquiry")).includes("How we use your details"), "POPIA notice is on the form");
await p.context().route("**/wa.me/**", (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>wa</title>" }));
const reqP = p.waitForRequest((r) => r.url().includes("wa.me"), { timeout: 8000 }).catch(() => null);
await p.tap('#enq button[type=submit]');
const req = await reqP;
ok(!!req, "form hands off to WhatsApp");
if (req) { const u = new URL(req.url()); const t = u.searchParams.get("text"); ok(u.pathname === "/27680844926", "hand-off goes to the right number"); ok(t.includes("Test Person") && t.includes("batteries") && t.includes("082 000 0000") && t.includes("Marine electrical work"), "message has name, need, details and phone"); }
await go(p, "/privacy/");
ok((await p.textContent("main")).includes("Information Regulator"), "Privacy page has POPIA content");
ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "no sideways scroll on Privacy");
await p.context().close();

// ---------- DESKTOP ----------
console.log("\n== Desktop (1440x900) ==");
p = await mk(1440, 900, false);
await go(p, "/");
ok(await p.locator("header nav a").count() >= 4, "desktop nav visible");
ok(await p.locator("#menu-open").isHidden(), "hamburger hidden on desktop");
ok((await p.locator("header a.btn-outline").first().textContent()).includes("Get a quote"), "header has quote button");
console.log("Showcase (sticky)");
ok(await p.locator("#showcase").evaluate((e) => e.classList.contains("sc-sticky")), "desktop uses sticky showcase");
const top = await p.evaluate(() => document.querySelector(".sc-outer").getBoundingClientRect().top + scrollY);
const seen = [];
for (const f of [0.05, 0.3, 0.5, 0.7, 0.95]) {
  const range = await p.evaluate(() => document.querySelector(".sc-outer").offsetHeight - innerHeight);
  await p.evaluate((y) => window.scrollTo(0, y), top + range * f); await p.waitForTimeout(500);
  seen.push(await p.evaluate(() => [...document.querySelectorAll("#sc-dots button")].findIndex((d) => d.getAttribute("aria-current") === "true")));
}
ok((seen[0] === 0 && seen[seen.length - 1] === 3 && seen.every((v, i) => i === 0 || v >= seen[i - 1])), `scrolling steps through the jobs in order (${seen.join(",")})`);
await p.locator("#sc-dots button").nth(1).click(); await p.waitForTimeout(1500);
ok(await p.locator("#sc-dots button").nth(1).getAttribute("aria-current") === "true", "clicking a dot scrolls to that job");
console.log("Selected Work: lightbox keyboard");
await go(p, "/our-work/");
await p.locator("#grid li .open").nth(2).click(); await p.waitForSelector("#lb.flex");
ok((await p.textContent("#lb-n")).trim() === "3 of 6", "opens on the clicked photo");
await p.keyboard.press("ArrowRight"); ok((await p.textContent("#lb-n")).trim() === "4 of 6", "ArrowRight goes next");
await p.keyboard.press("ArrowLeft"); await p.keyboard.press("ArrowLeft"); ok((await p.textContent("#lb-n")).trim() === "2 of 6", "ArrowLeft goes back");
await p.keyboard.press("Escape"); ok(await p.locator("#lb").isHidden(), "Escape closes");
ok(await p.evaluate(() => document.activeElement.classList.contains("open")), "focus returns to the photo you opened");
console.log("Keyboard focus is visible");
await go(p, "/");
await p.keyboard.press("Tab"); await p.keyboard.press("Tab");
const outline = await p.evaluate(() => { const e = document.activeElement; const s = getComputedStyle(e); return { tag: e.tagName, w: s.outlineWidth, st: s.outlineStyle }; });
ok(outline.st !== "none" && parseFloat(outline.w) >= 2, `focused ${outline.tag} shows an outline (${outline.w} ${outline.st})`);
await p.context().close();

// ---------- ALL PAGES, MANY WIDTHS ----------
console.log("\n== Every page: links, images, layout shift, sideways scroll ==");
const internal = new Set();
for (const w of [360, 390, 430, 768, 1024, 1440]) {
  p = await mk(w, w >= 1024 ? 900 : 800, w < 1024);
  for (const path of pages) {
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true }); });
    await go(p, path); await slowScroll(p); await p.evaluate(async () => { const t = document.getElementById("sc-track"); if (t && !document.getElementById("showcase").classList.contains("sc-sticky")) { for (let x = 0; x <= t.scrollWidth; x += t.clientWidth * 0.8) { t.scrollTo({ left: x }); await new Promise((r) => setTimeout(r, 250)); } t.scrollTo({ left: 0 }); } }); await p.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(300);
    const r = await p.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth,
      imgs: [...document.images].map((i) => ({ src: i.currentSrc.split("/").pop(), ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute("alt"), w: i.getAttribute("width"), h: i.getAttribute("height") })),
      cls: window.__cls, h1: document.querySelectorAll("h1").length,
      levels: [...document.querySelectorAll("h1,h2,h3")].map((h) => +h.tagName[1]),
      links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    }));
    r.links.filter((l) => l.startsWith("/")).forEach((l) => internal.add(l.split("#")[0] || "/"));
    const bad = [];
    if (r.over > 0) bad.push(`sideways scroll ${r.over}px`);
    r.imgs.forEach((i) => { if (!i.ok) bad.push("image not loaded " + i.src); if (i.alt === null) bad.push("no alt " + i.src); if (!i.w || !i.h) bad.push("no size " + i.src); });
    if (r.cls > 0.02) bad.push("layout shift " + r.cls.toFixed(3));
    if (r.h1 !== 1) bad.push("h1 count " + r.h1);
    for (let i = 1; i < r.levels.length; i++) if (r.levels[i] - r.levels[i - 1] > 1) bad.push(`heading jump h${r.levels[i - 1]} to h${r.levels[i]}`);
    ok(bad.length === 0, `${w}px ${path} ${bad.join("; ")} (cls ${r.cls.toFixed(3)}, ${r.imgs.length} images)`);
  }
  await p.context().close();
}
console.log("\n== Internal links all resolve ==");
const ctx = await b.newContext(); const rq = ctx.request;
for (const l of [...internal].sort()) { const r = await rq.get(base + l); ok(r.status() === 200, `${l} -> ${r.status()}`); }
for (const f of ["/sitemap-index.xml", "/robots.txt", "/share-v2.jpg", "/favicon.svg"]) { const r = await rq.get(base + f); ok(r.status() === 200, `${f} -> ${r.status()}`); }
const nf = await rq.get(base + "/nope/"); ok(nf.status() === 404, "unknown URL gives a 404 page");

console.log("\n== Hidden trust sections stay hidden ==");
const html = await (await rq.get(base + "/")).text();
for (const t of ["What customers say", "Guarantee", "years in business", "In business"]) ok(!html.includes(t), `home page does not contain "${t}"`);
const all = (await Promise.all(pages.map(async (u) => (await rq.get(base + u)).text()))).join("\n");
ok(!all.includes("—") && !all.includes("–"), "no em or en dashes anywhere in the pages");

console.log("\n== Business, not personal ==");
const mailRe = /ntalimanjarich@gmail\.com/g;
for (const u of [...pages, "/404.html", "/sitemap-0.xml", "/robots.txt"]) {
  const h = await (await rq.get(base + u)).text();
  const stripped = h.replace(mailRe, "");
  ok(!/Richard|Willard|Ntalimanja|\bowner\b/i.test(stripped), `${u} has no personal name or "owner" (the email address is the only exception)`);
}
for (const u of pages) {
  const h = await (await rq.get(base + u)).text();
  ok(!/href="\/about\/?"/.test(h), `${u} has no link to the removed About page`);
  ok(!/Selfie|selfie/.test(h), `${u} has no selfie`);
}
const ab = await rq.get(base + "/about/"); const abt = await ab.text();
ok(ab.status() === 200 && abt.includes('url=/contact/'), "old /about/ address redirects to Contact");
const sm = await (await rq.get(base + "/sitemap-0.xml")).text();
ok(!sm.includes("/about") && !sm.includes("photo-check"), "sitemap has no About or photo-check");
const rb = await (await rq.get(base + "/robots.txt")).text();
ok(!rb.includes("photo-check"), "robots.txt does not mention photo-check");
ok((await rq.get(base + "/photo-check/")).status() === 404, "photo-check does not exist in the built site (development only)");

ok(!all.includes("/photo-check"), "no page links to photo-check");
const hom = await (await rq.get(base + "/")).text();
ok(/Call us/.test(hom) && /WhatsApp us/.test(hom), "buttons say Call us and WhatsApp us");
ok(!/atmo-/.test(((await (await rq.get(base + "/our-work/")).text()).match(/<ul id="grid"[\s\S]*?<\/ul>/) || [""])[0]), "atmosphere images are not in the work grid");
console.log("\n== Design rules ==");
for (const [vw, vh] of [[390, 844], [1440, 900]]) {
  const pg = await (await b.newContext({ viewport: { width: vw, height: vh } })).newPage();
  for (const u of pages) {
    await pg.goto(base + u); await pg.waitForTimeout(300);
    const n = await pg.evaluate(() => [...document.querySelectorAll(".btn")].filter((e) => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.top < innerHeight && r.bottom > 0 && cs.visibility !== "hidden"; }).length);
    ok(n <= 2, `${vw}px ${u} shows at most two buttons in the first view (${n})`);
  }
  const f = await pg.goto(base + "/").then(() => pg.evaluate(() => ({
    h1: getComputedStyle(document.querySelector("h1")).fontFamily, body: getComputedStyle(document.body).fontFamily,
    bodyPx: parseFloat(getComputedStyle(document.querySelector("main p")).fontSize),
    kick: document.querySelectorAll(".kicker").length,
    heroBtns: [...document.querySelectorAll("main section:first-child a")].map((a) => a.textContent.trim()),
  })));
  ok(/Montserrat/.test(f.h1) && /Inter/.test(f.body), `${vw}px fonts are Montserrat and Inter`);
  ok(f.bodyPx >= 17, `${vw}px body text is ${f.bodyPx}px`);
  ok(f.kick === 0, "no small uppercase eyebrow labels");
  ok(f.heroBtns.some((t) => /^Get a quote/.test(t)) && f.heroBtns.some((t) => /WhatsApp us/.test(t)) && f.heroBtns.length === 2, `hero has one primary and one WhatsApp text link (${f.heroBtns.join(" | ")})`);
  await pg.context().close();
}
const css = (await Promise.all([...new Set((await (await rq.get(base + "/")).text()).match(/\/_astro\/[^"']+\.css/g) || [])].map(async (u) => (await rq.get(base + u)).text()))).join("\n").toLowerCase();
for (const bad of ["f26a21", "ff7d3a", "d9b865", "b43f0c"]) ok(!css.includes(bad) && !all.toLowerCase().includes(bad), `no old orange or gold colour (${bad})`);


console.log("\n== Photos match their labels ==");
{
  const ctxP = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await ctxP.newPage();
  const electrical = ["marine-electrical", "solar-battery"];
  const cats = async (sel) => q.evaluate((s) => [...document.querySelectorAll(s + " img[data-category]")].map((i) => i.dataset.category), sel);
  await go(q, "/");
  const mt = await cats('[data-tile="marine"]');
  ok(mt.length >= 1 && mt.every((c) => electrical.includes(c)), `home Marine electrical tile uses electrical photos (${mt.join(",")})`);
  for (const t of ["build"]) {
    const c = await cats(`[data-tile="${t}"]`);
    ok(c.every((x) => !electrical.includes(x)), `home ${t} tile has no electrical photo (${c.join(",") || "no photo"})`);
  }
  await go(q, "/marine/");
  const hero = await q.evaluate(() => [...document.querySelectorAll("main section:first-of-type img[data-category], main > section:first-child img[data-category]")].map((i) => i.dataset.category));
  ok(hero.length >= 1 && hero.every((c) => electrical.includes(c)), `Marine page hero uses an electrical photo (${hero.join(",")})`);
  const marineAll = await cats("body");
  ok(marineAll.every((c) => electrical.includes(c)), `every photo on the Marine page is electrical (${marineAll.join(",")})`);
  const wide = await q.evaluate(() => [...document.querySelectorAll("main img[data-photo]")].filter((i) => !i.closest("main > section:first-child")).map((i) => [i.dataset.photo, Math.round(i.getBoundingClientRect().width), i.naturalWidth]));
  ok(wide.length >= 1 && wide.every(([, w]) => w <= 560), `Marine photos below the hero are 560px wide or less (${wide.map((x) => x[0] + " " + x[1] + "px").join(", ")})`);
  await go(q, "/build/");
  const bc = await cats("body");
  ok(bc.length > 0 && bc.every((c) => !electrical.includes(c)), `no electrical photo on the Build page (${bc.join(",")})`);
  // no photo twice on one page
  for (const path of ["/", "/marine/", "/build/", "/our-work/"]) {
    await go(q, path);
    const ids = await q.evaluate(() => [...document.querySelectorAll("img[data-photo]")].map((i) => i.dataset.photo));
    const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
    ok(dup.length === 0, `${path} shows no photo twice${dup.length ? " (" + [...new Set(dup)].join(",") + ")" : ""}`);
  }
  await go(q, "/");
  const pill = await q.evaluate(() => { const e = document.querySelector("#pill .pill-inner"); const cs = getComputedStyle(e); return { bg: cs.backgroundColor, border: cs.borderTopWidth, shadow: cs.boxShadow }; });
  ok(pill.border === "0px" && pill.shadow === "none" && pill.bg === "rgba(0, 0, 0, 0)", "floating bar has no capsule, border or shadow");
  await ctxP.close();
}

console.log("\n== Atmosphere images ==");
{
  const ctxA = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await ctxA.newPage();
  for (const path of ["/", "/marine/", "/build/", "/our-work/", "/contact/"]) {
    await go(q, path);
    const r = await q.evaluate(() => [...document.querySelectorAll('img[src*="/atmo-"]')].map((i) => ({ alt: i.getAttribute("alt"), inWork: !!i.closest("#showcase, #grid, [data-tile]"), cap: !!i.closest("figure") })));
    ok(r.every((x) => x.alt === "" && !x.inWork && !x.cap), `${path} atmosphere images (${r.length}) have empty alt, and are not in the showcase, tiles, Selected Work grid or a caption`);
  }
  await go(q, "/our-work/");
  ok((await q.locator('#grid img[src*="/atmo-"]').count()) === 0, "Selected Work grid has no atmosphere image");
  const pre = await (await fetch(base + "/")).text();
  ok((pre.match(/rel="preload" as="image"/g) || []).length === 1, "only one image is preloaded on Home");
  for (const f of ["/images/atmo-hero-2400.webp", "/images/atmo-closing-2400.webp"]) {
    const r = await fetch(base + f); ok(r.status === 200, `${f} is served`);
  }
  ok((await fetch(base + "/atmosphere-source/atmo-hero.jpg")).status === 404, "original atmosphere files are not published");
  await ctxA.close();
}

console.log("\n== Blank slots, services, ticker, floating bar on desktop ==");
{
  const slow = async (q) => { await q.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 100)); } window.scrollTo(0, 0); }); await q.waitForTimeout(600); };
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 1000 });
    const q = await cx.newPage();
    for (const path of ["/", "/marine/", "/build/", "/our-work/", "/contact/", "/privacy/"]) {
      await go(q, path); await slow(q);
      await q.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 8000 }).catch(() => {});
      const bad = await q.evaluate(() => [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.currentSrc || i.src));
      ok(bad.length === 0, `${w}px ${path} every image loaded with a real size${bad.length ? " (broken: " + bad.join(", ") + ")" : ""}`);
      const empty = await q.evaluate(() => [...document.querySelectorAll("[data-tile], figure")].filter((t) => t.querySelector("img") === null && t.matches("[data-tile]")).length);
      ok(empty === 0, `${w}px ${path} no photo tile is empty`);
      const sized = await q.evaluate(() => [...document.querySelectorAll("[data-tile] img, main figure img")].filter((i) => i.getBoundingClientRect().width < 40 || i.getBoundingClientRect().height < 40).length);
      ok(sized === 0, `${w}px ${path} no photo is collapsed to a sliver`);
    }
    if (w === 1440) {
      await go(q, "/");
      ok(await q.locator("#pill").evaluate((e) => getComputedStyle(e).display === "none"), "floating bar is hidden at 1440px");
      await q.evaluate(() => window.scrollTo(0, 2500)); await q.waitForTimeout(500);
      ok(await q.locator("#pill").evaluate((e) => getComputedStyle(e).display === "none"), "floating bar stays hidden after scrolling at 1440px");
    }
    if (w === 390) {
      await go(q, "/"); await q.evaluate(() => window.scrollTo(0, 2500)); await q.waitForTimeout(700);
      ok(await q.locator("#pill").evaluate((e) => getComputedStyle(e).display !== "none"), "floating bar still exists on phones");
    }
    await cx.close();
  }
  // services on Home: all eight, with icons and links
  const cx2 = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const q2 = await cx2.newPage();
  await go(q2, "/");
  const eight = ["Marine Electrical Installation", "Boat Wiring and Rewiring", "Navigation and Anchor Lights", "Battery Systems and Inverters", "Solar Power Systems", "Marine Equipment Installation", "Wood Work and Deck Repairs", "Custom Cabinetry and Joinery"];
  const svc = await q2.evaluate(() => [...document.querySelectorAll("#marine-electrical li, #build-services li")].map((li) => ({ t: (li.querySelector("h3") || li.querySelector("p"))?.textContent.trim(), icon: !!li.querySelector("svg") })));
  ok(eight.every((t) => svc.some((x) => x.t === t && x.icon)), `Home "Everything we do" lists all 8 services, each with an icon (${svc.length} rows)`);
  ok((await q2.locator("#marine-electrical a[href='/marine/']").count()) >= 1 && (await q2.locator("#build-services a[href='/build/']").count()) >= 1, "each group links to its page");
  const marineText = await (await fetch(base + "/marine/")).text();
  ok(eight.slice(0, 6).every((t) => marineText.includes(t)), "Marine page lists all six marine services");
  const buildText = await (await fetch(base + "/build/")).text();
  ok(["Wood Work and Deck Repairs", "Custom Cabinetry and Joinery", "Built-in Storage", "Murphy Beds", "Staircases", "Tiling", "Timber Roof Frames"].every((t) => buildText.includes(t)), "Build page lists all build services including Deck Repairs");
  // ticker
  const tk = await q2.evaluate(() => { const t = document.querySelector(".ticker"); const tr = t.querySelector(".ticker-track"); const real = t.querySelectorAll(".ticker-list:not(.ticker-copy) li").length; const copies = [...t.querySelectorAll(".ticker-copy")]; return { anim: getComputedStyle(tr).animationName, dur: parseFloat(getComputedStyle(tr).animationDuration), real, hidden: copies.every((c) => c.getAttribute("aria-hidden") === "true" && c.hasAttribute("inert")), h: t.getBoundingClientRect().height, sw: document.documentElement.scrollWidth - innerWidth }; });
  ok(tk.anim === "ticker" && tk.dur >= 60 && tk.dur <= 80, `ticker loops in about 70 seconds (${tk.dur}s)`);
  ok(tk.real === 8, "ticker lists all 8 services once for screen readers");
  ok(tk.hidden, "ticker copies are hidden from screen readers and inert");
  ok(tk.sw <= 0, "ticker causes no horizontal page scroll at 1440px");
  const h0 = tk.h; await q2.waitForTimeout(1500);
  ok(Math.abs((await q2.locator(".ticker").boundingBox()).height - h0) < 0.5, "ticker height does not change while it runs");
  await q2.locator(".ticker").hover(); await q2.waitForTimeout(300);
  ok(await q2.locator(".ticker-track").evaluate((e) => getComputedStyle(e).animationPlayState === "paused"), "ticker pauses on hover");
  await q2.mouse.move(5, 5); await q2.waitForTimeout(200);
  ok(await q2.locator(".ticker-track").evaluate((e) => getComputedStyle(e).animationPlayState === "running"), "ticker runs again when the mouse leaves");
  await q2.locator(".ticker .ticker-list:not(.ticker-copy) a").first().focus(); await q2.waitForTimeout(200);
  ok(await q2.locator(".ticker-track").evaluate((e) => getComputedStyle(e).animationPlayState === "paused"), "ticker pauses on keyboard focus");
  await cx2.close();
  for (const w of [360, 390, 768, 1440]) {
    const cx3 = await b.newContext({ viewport: { width: w, height: 800 } }); const q3 = await cx3.newPage(); await go(q3, "/");
    const sw = await q3.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(sw <= 0, `${w}px Home has no horizontal scroll with the ticker`); await cx3.close();
  }
  const cx4 = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" }); const q4 = await cx4.newPage(); await go(q4, "/");
  const rm = await q4.evaluate(() => { const tr = document.querySelector(".ticker-track"); const ul = document.querySelector(".ticker-list:not(.ticker-copy)"); return { anim: getComputedStyle(tr).animationName, copies: [...document.querySelectorAll(".ticker-copy")].every((c) => getComputedStyle(c).display === "none"), wrap: getComputedStyle(ul).flexWrap, h: ul.getBoundingClientRect().height, sw: document.documentElement.scrollWidth - innerWidth }; });
  ok(rm.anim === "none" && rm.copies && rm.wrap === "wrap" && rm.h > 60 && rm.sw <= 0, `ticker is a static wrapped list with reduced motion (${Math.round(rm.h)}px tall)`);
  await cx4.close();
}

console.log("\n== Marine electrical leads (Home) ==");
{
  const cx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await cx.newPage();
  await go(q, "/");
  ok(/^Marine electrical/i.test(await q.textContent("h1")), "Home headline leads with marine electrical");
  ok(/^Marine Electrical/.test(await q.title()), `Home page title leads with marine electrical (${await q.title()})`);
  ok(/^Marine electrical/i.test(await q.getAttribute('meta[name="description"]', "content")), "Home meta description leads with marine electrical");
  const heroText = await q.evaluate(() => document.querySelector("main section").textContent);
  ok(/woodwork and building on land/i.test(heroText), "hero has one short line about woodwork and building on land");
  ok((await q.locator("main section").first().locator("img[data-photo]").count()) === 0, "the staircase (or any work photo) is not in the Home hero");
  const order = await q.evaluate(() => ["#marine-electrical", "#build-services", "#showcase", ".steps", ".faq", "#final-cta"].map((s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY : -1; }));
  ok(order.every((y, i) => y > 0 && (i === 0 || y > order[i - 1])), `Home order: Marine electrical, Build, Recent work, How it works, Questions, closing (${order.map(Math.round).join(", ")})`);
  const tickerY = await q.evaluate(() => document.querySelector(".ticker").getBoundingClientRect().top + scrollY);
  ok(tickerY < order[0], "the ticker sits above the Marine electrical section");
  const sizes = await q.evaluate(() => ({ m: document.querySelector("#marine-electrical").offsetHeight, b: document.querySelector("#build-services").offsetHeight }));
  ok(sizes.b < sizes.m * 0.75, `Build section is clearly smaller than Marine (${sizes.b}px vs ${sizes.m}px)`);
  ok((await q.locator("#marine-electrical li").count()) === 6, "Marine section shows all six marine services");
  const firstShow = await q.evaluate(() => document.querySelector("#showcase .sc-slide img[data-category]").dataset.category);
  ok(["marine-electrical", "solar-battery"].includes(firstShow), `Recent work starts with an electrical photo (${firstShow})`);
  ok((await q.locator("header nav a").allTextContents()).map((t) => t.trim()).slice(0, 4).join("|") === "Marine|Build|Selected Work|Contact", "menu order is Marine, Build, Selected Work, Contact");
  const pre = await q.evaluate(() => [...document.querySelectorAll('link[rel="preload"][as="image"]')].map((l) => ({ p: l.getAttribute("fetchpriority"), s: !!l.getAttribute("imagesrcset") })));
  ok(pre.length === 1 && pre[0].p === "high" && pre[0].s, "only the hero image is preloaded, with fetchpriority high and a srcset");
  await cx.close();
}

console.log("\n== Stock mood images ==");
{
  const credits = (await import("node:fs")).readFileSync("IMAGE-CREDITS.md", "utf8");
  const cx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const q = await cx.newPage();
  const expect = { "/": ["hero", "closing"], "/marine/": ["marine", "closing"], "/build/": ["build", "closing"], "/our-work/": ["work", "closing"], "/contact/": ["contact", "closing"] };
  for (const [path, slots] of Object.entries(expect)) {
    await go(q, path);
    const r = await q.evaluate(() => [...document.querySelectorAll("[data-atmo]")].map((d) => { const i = d.querySelector("img"); return { slot: d.dataset.atmo, alt: i.getAttribute("alt"), role: i.getAttribute("role"), w: i.getAttribute("width"), h: i.getAttribute("height"), srcset: i.getAttribute("srcset"), bad: !!d.closest("#showcase, #grid, [data-tile], figure, li, article, main > section:not(:first-child)") && !d.closest("#final-cta") }; }));
    ok(slots.every((s) => r.some((x) => x.slot === s)), `${path} has its stock images (${r.map((x) => x.slot).join(", ")})`);
    ok(r.every((x) => x.alt === "" && x.role === "presentation" && x.w && x.h && /800w/.test(x.srcset) && /1600w/.test(x.srcset)), `${path} stock images: empty alt, width and height, srcset with 800 and 1600`);
    ok(r.every((x) => !x.bad), `${path} no stock image sits inside Recent work, a gallery, a tile or a captioned figure`);
    ok(r.every((x) => credits.includes(x.slot) || credits.includes("atmo-" + x.slot)), `${path} stock images are all listed in IMAGE-CREDITS.md`);
  }
  await go(q, "/privacy/");
  ok((await q.locator("main img").count()) === 0, "Privacy has no photos");
  for (const id of ["HvIdCs2aU-k", "hRemch0ZDwI", "2Y97MbpjRnw", "fF9PLQNz7IA", "FXrr0vo8sZg", "7YNqL0anSZk"]) ok(credits.includes(id), `credits list Unsplash ID ${id}`);
  for (const name of ["Michael Held", "Conor Sexton", "Rafael Garcin", "Nico Smit", "Marek Piwnicki", "Windowseat Photography"]) ok(credits.includes(name), `credits name ${name}`);
  await cx.close();
}

console.log("\n== SEO and delivery ==");
{
  const titles = new Set(), descs = new Set();
  for (const u of pages) {
    const h = await (await rq.get(base + u)).text();
    const t = (h.match(/<title>([^<]+)<\/title>/) || [])[1], d = (h.match(/<meta name="description" content="([^"]+)"/) || [])[1];
    const c = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    ok(t && d && c, `${u} has a title, a description and a canonical link`);
    ok(c && c.endsWith(u) && /^https?:\/\//.test(c), `${u} canonical is an absolute URL ending in the page path (${c})`);
    ok(/<html lang="en-ZA"/.test(h) && /name="viewport"/.test(h), `${u} has a language and a viewport`);
    ok(d.length >= 70 && d.length <= 160, `${u} description length is good (${d.length})`);
    titles.add(t); descs.add(d);
    ok(!/<img(?![^>]*\bwidth=)/.test(h) && !/<img(?![^>]*\balt=)/.test(h), `${u} every img has width, height and alt`);
  }
  ok(titles.size === pages.length && descs.size === pages.length, "every page has a unique title and description");
  const hdr = await rq.get(base + "/_headers"); const ht = await hdr.text();
  ok(hdr.status() === 200 && /\/_astro\/\*[\s\S]*immutable/.test(ht) && !/photo-check/.test(ht), "a _headers file caches built files for a year and does not mention photo-check");
  const sm = await (await rq.get(base + "/sitemap-0.xml")).text(); const home = await (await rq.get(base + "/")).text();
  const origin = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
  ok(sm.includes(origin + "/marine/") && (await (await rq.get(base + "/robots.txt")).text()).includes(origin + "/sitemap-index.xml"), "sitemap and robots.txt use the same domain as the canonical links (one config value)");
  // image weight per page on a phone, after scrolling the whole page
  const cx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  for (const path of pages) {
    const q = await cx.newPage(); let bytes = 0; const tasks = [];
    q.on("response", (r) => { if (/\/images\//.test(r.url())) tasks.push(r.body().then((b2) => { bytes += b2.length; }).catch(() => {})); });
    await go(q, path); await q.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } });
    await q.waitForTimeout(800); await Promise.all(tasks);
    ok(bytes < 700 * 1024, `${path} loads ${Math.round(bytes / 1024)} KB of images on a phone (limit 700 KB)`);
    await q.close();
  }
  await cx.close();
}
await b.close();

console.log("\n== Console ==");
const uniq = [...new Set(consoleIssues)];
uniq.forEach((c) => console.log("  CONSOLE", c));
ok(uniq.length === 0, "no console errors, warnings or failed requests");
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
