# Only photos that passed PHOTO-AUDIT.md are processed. Cut photos stay in photos-original and get no web version.
# Makes web .webp versions from photos-original. Originals are never changed.
# Run: python3 -I scripts/make-photos.py
import os, json
from PIL import Image
SRC = "photos-original"
OUT = "public/images"
MAP = {
 "Honey-Toned Under-Stair Storage Bench.png": "understair-storage-bench",
 "Marine_Electrical_Wiring_Enhanced_10.jpg": "marine-wiring-looms-red",
 "Marine_Woodwork_Galley_Enhanced_15.jpg": "marine-galley-joinery",
 "Warm Wood Murphy Bed Room.png": "murphy-bed-built-in",
 "Warm Wooden Floating Staircase Corner.png": "staircase-timber-winder",
}
# Cleaned versions (made by scripts/clean-photos.py). Saved under NEW names; the plain-named versions above stay for before/after.
CLEAN = {n: f"photos-cleaned/{n}.png" for n in [
 "marine-wiring-looms-red-clean", "understair-storage-bench-clean"]}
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

# Atmosphere images (mood only, never shown as our work). Drop licensed files in atmosphere-source/ as atmo-<name>.jpg.
ATMO = "atmosphere-source"
if os.path.isdir(ATMO):
    for f in sorted(os.listdir(ATMO)):
        if not f.lower().endswith((".jpg", ".jpeg", ".png", ".webp")): continue
        name = os.path.splitext(f)[0]
        im = Image.open(os.path.join(ATMO, f)).convert("RGB")
        w, h = im.size
        ws = sorted({t for t in (800, 1200, 1600, 2000) if t < w} | {min(w, 2400)})
        files = []
        for tw in ws:
            th = round(h * tw / w)
            r = im if tw == w else im.resize((tw, th), Image.LANCZOS)
            fn = f"{name}-{tw}.webp"; r.save(os.path.join(OUT, fn), "WEBP", quality=78, method=6)
            files.append({"w": tw, "h": th, "file": fn})
        meta[name] = {"w": w, "h": h, "files": files}
    json.dump(meta, open("scripts/photo-meta.json", "w"), indent=1)
