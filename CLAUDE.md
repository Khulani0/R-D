# CLAUDE.md: RD Marine & Build website

Client website for "RD Marine & Build", a Cape Town tradesman business. It is a company site, not a personal one. The user is not technical. After each step, explain what was done in simple words.

## Stack
Astro + Tailwind CSS, static site, deployed later on Cloudflare Pages. No backend.

## Business facts (use only these)
- Display name: RD Marine & Build. The owner, Richard Willard Ntalimanja, is named ONLY on the Privacy page (responsible party) and in one small footer line. Nowhere else.
- Area: Cape Town.
- WhatsApp and call: +27 68 084 4926 (WhatsApp link: https://wa.me/27680844926). Second phone, call only: 078 203 1056.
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
See DESIGN-ANALYSIS.md. Premium, quiet, confident, editorial. Cool neutrals only (near-black ink, white, light grey) plus ONE accent colour (signal orange). Never use cream, beige or tan backgrounds. No gold or brass buttons, no green buttons. No emoji, no stock-looking gradients, no glassy blobs, no decorative icons, no vague hype copy.
- Vary section structures. Do not repeat the small label, centred heading, row of three cards pattern.
- Immersive full-width hero. Distinctive self-hosted font pairing (Bricolage Grotesque for headings, Instrument Sans for body), tight confident headings.
- Scroll-driven showcase of finished jobs (carousel on phones), uneven bento grid for Marine and Build, big-numeral process, persistent floating Call and WhatsApp pill, dark closing panel, FAQ accordion, strong footer, top bar with phone and quote button.
- Motion is tasteful and fully disabled under prefers-reduced-motion. Never blocks content.
- Consistent subtle colour treatment and cropping for photos. Never stretch or fake a photo. Never show a photo that is cut in PHOTO-AUDIT.md. Photos of our work always keep a factual caption.
- Voice: a business, not a person. Use "we" and "us". Buttons say "Call us" and "WhatsApp us". Never name an individual outside the Privacy page and the one footer line.
- Faces: no selfies, portraits or photos where a person's face is clearly visible. Crop only if the result is still high resolution and natural.
- Atmosphere images: at most 3, mood only (hero background, closing panel, page headings), from Unsplash or Pexels only, no people, boats, names, logos or text. Never inside the showcase, tile grid or Selected Work, never captioned as our work, decorative alt text only (alt=""). Every one is recorded in IMAGE-CREDITS.md. They are data-driven (src/config/atmosphere.ts) and render only when the file exists.
- Hero: the real photo is shown in a smaller frame (never stretched across the screen) so it stays sharp at 1920px.
- Trust sections (reviews, years, certifications, guarantee, hours, social links, areas) are data-driven and render ONLY when real data exists in src/config/site.ts. They stay hidden until then and are listed in TODO.md.
- FAQ answers must be true from the known facts only.
- Quality gate: zero build warnings, Playwright screenshots at 360, 390, 430, 768, 1024, 1440, real click tests, Lighthouse 95+ on mobile, axe scan, TESTING-REPORT.md.

## Photos
1. PHOTO-AUDIT.md: a score and a keep or cut decision for every photo. Keep bar is 7.0 out of 10 with no face. PHOTO-NOTES.md has the older notes.
2. Never edit originals. They stay in photos-original. Cleaned versions go to photos-cleaned under new names (scripts/clean-photos.py). Only crop, exposure, contrast, white balance, light noise reduction, gentle sharpening. No generation, no upscaling, nothing added or removed.
3. Web versions as .webp (480, 800, 1200 and up to 1600 wide, never upscaled, quality about 80) made by scripts/make-photos.py, clean lowercase names. EXIF and GPS stripped. Cut photos get no web version.
4. Every image gets useful alt text, plus width and height.

## Pages
- Home: hero (dark panel, real work in a smaller frame, Call us and WhatsApp us), facts band, showcase of finished jobs, two trades tile grid (Marine and Build), "How it works" in 3 steps, FAQ, closing call to action.
- Marine and Build: one page each, services plus matching photos.
- Selected Work (/our-work/): a short page with every kept photo, factual captions and a swipeable lightbox. No filters while there are only a few photos.
- No About page. /about/ redirects to Contact. An About-style page comes only when real company facts exist (see TODO.md).
- Contact: call, WhatsApp click-to-chat with prefilled message, email, simple enquiry form that for now opens WhatsApp with details filled in.
- Privacy: short POPIA page.
- /photo-check: private before and after page. Not linked, not in the sitemap, blocked in robots.txt, noindex.

## SEO
Unique title and meta description per page, LocalBusiness JSON-LD using only known facts, sitemap, robots.txt, social share image, correct heading order, alt text everywhere.

## Finish
`npm run build` must pass. Start the dev server and give the user the exact address. Make small git commits. Do NOT push to GitHub until the user says so.
