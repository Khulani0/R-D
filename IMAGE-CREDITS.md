# Image credits

## Atmosphere images (mood only, temporary stock photos)
Six Unsplash photos are used as dark backgrounds. They are **stock photos, not our work**. They are never shown in Recent work, the service cards, Selected Work or any caption, and always have empty alt text. They are temporary: the swap list is in TODO.md. The licence for all six is the Unsplash licence (free for commercial use, attribution not required, recorded here anyway). The photo IDs come from the file names. The URLs follow the usual Unsplash pattern and are **unverified** (not opened, because automatic access to Unsplash is blocked).

Which image sits where is set in one file: `src/config/atmosphere.ts`.

| Slot | Photographer | Unsplash photo ID | Likely URL (unverified) | Used on the site | Source file in this repo |
|---|---|---|---|---|---|
| atmo-hero (hero) | Marek Piwnicki | FXrr0vo8sZg | https://unsplash.com/photos/FXrr0vo8sZg | Home page hero background | atmosphere-source/atmo-hero.jpg (marek-piwnicki-FXrr0vo8sZg-unsplash.jpg) |
| atmo-closing (closing) | Windowseat Photography | 7YNqL0anSZk | https://unsplash.com/photos/7YNqL0anSZk | Closing call-to-action panel and footer on every page (the footer uses a mirrored copy) | atmosphere-source/atmo-closing.jpg (windowseat-photography-7YNqL0anSZk-unsplash.jpg) |
| atmo-marine (marine) | Michael Held | HvIdCs2aU-k | https://unsplash.com/photos/HvIdCs2aU-k | Marine page header. Cropped to a wide band (deck, sail, sea and a distant ship). | atmosphere-source/atmo-marine.jpg (michael-held-HvIdCs2aU-k-unsplash.jpg) |
| atmo-build (build) | Conor Sexton | hRemch0ZDwI | https://unsplash.com/photos/hRemch0ZDwI | Build page header. Cropped to a wide band of calm dark sea. | atmosphere-source/atmo-build.jpg (conor-sexton-hRemch0ZDwI-unsplash.jpg) |
| atmo-work (work) | Rafael Garcin | 2Y97MbpjRnw | https://unsplash.com/photos/2Y97MbpjRnw | Selected Work page header. Cropped to the left 60% so the small sailboat sits to the right of the title. | atmosphere-source/atmo-work.jpg (rafael-garcin-2Y97MbpjRnw-unsplash.jpg) |
| atmo-contact (contact) | Nico Smit | fF9PLQNz7IA | https://unsplash.com/photos/fF9PLQNz7IA | Contact page header. Portrait photo cropped to a landscape band from the upper part (mountain, harbour roofs). The black rope at the bottom and the ship with a readable name are cropped out. | atmosphere-source/atmo-contact.jpg (nico-smit-fF9PLQNz7IA-unsplash.jpg) |

Notes
- The hero photo has a small lit ship far away on the horizon. It is not identifiable. The Marine header has a distant cargo ship and the Selected Work header a tiny sailboat. None has a readable name or a person.
- The Contact crop still has distant buildings with tiny signs. At the size shown, under the heavy dark-blue tint, none can be read. Real client photos should replace these anyway.
- Real client photos should replace all six when they exist (see TODO.md).

### Tested and left out
- **Marcel Strauss, dark timber grain (d8Dj2oxBwGc):** tried on the Build header. Under the blue tint it turned the header a muddy grey-charcoal, busier and colder than the other pages. Left out. Build now uses the Conor Sexton sea.
- **Reserve photos** (Markus Voetter s12s4dZSwLk with a "THE SHED" sign, Max Larochelle vNOf1uNGPA4): not needed, not copied into the repo.

### How the files are made
Originals are kept in `atmosphere-source/` and never published. `python3 -I scripts/make-photos.py` crops them (crops are set in the script, crop only, never upscaled), converts them to webp at 800, 1600 and up to 2400 pixels wide (quality 70, metadata stripped) and writes them to `public/images/`. Only those webp files reach the build.

## Photos of our work
All other images are the business's own photos. See PHOTO-AUDIT.md.
