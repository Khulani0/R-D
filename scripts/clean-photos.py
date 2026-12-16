# Honest clean-up of four flagged photos. Originals in photos-original are never touched.
# Allowed here: crop, levels/exposure, contrast, white balance, noise reduction, gentle sharpening.
# Nothing is added, removed, replaced or generated. No upscaling.
# Needs numpy and opencv-python-headless (see TESTING notes). Run: python scripts/clean-photos.py
import cv2, numpy as np, os
SRC, OUT = "photos-original", "photos-cleaned"

def levels(img, lo=0.4, hi=99.6, gamma=1.0, per_channel=False):
    f = img.astype(np.float32)
    if per_channel:
        out = np.empty_like(f)
        for c in range(3):
            a, b = np.percentile(f[..., c], [lo, hi]); out[..., c] = (f[..., c]-a)/(b-a)
    else:
        a, b = np.percentile(f, [lo, hi]); out = (f-a)/(b-a)
    out = np.clip(out, 0, 1) ** (1/gamma)
    return (out*255).astype(np.uint8)

def denoise(img, h=3, hc=3):
    return cv2.fastNlMeansDenoisingColored(img, None, h, hc, 7, 21)

def sharpen(img, amount=0.5, sigma=1.2):
    blur = cv2.GaussianBlur(img, (0,0), sigma)
    return cv2.addWeighted(img, 1+amount, blur, -amount, 0)

def clahe(img, clip=1.6, grid=6):
    lab = cv2.cvtColor(img, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=clip, tileGridSize=(grid, grid)).apply(l)
    return cv2.cvtColor(cv2.merge([l, a, b]), cv2.COLOR_LAB2BGR)

def rotate(img, deg):
    h, w = img.shape[:2]
    M = cv2.getRotationMatrix2D((w/2, h/2), deg, 1)
    return cv2.warpAffine(img, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)

def run(src, name, crop, steps):
    im = cv2.imread(os.path.join(SRC, src))
    x0, y0, x1, y1 = crop
    im = im[y0:y1, x0:x1]
    for s in steps: im = s(im)
    cv2.imwrite(os.path.join(OUT, name + ".png"), im)
    print(name, im.shape[1], "x", im.shape[0])

# Victron hero: crop the empty upper wall, lift the dim exposure, neutral white balance, light denoise, gentle sharpen.
run("Marine_Electrical_Equipment_Enhanced_07.jpg", "marine-electrical-panel-victron-clean",
    (0, 200, 1070, 1070),
    [lambda i: levels(i, 0.5, 99.7, gamma=1.12, per_channel=True), lambda i: denoise(i, 4, 4),
     lambda i: sharpen(i, 0.55, 1.4)])
# Garmin: crop inside the panel frame so no white door frame or blank corner is left (crop only, no rotation), recover contrast.
run("Marine_Electrical_Panel_Enhanced_05.jpg", "marine-electrical-panel-garmin-clean",
    (150, 120, 838, 930),
    [lambda i: levels(i, 0.3, 99.0, gamma=1.0), lambda i: clahe(i, 1.5, 6), lambda i: denoise(i, 3, 3),
     lambda i: sharpen(i, 0.45, 1.2)])
# Red looms: crop to avoid the bright glare blob at the right edge.
run("Marine_Electrical_Wiring_Enhanced_10.jpg", "marine-wiring-looms-red-clean",
    (0, 120, 1295, 1224),
    [lambda i: levels(i, 0.2, 99.8, gamma=1.08), lambda i: denoise(i, 3, 3), lambda i: sharpen(i, 0.4, 1.2)])
# Cabinetry room: crop to the timber units, keeping the whole bed unit; the vacuum body falls outside the frame; level the exposure.
run("RD_Marine_Cabinetry_Room_Enhanced_04.jpg", "cabinetry-built-in-living-room-clean",
    (165, 170, 1010, 935),
    [lambda i: levels(i, 0.3, 99.7, gamma=1.0), lambda i: denoise(i, 3, 3), lambda i: sharpen(i, 0.4, 1.2)])
# Under-stair bench: crop to the timber units, leaving out the washing machine, black cable and hose at the right and bottom. No tone change.
run("Honey-Toned Under-Stair Storage Bench.png", "understair-storage-bench-clean",
    (0, 0, 1150, 940), [])
