"""Rangkai panel CharSheet (preview/tmp/sheet/element-XX.png) + 2 crop frame referensi (tanpa area watermark)
-> preview/character_3d_sheet.png. Urutan panel = PANELS di src/CharSheet.tsx (4 turnaround, 20 ekspresi, 22 pose)."""
import re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
R = Path(__file__).resolve().parents[1]
src = (R / 'src/CharSheet.tsx').read_text()
exprs = re.findall(r"^  (\w+): \{eyes", (R / 'src/three/character/expressions.ts').read_text(), re.M)
poses = re.findall(r"\{label: '([a-z_]+)', pose: '\1'", src)
labels = ['DEPAN', '3/4', 'SAMPING', 'BELAKANG'] + exprs + poses
files = sorted((R / 'preview/tmp/sheet').glob('element-*.png'), key=lambda p: int(re.findall(r'\d+', p.name)[0]))
assert len(files) == len(labels), (len(files), len(labels))
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
BG, INK, GOLD, PUR = (34, 26, 52), (245, 240, 255), (255, 194, 61), (59, 42, 92)
W = 2040; PW, PH = 324, 432; EW, EH = 198, 264
rows_pose = (len(poses) + 5) // 6
H = 120 + 60 + PH + 40 + 60 + 2 * (EH + 34) + 40 + 60 + rows_pose * (PH + 40) + 40
im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
d.text((40, 34), 'KARAKTER PRIA 3D — ToonMan3D · @remotion/three · toon 4 tingkat + outline inverted hull', font=F(32), fill=GOLD)
d.text((40, 84), 'kepala bola ±45% · wajah decal canvas · rambut hitam belah samping bervolume · hoodie NAVY #1F2747 · gelang manik kayu kanan · sepatu putih', font=F(21), fill=INK)
def label(x, y, t, w, size=22):
    f = F(size); tw = d.textlength(t, font=f)
    while tw > w - 8 and size > 12: size -= 1; f = F(size); tw = d.textlength(t, font=f)
    d.text((x + (w - tw) / 2, y), t, font=f, fill=INK)
def section(y, t):
    d.rounded_rectangle((40, y, 40 + d.textlength(t, font=F(28)) + 40, y + 46), 14, fill=PUR, outline=GOLD, width=3)
    d.text((60, y + 8), t, font=F(28), fill=GOLD)
y = 140
section(y, 'REFERENSI (gaya) vs TURNAROUND 4 SUDUT'); y += 60
ref = R / 'preview/ref'
crops = [(Image.open(ref / 'f_002.jpg'), (88, 330, 438, 797)), (Image.open(ref / 'f_019.jpg'), (130, 250, 530, 783))]
x = 40
for k, (img, box) in enumerate(crops):
    c = img.crop(box).resize((PW, PH)); im.paste(c, (x, y))
    d.rectangle((x - 3, y - 3, x + PW + 2, y + PH + 2), outline=GOLD, width=3)
    label(x, y + PH + 6, 'REF (gaya saja)' if k == 0 else 'REF close-up', PW); x += PW + 12
x += 20
for i in range(4):
    im.paste(Image.open(files[i]).resize((PW, PH)), (x, y)); label(x, y + PH + 6, labels[i], PW); x += PW + 12
y += PH + 40 + 20
section(y, f'EKSPRESI DECAL ({len(exprs)}) — ganti tekstur wajah 2-3 frame'); y += 60
for i, n in enumerate(exprs):
    cx = 40 + (i % 10) * (EW + 2); cy = y + (i // 10) * (EH + 34)
    im.paste(Image.open(files[4 + i]).crop((60, 40, 480, 600)).resize((EW, EH)), (cx, cy)); label(cx, cy + EH + 4, n, EW, 18)
y += 2 * (EH + 34) + 40
section(y, f'22 POSE BARU (rig joint + props genggam; perabot = stand-in abu-lavender)'); y += 60
for i, n in enumerate(poses):
    cx = 40 + (i % 6) * (PW + 8); cy = y + (i // 6) * (PH + 40)
    im.paste(Image.open(files[4 + len(exprs) + i]).resize((PW, PH)), (cx, cy)); label(cx, cy + PH + 6, n, PW, 18)
out = R / 'preview/character_3d_sheet.png'; im.save(out, optimize=True)
print(out, im.size)
