# Testing report: RD Marine & Build (branch redesign-v2)

## Round 8: marine electrical first, no personal name, stock mood photos, Lighthouse
- **Personal name removed:** the footer line, the Privacy mention and the config value are gone. A test checks every built page, the 404, sitemap and robots.txt for Richard, Willard, Ntalimanja and "owner", with the email address as the only exception. Privacy now names "RD Marine & Build" with both phone numbers and the email as the responsible party. POPIA only needs the responsible party to be identifiable and reachable, so that is enough. If the business is registered, the legal name or registration number could be added later. That is the client's call (noted in TODO.md).
- **Home leads with marine electrical:** headline "Marine electrical work on boats in Cape Town", one line about woodwork and building on land, page title and meta description lead the same way. Order tested: hero, ticker, Marine electrical (large, six services, Garmin photo at 344px), Build (about 60% of the height, Murphy bed photo), Recent work (red looms first), How it works, Questions, closing panel. The hero has no work photo, so the lit ship in the sea photo stays visible. The staircase is in Recent work and Build.
- **Garmin photo:** reprocessed from the same original (959 x 1280 is the only one in photos-original) with a tighter crop and no rotation. 688 x 810, no white wedge or blank corner. Shown at no more than half its width (344px), never upscaled. Victron and both tiling photos stay out, and no photo with a person is used.
- **Stock mood photos:** Michael Held (Marine header), Conor Sexton (Build header), Rafael Garcin (Selected Work header), Nico Smit (Contact header, upper crop 2252 x 1470, which cuts out the rope and the ship with a readable name), plus the existing Marek hero and Windowseat closing and footer. All are at least 2252px wide after cropping, never upscaled, webp at 800, 1200, 1600 and up to 2400px, metadata stripped. The reserve photos were not needed. One config file (`src/config/atmosphere.ts`) maps every slot. Tests: empty alt, role presentation, width and height, srcset, never inside Recent work, galleries, tiles or captioned figures, every one listed in IMAGE-CREDITS.md with photographer and Unsplash ID.
- **Ticker:** loops in 70 seconds. Pause on hover and focus and the reduced-motion static list still pass.
- **Console:** production build, every page on phone size in a clean headless browser: nothing. The dev server only prints two Vite debug lines ("[vite] connecting..." and "[vite] connected."), which is the "1 message" the owner saw. The "1 error" did not come from our code on any page, so it came from a browser extension.
- **Why the owner's Lighthouse run scored 64 and 92:** it ran on the dev server with extensions. The dev server sends unminified, uncompressed code and images, and extensions add their own scripts and requests. The production build measured in a clean headless Chrome scores 98 to 100.
- **Performance work this round:** hero image preloaded with fetchpriority high and a srcset, page header images load eagerly with high priority and a 1200px candidate, below-the-fold photos are lazy with low fetch priority, header photo bytes cut (quality 42 to 55 under the heavy tint), a `_headers` file (year-long cache for built files, week for photos, security headers), `tests/serve-compressed.mjs` to measure with brotli like Cloudflare.
- **New tests:** Marine-first order and wording, ticker length, stock image rules, SEO basics on every page (unique title and description, 70 to 160 characters, canonical, language, viewport, width, height and alt on every img), `_headers`, one domain value for canonical, sitemap and robots, and images under 700 KB per page on a phone.
- **Results:** click tests 324 passed, 0 failed. Axe clean on every page, phone and desktop. Reduced motion passes.
- **Lighthouse (clean headless Chrome, production build served with brotli, 3 runs each, worst score shown):**
  - Accessibility, Best Practices and SEO: 100 on every page, mobile and desktop.
  - Performance, desktop: 100 on every page.
  - Performance, mobile: Home 100, Selected Work 100, Contact 100, Privacy 100, **Marine 99 and Build 99**.
  - **What blocks 100 on Marine and Build (mobile):** one audit, Largest Contentful Paint (2.0 s on Marine, 1.8 s on Build, score 0.97 to 0.98). The largest thing painted is the full-bleed page header photo (68 KB and 45 KB). Lighthouse simulates a slow 1.6 Mbps phone link, and on that link the photo plus the two fonts take about a second more than a page with no header photo (Privacy is 0.8 s). I cut the photo bytes, loaded it early and loaded other images later. Getting under about 1.6 s would need a much smaller or blurrier header photo, which would cost the look, so I kept the design. Home mobile also shows total blocking time of 0 to 180 ms from run to run on this shared machine, which moves the score between 98 and 100.
- **Screenshots at 360, 390, 768 and 1440, every page:** viewed. Empty, tilted or blurry slots: none found. Header photos sit under a heavy tint with the headline clear of bright areas. Fixed along the way: tall phone headers made the stock photo upscale, so the header images got a taller crop and a 1200px candidate; the Home description was 176 characters, now 138.

### Remaining weaknesses
- All six mood photos are stock and obviously so to anyone who knows boats. Real client photos should replace them (swap list in TODO.md).
- Only two sharp electrical photos exist (red looms and the Garmin panel, the Garmin one at under 350px). The Marine page still looks thin on proof of work.
- The Home hero has no work photo. It is calm and shows the ship, but the right half is empty on wide screens.
- The Contact header crop still includes distant building signs. They are tiny and unreadable under the tint, but they are there.
- Marine and Build mobile Lighthouse is 99, not 100 (explained above).

---

## Round 7: blank slots, all eight services, ticker, floating bar
- **Blank slots (why the old tests missed them):** the dark "What we do" tiles had a background colour and a title, so they counted as "present". The tests only checked that photos which exist load, not that a photo tile has a photo. New tests: every image on Home, Marine, Build, Selected Work, Contact and Privacy has loaded with a real size (at 390 and 1440, after scrolling so lazy images load), no `[data-tile]` card lacks a photo, and no photo collapses to a sliver.
- **Home redesign around the 5 photos we have:** "Everything we do" has two cards. Marine uses the red looms photo, Build uses the Murphy bed photo. Neither photo appears anywhere else on Home. Recent work is now 2 slides (storage under a stair, boat galley) and the hero keeps the staircase. Every photo is used once on Home. The Marine page lists all six marine services and the Build page lists all seven build services including Deck Repairs (tested).
- **All eight services:** each has a line icon (one stroke style, inline SVG) and a one-line description, and each group links to its page. The same eight run in a slow ticker at the top of the blue band under the hero.
- **Ticker tests:** moves slowly (150 s per loop), lists the 8 services once for screen readers, the copies are `aria-hidden` and `inert`, no layout shift, no sideways scroll at 360, 390, 768 and 1440, pauses on hover and on keyboard focus, runs again when the mouse leaves, and with reduced motion it becomes a static wrapped list. Found and fixed along the way: the static list did not wrap, and had a stray trailing dot.
- **Floating bar:** now shown only below 1024px (CSS). Tests: hidden at 1440 before and after scrolling, still present on phones. All earlier bar tests pass.
- **Screenshots of every page at 360, 390, 768 and 1440 (full pages):** viewed. Fixed: card captions did not line up with card headings, and the thin "Timber work on boats" section on Marine had too much padding.
- **Results:** click tests 238 passed, 0 failed. Axe clean. Reduced motion passes. Lighthouse mobile: Home 98 (TBT 150 ms from the ticker animation start, LCP 1.1 s, CLS 0), every other page 100.

### Remaining weaknesses
- The hero photo is a staircase while the headline leads with marine electrical. It is the best photo we have, but it sends a mixed signal. With a sharp electrical photo I would put that in the hero. Until then the second-best fix is to lead the headline with both trades equally.
- Recent work has only two slides. Every other photo is used once on the same page, so it cannot grow without more photos.
- Marine page is thin on photos (two, neither great) and the "Timber work on boats" block is text only.
- The ticker dots are light blue on the royal band, which is readable but low contrast. They are decoration only.

---

## Round 6: atmosphere images
- **Used:** Marek Piwnicki's dusk sea (Home hero background) and Windowseat Photography's dark sea (closing panel and footer, the footer uses a mirrored copy so the two join without a seam). Both are at least 4500px wide at the source. They are converted to webp at 800, 1600 and 2400px wide (284 KB for all six files), with metadata stripped. Each sits under a heavy dark-blue tint that keeps the ink to deep blue gradient look.
- **Tried and left out:** the dark timber grain for the Build header. Under the tint it turned the header a muddy grey-charcoal that does not match the blue pages, and it was the heaviest file. The reserve hero photo was not needed.
- **Phone crops:** the hero image is centred on the ship (55% across), so nothing important is cut off at 360, 390 and 430. On phones the ship sits behind the framed staircase photo and is not visible. On tablet and desktop it shows faintly in the gap between the text and the photo. The headline never sits on the ship.
- **Screenshots at 360, 390, 430, 768, 1024, 1440 and 1920 (Home, Build and footer):** viewed. Fixed along the way: the first footer attempt showed a visible step where the closing panel met the footer (the mirrored image was cropped from the wrong end), and the Build header texture.
- **Dist audit:** only the six optimised atmosphere webp files are in the build. No jpg files, no atmosphere-source folder, no original-size downloads. Only one image is preloaded on Home (the real hero photo, which is the largest content image; the sea background loads normally and is not preloaded).
- **New tests:** atmosphere images have empty alt text, are not in the showcase, tiles, Selected Work grid or a figure caption, only one image is preloaded, originals are not published.
- **Results:** axe clean. Lighthouse mobile: Home 100, Marine 100, Build 100, Selected Work 100, Contact 100, Privacy 100 (Home LCP 1.1 s, CLS 0). Click tests: 184 passed, 0 failed. Reduced motion passes.

---

## Round 5: more photos on the Marine page
- Re-examined the Victron board and the Garmin panel at the size they would be shown. The Garmin panel is readable at 395px wide (half its real width), so it is on the Marine page in a medium slot under the red looms. The Victron board is a soft, compressed video frame even at 535px, so it was left out. Details in PHOTO-AUDIT.md.
- New test: every photo on the Marine page below the hero is 560px wide or less. The existing category tests cover the Garmin photo (category marine-electrical). The Marine page and every other page still show no photo twice.
- TODO.md now lists the electrical photos still needed.
- Results: click tests 174 passed, 0 failed. Axe clean. Reduced motion passes. Lighthouse mobile: Home 99, every other page 100 (Marine LCP 1.7 s, CLS 0). Selected Work now shows six photos (it lists every kept photo), and its tests were updated.

---

## Round 4: photo labels and slimmer floating bar
- **Photo labels:** every photo now has a category. The Marine electrical tile and the top of the Marine page use the red wiring looms (the only electrical photo that passed the audit). The boat galley moved to the Build page as "Joinery on boats". No photo shows twice on a page. Details in PHOTO-AUDIT.md.
- **Floating bar:** the dark capsule is gone. It is now a 48px "Call us" button and a 48px round WhatsApp button, with no border or shadow (the round button has a faint translucent dark fill). It is narrower (17rem on phones, 15rem on desktop). Still hides near the footer and while typing in a form.
- **Click tests:** 173 passed, 0 failed. New checks: Marine tile and Marine page use only electrical photos, no Build tile or Build page uses an electrical photo, no photo twice on Home, Marine, Build or Selected Work, and the bar has no capsule, border or shadow. The Recent work test now expects 3 jobs.
- **Screenshots (Home and Marine at 390 and 1440):** viewed. Fixed: the two small home tiles looked empty, so they got a one-line description.
- **Axe and Lighthouse mobile:** see the results below.

---

## Round 3: professional polish pass
Changes tested: orange replaced by sampled blues, new type (Montserrat and Inter), soft faded backgrounds, one calm button system, new floating phone bar, all copy rewritten, calmer hero, photo-check moved to development only.

- **Build:** `npm run build` passes with zero warnings. 7 pages plus the /about/ redirect. No photo-check page.
- **Click tests (tests/e2e.mjs):** 161 passed, 0 failed. New "Design rules" checks: at most two buttons in the first view of every page at 390 and 1440, Montserrat and Inter in use, body text 17px or more (19px on phones, 21px on desktop), no small uppercase eyebrow labels, the hero has exactly one "Get a quote" primary and one WhatsApp text link, no old orange or gold colours in the built CSS or HTML. Floating bar: one "Call us" button and a 48px round WhatsApp button. /photo-check returns 404, there is no `_headers` file, and robots.txt and the sitemap do not mention photo-check. No console errors.
- **Reduced motion:** all content visible at once, no scroll-jacking, process line drawn, smooth scroll off, carousel arrows still work.
- **Keyboard focus:** visible outline on links and buttons.
- **Every page at 360, 390, 430, 768, 1024, 1440 and 1920:** no sideways scroll, no tap target under 48px, no console messages, layout shift 0.
- **Axe (WCAG 2 A, AA, 2.1, 2.2 AA, best practice), phone and desktop, every page and the 404:** 0 violations.
- **Lighthouse mobile:** Home 99/100/100/100 (LCP 2.0 s, CLS 0, TBT 60 ms). Marine, Build, Our Work, Contact, Privacy 100 in all four.
- **Dist audit:** no photo-check page or text, no `_headers`, nothing from photos-original or photos-cleaned, all 17 files in dist/images are used by live pages, no orange or gold in the CSS or HTML.

### Critique rounds (hero and footer next to the Novo and GPM screenshots)
1. Hero glow was too strong, so it was reduced. Closing panel and footer did not meet: a dark tint was darkening only part of the panel. Fixed.
2. Header looked grey over white: made solid ink. Fades between dark and light looked muddy grey: now blue-tinted. Facts text wrapped badly on phones: shortened.
3. Pages without a closing panel (Contact, Privacy, 404) had a hard footer edge: the footer now fades in on those pages.
4. 1920 and 360 checked: hero stays sharp and calm, the real photo stays at or below its real size.

### Known weaknesses
- No atmosphere images yet (they must be downloaded by hand, see IMAGE-CREDITS.md), so the hero and closing panel are plain dark gradients. They look finished, but a mood photo would add depth.
- Only 5 real photos, so the site is light on pictures.
- Full-page screenshots show a white band where the sticky header sits. This is a screenshot quirk only. The live page was checked and is correct.

---

## Round 2: photo cut, business voice, shorter pages
Changes tested: only 5 photos kept (see PHOTO-AUDIT.md), About page removed, "we" and "us" copy, Selected Work page without filters, showcase of 5 jobs, new hero with the real photo in a smaller frame, optional atmosphere image slots.

- **Build:** `npm run build` passes with zero warnings. 8 pages built (home, marine, build, our-work, contact, privacy, photo-check, and the /about/ redirect).
- **Click tests (tests/e2e.mjs):** 133 passed, 0 failed. Updated for the removed page: menu now has 4 links, Selected Work has 5 photos and no filter chips, lightbox swipe and keyboard still work on 5 photos, the showcase steps through 5 jobs in order. New checks: no personal name on any page except the footer line and Privacy, no link to /about/, no selfies, /about/ redirects to Contact, sitemap has no About or photo-check, robots.txt blocks photo-check, photo-check is noindex and not linked, buttons say "Call us" and "WhatsApp us", atmosphere images are not in the work grid. No console errors or warnings. Every internal link returns 200.
- **Every page at 360, 390, 430, 768, 1024 and 1440:** no sideways scroll, all images loaded with alt text, width and height, layout shift 0.02 or less, one h1, no heading jumps.
- **Screenshots (390, 1440, plus the 1920 hero):** viewed. Fixed along the way: hero headline wrapping to four lines on desktop, a caption hidden behind the inset photo on Build, and holes in the Selected Work grid (now two columns).
- **Axe (WCAG 2 A, AA, 2.1, 2.2 AA, best practice), phone and desktop:** 0 violations.
- **Lighthouse mobile:** Home 99/100/100/100 (LCP 2.2 s, CLS 0, TBT 20 ms). Marine, Build, Our Work, Contact and Privacy 100 in all four. CLS 0 everywhere.

### Hero at 1440 and 1920
The old Victron photo was only 1070px wide and had to be stretched across the screen, so it looked soft at 1920. Now the hero is a dark panel with the real photo (red wiring looms, 1295px wide) in a frame about 580px wide, plus a small staircase inset. The photo is shown at or below its real size, so it is sharp at 1440 and 1920 and on phones. When an atmosphere image is added it fills the background behind the dark overlay.

### Not tested
- No atmosphere images exist yet, so those slots (hero background, closing panel, page headings) have only been tested empty. Once images are added the pages need one more screenshot pass for text contrast over the images.

## Still open
See TODO.md. In short: atmosphere images, more and better photos, a real domain, the owner to confirm POPIA wording and the footer line, an About page only when real company facts exist.

---

## Round 1 (kept for the record)
## Build
- `npm run build` passes with zero warnings or deprecations.

## What was tested
- **Screenshots** of all 7 pages at 360, 390, 430, 768, 1024 and 1440 wide. Each was viewed. No sideways scroll, no tap target under 48px, no console messages.
- **Real-click tests** (`tests/e2e.mjs`, 117 checks, all pass):
  - Mobile menu: open, close, Escape, navigation, page scroll restored.
  - Floating Call and WhatsApp pill: shows after scrolling, hides at the footer, the closing panel and while a form field is focused. Links are correct and buttons are 48px.
  - FAQ: opens one answer at a time.
  - Showcase: phone carousel dots and swipe; desktop one-job-at-a-time stepping.
  - Our Work: filters (All 13, Marine 6, Build 7), lightbox open, touch swipe, tiny swipe ignored, arrow keys, Escape, focus returned.
  - Contact form: validation errors, POPIA notice, hand-off to WhatsApp with the right number and text.
  - Privacy page content, internal links, sitemap, robots.txt, share image, favicon, 404 page.
  - Every page at every width: images loaded with alt text, width and height; layout shift 0.02 or less; one h1; no skipped heading levels.
  - No em or en dashes. No console errors or warnings.
- **Accessibility** (`tests/axe.mjs`): WCAG 2 A, AA, 2.1, 2.2 AA and best practice, 8 pages, phone and desktop. 0 violations.
- **Lighthouse mobile**: Home 100/100/100/100. Build, Our Work, Contact and Privacy 100 across the board. Marine and About 99 performance, 100 in the other three. Layout shift 0 on every page.
- **Reduced motion** (`tests/reduced-motion.mjs`): 7 of 7 pass. Content is visible, animation is off, the showcase falls back to the carousel.
- **Hidden trust sections**: dummy data was added in a throwaway build. Reviews, years, certifications, guarantee, hours, areas and social links all appeared, and the structured data gained `sameAs` and `openingHours`. The file was then restored. With the real (empty) data, none of them render.

## What was fixed along the way
- Beige gaps under photos (CSS order problem).
- Hero text sitting over equipment on phone and desktop.
- Hard photo edges from the slow zoom animation.
- Tap targets under 48px (showcase dots, top bar, footer links).
- Floating pill covering the showcase on desktop.
- Footer contact column wrapping the phone number.
- Logo wrapping in the footer at 1024px.
- Missing landmarks found by axe.
- Same selfie shown twice on About.
- An unverified "no middleman" claim removed.

## Still open
- Website address is a placeholder (`site.url`). Update it when the domain is known, then the sitemap, robots.txt and share tags follow.
- Photos worth replacing: Garmin panel, red looms, cabinetry room (all flagged weak). The Victron hero photo is only 1070px wide, so a larger original would sharpen the hero on big screens.
- Richard should confirm the POPIA wording on Contact and Privacy.
- The enquiry form opens WhatsApp. It does not send email. A real backend is not included.
- Lighthouse and axe were last run just before two tiny changes (logo wrapping and hero heading size on very narrow phones). The 117-check e2e run was repeated after them and passes.
- Hidden until real data is added in `src/config/site.ts`: reviews, years in business, certifications, guarantee, hours, areas, social links. See TODO.md.
