# DESIGN-ANALYSIS

Based on the 25 screenshots in `reference/` (15 of Novo Plumbing, 10 of GPM London). Patterns and quality only. Nothing is copied: no text, logos, photos, icons, code, colours or exact layouts. The claims on those sites (Gas Safe, reviews, ratings, guarantees, hours, addresses) are theirs and are not carried over.

## Novo Plumbing (the favourite)

- **Section order:** minimal top menu, then a dark hero, a scroll-driven "finished work" showcase on a light grey ground, a bento of three service cards, a vertical big-numeral process, a dark rounded guarantee panel, testimonial cards, three journal cards, FAQ accordion, a dark closing call to action, areas line, and a footer.
- **Hero:** full-width, near-black with a very faint radial glow. A huge wordmark, then one very heavy two-line headline, one soft grey sentence, one big pill button in a single sky-blue accent, and three small trust ticks underneath. Almost no decoration. The confidence comes from restraint and size.
- **Type scale and weight:** a wide geometric sans (Montserrat-like). Headings are extra bold and tightly set, from about 64px in the hero down to about 40px for section titles. Body copy is light weight in grey, about 18 to 20px with generous line height. The contrast between very heavy headings and very light body is the main look.
- **Spacing rhythm:** big blocks of space (roughly 100 to 140px) between sections. A narrow left text column with a large image on the right. Every section holds one idea.
- **Colour restraint:** near-black, white, light grey and one blue accent. The accent is used only for the main button, small dots, bullets, links and the numeral line. Nothing else is coloured.
- **Photos:** large, rounded (about 40px radius), with a soft shadow. In the showcase, a big portrait photo has a smaller inset photo overlapping its lower left corner, with a thick white border. The inset is a tighter crop of the same job.
- **Services:** an uneven bento. One big tall card on the left and two shorter cards stacked on the right. Each card is a full-bleed photo with a dark gradient at the bottom, a title, one line and a link with an arrow.
- **Process:** a vertical line with dots on the left, then a huge black numeral (1, 2, 3, 4), a bold step title, a small pill tag, and a short paragraph. Steps further down are faded until you reach them, and the line fills in with the accent as you scroll.
- **Trust:** shown in many ways: ticks under the hero, a rating pill, a dark guarantee panel with three points, testimonial cards with first name and town, and a "managed by the owners" line. (We can only use the ways that rest on real data.)
- **Motion and scroll:** the showcase is sticky. As you scroll, one job at a time changes: the text swaps ("1 of 6", title, bullets), the photos change, and the progress dots on the right fill. The process steps light up one at a time.
- **Floating call to action:** a dark bar fixed at the bottom of the screen with a centred accent pill ("Get your estimate") and a round chat button beside it. It stays on every section.
- **FAQ:** white rounded rows on a grey ground, one open at a time, plus/cross icon at the right.
- **Footer:** dark with a soft wave texture. Columns for services, areas and contact, small round social buttons, and a "chat" button.
- **What makes it feel expensive:** very few colours, very large heavy headlines, big photos with soft rounded corners and shadows, lots of space, one clear button repeated, and motion that is tied to scrolling and never decorative.

## GPM London

- **Section order:** a top header with a logo, menu, phone and quote button, then a full-width photo hero with a dark overlay, a logo strip, an intro with a photo and a small badge on its corner, a solid colour "facts" band, service cards with photos, a photo-backed dark "why choose" block, three process cards, coverage tiles, FAQ, a photo-backed closing call to action, and a dark footer.
- **Hero:** a full-width photo behind a dark blue overlay with centred white bold headline, a paragraph and two buttons: a solid one and an outlined one with a green dot.
- **Type:** a neutral sans, with headings in capitals and a small spaced-out blue label above every heading. More conventional and denser than Novo.
- **Spacing:** regular, medium sections with centred or left-aligned blocks.
- **Colour:** a corporate blue throughout, with white and pale grey grounds. Solid blue and dark navy bands give rhythm.
- **Photos:** a mix of rounded photo cards. One photo is overlapped by a small solid badge. Backgrounds with photos are tinted heavily so text is readable.
- **Services:** a 2-column grid of white cards with a photo on top, a small round icon, a title and a sentence.
- **Process:** three cards with a photo, a pale number (01, 02, 03), title and sentence.
- **Trust:** a logo strip, a solid facts band with four large values, and a paragraph on why to choose them. Repeated twice.
- **Motion:** little that is visible. The header stays at the top while scrolling.
- **Call to action:** the header always carries a phone number block and a "Get a Quote" button. Every closing block repeats a solid button and an outlined phone button.
- **Footer:** deep navy, four columns, a small emergency box with the phone number.
- **What makes it feel solid:** the always-visible phone and quote button, the clear bands, and the dark photo sections. It feels reliable more than luxurious.

## Patterns we will adopt (our own versions)

From **Novo**:
1. A near-black, full-width hero with one huge heading and one main button.
2. The sticky "finished work" showcase: one job at a time, large photo, a smaller overlapping detail photo, progress dots, a short factual caption. On phones it becomes a swipeable carousel.
3. An uneven bento grid of photo cards for Marine and Build.
4. A big-numeral vertical process with a line that fills as you scroll.
5. A dark rounded panel. We will use it for an honest "who you deal with" panel. A guarantee version is built but stays hidden until Richard gives us a real guarantee.
6. An FAQ accordion, using only true answers.
7. A floating bottom pill with Call and WhatsApp.
8. Strict colour restraint with one accent.
9. Heavy tight headings against lighter body text.

From **GPM London**:
1. A top bar with the phone number and a quote button.
2. A solid colour band of short facts under the hero (ours holds facts only, no numbers about the business).
3. Alternating text and photo sections on the Marine and Build pages.
4. A photo-backed dark closing section with two buttons.

## How ours will differ (to stay original)
- Our palette is deep ink with a signal orange sampled from the warm timber and the orange of the cabin selfie. It is not blue.
- Our type is now Montserrat for headings and Inter for body text, both self-hosted (see the polish pass at the end of this file).
- Our hero fades a real photo into the ink on one side, instead of a centred wordmark.
- Our cards are squarer (about 8 to 12px radius), not the very round 40px look.
- We use hairline rules, numbered lists and editorial layouts on the service pages.
- No icons that decorate. Icons are used only for phone, WhatsApp chat, arrows and menu.

## Data-driven trust blocks (hidden today)
Reviews, years in business, certifications, guarantee, opening hours, social links and service areas exist as components that render only when real data is added in `src/config/site.ts`. See TODO.md.

---

# Polish pass: first and last screens, studied again

Looked again at the very first and very last screens of both reference sites, and sampled their colours with a script (`PIL`, average of a small patch at each spot).

## What Novo does at the top and the bottom
- **Hero background:** near-black `#202020` with a very soft, slightly blue-green glow behind the content (`#212d32` at the centre, `#202021` at the edges). The glow is wide and low contrast. There is no photo, no hard shape.
- **Hero bottom:** a long vertical gradient turns the dark hero into a light grey (`#7c7c7c` and up) before the next section. There is no edge line.
- **Hero content:** centred headline, one calm sentence, one bright blue pill button (`#2eb8fa`) with dark text, and a quiet pill with the rating beside it. Nothing else competes.
- **Closing area:** a dark page, a short text row of links, then the footer.
- **Footer:** a dark gradient (`#252a2d` at the top to `#26393c` in the middle, back to `#262b2c`) with faint, wide, wave-like bands drawn across it at very low contrast. The top edge of the footer is a soft fade, not a line.
- **Floating bar:** a slim dark bar, one big blue pill button plus a small round outlined chat button. No thick border.
- **Buttons:** all pills, one weight, dark text on bright blue. Text links in the same bright blue.

## What GPM does at the top and the bottom
- **Hero:** a full-width photo with a dark blue overlay. It is darkest at the left (`#191c1f`), lighter at the right (`#7c91a2`), so the text sits on the darker side.
- **Buttons:** one solid royal blue pill (`#1871b7`, white text) and one outlined pill. Calm, same height.
- **Solid blue band:** a full-width section in steel and royal blue (`#154767` to `#2e6081`, with a photo showing through it) holding white text. Text on it passes contrast easily.
- **Links and header button:** the same royal blue `#1871b7`.
- **Light sections:** very pale cool grey (`#f3f6f9`) behind white cards.

## What makes both feel finished
Backgrounds are soft and layered, never one flat colour with a hard line. Every transition between dark and light is a long fade. One accent blue is used for actions only. Buttons are all one shape. Headings are moderate in size with normal spacing. Spacing between sections is generous and regular.

## Sampled colours and how we use them
| Token | Hex | Source | Use |
|---|---|---|---|
| bright | `#2eb8fa` | Novo button, exact | Primary buttons, text links on dark, numerals on dark, progress |
| royal | `#1871b7` | GPM button and header button, exact | Solid facts band. White text on it is 5.1:1 |
| deep | `#154767` | GPM blue band, exact | Overlay tint, gradient ends |
| link | `#14609b` | Royal darkened a little | Links and numerals on white and light grey (6.9:1 on white) |
| ink | `#0a1015` | Novo near-black `#202020`, made deeper and cooler | Hero, header, footer start and end |
| navy-charcoal | `#162531` | Novo glow `#212d32`, made a little bluer | Gradient middles |
| mist | `#f6f8fa`, `#eef2f6`, `#dce3ea` | GPM light grey `#f3f6f9` and neighbours | Light sections |

Contrast checks: dark ink text on bright blue is 8.5:1 (passes AA and AAA). White text on bright blue is 2.25:1 (fails), so bright blue buttons always carry dark text, as on Novo. White on royal is 5.14:1 (passes). Bright blue on ink is 8.1:1.

## What we copied and what we did not
Copied: the idea of a soft radial glow, long fades between dark and light, a faint pattern in the footer, one pill button style, a slim floating bar with one big button and one round chat button, a solid blue band. Not copied: any text, logos, photos, waves, claims, layouts or code. Our footer pattern is original: gentle contour lines and a few right-angled wiring traces with small nodes, drawn as inline SVG.

## What we built from it
- Hero: dark ink with a soft blue glow, text on the left, the real photo in a modest frame on the right, the bottom fading into a solid royal facts band, which itself fades into pale grey.
- Closing call to action and footer: one continuous dark gradient from ink into deep blue and back to ink, with the faint line pattern. The top edge fades in from the white section above.
- Page headings (Marine, Build, Selected work, Contact, Privacy): the same dark glow, fading into the page.
- Atmosphere image slots (hero, closing, page headings) stay empty for now. When filled they sit under a dark blue tint.
