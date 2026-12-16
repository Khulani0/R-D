# Photo audit

Every photo was looked at at full size, then judged for the slot it could fill. The bar is high: only clean, sharp, well-lit, professional-looking photos stay. People's faces do not appear on the site (selfies, portraits, and photos where the owner's face is clearly visible).

Scores are 1 to 5 (5 is best) for: **Sharp** (sharpness), **Light** (lighting and exposure), **Comp** (composition), **Res** (resolution for the biggest slot it would fill), **Clean** (freedom from clutter), **Glare** (5 means none). **Total** is out of 10 and is a judgement, not an average. A photo stays only at **7.0 or more** and with no face.

Originals in `photos-original` are untouched. Cut photos get no web version in `public/images`.

| # | Photo | Sharp | Light | Comp | Res | Clean | Glare | Total | Decision | Reasons |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Warm Wooden Floating Staircase Corner (1086 x 1448) | 5 | 5 | 5 | 4 | 5 | 5 | 9.5 | **KEEP** | Sharp, warm even light, strong lines, nothing in the way. Best photo we have. Portrait, so it is shown at about 600px tall or less. |
| 2 | Warm Wood Murphy Bed Room (1448 x 1086) | 5 | 5 | 4 | 5 | 3 | 5 | 9.0 | **KEEP** | Sharp, bright, whole unit visible with the bed down. Minor clutter on the right (cleaning bottles) is real and small. |
| 3 | Honey-Toned Under-Stair Storage Bench (1450 x 1085) | 5 | 5 | 4 | 5 | 3 | 5 | 8.0 | **KEEP (cropped)** | Sharp, good light, clean timber work. Original has a washing machine, a black cable and a hose at the edges. Cropped to 1150 x 940 to leave them out. Still high resolution and looks natural. |
| 4 | Marine Woodwork Galley (1200 x 1600) | 3 | 4 | 4 | 4 | 3 | 4 | 7.5 | **KEEP** | Rich varnished timber with a striped top, shows real craft. Slightly soft and saturated like a phone video frame, and bottles on top. Kept because it is the only strong marine woodwork photo and holds up at 600px. |
| 5 | Marine Electrical Wiring, red looms (1632 x 1224) | 4 | 3 | 4 | 4 | 3 | 2 | 7.5 | **KEEP (cleaned and cropped)** | Neat, tied cable bundles, readable labels, vivid. Bright glare blob at the right cropped out (result 1295 x 1104) and exposure lifted. Only kept after the clean-up. |
| 6 | Marine Electrical Equipment, Victron board (1070 x 1070) | 2 | 2 | 3 | 2 | 3 | 3 | 5.5 | **CUT** | Soft, blown-out top, noisy, only 1070px square. Clean-up helped brightness but cannot add detail. Looks soft on a big hero. Not good enough to lead the site. |
| 7 | Marine Electrical Panel, Garmin (959 x 1280) | 3 | 2 | 3 | 2 | 3 | 1 | 5.0 | **CUT** | Left side washed out. The clean crop is only 790 x 910, too small for a good slot. |
| 8 | Marine Electrical Installation, board assembly (1599 x 906) | 2 | 1 | 2 | 3 | 2 | 3 | 4.0 | **CUT** | Dark, black background, parts bin and a person's head cut off at the edge. A crop would leave a small dim image. |
| 9 | Marine Electrical Workshop Portrait (1198 x 1600) | 3 | 3 | 2 | 4 | 1 | 3 | 3.5 | **CUT** | Portrait of the owner in a busy lounge with stereo equipment. Face visible. |
| 10 | Marine Tiling Work 11 (958 x 1280) | 4 | 4 | 3 | 3 | 3 | 4 | 6.5 | **CUT** | Good light, but the owner's face is visible. Cropping to the wall alone would lose the subject and drop the size. |
| 11 | Marine Tiling Work 12 (958 x 1280) | 4 | 4 | 3 | 3 | 3 | 4 | 6.0 | **CUT** | Same: face visible, cluttered ladder and window grille. |
| 12 | Marine Timber Roof Frame (958 x 1280) | 4 | 4 | 3 | 3 | 2 | 4 | 6.5 | **CUT** | Owner's face visible, rubbish and plastic sheeting below. Cropping out the person leaves a cluttered patio. |
| 13 | RD Marine Cabinetry Room (1280 x 958) | 3 | 2 | 3 | 3 | 1 | 4 | 4.5 | **CUT** | Looks unfinished, vacuum cleaner and cables on the floor. The clean crop is only 845 x 765. |
| 14 | Marine Cabin Selfie (960 x 1280) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | **CUT** | Selfie. Faces stay off the site. |
| 15 | Modern Kitchen Selfie with Wooden Dresser (1086 x 1448) | n/a | n/a | n/a | n/a | n/a | n/a | n/a | **CUT** | Selfie. The dresser is nice but the face fills the corner; a crop that removes it would leave only about 500px of cabinet. |

## Result
Five photos stay. Three show building work (staircase, Murphy bed, under-stair storage) and two show marine work (galley joinery, red wiring looms).

## What this leaves us without
- No photo of tiling, roof frames, solar, batteries and inverters, or boat lights. Those services are still listed in words.
- No marine electrical photo that is both sharp and large. The red looms are the best we have.
- No photo of finished tiling or a roof frame without a person in it.

## Photos to ask for
Photos that would earn a place: a sharp, well-lit shot of a battery and inverter installation, solar panels on a boat, navigation lights, finished tiling, a finished timber roof. Take them in daylight, hold the phone still, shoot the work and not the person, and tidy the area first. Send the original file from the phone, not a copy forwarded through chat, which shrinks it.

## Label audit (photo against label, round 4)
Every place a photo sits next to a label, heading, caption or alt text was checked. Each photo has a `category` in `src/data/photos.ts`.

| Photo | Category | Where it is used now |
|---|---|---|
| Red wiring looms (breaker panel with red cables) | marine-electrical | Home: "Marine electrical" tile. Marine page: top of the page. Selected Work. |
| Boat galley cabinet | boat-joinery | Home: Recent work. Build page: "Joinery on boats". Selected Work. Not on the Marine page, because it is woodwork. |
| Staircase | staircase | Home: top of the page. Build page. Selected Work. |
| Murphy bed | woodwork | Home: Recent work. Build page. Selected Work. |
| Under-stair storage | woodwork | Home: Recent work. Build page. Selected Work. |

Findings and fixes:
- The "Marine electrical" tile showed the boat galley (woodwork). It now shows the red wiring looms.
- The galley moved from the Marine page to the Build page and is called "boat joinery".
- Galley caption said "fold-out seat". That is not clearly visible, so it now says "curved open shelf". The looms alt text said "neatly" and "labelled terminals"; both were replaced with what can be seen (circuit breakers, red cables tied with black ties, a control unit).
- No photo shows twice on one page. The small inset crops in Recent work were removed so a photo is not repeated. Home tiles with no matching photo (Woodwork and building, Staircases, Built-in storage) are now plain panels instead of reusing a photo.
- The Victron board and Garmin panel stay cut (scores 5.5 and 5.0, below the 7.0 bar). The Victron photo is 1070px square and soft, so it is not sharp enough for the big tile. That leaves the red looms as the only electrical photo. Marine electrical needs more photos (see TODO.md).
- Automated test (`tests/e2e.mjs`, "Photos match their labels"): fails if the Marine tile or Marine page hero uses a photo that is not marine-electrical or solar-battery, if any Build tile or the Build page uses an electrical photo, or if a photo shows twice on a page.

## Second look at the Victron board and Garmin panel (round 5)
Rule used: a photo only has to be sharp at the size it is shown, and is never enlarged past its real pixel width. Both were checked at the largest size they would be shown (no more than 560 CSS pixels, and no wider than half their real pixel width, so they stay 1 to 1 on 2x phone screens).

| Photo | Real size | Shown at | Verdict |
|---|---|---|---|
| Garmin panel (cleaned) | 790 x 910 | 395px wide on desktop | **Used** in a medium slot on the Marine page, under the red looms. At this size the Garmin logo, fuse blocks, terminal strips and cable labels are readable. It has some video-style compression and is a little soft on 3x phones, where it is shown at 348 CSS pixels (about 1044 device pixels, so slightly enlarged by the screen). Category: marine-electrical. |
| Victron board (cleaned) | 1070 x 870 | 535px wide (tested) | **Left out.** Even at 535px it looks like a compressed video frame: edges are smeared, the labels on the blue units cannot be read, the top is blown out and a paper edge sits in the corner. It looks soft next to the Garmin photo, so it stays cut. |

Where the electrical photos are now: red looms (Marine page hero, Home "Marine electrical" tile, Selected Work), Garmin panel (Marine page, "Panels and equipment"). Neither is in a large tile. No photo repeats on a page. It also appears on Selected Work, which lists every kept photo (six now).

## Garmin photo reprocessed (round 8)
The earlier crop (790 x 910) left a white wedge of the door frame at one edge. It was reprocessed from the same original (`Marine_Electrical_Panel_Enhanced_05.jpg`, 959 x 1280, the only copy in photos-original). Crop only, no rotation and no fill: 688 x 810, nothing blank at any corner. Edits are the same honest ones as before (levels, local contrast, light noise reduction, gentle sharpening). It is shown at no more than half its width (344px), so it is never enlarged. The Victron board and both tiling photos stay out, and no photo with a person is used.
