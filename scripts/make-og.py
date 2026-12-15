# Makes the social share image (1200x630): dark panel with a soft blue glow, the wordmark, and one real photo.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 1200, 630
bg = Image.new("RGB", (W, H), "#0a1015")
glow = Image.new("RGB", (W, H), "#0a1015")
gd = ImageDraw.Draw(glow)
gd.ellipse([-200, -260, 800, 330], fill="#123c58")
glow = glow.filter(ImageFilter.GaussianBlur(120))
bg = Image.blend(bg, glow, 0.9)
p = Image.open("photos-original/Warm Wooden Floating Staircase Corner.png").convert("RGB")
ph = 470; pw = round(p.width * ph / p.height)
p = p.resize((pw, ph), Image.LANCZOS)
x0 = W - pw - 70
bg.paste(p, (x0, 80))
d = ImageDraw.Draw(bg)
big = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf", 66)
mid = ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf", 32)
d.text((70, 200), "RD Marine", font=big, fill="#ffffff")
d.text((70, 275), "& Build", font=big, fill="#2eb8fa")
d.text((70, 390), "Marine electrical and", font=mid, fill="#cfd8df")
d.text((70, 435), "custom woodwork in Cape Town", font=mid, fill="#cfd8df")
bg.save("public/og-image.png", optimize=True)
