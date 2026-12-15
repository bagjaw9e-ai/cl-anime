# Gabung 3 bagian character sheet (suami, istri, otak) -> preview/character_sheet.png (lebar 1600) + bagian resolusi penuh.
import sys
from PIL import Image
src = sys.argv[1] if len(sys.argv) > 1 else '.'
parts = [Image.open(f'{src}/cs_{c}.png').convert('RGB') for c in 'MWB']
for c, im in zip(['suami', 'istri', 'otak'], parts):
    im.save(f'preview/character_sheet_{c}.png', optimize=True)
W = 1600
rs = [im.resize((W, round(im.height * W / im.width)), Image.LANCZOS) for im in parts]
out = Image.new('RGB', (W, sum(r.height for r in rs) + 40 * (len(rs) - 1)), (4, 5, 8))
y = 0
for r in rs:
    out.paste(r, (0, y)); y += r.height + 40
out.save('preview/character_sheet.png', optimize=True)
print(out.size)
