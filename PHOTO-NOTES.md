# PHOTO-NOTES

Originals are in `photos-original/` and are never edited. Web versions are in `public/images/` at 480, 800, 1200 and up to 1600px wide (EXIF and GPS removed, quality 80). Photos are never enlarged, so only one reaches 1600px wide. The rest stop at their real size.

| Web name | Original file | What is visible | Category | Selfie? | Quality |
|---|---|---|---|---|---|
| marine-electrical-panel-victron | Marine_Electrical_Equipment_Enhanced_07 | White board with blue battery chargers and inverters, red battery switches, tidy cable runs, breaker box above | Solar and battery (marine electrical) | No | Good. Best photo for the hero. 1070px square. |
| marine-electrical-board-assembly | Marine_Electrical_Installation_Enhanced_08 | White board with busbars, fuse blocks and units laid out. A person's head and hands in the top right corner | Marine electrical | No | Fair. Dark, person cut off at the edge. |
| marine-electrical-panel-garmin | Marine_Electrical_Panel_Enhanced_05 | Open locker with a Garmin unit, fuse blocks, labelled wiring and a battery below | Marine electrical | No | Flag: left side is overexposed and washed out. Usable. |
| marine-wiring-looms-red | Marine_Electrical_Wiring_Enhanced_10 | Many red cables bundled and tied neatly onto a black panel with terminals | Marine electrical | No | Flag: bright glare blob at bottom right. Crop around it. |
| marine-wiring-loom-workshop | Marine_Electrical_Workshop_Portrait_Enhanced_14 | Man in a patterned shirt seated, holding a wiring board with a bundle of black and red cables. Stereo equipment behind | Marine electrical | No (posed photo, not a selfie) | Fair. Busy home background. |
| marine-galley-joinery | Marine_Woodwork_Galley_Enhanced_15 | Varnished timber cabinet with a strip-pattern top and a fold-out seat, in a boat galley | Woodwork (marine) | No | Good. |
| richard-selfie-boat-cabin | Marine_Cabin_Selfie_Enhanced_09 | Man in an orange shirt taking a selfie inside a boat cabin with timber trim and a hatch | About page only | YES | Good. |
| richard-selfie-kitchen | Modern Kitchen Selfie with Wooden Dresser | Man in a grey shirt taking a selfie beside a long timber cabinet run in a kitchen | About page only | YES | Good. |
| murphy-bed-built-in | Warm Wood Murphy Bed Room | Pine wall unit with a fold-down bed, a bedside drawer unit, a lamp, window | Woodwork (Murphy bed, built-in) | No | Good. |
| cabinetry-built-in-living-room | RD_Marine_Cabinetry_Room_Enhanced_04 | Timber wall unit and cabinet in an open room. A vacuum cleaner and cable on the floor | Woodwork (cabinetry) | No | Fair. Looks unfinished, clutter on floor. |
| staircase-timber-winder | Warm Wooden Floating Staircase Corner | Timber stair with turning steps, thick posts, a wooden handrail and a balustrade | Staircase | No | Good. |
| understair-storage-bench | Honey-Toned Under-Stair Storage Bench | Timber storage under a sloping stair: open shelves, a cupboard door, tiled wall | Woodwork (built-in storage) | No | Good. |
| tiling-large-tile-levelling | Marine_Tiling_Work_Enhanced_11 | Man holding a spirit level against large white marble-look tiles, spacers in the joints | Tiling | No (shows him at work) | Good. |
| tiling-wall-ladder | Marine_Tiling_Work_Enhanced_12 | Man on a wooden ladder pressing a large tile onto a wall with adhesive ridges, barred window | Tiling | No (shows him at work) | Good. |
| timber-roof-frame | Marine_Timber_Roof_Frame_Enhanced_13 | Man standing on a timber roof frame with a hammer against a blue sky, patio below | Roof | No (shows him at work) | Good. |

## Notes
- Several originals have "Marine" in the file name but show house work (tiling, roof frame). They are filed under Build.
- The man in the work photos is assumed to be Richard. Captions do not name anyone.
- Only the two photos marked YES are used on the About page. They are not used anywhere else.
- Nothing here is too blurry to use. The weakest are the Garmin panel (washed out), the red looms (glare) and the cabinetry room (clutter). TODO: ask Richard for better versions.

## Where each photo is used (redesign v2)

| Photo | Slots |
|---|---|
| marine-electrical-panel-victron | Home hero (preloaded), showcase job 4, Marine page "Batteries, inverters and solar", gallery |
| murphy-bed-built-in | Showcase job 1, Home Build tile, Build page section, closing panel on Build, gallery |
| staircase-timber-winder | Showcase job 2, Home Staircases tile, Build page hero and section, closing panel, gallery |
| marine-galley-joinery | Showcase job 3, Marine page section, gallery |
| tiling-wall-ladder | Showcase job 5, Build page section, gallery |
| timber-roof-frame | Showcase job 6, home closing panel, Build page section, gallery |
| marine-wiring-loom-workshop | Home Marine tile, Marine page hero, gallery |
| tiling-large-tile-levelling | Home Tiling tile, About closing panel, gallery |
| understair-storage-bench | Build page staircases section, gallery |
| richard-selfie-kitchen | About page hero (selfie, About only) |
| richard-selfie-boat-cabin | About page (selfie, About only) |
| marine-electrical-board-assembly | Marine closing panel (dimmed), Marine "more photos", gallery |
| marine-electrical-panel-garmin | Marine "more photos" and gallery only (weak photo, not in any key slot) |
| marine-wiring-looms-red | Marine "more photos" and gallery only (weak photo, not in any key slot) |
| cabinetry-built-in-living-room | Gallery only (weak photo, not in any key slot) |

Photos flagged weak above are never used in a hero or key slot. Photos show a consistent colour grade (`.photo` class: slightly less saturation, slightly more contrast). Insets in the showcase are real tighter crops of the same photo, never enlarged beyond the source pixels in a way that would look soft at the small display size.

## Clean-up pass (4 flagged photos)
Script: `scripts/clean-photos.py`. Originals in `photos-original` are untouched. Results are saved as new files in `photos-cleaned/` with names ending `-clean`, and web versions are `*-clean-{w}.webp`. The site uses the clean versions; the old web versions stay so `/photo-check` can show before and after.
Only crop, exposure and contrast, white balance, light noise reduction and gentle sharpening. Nothing added, removed, replaced or generated. No upscaling.

| Photo | What was done | Result size |
|---|---|---|
| marine-electrical-panel-victron | Cropped empty upper wall, lifted dim exposure, per-colour levels, light denoise, sharpen | 1070 x 870 |
| marine-electrical-panel-garmin | Cropped away washed-out door frame, local contrast recovery | 790 x 910 |
| marine-wiring-looms-red | Cropped out the glare blob on the right | 1295 x 1104 |
| cabinetry-built-in-living-room | Cropped to the timber units; vacuum body and sofa fall outside the frame. Floor cable and hose remain because they are in the photo | 845 x 765 |

These are still weak sources. The Victron photo is soft (looks like a compressed video frame) and only 1070px wide. A better original is still the real fix.
