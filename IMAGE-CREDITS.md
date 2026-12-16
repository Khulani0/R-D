# Image credits

## Atmosphere images (mood only)
Two Unsplash photos are used as dark backgrounds. They are not our work and are never shown in the Recent work section, the tile grid or Selected Work, never captioned, and always have empty alt text. The licence for both is the Unsplash licence (free for commercial use, attribution not required, recorded here anyway). The photo IDs come from the file names; the URLs below follow the usual Unsplash pattern and are **unverified** (not opened, because automatic access to Unsplash is blocked).

| Slot | Photographer | Unsplash photo ID | Likely URL (unverified) | Licence | Used on the site | Source file in this repo |
|---|---|---|---|---|---|---|
| hero | Marek Piwnicki | FXrr0vo8sZg | https://unsplash.com/photos/FXrr0vo8sZg | Unsplash licence | Home page hero background, under a heavy dark-blue tint | atmosphere-source/atmo-hero.jpg (from marek-piwnicki-FXrr0vo8sZg-unsplash.jpg) |
| closing | Windowseat Photography | 7YNqL0anSZk | https://unsplash.com/photos/7YNqL0anSZk | Unsplash licence | Closing call-to-action panel and footer background (the footer uses a mirrored copy so the two join without a seam) | atmosphere-source/atmo-closing.jpg (from windowseat-photography-7YNqL0anSZk-unsplash.jpg) |

Note on the hero photo: it shows a small lit ship on the horizon. That is a small exception to the old "no boats" rule, approved by the owner's brief. The ship is faint under the tint and is not identifiable.

### Tested and left out
- **Marcel Strauss, dark timber grain (Unsplash ID d8Dj2oxBwGc):** tried as a faint texture on the Build page header only. Under a heavy blue tint it turned the header a muddy grey-charcoal, busier and colder than every other page, and it was the heaviest file (430 KB at 2400px). Left out. The file is not in the repo or the build.
- **Rosario Fernandes (JbIVdyHQjbs):** reserve for the hero. Not needed, the Marek photo works. Not copied into the repo.

### How the files are made
Originals are kept in `atmosphere-source/` (not copied into the site). `python3 -I scripts/make-photos.py` converts them to webp at 800, 1600 and 2400 pixels wide (quality 70, metadata stripped) in `public/images/`. Only those webp files reach the build.

## Photos of our work
All other images are the business's own photos. See PHOTO-AUDIT.md.
