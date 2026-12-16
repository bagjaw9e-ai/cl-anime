"""QA final video "seribu adegan" -> preview/qa_final.txt. Cek: format (1080x1920, 30 fps, frame = 2819, durasi = VO), audio (true-peak setelah AAC <= -1,
loudness VO vs master, SFX <= 20% VO dari sfx_map), subtitle (maks 3 kata tampil, tanpa tanda baca, 2 baris bila > 820 px dihitung di Subtitle.tsx),
frame kosong/putih (luma per frame), sambungan ONE SHOT (frame 126 vs 127), aset baru (pose 18, SFX tanpa missing)."""
import json, os, re, subprocess, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.path.join(ROOT, 'out/video_seribu_adegan.mp4')
R = []
def ok(c, msg): R.append(('OK  ' if c else 'FAIL') + ' | ' + msg); return c
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', V], capture_output=True, text=True).stdout)
vs = [s for s in pr['streams'] if s['codec_type'] == 'video'][0]; au = [s for s in pr['streams'] if s['codec_type'] == 'audio']
vod = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/voiceover.m4a')], capture_output=True, text=True).stdout)
ok(vs['width'] == 1080 and vs['height'] == 1920, f"resolusi {vs['width']}x{vs['height']} (9:16)")
ok(vs['r_frame_rate'] == '30/1', f"fps {vs['r_frame_rate']}")
ok(int(vs['nb_frames']) == 2819, f"frame {vs['nb_frames']} (= ceil(VO {vod:.3f} dtk x 30))")
dur = float(pr['format']['duration']); ok(abs(dur - vod) < 0.05, f"durasi video {dur:.3f} dtk vs VO {vod:.3f} dtk (selisih {1000 * (dur - vod):.0f} ms, < 1 frame)")
ok(len(au) == 1, 'satu stream audio (VO + SFX, TANPA BGM)')
er = subprocess.run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', er)[-1]); TP = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', er)[-1])
ok(TP <= -1.0, f'true-peak master setelah encode AAC {TP:.1f} dBFS (limiter -1 dBFS)')
R.append(f'INFO | loudness master {I:.1f} LUFS')
m = open(os.path.join(ROOT, 'preview/sfx_map.txt')).read().split('\n')[1]
w = float(re.search(r'SFX terkeras \(jendela 0,4 dtk\) (-?[\d.]+) dB', m).group(1)); mx = int(re.search(r'maks barengan (\d+)', m).group(1))
ok(w <= -13.98, f'SFX terkeras (jendela 0,4 dtk) {w:.1f} dB = {100 * 10 ** (w / 20):.0f}% volume VO (batas 20%); anim 20% / transisi 15% / ambience 10%')
ok(mx <= 3, f'maks SFX barengan {mx} (di luar ambience)')
miss = [l for l in open(os.path.join(ROOT, 'preview/sfx_missing.txt')) if l.strip() and not l.startswith('#') and 'tidak ada' not in l]
ok(not miss, f'SFX missing: {len(miss)} (3 sintesis baru disetujui user)')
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
ok(len(bad) <= 4, f'frame hitam/putih total (10 fps sampel): {len(bad)} {bad[:8]} (fade gelap F1→F2 boleh)')
# sambungan ONE SHOT
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', "select='between(n\\,124\\,129)',scale=270:480,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
s = np.frombuffer(raw, np.uint8).reshape(-1, 480, 270).astype(float); dd = [np.abs(s[i + 1] - s[i]).mean() for i in range(len(s) - 1)]
ok(dd[2] <= min(dd[:2] + dd[3:]) * 1.1, f'ONE SHOT IN→OUT tanpa transisi: beda frame 126→127 {dd[2]:.2f} vs frame tetangga {[round(x, 2) for x in dd]}')
# pose baru
ch = open(os.path.join(ROOT, 'src/components/Character.tsx')).read(); sc = ''.join(open(os.path.join(ROOT, 'src/scenes', f)).read() for f in os.listdir(os.path.join(ROOT, 'src/scenes')))
P18 = ['turning_head_following_passerby', 'tapping_temple_imagining', 'reaching_hand_into_empty_air', 'standing_alone_at_bus_stop', 'leaning_on_parked_car_hood',
       'looking_up_at_billboard', 'counting_on_fingers', 'walking_along_long_road', 'comparing_two_scans_in_hands', 'waving_off_hands_dismissive', 'typing_angry_comment',
       'shrugging_whatever', 'standing_at_gate_yelling', 'kicking_away_small_bicycle', 'pacing_outside_bathroom_window', 'sitting_on_porch_laptop_frozen',
       'standing_hesitant_at_pharmacy_door', 'holding_prescription_paper']
used = [p for p in P18 if p in sc]
poses_in_scenes = set(re.findall(r"'([a-z_]+)'", sc)) & set(re.findall(r"^\s+([a-z_]+): mk\(", ch, re.M))
EXPRS = set(re.findall(r"'([a-z_]+)'", ch[ch.index('export type Expression'):ch.index(';', ch.index('export type Expression'))]))
poses_in_scenes -= EXPRS - set(P18)  # nama yang juga ekspresi (mis. 'thinking') dipakai sebagai ekspresi
ok(len(used) == 18 and poses_in_scenes <= set(P18), f'pose: {len(used)}/18 pose baru dipakai, pose lain di scene: {sorted(poses_in_scenes - set(P18)) or "tidak ada"}')
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA FINAL video seribu adegan (out/video_seribu_adegan.mp4)\n' + '\n'.join(R) + '\n')
print('\n'.join(R))
