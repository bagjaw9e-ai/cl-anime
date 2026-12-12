# Lembar ruangan: tiap sel = wide (tone dasar) + zoom-in (tone zoom) berdampingan + label.
import sys, glob
from PIL import Image, ImageDraw, ImageFont
src = sys.argv[1]; out = sys.argv[2]
labels = sys.argv[3].split('|'); zl = sys.argv[4].split('|')
fs = sorted(glob.glob(src + '/*.jpeg') + glob.glob(src + '/*.png'), key=lambda p: int(p.rsplit('-', 1)[1].split('.')[0]))
n = len(labels)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 26)
f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
PW, PH = 360, 640; CW = PW * 2 + 12; CH = PH + 56; COLS = 3; ROWS = (n + COLS - 1) // COLS; M = 20
W = COLS * CW + (COLS + 1) * M; H = 90 + ROWS * CH + (ROWS + 1) * M
S = Image.new('RGB', (W, H), (28, 22, 44)); d = ImageDraw.Draw(S)
d.text((M, 24), 'ENVIRONMENT SHEET: 9 ruangan 3D (kiri = wide tone dasar, kanan = zoom-in tone zoom, tempat sama)', font=F, fill=(255, 194, 61))
for i in range(n):
    x = M + (i % COLS) * (CW + M); y = 90 + M + (i // COLS) * (CH + M)
    d.text((x, y), labels[i], font=F, fill=(255, 241, 207))
    for k in range(2):
        im = Image.open(fs[i + k * n]).convert('RGB').resize((PW, PH))
        S.paste(im, (x + k * (PW + 12), y + 40))
    d.text((x + PW + 12 + 8, y + 40 + PH - 28), zl[i], font=f2, fill=(255, 255, 255))
S.save(out, quality=90)
print(S.size)
