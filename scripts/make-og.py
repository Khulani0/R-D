# Makes the social share image (1200x630) from the Victron panel photo.
from PIL import Image, ImageDraw, ImageFont
W,H=1200,630
im=Image.new("RGB",(W,H),"#0a1c2e")
p=Image.open("photos-original/Marine_Electrical_Equipment_Enhanced_07.jpg").convert("RGB")
s=H/p.height; p=p.resize((round(p.width*s),H)); im.paste(p,(W-p.width,0))
d=ImageDraw.Draw(im)
big=ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",76); mid=ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",34)
d.rectangle([0,0,W-p.width+8,H],fill="#0a1c2e")
d.text((60,190),"RD Marine",font=big,fill="#d9b865")
d.text((60,280),"& Build",font=big,fill="#ffffff")
d.text((60,400),"Marine electrical and",font=mid,fill="#dfe6ec")
d.text((60,445),"custom building in Cape Town",font=mid,fill="#dfe6ec")
im.save("public/og-image.png",optimize=True)
