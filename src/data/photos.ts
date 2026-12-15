import meta from "../../scripts/photo-meta.json";

export type Category = "marine" | "build";
export interface Photo {
  id: string;
  alt: string;
  caption: string; // describes only what is visible
  category: Category;
  selfie?: boolean;
}

// Alt text and captions describe only what can be seen in each photo.
export const photos: Photo[] = [
  { id: "marine-electrical-panel-victron", category: "marine",
    alt: "White board with blue battery chargers and inverters, red battery switches and neatly run cables",
    caption: "Blue chargers and inverters with red battery switches on a white board" },
  { id: "marine-electrical-panel-garmin", category: "marine",
    alt: "Open locker with a Garmin unit, labelled fuse blocks, wiring and a battery below",
    caption: "Fuse blocks, labelled wiring and a Garmin unit in an open locker" },
  { id: "marine-wiring-looms-red", category: "marine",
    alt: "Bundles of red cables tied neatly onto a black panel with terminals",
    caption: "Red cable bundles tied neatly onto a black panel" },
  { id: "marine-electrical-board-assembly", category: "marine",
    alt: "White board with busbars, fuse blocks and units laid out while a person works at the edge of the photo",
    caption: "Busbars and fuse blocks laid out on a white board" },
  { id: "marine-wiring-loom-workshop", category: "marine",
    alt: "Man seated indoors holding a wiring board with a bundle of black and red cables",
    caption: "Preparing a wiring board with black and red cables" },
  { id: "marine-galley-joinery", category: "marine",
    alt: "Varnished timber cabinet with a striped top and a fold-out seat in a boat galley",
    caption: "Varnished timber cabinet and fold-out seat in a boat galley" },
  { id: "murphy-bed-built-in", category: "build",
    alt: "Pine wall unit with a fold-down double bed, a bedside drawer unit and a lamp",
    caption: "Murphy bed in a timber wall unit with bedside drawers" },
  { id: "staircase-timber-winder", category: "build",
    alt: "Timber staircase with turning steps, thick posts, a wooden handrail and a balustrade",
    caption: "Timber staircase with turning steps and a wooden handrail" },
  { id: "understair-storage-bench", category: "build",
    alt: "Timber storage built under a sloping stair with open shelves and a cupboard door beside a tiled wall",
    caption: "Timber storage built under a stair, with shelves and a cupboard" },
  { id: "cabinetry-built-in-living-room", category: "build",
    alt: "Timber wall unit with a cupboard, a fold-down bed panel and a drawer unit in an open room",
    caption: "Timber wall unit and cabinet in an open room" },
  { id: "tiling-large-tile-levelling", category: "build",
    alt: "Man holding a spirit level against large white marble-look tiles with spacers in the joints",
    caption: "Checking large wall tiles with a spirit level" },
  { id: "tiling-wall-ladder", category: "build",
    alt: "Man on a wooden ladder pressing a large tile onto a wall covered in adhesive ridges",
    caption: "Fixing a large tile to a wall" },
  { id: "timber-roof-frame", category: "build",
    alt: "Man standing on a timber roof frame with a hammer against a blue sky",
    caption: "Building a timber roof frame over a patio" },
  { id: "richard-selfie-boat-cabin", category: "marine", selfie: true,
    alt: "Richard taking a selfie inside a boat cabin with timber trim and a hatch behind him",
    caption: "Richard inside a boat cabin" },
  { id: "richard-selfie-kitchen", category: "build", selfie: true,
    alt: "Richard taking a selfie next to a long timber cabinet run in a kitchen",
    caption: "Richard beside a timber kitchen cabinet run" },
];

export const byId = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error("Unknown photo: " + id);
  return p;
};
// Cleaned versions (id + "-clean") are used on the site when they exist. photo-check reads the raw ids.
export const files = (id: string) => ((meta as any)[id + "-clean"] ?? (meta as any)[id]) as { w: number; h: number; files: { w: number; h: number; file: string }[] };
export const gallery = photos.filter((p) => !p.selfie);
