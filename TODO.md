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
- [ ] Real domain name. Set `url` in `src/config/site.ts` (it is a placeholder today). It feeds the sitemap, robots.txt and share links.
- [ ] Prices or "from" prices. None are shown. Do not add unless Richard gives them.
- [ ] FAQ answers that need facts we do not have (for example "do you cover my suburb?", "how long does a job take?"). They are not shown.
- [ ] Better photos (see PHOTO-NOTES.md): the Garmin panel, the red wiring looms and the cabinetry room are the weakest. Only the Victron board photo is good enough for the hero, and it is only 1070px wide.
- [ ] Richard to confirm the POPIA wording on the Privacy page and the contact form (no data stored, no cookies, WhatsApp hand-off).
- [ ] The contact form opens WhatsApp for now. A real form service can be added later if Richard wants emails.
