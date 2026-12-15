# CLAUDE.md: RD Marine & Build website

Client website for "RD Marine & Build", a Cape Town tradesman business owned by Richard Willard Ntalimanja. The user is not technical. After each step, explain what was done in simple words.

## Stack
Astro + Tailwind CSS, static site, deployed later on Cloudflare Pages. No backend.

## Business facts (use only these)
- Display name: RD Marine & Build. Footer line: Owner Richard Willard Ntalimanja.
- Area: Cape Town.
- WhatsApp and call: +27 68 084 4926 (WhatsApp link: https://wa.me/27680844926). Second phone, call only: 078 203 1056.
- Email: ntalimanjarich@gmail.com
- Keep area, phones, WhatsApp and email in ONE file: src/config/site.ts.
- MARINE services: Marine Electrical Installation, Boat Wiring and Rewiring, Navigation and Anchor Lights, Battery Systems and Inverters, Solar Power Systems, Marine Equipment Installation.
- BUILD services: Wood Work and Deck Repairs, Custom Cabinetry and Joinery, built-in storage, Murphy beds, staircases, tiling, timber roof frames.
- All 15 photos are real photos of Richard's work, including the Murphy bed, staircase, kitchen and under-stair bench.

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
See DESIGN-ANALYSIS.md. Premium, quiet, confident, editorial. Cool neutrals only (near-black ink, white, light grey) plus ONE accent colour (signal orange). Never use cream, beige or tan backgrounds. No gold or brass buttons, no green buttons. No emoji, no stock-looking gradients, no glassy blobs, no decorative icons, no vague hype copy.
- Vary section structures. Do not repeat the small label, centred heading, row of three cards pattern.
- Immersive full-width hero. Distinctive self-hosted font pairing (Bricolage Grotesque for headings, Instrument Sans for body), tight confident headings.
- Scroll-driven showcase of finished jobs (carousel on phones), uneven bento grid for Marine and Build, big-numeral process, persistent floating Call and WhatsApp pill, dark closing panel, FAQ accordion, strong footer, top bar with phone and quote button.
- Motion is tasteful and fully disabled under prefers-reduced-motion. Never blocks content.
- Consistent subtle colour treatment and cropping for photos. Never stretch or fake a photo. Never use a photo flagged weak in PHOTO-NOTES.md in a hero or key slot.
- Trust sections (reviews, years, certifications, guarantee, hours, social links, areas) are data-driven and render ONLY when real data exists in src/config/site.ts. They stay hidden until then and are listed in TODO.md.
- FAQ answers must be true from the known facts only.
- Quality gate: zero build warnings, Playwright screenshots at 360, 390, 430, 768, 1024, 1440, real click tests, Lighthouse 95+ on mobile, axe scan, TESTING-REPORT.md.

## Photos
1. PHOTO-NOTES.md: what each photo shows, category (marine electrical, solar and battery, woodwork, staircase, tiling, roof), whether it is a selfie of Richard, and flag blurry or low quality ones.
2. Never edit originals. Copy them to photos-original.
3. Web versions as .webp (1600px and 800px wide, quality about 80), clean lowercase names like marine-electrical-panel-victron.webp. Strip all EXIF and GPS data.
4. Every image gets useful alt text, plus width and height.

## Pages
- Home: hero with best marine electrical photo and two buttons (Call, WhatsApp), two big doors (Marine and Build), featured work grid, "How it works" in 3 steps (tell us what you need, get a quote, we do the work), final contact call to action.
- Marine and Build: one page each, services plus matching photos.
- Our Work: gallery with filter (All, Marine, Build) and a lightbox that works with touch swipe.
- About Richard: use his selfie photos here only.
- Contact: call, WhatsApp click-to-chat with prefilled message, email, simple enquiry form that for now opens WhatsApp with details filled in.
- Privacy: short POPIA page.

## SEO
Unique title and meta description per page, LocalBusiness JSON-LD using only known facts, sitemap, robots.txt, social share image, correct heading order, alt text everywhere.

## Finish
`npm run build` must pass. Start the dev server and give the user the exact address. Make small git commits. Do NOT push to GitHub until the user says so.
