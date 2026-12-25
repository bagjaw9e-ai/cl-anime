"""preview/illustration_sheet.png: 26 adegan asli (Main, 1 frame per kalimat, lengkap dengan overlay) + lembar komponen/ilustrasi/tone.
arg 'ui' = hanya render ulang lembar komponen (adegan memakai cache preview/_sh)."""
import glob, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
FR = {1: 6, 2: 242, 3: 380, 4: 640, 5: 766, 6: 850, 7: 940, 8: 1012, 9: 1214, 10: 1352, 11: 1425, 12: 1580, 13: 1685, 14: 1734, 15: 1800, 16: 2120, 17: 2241, 18: 2325, 19: 2381, 20: 2522, 21: 2648, 22: 2860, 23: 3026, 24: 3168, 25: 3355, 26: 3530}
NM = {1: 'HP nyala di saku beskap', 2: 'ngelirik HP di meja kue', 3: 'janji sambil nyembunyiin HP', 4: 'tenggelam di sofa + stiker', 5: 'status ganti, notif sama', 6: 'pola kebawa masuk rumah', 7: 'scroll, istri tidur', 8: 'ketiban RAHASIA', 9: 'laptop diputar + tudung', 10: 'ditanya malah bentak', 11: 'istri kira capek kerja', 12: 'ragu di pinggir kasur', 13: 'berharap gairah naik', 14: 'justru terbalik', 15: 'swipe, respons turun', 16: 'pikiran ke tontonan', 17: 'pikiran ke HP di nakas', 18: 'istri sendirian di teras', 19: 'sang istri', 20: 'hati retak', 21: 'ragu lihat pantulan', 22: 'kartu definisi', 23: 'bukan salahnya', 24: 'nyoret keyakinan lama', 25: 'otak rusak diperban', 26: 'otak pulih saat fajar'}
env = dict(os.environ, COMP='Main', SUB='_sh'); os.makedirs('preview/_sh', exist_ok=True); q = dict(check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
if 'ui' not in sys.argv: subprocess.run(['node', 'scripts/stills_abs.mjs'] + [f's{k:02d}:{v}' for k, v in FR.items()], env=env, **q)
subprocess.run(['node', 'scripts/stills_abs.mjs', 'ui:0'], env=dict(env, COMP='IllustrationSheet'), **q)
fp = glob.glob('public/fonts/*oppins*800*') + glob.glob('public/fonts/*oppins*ExtraBold*') + glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True); F = lambda s: ImageFont.truetype(fp[0], s)
W, cols, cw, ch = 2940, 9, 318, 464; ui = Image.open('preview/_sh/ui.png').convert('RGB'); H = 84 + 3 * (ch + 44) + ui.height
im = Image.new('RGB', (W, H), '#0B0D18'); d = ImageDraw.Draw(im); d.text((24, 18), '26 KALIMAT = 26 ADEGAN (frame asli, 1 per kalimat)', font=F(38), fill='#F3EFE4')
for i, (k, v) in enumerate(FR.items()):
    s = Image.open(f'preview/_sh/s{k:02d}.png').convert('RGB').crop((0, 60, 1080, 1636)).resize((cw, ch), Image.LANCZOS); x, y = 20 + (i % cols) * (cw + 4), 84 + (i // cols) * (ch + 44)
    im.paste(s, (x, y)); d.text((x + 4, y + ch + 6), f'{k}. {NM[k]}', font=F(17), fill='#DDE3F6')
im.paste(ui, (0, H - ui.height)); im.save('preview/illustration_sheet.png', optimize=True); print(im.size)
