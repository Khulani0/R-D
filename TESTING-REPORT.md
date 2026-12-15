# Testing report: RD Marine & Build (branch redesign-v2)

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
