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
meta = {}
for f, name in MAP.items():
    im = Image.open(os.path.join(SRC, f)).convert("RGB")  # converting drops EXIF and GPS
    w, h = im.size
    sizes = {}
    for target in (800, 1600):
        tw = min(target, w)           # never enlarge a photo
        th = round(h * tw / w)
        if tw in sizes: continue
        r = im.resize((tw, th), Image.LANCZOS) if tw != w else im
        r.save(f"{OUT}/{name}-{target if tw==target else 'full'}.webp", "WEBP", quality=80, method=6)
        sizes[tw] = (f"{name}-{target if tw==target else 'full'}.webp", th)
    meta[name] = {"w": w, "h": h, "files": [{"w": k, "file": v[0], "h": v[1]} for k, v in sorted(sizes.items())]}
json.dump(meta, open("scripts/photo-meta.json", "w"), indent=1)
print(json.dumps({k: [x["w"] for x in v["files"]] for k, v in meta.items()}))
