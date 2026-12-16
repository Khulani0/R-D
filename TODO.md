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

## Other open items
- [ ] Atmosphere images (max 3: hero, closing, work). None added yet. Source only from Unsplash or Pexels, see IMAGE-CREDITS.md. Until then those areas are plain dark panels.
- [ ] Atmosphere images must be downloaded by hand (automatic download from Unsplash is blocked). Save as atmosphere-source/ files named for the slot, then run scripts/make-photos.py.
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
- [ ] The owner to confirm the POPIA wording on the Privacy page and the contact form (no data stored, no cookies, WhatsApp hand-off) and the one footer line that names the owner.
- [ ] The contact form opens WhatsApp for now. A real form service can be added later if emails are wanted.
