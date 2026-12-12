#!/bin/bash
# cek framing animatic: scripts/stills.sh "f1,f2,..." out.jpg [kolom]
set -e
FR="$1"; OUT="$2"; COLS="${3:-6}"
rm -rf preview/tmp/stills
REMOTION_STILLS="$FR" npx remotion render src/index.ts BeatStills preview/tmp/stills/s --sequence --image-format=jpeg --jpeg-quality=85 --gl=swangle --log=error
python3 - "$FR" "$OUT" "$COLS" <<'PY'
import sys, glob, re
from PIL import Image, ImageDraw, ImageFont
fr = sys.argv[1].split(','); out = sys.argv[2]; cols = int(sys.argv[3])
fs = sorted(glob.glob('preview/tmp/stills/s/*.jpeg'), key=lambda p: int(re.findall(r'(\d+)\.jpeg$', p)[0]))
W, H = 270, 480; rows = (len(fs) + cols - 1) // cols
S = Image.new('RGB', (cols * (W + 6) + 6, rows * (H + 30) + 6), (20, 16, 30)); d = ImageDraw.Draw(S)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
for i, p in enumerate(fs):
    x = 6 + (i % cols) * (W + 6); y = 6 + (i // cols) * (H + 30)
    S.paste(Image.open(p).resize((W, H)), (x, y + 24)); d.text((x + 4, y + 2), 'f ' + fr[i], font=F, fill=(255, 220, 120))
S.save(out, quality=88); print(S.size)
PY
