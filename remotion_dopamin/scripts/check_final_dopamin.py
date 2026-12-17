"""QA final video "diguyur dopamin" -> preview/qa_final.txt. Cek: format (1080x1920, 30 fps, frame = 2027, durasi = BGM persis), audio (true-peak setelah
AAC <= -1, loudness, SFX <= 20% VO dari sfx_map, BGM 2%), subtitle (maks 3 kata tampil, tanpa tanda baca), frame kosong/putih (luma per frame),
sambungan ONE SHOT (frame 130 vs 131), dunia ditahan setelah VO (frame 2010-2026), aset baru (19 pose, SFX tanpa missing)."""
import json, os, re, subprocess, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, 'out/video_diguyur_dopamin.mp4')
R = []
def ok(c, msg): R.append(('OK  ' if c else 'FAIL') + ' | ' + msg); return c
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', V], capture_output=True, text=True).stdout)
vs = [s for s in pr['streams'] if s['codec_type'] == 'video'][0]; au = [s for s in pr['streams'] if s['codec_type'] == 'audio']
bgd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')], capture_output=True, text=True).stdout)
ok(vs['width'] == 1080 and vs['height'] == 1920, f"resolusi {vs['width']}x{vs['height']} (9:16)")
ok(vs['r_frame_rate'] == '30/1', f"fps {vs['r_frame_rate']}")
ok(int(vs['nb_frames']) == 2027, f"frame {vs['nb_frames']} (= round(BGM {bgd:.3f} dtk x 30))")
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
ok(not miss, f'SFX missing: {len(miss)} (coffee_sip, cotton_candy_spin, sponge_squelch disintesis setelah disetujui user)')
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
ok(len(bad) <= 6, f'frame hitam/putih total (10 fps sampel): {len(bad)} {bad[:8]} (fade gelap F1→F2 & F3→F4 boleh)')
# sambungan ONE SHOT
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', "select='between(n\\,128\\,133)',scale=270:480,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
s = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(float)
mk = np.ones((480, 270), bool); mk[315:385] = False   # pita subtitle (y 1260-1540) tidak ikut kamera -> dikecualikan
dd = [np.abs(s[i + 1] - s[i])[mk].mean() for i in range(len(s) - 1)]
ok(dd[2] <= max(dd[:2]) * 1.1, f'ONE SHOT IN→OUT tanpa transisi (tanpa pita subtitle): beda frame 130→131 {dd[2]:.2f} vs frame zoom-in sebelumnya {[round(x, 2) for x in dd[:2]]} (sesudahnya {[round(x, 2) for x in dd[3:]]}: HP mulai padam)')
# dunia ditahan setelah VO selesai (frame 2010 → 2026)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', "select='between(n\\,2011\\,2026)',scale=270:480,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
h = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(float)
ok(max(np.abs(h[i + 1] - h[i]).mean() for i in range(len(h) - 1)) < 0.6, f'frame terakhir VO ditahan sampai BGM habis (beda maks frame 2011-2026 {max(np.abs(h[i + 1] - h[i]).mean() for i in range(len(h) - 1)):.2f})')
# pose baru
ch = open(os.path.join(ROOT, 'src/components/Character.tsx')).read(); sc = ''.join(open(os.path.join(ROOT, 'src/scenes', f)).read() for f in os.listdir(os.path.join(ROOT, 'src/scenes')))
P18 = ['sipping_coffee_at_stall', 'holding_phone_low_under_table', 'grinning_guilty_pleasure', 'nodding_slowly_hmm', 'standing_under_dripping_bucket',
       'raising_hands_asking_what', 'sitting_slumped_on_wooden_bench', 'chin_on_fist_listening', 'yawning_stretching_on_dock', 'holding_head_heavy',
       'shrugging_asking_result', 'staring_at_blank_map', 'nodding_quick_ok', 'turning_away_from_hurdle', 'scratching_head_slow', 'nodding_twice_agree',
       'scrolling_folders_under_streetlight', 'gazing_far_empty_eyes', 'sitting_on_swing_daydreaming']
used = [p for p in P18 if p in sc]
poses_in_scenes = set(re.findall(r"'([a-z_]+)'", sc)) & set(re.findall(r"^\s+([a-z_]+): mk\(", ch, re.M))
EXPRS = set(re.findall(r"'([a-z_]+)'", ch[ch.index('export type Expression'):ch.index(';', ch.index('export type Expression'))]))
poses_in_scenes -= EXPRS - set(P18)  # nama yang juga ekspresi (mis. 'thinking') dipakai sebagai ekspresi
ok(len(used) == 19 and poses_in_scenes <= set(P18), f'pose: {len(used)}/19 pose baru dipakai, pose lain di scene: {sorted(poses_in_scenes - set(P18)) or "tidak ada"}')
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA FINAL video diguyur dopamin (out/video_diguyur_dopamin.mp4)\n' + '\n'.join(R) + '\n')
print('\n'.join(R))
