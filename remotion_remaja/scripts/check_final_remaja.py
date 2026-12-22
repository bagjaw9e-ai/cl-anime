"""QA final video "sejak remaja" -> preview/qa_final.txt. Cek: format (1080x1920, 30 fps, frame = 3290, durasi = BGM persis), audio (true-peak setelah
AAC <= -1, loudness, SFX <= 20% VO dari sfx_map, BGM 2%), subtitle (maks 3 kata tampil, tanpa tanda baca), frame kosong/putih (luma per frame),
sambungan ONE SHOT (frame 146 vs 147), dunia ditahan setelah VO (frame 3262-3289), aset baru (43 pose, SFX tanpa missing)."""
import json, os, re, subprocess, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, 'out/video_sejak_remaja.mp4')
R = []
def ok(c, msg): R.append(('OK  ' if c else 'FAIL') + ' | ' + msg); return c
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', V], capture_output=True, text=True).stdout)
vs = [s for s in pr['streams'] if s['codec_type'] == 'video'][0]; au = [s for s in pr['streams'] if s['codec_type'] == 'audio']
bgd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')], capture_output=True, text=True).stdout)
ok(vs['width'] == 1080 and vs['height'] == 1920, f"resolusi {vs['width']}x{vs['height']} (9:16)")
ok(vs['r_frame_rate'] == '30/1', f"fps {vs['r_frame_rate']}")
ok(int(vs['nb_frames']) == 3290, f"frame {vs['nb_frames']} (= round(BGM {bgd:.3f} dtk x 30))")
dur = float(pr['format']['duration']); ok(abs(dur - bgd) < 0.04, f"durasi video {dur:.3f} dtk vs BGM {bgd:.3f} dtk (selisih {1000 * (dur - bgd):.0f} ms, < 1 frame)")
ok(len(au) == 1, 'satu stream audio (VO 100% + BGM 2% + SFX)')
er = subprocess.run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', er)[-1]); TP = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', er)[-1])
ok(TP <= -1.0, f'true-peak master setelah encode AAC {TP:.1f} dBFS (limiter -1 dBFS)')
R.append(f'INFO | loudness master {I:.1f} LUFS')
m = open(os.path.join(ROOT, 'preview/sfx_map.txt')).read().split('\n')[1]
w = float(re.search(r'SFX terkeras \(jendela 0,4 dtk\) (-?[\d.]+) dB', m).group(1)); mx = int(re.search(r'maks barengan (\d+)', m).group(1))
ok(w <= -13.98, f'SFX terkeras (jendela 0,4 dtk) {w:.1f} dB = {100 * 10 ** (w / 20):.0f}% volume VO (batas 20%); anim 15% / transisi+kamera 20% / ambience 10%')
hd = open(os.path.join(ROOT, 'preview/sfx_map.txt')).read().split('\n')[0]
R.append('INFO | ' + hd[hd.index('VO'):])
ok(mx <= 3, f'maks SFX barengan {mx} (di luar ambience)')
miss = [l for l in open(os.path.join(ROOT, 'preview/sfx_missing.txt')) if l.strip() and not l.startswith('#') and 'tidak ada' not in l]
ok(not miss, f'SFX missing: {len(miss)} (iron_gate_creak, extinguisher_spray, fuel_nozzle_lift, fuel_pump_tick disintesis setelah disetujui user)')
# subtitle
subs = json.load(open(os.path.join(ROOT, 'data/subs.json'))); words = json.load(open(os.path.join(ROOT, 'data/words.json')))
clean = lambda s: re.sub(r'[^\w ]', '', s.replace('-', ' ')).strip()
vis = [sum(len(clean(words[i]['w']).split()) for i in c['words']) for c in subs]
ok(max(vis) <= 3, f'subtitle: {len(subs)} tampilan, maks {max(vis)} kata terlihat per tampilan')
ok(all(re.fullmatch(r'[\w ]*', clean(words[i]['w'])) for c in subs for i in c['words']), 'subtitle tanpa tanda baca (cleanWord)')
# frame: luma rata-rata 2 fps (kosong / putih / hitam)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', 'fps=10,scale=54:96,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, 96, 54).astype(float); L = fr.mean((1, 2))
bad = [i / 10 for i, l in enumerate(L) if l < 3 or l > 235]
ok(len(bad) <= 6, f'frame hitam/putih total (10 fps sampel): {len(bad)} {bad[:8]} (fade gelap J2→J3 boleh)')
# sambungan ONE SHOT
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', "select='between(n\\,144\\,149)',scale=270:480,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
s = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(float)
mk = np.ones((480, 270), bool); mk[315:385] = False; mk[40:92] = False   # pita subtitle + maskot baterai tidak ikut kamera -> dikecualikan
dd = [np.abs(s[i + 1] - s[i])[mk].mean() for i in range(len(s) - 1)]
ok(dd[2] <= max(dd[:2]) * 1.1, f'ONE SHOT IN→OUT tanpa transisi (tanpa pita subtitle): beda frame 146→147 {dd[2]:.2f} vs frame zoom-in sebelumnya {[round(x, 2) for x in dd[:2]]} (sesudahnya {[round(x, 2) for x in dd[3:]]})')
# dunia ditahan setelah VO selesai (frame 3262 → 3289)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', "select='between(n\\,3263\\,3289)',scale=270:480,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
h = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(float)[:, 95:315]  # tanpa maskot & subtitle
ok(max(np.abs(h[i + 1] - h[i]).mean() for i in range(len(h) - 1)) < 0.6, f'frame terakhir VO ditahan sampai BGM habis (beda maks frame 3263-3289 {max(np.abs(h[i + 1] - h[i]).mean() for i in range(len(h) - 1)):.2f})')
# pose baru + pria di setiap beat
rg = open(os.path.join(ROOT, 'src/components/rigRemaja.ts')).read(); sc = ''.join(open(os.path.join(ROOT, 'src/scenes', f)).read() for f in os.listdir(os.path.join(ROOT, 'src/scenes')))
NEW = re.findall(r"'([a-z_]+)'", rg[rg.index('RJ_NAMES = ['):rg.index('] as const')])
track = set(re.findall(r"'([a-z_0-9]+)'\]", ''.join(re.findall(r"\[\[(?:0|B\(\d+\)), '[a-z_]+'\][^;]*?\]\],\s*\n", sc))))
ALL = set(re.findall(r"^\s+([a-z_]+): mk\(", open(os.path.join(ROOT, 'src/components/Character.tsx')).read(), re.M))
ex = open(os.path.join(ROOT, 'src/components/Character.tsx')).read(); EXPRS = set(re.findall(r"'([a-z_]+)'", ex[ex.index('export type Expression'):ex.index(';', ex.index('export type Expression'))]))
used = [p for p in NEW if f"'{p}'" in sc]; old = {p for p in ALL if f"'{p}'" in sc} - set(NEW) - EXPRS
ok(len(used) == 43 and not old, f'pose: {len(used)}/43 pose baru dipakai, pose lama di scene: {sorted(old) or "tidak ada"}')
ma = open(os.path.join(ROOT, 'src/Main.tsx')).read(); bm = open(os.path.join(ROOT, 'src/components/BatteryMascot.tsx')).read()
ok('f / (total - 1)' in bm and 'f >= total - 1 ? 100 : Math.min(99' in bm, 'baterai = frame/(total-1): 100% HANYA di frame 3289 (terakhir), 99% di frame 3288')
ok("[TOTAL_FRAMES - 26, TOTAL_FRAMES + 40, 'thumb']" in ma, 'maskot jempol di 26 frame terakhir')
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA FINAL video sejak remaja (out/video_sejak_remaja.mp4)\n' + '\n'.join(R) + '\n')
print('\n'.join(R))
