import meta from "../../scripts/photo-meta.json";

export type Category = "marine" | "build";
export interface Photo {
  id: string;
  alt: string;
  caption: string; // describes only what is visible
  category: Category;
}

// Only the photos that passed PHOTO-AUDIT.md. Alt text and captions describe only what can be seen.
export const photos: Photo[] = [
  { id: "staircase-timber-winder", category: "build",
    alt: "Timber staircase with turning steps, thick posts, a wooden handrail and a balustrade",
    caption: "Timber staircase with turning steps and a wooden handrail" },
  { id: "murphy-bed-built-in", category: "build",
    alt: "Pine wall unit with a fold-down double bed, a bedside drawer unit and a lamp",
    caption: "Murphy bed in a timber wall unit with bedside drawers" },
  { id: "understair-storage-bench", category: "build",
    alt: "Timber storage built under a sloping stair, with an open shelf and a cupboard door",
    caption: "Timber storage built under a stair, with an open shelf and a cupboard" },
  { id: "marine-galley-joinery", category: "marine",
    alt: "Varnished timber cabinet with a striped top and a fold-out seat in a boat galley",
    caption: "Varnished timber cabinet and fold-out seat in a boat galley" },
  { id: "marine-wiring-looms-red", category: "marine",
    alt: "Bundles of red cables tied neatly onto a black panel with labelled terminals",
    caption: "Red cable bundles tied neatly onto a black panel" },
];

export const byId = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error("Unknown photo: " + id);
  return p;
};
// Cleaned versions (id + "-clean") are used on the site when they exist. photo-check reads the raw ids.
export const files = (id: string) => ((meta as any)[id + "-clean"] ?? (meta as any)[id]) as { w: number; h: number; files: { w: number; h: number; file: string }[] };
export const gallery = photos;
