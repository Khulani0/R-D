// Mood images only (sea, timber grain). They are NOT our work and are never shown in the showcase,
// tile grid or Selected Work, and never captioned as a job. Alt text is always empty (decorative).
// Each slot renders ONLY when its file exists (see scripts/make-photos.py, folder atmosphere-source/).
// Credits go in IMAGE-CREDITS.md. Slots: hero, closing, work. Maximum 3 images.
import meta from "../../scripts/photo-meta.json";
const slots = { hero: "atmo-hero", closing: "atmo-closing", work: "atmo-work" } as const;
export type Slot = keyof typeof slots;
export const atmo = (slot: Slot) => ((meta as any)[slots[slot]] ?? null) as null | { w: number; h: number; files: { w: number; h: number; file: string }[] };
