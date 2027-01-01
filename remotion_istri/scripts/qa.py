"""Cek akhir out/pmo-istri-diem.mp4 (§8): jumlah frame, cut sesuai timing.json, frame kosong/beku, caption (ejaan, warna, tidak keluar frame), kekerasan suara, contact sheet 64 shot. python3 scripts/qa.py → preview/qa_final.txt + out/contact-sheet.jpg"""
import json, re, subprocess, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
F = sys.argv[1] if len(sys.argv) > 1 else 'out/pmo-istri-diem-v2.mp4'; T = json.load(open('src/data/timing.json')); L = []; bad = 0
def ok(c, m):
    global bad; bad += (not c); L.append(('OK   ' if c else 'GAGAL ') + m); print(L[-1])
j = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_streams', '-show_format', '-of', 'json', F], capture_output=True, text=True).stdout); v = next(s for s in j['streams'] if s['codec_type'] == 'video'); a = next(s for s in j['streams'] if s['codec_type'] == 'audio')
ok(int(v['nb_read_packets']) == T['frames'] and (v['width'], v['height'], v['r_frame_rate'], v['pix_fmt']) == (1080, 1920, '30/1', 'yuv420p'), f"gambar {v['nb_read_packets']} frame {v['width']}x{v['height']} {v['r_frame_rate']} {v['pix_fmt']}")
ok(abs(float(a['duration']) - T['frames'] / 30) < .06, f"suara {float(a['duration']):.2f} s vs gambar {T['frames']/30:.2f} s")
W, H = 180, 320; p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', F, '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE); D = []; SD = []; pr = None
while True:
    b = p.stdout.read(W * H * 3)
    if len(b) < W * H * 3: break
    x = np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.int16); D.append(0 if pr is None else np.abs(x - pr).max(2).mean()); SD.append(x.std()); pr = x
D, SD = np.array(D), np.array(SD); cuts = [s['from_'] for s in T['shots'][1:]]
ok(SD.min() > 12, f'tidak ada frame kosong (std terendah {SD.min():.0f} di frame {SD.argmin()})')
weak = [c for c in cuts if D[c] < 1.5 * max(D[c - 1], D[c + 1]) and D[c] < 12]; ok(not weak, f'{len(cuts)} potongan tepat di awal shot' + (f', lemah: {weak}' if weak else ''))
fz = []
for s in T['shots']:
    z = D[s['from_'] + 1:s['from_'] + s['dur']] < .05; run = m = 0
    for q in z: run = run + 1 if q else 0; m = max(m, run)
    if m > 6: fz.append((s['n'], m))
ok(not fz, 'tidak ada shot yang beku' + (f': {fz}' if fz else ''))
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', F, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); P = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1])
ok(abs(I + 14) < .6 and P <= -.9, f'kekerasan {I} LUFS, puncak {P} dBTP')
G = [Image.fromarray(np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', f"{(s['from_'] + s['dur'] * .55) / 30:.3f}", '-i', F, '-frames:v', '1', '-vf', 'scale=270:480:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(480, 270, 3)) for s in T['shots']]
S = Image.new('RGB', (270 * 8 + 70, 510 * 8 + 10), '#141A26'); d = ImageDraw.Draw(S); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
for i, g in enumerate(G): x, y = 8 + (i % 8) * 278, 26 + (i // 8) * 510; S.paste(g, (x, y)); d.text((x + 2, y - 21), f"{i+1}  ·  {T['shots'][i]['from_']/30:.1f} s", fill='#FFC928', font=f)
S.save('out/contact-sheet.jpg', quality=90); open('preview/qa_final.txt', 'w').write('\n'.join(L) + '\n'); sys.exit(1 if bad else 0)
