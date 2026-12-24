"""preview/illustration_sheet.png: 21 adegan asli (Main, 1 frame per kalimat, lengkap dengan overlay) + lembar komponen/ilustrasi/tone."""
import json, os, subprocess, glob
from PIL import Image, ImageDraw, ImageFont
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
FR = {1: 104, 2: 312, 3: 535, 4: 664, 5: 716, 6: 905, 7: 1080, 8: 1200, 9: 1262, 10: 1364, 11: 1500, 12: 1630, 13: 1768, 14: 1876, 15: 2208, 16: 2386, 17: 2433, 18: 2635, 19: 2850, 20: 2985, 21: 3350}
NM = {1: 'jempol masih swipe', 2: 'ngangkat model otak', 3: 'nguap, kaki di atas widget', 4: 'noleh bolak-balik 2 indikator', 5: 'nangkep badge DOPAMIN', 6: 'ngetuk meteran PUAS', 7: 'swipe kartu carousel', 8: 'nyender, nebak video berikutnya', 9: 'nyisir thumbnail', 10: 'ketiban stiker', 11: 'janji sambil silang jari', 12: 'buka kunci HP lagi', 13: 'balik kartu ronde', 14: 'ketimpa stiker', 15: 'nunjukin jalur baru + profil', 16: 'jalan melingkar', 17: 'gestur berulang', 18: 'keseret ke JALAN KELUAR', 19: 'tangan duluan', 20: 'sembunyi di balik HP', 21: 'duduk sendirian'}
env = dict(os.environ, COMP='Main', SUB='_sh'); os.makedirs('preview/_sh', exist_ok=True)
subprocess.run(['node', 'scripts/stills_abs.mjs'] + [f's{k:02d}:{v}' for k, v in FR.items()], env=env, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
subprocess.run(['node', 'scripts/stills_abs.mjs', 'ui:0'], env=dict(env, COMP='IllustrationSheet'), check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
fp = glob.glob('public/fonts/*oppins*800*') + glob.glob('public/fonts/*oppins*ExtraBold*') + glob.glob('/usr/share/fonts/**/*Bold*.ttf', recursive=True)
F = lambda s: ImageFont.truetype(fp[0], s)
W, cols, cw, ch = 2940, 7, 414, 604; ui = Image.open('preview/_sh/ui.png').convert('RGB'); H = 84 + 3 * (ch + 50) + ui.height
im = Image.new('RGB', (W, H), '#0B0D18'); d = ImageDraw.Draw(im); d.text((24, 18), '21 KALIMAT = 21 ADEGAN (frame asli, 1 per kalimat)', font=F(38), fill='#F3EFE4')
for i, (k, v) in enumerate(FR.items()):
    s = Image.open(f'preview/_sh/s{k:02d}.png').convert('RGB').crop((0, 60, 1080, 1635)).resize((cw, ch), Image.LANCZOS); x, y = 20 + (i % cols) * (cw + 0) + (i % cols) * 1, 84 + (i // cols) * (ch + 50)
    im.paste(s, (x, y)); d.text((x + 6, y + ch + 8), f'{k}. {NM[k]}', font=F(19), fill='#DDE3F6'); d.line([(x + cw, y), (x + cw, y + ch)], fill='#0B0D18', width=4)
im.paste(ui, (0, H - ui.height)); im.save('preview/illustration_sheet.png', optimize=True); subprocess.run(['rm', '-rf', 'preview/_sh']); print(im.size, fp[0])
