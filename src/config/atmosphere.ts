// MOOD IMAGES (temporary stock photos). This is the ONE place that says which image sits where.
// They are not our work: never in Recent work, tile grids or Selected Work, never captioned, always alt="".
// To swap in a real client photo later: put the new file in atmosphere-source/ under the same name
// (atmo-<slot>.jpg), run `python3 -I scripts/make-photos.py`, update IMAGE-CREDITS.md. Nothing else changes.
// A slot with no image renders nothing and the page keeps its plain dark gradient.
import meta from "../../scripts/photo-meta.json";

export interface Tint { from: string; to: string; }
const ink = (a: number) => `rgb(10 16 21 / ${a})`;
const deep = (a: number) => `rgb(15 50 80 / ${a})`;

export const atmoSlots = {
  hero:    { key: "atmo-hero",    pos: "55% 50%", tint: { from: ink(0.62), to: ink(0.72) } },   // Home hero (Marek Piwnicki)
  closing: { key: "atmo-closing", pos: "50% 100%", tint: { from: ink(0.86), to: deep(0.78) } }, // closing panel and footer (Windowseat Photography)
  marine:  { key: "atmo-marine",  pos: "50% 55%", tint: { from: ink(0.88), to: ink(0.9) } },   // Marine page header (Michael Held)
  build:   { key: "atmo-build",   pos: "50% 50%", tint: { from: ink(0.72), to: ink(0.84) } },   // Build page header (Conor Sexton)
  work:    { key: "atmo-work",    pos: "50% 66%", tint: { from: ink(0.72), to: ink(0.84) } },   // Selected Work header (Rafael Garcin)
  contact: { key: "atmo-contact", pos: "50% 45%", tint: { from: ink(0.84), to: ink(0.9) } },    // Contact page header (Nico Smit)
} as const;

export type Slot = keyof typeof atmoSlots;
export const atmo = (slot: Slot) => ((meta as any)[atmoSlots[slot].key] ?? null) as null | { w: number; h: number; files: { w: number; h: number; file: string }[] };
