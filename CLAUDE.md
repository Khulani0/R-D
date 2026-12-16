# CLAUDE.md: RD Marine & Build website

Client website for "RD Marine & Build", a Cape Town tradesman business. It is a company site, not a personal one. The user is not technical. After each step, explain what was done in simple words.

## Stack
Astro + Tailwind CSS, static site, deployed later on Cloudflare Pages. No backend.

## Business facts (use only these)
- Display name: RD Marine & Build. No person is named anywhere on the site (no owner statement, no footer line, no Privacy mention). The only exception is the email address ntalimanjarich@gmail.com. The Privacy page names "RD Marine & Build" with its phone numbers and email as the responsible party. tests/e2e.mjs fails if Richard, Willard, Ntalimanja or "owner" appear in any built page outside that email.
- MARINE ELECTRICAL IS THE CORE BUSINESS. Home leads with it (headline, title, meta description, first big section, first Recent work photo). Build and woodwork are shown professionally but second and smaller. Menu order: Marine, Build, Selected Work, Contact.
- Area: Cape Town.
- WhatsApp and call: +27 68 084 4926 (WhatsApp link: https://wa.me/27680844926). Second phone, also call or WhatsApp: 078 203 1056 (WhatsApp link: https://wa.me/27782031056).
- Email: ntalimanjarich@gmail.com
- Keep area, phones, WhatsApp and email in ONE file: src/config/site.ts.
- MARINE services: Marine Electrical Installation, Boat Wiring and Rewiring, Navigation and Anchor Lights, Battery Systems and Inverters, Solar Power Systems, Marine Equipment Installation.
- BUILD services: Wood Work and Deck Repairs, Custom Cabinetry and Joinery, built-in storage, Murphy beds, staircases, tiling, timber roof frames.
- Photos in photos-original are real photos of the business's work. Only those that pass PHOTO-AUDIT.md (7.0 or more, no face) are used on the site. Five stay today: staircase, Murphy bed, under-stair storage, boat galley joinery, red wiring looms.

## Hard rules
- Never invent reviews, testimonials, statistics, years in business, certifications, brand partnerships, prices, free-quote promises, or client names. If something is missing, put a clearly marked TODO in src/config/site.ts and list it in TODO.md.
- Photo captions may only describe what is visible in the photo.
- No em dashes anywhere. Plain South African English, short sentences, no hype words.
- Respect POPIA: the contact form must say how enquiry details are used.
- Reference sites (gpmlondon.com, novoplumbing.com): copy PATTERNS ONLY. No text, photos, logos, icons, code, brand colours, exact layouts or claims (Gas Safe, years in business, awards). Design must be original.

## Phone first
- Design for 390px wide first, then scale to tablet and desktop.
- Sticky bottom bar on mobile with two big buttons: Call and WhatsApp. It must never cover content or the footer.
- Tap targets at least 48px. Body text at least 17px. No horizontal scrolling. Simple mobile menu that opens and closes smoothly.
- Fast on slow data: responsive images with srcset, lazy loading below the fold, hero image preloaded, no heavy scripts, system or self-hosted font only. Target 95+ Lighthouse on mobile.
- Take Playwright screenshots at 390x844 and 1440x900 of every page, look at them, fix anything cramped, cut off or ugly. If not possible, tell the user.

## Design
See DESIGN-ANALYSIS.md. Calm, professional, trustworthy. It should read as a competent trade business, not a template and not a personal blog.
- Colour: ink and navy-charcoal darks, white and light cool greys, and blues sampled from the references: bright `#2eb8fa` (primary buttons, links and numerals on dark), royal `#1871b7` (solid bands, links), deep `#154767` (overlays and gradient ends), link `#14609b` (links on light). No orange, gold, green or cream anywhere, not in the favicon or share image either. White text only on royal, deep or dark. Bright blue always carries dark text.
- Type: Montserrat for headings and Inter for body, both self-hosted. Normal letter spacing, sentence case, moderate heading sizes, body 17px or more. No small uppercase spaced-out eyebrow labels above headings.
- Backgrounds: soft and layered. Hero is dark ink with a radial glow. Every dark to light change is a long gradient fade (`fade-b`, `fade-b-light`, `fade-t` in global.css), never a straight line. Closing panel and footer are one continuous ink to deep blue gradient with a faint, original inline SVG line pattern (`Lines.astro`). No heavy images, no animated gradients.
- Buttons: one system. Primary (bright blue, dark text), Outline (1px, transparent), Text link. One pill radius, 48px tall on phones and 52px on desktop, weight 600, no shadows, glows, gradients or thick borders. Gentle hover colour shift, clear focus ring. No icon on every button: only a small arrow on the main primary, and the WhatsApp glyph only on WhatsApp actions. Never more than two buttons in the same view. Hero has one primary ("Get a quote") and one quiet WhatsApp text link. Header "Get a quote" is the quiet outline style. No WhatsApp link in the top bar.
- The floating bar shows only below 1024px. On desktop the header already has the numbers and the quote button.
- Floating bar on phones: slim, translucent dark with blur, one primary "Call us" and a small round WhatsApp icon button. Hides near the footer and while a form field is focused. It must never cover content.
- Motion is tasteful and fully disabled under prefers-reduced-motion. Never blocks content.
- Showcase of recent work (carousel on phones), uneven tile grid for Marine and Build, big-numeral process, FAQ accordion, strong footer, top bar with phone numbers.
- Never build a layout that needs more photos than we have (5 good ones). A card either has a real photo that loads, or is a deliberate text-only design. No empty-looking photo tiles (tests/e2e.mjs checks that every image loads and no tile is empty).
- The eight headline services (six marine, plus Wood Work and Deck Repairs and Custom Cabinetry and Joinery) are shown on Home under "Everything we do" with line icons, and in a slow services ticker (pure CSS, pauses on hover and focus, static wrapped list under prefers-reduced-motion).
- Photos must match their label: each photo has a category in src/data/photos.ts. Marine electrical labels use only marine-electrical or solar-battery photos, Build labels never use electrical photos, and no photo shows twice on one page (tests/e2e.mjs checks this).
- Consistent subtle colour treatment and cropping for photos. Never stretch or fake a photo. Never show a photo that is cut in PHOTO-AUDIT.md. Photos of our work always keep a factual, neutral caption (describe what is visible, no flattery such as "neatly").
- Voice: a competent small business talking plainly to a customer. "We" and "you". Buttons say "Call us" and "WhatsApp us". No slogans, fragments, hype or cliches. South African English, short concrete sentences, no em dashes. Never name an individual outside the Privacy page and the one footer line.
- Faces: no selfies, portraits or photos where a person's face is clearly visible. Crop only if the result is still high resolution and natural.
- Atmosphere (mood) images are temporary Unsplash stock photos until the client sends real ones. Six slots: hero, closing (closing panel and footer), and page headers for Marine, Build, Selected Work and Contact. All are set in ONE file, src/config/atmosphere.ts (files are atmosphere-source/atmo-<slot>.jpg, converted by scripts/make-photos.py). Rules: mood only, never inside Recent work, Selected Work, service cards or any caption, alt="" with role="presentation", heavy dark-blue tint, soft fade into the next section, no people, no readable boat names, signs or logos (crop them out), never upscaled, every one listed in IMAGE-CREDITS.md (photographer, Unsplash ID, licence, where used). The small distant ship in the hero photo was approved.
- Hero (Home): text only over the sea photo, so the lit ship stays visible. No work photo in the hero. The staircase lives in Build and Recent work.
- Trust sections (reviews, years, certifications, guarantee, hours, social links, areas) are data-driven and render ONLY when real data exists in src/config/site.ts. They stay hidden until then and are listed in TODO.md.
- FAQ answers must be true from the known facts only.
- /photo-check exists only in development (`astro dev`). It is never in the production build, robots.txt, the sitemap or headers. The built site contains only photos used on live pages.
- Lighthouse target is 100 in Performance, Accessibility, Best Practices and SEO on every page, mobile and desktop, measured on the PRODUCTION build in clean headless Chrome (tests/lighthouse.mjs), never on the dev server or with browser extensions. A `public/_headers` file sets Cloudflare caching. The real domain is one value, `site.url` in src/config/site.ts (canonical links, sitemap, robots.txt and JSON-LD all use it).
- Quality gate: zero build warnings, Playwright screenshots at 360, 390, 430, 768, 1024, 1440 and 1920, real click tests, Lighthouse 95+ on mobile, axe scan, TESTING-REPORT.md.

## Photos
1. PHOTO-AUDIT.md: a score and a keep or cut decision for every photo. Keep bar is 7.0 out of 10 with no face. PHOTO-NOTES.md has the older notes.
2. Never edit originals. They stay in photos-original. Cleaned versions go to photos-cleaned under new names (scripts/clean-photos.py). Only crop, exposure, contrast, white balance, light noise reduction, gentle sharpening. No generation, no upscaling, nothing added or removed.
3. Web versions as .webp (480, 800, 1200 and up to 1600 wide, never upscaled, quality about 80) made by scripts/make-photos.py, clean lowercase names. EXIF and GPS stripped. Cut photos get no web version.
4. Every image gets useful alt text, plus width and height.

## Pages
- Home: hero (headline leads with marine electrical, one "Get a quote" button, WhatsApp text link), services ticker plus facts in the solid blue band, a large Marine electrical section with all six services, a clearly smaller Build section, Recent work (electrical photo first), "How it works" in 3 steps, FAQ, closing call to action.
- Marine and Build: one page each, services plus matching photos.
- Selected Work (/our-work/): a short page with every kept photo, factual captions and a swipeable lightbox. No filters while there are only a few photos.
- No About page. /about/ redirects to Contact. An About-style page comes only when real company facts exist (see TODO.md).
- Contact: call, WhatsApp click-to-chat with prefilled message, email, simple enquiry form that for now opens WhatsApp with details filled in.
- Privacy: short POPIA page.
- /photo-check: before and after page for the cleaned photos. Development only.

## SEO
Unique title and meta description per page, LocalBusiness JSON-LD using only known facts, sitemap, robots.txt, social share image, correct heading order, alt text everywhere.

## Finish
`npm run build` must pass. Start the dev server and give the user the exact address. Make small git commits. Do NOT push to GitHub until the user says so.
