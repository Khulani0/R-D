import meta from "../../scripts/photo-meta.json";

export type Category = "marine-electrical" | "solar-battery" | "woodwork" | "boat-joinery" | "staircase" | "tiling" | "roof";
// Photos whose subject is electrical work. Used by the tests: only these may sit under a "Marine electrical" label.
export const electricalCategories: Category[] = ["marine-electrical", "solar-battery"];
export const categoryLabel: Record<Category, string> = { "marine-electrical": "Marine electrical", "solar-battery": "Solar and batteries", woodwork: "Woodwork", "boat-joinery": "Boat joinery", staircase: "Staircase", tiling: "Tiling", roof: "Roof frame" };
export interface Photo {
  id: string;
  alt: string;
  caption: string; // describes only what is visible
  category: Category;
}

// Only the photos that passed PHOTO-AUDIT.md. Alt text and captions describe only what can be seen.
export const photos: Photo[] = [
  { id: "staircase-timber-winder", category: "staircase",
    alt: "Timber staircase with turning steps, thick posts, a wooden handrail and a balustrade",
    caption: "Timber staircase with turning steps and a wooden handrail" },
  { id: "murphy-bed-built-in", category: "woodwork",
    alt: "Pine wall unit with a fold-down double bed, a bedside drawer unit and a lamp",
    caption: "Murphy bed in a timber wall unit with bedside drawers" },
  { id: "understair-storage-bench", category: "woodwork",
    alt: "Timber storage built under a sloping stair, with an open shelf and a cupboard door",
    caption: "Timber storage built under a stair, with an open shelf and a cupboard" },
  { id: "marine-garmin-panel", category: "marine-electrical",
    alt: "Electrical panel with a black Garmin unit and plugged-in cables, fuse blocks and terminal strips above a battery",
    caption: "Panel with a Garmin unit, fuse blocks and terminal strips above a battery" },
  { id: "marine-galley-joinery", category: "boat-joinery",
    alt: "Varnished timber cabinet with a striped top and a curved open shelf on its side, in a boat galley",
    caption: "Varnished timber cabinet with a curved open shelf in a boat galley" },
  { id: "marine-wiring-looms-red", category: "marine-electrical",
    alt: "Rows of circuit breakers on a black panel with bundles of red cables tied with black cable ties, and a control unit on the right",
    caption: "Red cable bundles tied onto a black breaker panel" },
];

export const byId = (id: string) => {
  const p = photos.find((x) => x.id === id);
  if (!p) throw new Error("Unknown photo: " + id);
  return p;
};
export const files = (id: string) => (meta as any)[id] as { w: number; h: number; files: { w: number; h: number; file: string }[] };
export const gallery = photos;
