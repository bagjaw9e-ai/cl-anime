# Lembar props: 1 render per aset 3D (480x480) + label, grid 6 kolom.
import sys, glob, re
from PIL import Image, ImageDraw, ImageFont
src = sys.argv[1]; out = sys.argv[2]; labels = open(sys.argv[3]).read().strip().split('\n')
fs = sorted(glob.glob(src + '/*.jpeg') + glob.glob(src + '/*.png'), key=lambda p: int(re.findall(r'(\d+)\.\w+$', p)[0]))
n = len(labels); COLS = int(sys.argv[4]) if len(sys.argv) > 4 else 6; S0 = int(sys.argv[5]) if len(sys.argv) > 5 else 360
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30)
f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', max(14, S0 // 20))
M = 16; CH = S0 + S0 // 9 + 8; ROWS = (n + COLS - 1) // COLS
W = COLS * S0 + (COLS + 1) * M; H = 80 + ROWS * CH + (ROWS + 1) * M
S = Image.new('RGB', (W, H), (28, 22, 44)); d = ImageDraw.Draw(S)
d.text((M, 22), f'PROPS SHEET: {n} aset 3D baru (angka = nomor beat storyboard)', font=F, fill=(255, 194, 61))
for i in range(n):
    x = M + (i % COLS) * (S0 + M); y = 80 + M + (i // COLS) * (CH + M)
    S.paste(Image.open(fs[i]).convert('RGB').resize((S0, S0)), (x, y))
    d.text((x + 4, y + S0 + 6), labels[i], font=f2, fill=(255, 241, 207))
S.save(out)
print(S.size)
