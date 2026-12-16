# TODO: things we do not know yet

Nothing below is made up on the site. Each item lives in `src/config/site.ts`. Fill it in and the matching section switches on by itself. Until then it stays hidden.

| Item | Where in `src/config/site.ts` | What switches on |
|---|---|---|
| Real customer reviews (with permission) | `reviews` | "What customers say" section on the home page |
| Years in business | `yearsInBusiness` | A "years in business" cell in the facts band |
| Certifications, registrations, insurance (with proof) | `certifications` | A credentials strip under the facts band |
| A real written guarantee | `guarantee` | A dark guarantee panel on the home page |
| Business hours | `hours` | Footer, Contact page and search engine data |
| Suburbs or areas covered beyond "Cape Town" | `areas` | Footer, Contact page and search engine data |
| Facebook, Instagram or other links | `social` | Footer buttons and search engine data |

## Swap list: stock photos to replace with real client photos
These six Unsplash mood photos are temporary (see IMAGE-CREDITS.md). To swap one, replace the file in `atmosphere-source/` (same name), run `python3 -I scripts/make-photos.py`, update IMAGE-CREDITS.md. Mapping lives in `src/config/atmosphere.ts`.
- [ ] atmo-hero (Home hero): a real wide photo of a boat or marina, no people, no readable name
- [ ] atmo-closing (closing panel and footer): a real dark wide photo
- [ ] atmo-marine (Marine header): a real boat electrical job, wide
- [ ] atmo-build (Build header): a real woodwork job, wide
- [ ] atmo-work (Selected Work header): any real wide job photo
- [ ] atmo-contact (Contact header): a real photo of the workshop or a boat in Cape Town, wide, no people
- [ ] Set the real domain in `site.url` (src/config/site.ts) so canonical links, sitemap and robots are right.

## Other open items
- [ ] Home hero photo is the staircase while the headline leads with marine electrical. When a sharp electrical photo exists (battery bank, inverter install, solar), use it in the hero, or lead the headline with both trades equally. Until then the staircase is the best photo we have.
- [ ] Recent work on Home has only 2 slides because the other three photos are used elsewhere on the same page. More photos would let it grow back to 4 to 5.
- [ ] Atmosphere images: hero and closing/footer are in (see IMAGE-CREDITS.md). The third slot (page headings, `atmo-work`) is empty because the wood texture was tried and left out. Add one only if it fits the blue palette. Verify the two Unsplash URLs in IMAGE-CREDITS.md when convenient.
- [ ] **Electrical photos we still need** (the Marine page has only two, and neither is great). Each one should be sharp, in daylight, with no face, taken straight on with the phone held still, from the original file (not forwarded through chat), and at least 1600px wide:
  - [ ] A battery bank installed on a boat
  - [ ] An inverter or charger installation
  - [ ] Solar panels on a boat
  - [ ] Navigation or anchor lights fitted
  - [ ] A tidy, labelled distribution panel (a proper photo to replace the Victron board, which was left out because it is soft)
- [ ] More and better photos. Only 5 passed PHOTO-AUDIT.md. Wanted: battery and inverter installation, solar on a boat, navigation lights, finished tiling, a finished timber roof. Sharp, daylight, tidy area, no faces, original files from the phone (not forwarded through chat).
- [ ] An About-style page. Add only when real company facts exist (who we are as a business, years, areas, certifications). Do not build it from invented text. Until then /about/ redirects to Contact.
- [ ] Real domain name. Set `url` in `src/config/site.ts` (it is a placeholder today). It feeds the sitemap, robots.txt and share links.
- [ ] Prices or "from" prices. None are shown. Do not add unless the owner gives them.
- [ ] FAQ answers that need facts we do not have (for example "do you cover my suburb?", "how long does a job take?"). They are not shown.
- [ ] The client to confirm the POPIA wording on the Privacy page and the contact form (no data stored, no cookies, WhatsApp hand-off). The page names "RD Marine & Build" with phone numbers and email as the responsible party. If the business is registered, or if a stricter reading is wanted, the legal name or registration number can be added there. That is the client's decision.
- [ ] The contact form opens WhatsApp for now. A real form service can be added later if emails are wanted.
