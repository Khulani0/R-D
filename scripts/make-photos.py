# Makes web .webp versions from photos-original. Originals are never changed.
# Run: python3 -I scripts/make-photos.py
import os, json
from PIL import Image
SRC = "photos-original"
OUT = "public/images"
MAP = {
 "Honey-Toned Under-Stair Storage Bench.png": "understair-storage-bench",
 "Marine_Cabin_Selfie_Enhanced_09.jpg": "richard-selfie-boat-cabin",
 "Marine_Electrical_Equipment_Enhanced_07.jpg": "marine-electrical-panel-victron",
 "Marine_Electrical_Installation_Enhanced_08.jpg": "marine-electrical-board-assembly",
 "Marine_Electrical_Panel_Enhanced_05.jpg": "marine-electrical-panel-garmin",
 "Marine_Electrical_Wiring_Enhanced_10.jpg": "marine-wiring-looms-red",
 "Marine_Electrical_Workshop_Portrait_Enhanced_14.jpg": "marine-wiring-loom-workshop",
 "Marine_Tiling_Work_Enhanced_11.jpg": "tiling-large-tile-levelling",
 "Marine_Tiling_Work_Enhanced_12.jpg": "tiling-wall-ladder",
 "Marine_Timber_Roof_Frame_Enhanced_13.jpg": "timber-roof-frame",
 "Marine_Woodwork_Galley_Enhanced_15.jpg": "marine-galley-joinery",
 "Modern Kitchen Selfie with Wooden Dresser.png": "richard-selfie-kitchen",
 "RD_Marine_Cabinetry_Room_Enhanced_04.jpg": "cabinetry-built-in-living-room",
 "Warm Wood Murphy Bed Room.png": "murphy-bed-built-in",
 "Warm Wooden Floating Staircase Corner.png": "staircase-timber-winder",
}
# Cleaned versions (made by scripts/clean-photos.py). Saved under NEW names; the plain-named versions above stay for before/after.
CLEAN = {n: f"photos-cleaned/{n}.png" for n in [
 "marine-electrical-panel-victron-clean", "marine-electrical-panel-garmin-clean",
 "marine-wiring-looms-red-clean", "cabinetry-built-in-living-room-clean"]}
meta = {}
TARGETS = (480, 800, 1200, 1600)
for f in os.listdir(OUT):
    if f.endswith(".webp"): os.remove(os.path.join(OUT, f))
jobs = [(os.path.join(SRC, f), n) for f, n in MAP.items()] + [(p, n) for n, p in CLEAN.items()]
for path, name in jobs:
    im = Image.open(path).convert("RGB")  # converting drops EXIF and GPS
    w, h = im.size
    # Never enlarge: use each target below the real width, plus the real width (capped at 1600).
    ws = sorted({t for t in TARGETS if t < w} | {min(w, 1600)})
    files = []
    for tw in ws:
        th = round(h * tw / w)
        r = im if tw == w else im.resize((tw, th), Image.LANCZOS)
        fn = f"{name}-{tw}.webp"
        r.save(os.path.join(OUT, fn), "WEBP", quality=80, method=6)
        files.append({"w": tw, "h": th, "file": fn})
    meta[name] = {"w": w, "h": h, "files": files}
json.dump(meta, open("scripts/photo-meta.json", "w"), indent=1)
print({k: [x["w"] for x in v["files"]] for k, v in meta.items()})
