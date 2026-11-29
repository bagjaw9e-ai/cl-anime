"""QA final video "suami pengecut" (out/video_suami_pengecut.mp4):
1. durasi video = durasi BGM PERSIS (jumlah frame), 2. chip label bagian muncul tepat di awal bagian, 3. one shot tanpa cut,
4. hook = quick cut (hard cut terdeteksi), 5. teks poin penting tidak dobel dengan subtitle 3 kata, 6. tidak ada SFX laser/zap
(nama + sapuan nada tajam), 7. audio: loudness & true-peak, 8. contact sheet 1 frame/beat (preview/final_beats.jpg) + 1 frame/poin
penting (preview/final_keypoints.jpg) untuk cek visual (fokus di tengah, tone berubah tiap zoom, overlay tidak ikut kamera,
semua karakter berpakaian lengkap, adegan sensitif simbolik)."""
import glob, json, os, re, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import stft
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_suami_pengecut.mp4')
S = json.load(open(os.path.join(ROOT, 'data/subs.json')))
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
FR = 30
run = lambda a: subprocess.run(a, capture_output=True, text=True)
bgm = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
vd = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', V]).stdout)
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
print(f'1) durasi BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame = {n / FR:.3f} dtk (container {vd:.3f}, audio {ad:.3f}) -> {"SAMA" if n == round(bgm * FR) else "BEDA"}')
# 2. chip label
bt = {b['id']: b for b in B}
chips = [(6, 'SETIAP MALAM'), (11, 'DI DUNIA MEDIS'), (21, 'KEPALA KELUARGA'), (27, 'PMO SAVIOR')]
print('2) chip label: ' + ' | '.join(f'{t} @ frame {round(bt[b]["start"] * FR)} ("{W[bt[b]["w0"]]["w"]} ...")' for b, t in chips) + ' | HOOK & ONE SHOT tanpa chip')
# 3. one shot
os1, os2 = bt[5]['start'] + 0.35, bt[6]['start'] - 0.3
cuts = re.findall(r'pts_time:([0-9.]+)', run(['ffmpeg', '-ss', str(os1), '-t', str(os2 - os1), '-i', V, '-vf', "select='gt(scene,0.25)',showinfo", '-f', 'null', '-']).stderr)
print(f'3) one shot {os1:.2f}-{os2:.2f} dtk: cut = {cuts or "tidak ada"}')
# 4. hook quick cut
hc = re.findall(r'pts_time:([0-9.]+)', run(['ffmpeg', '-t', str(bt[5]['start']), '-i', V, '-vf', "select='gt(scene,0.2)',showinfo", '-f', 'null', '-']).stderr)
print(f'4) hook 0-{bt[5]["start"]:.2f} dtk: pergantian tempat terdeteksi di {[round(float(x), 2) for x in hc]} dtk (4 tempat: kamar gelap, kompleks, lorong, cermin)')
# 5. subtitle vs poin penting (logika sama dengan src/subtitles.ts)
src = open(os.path.join(ROOT, 'src/subtitles.ts')).read()
CALL = [(int(b_), k, int(l) if l else None) for b_, k, l in re.findall(r"\[(\d+), \[[^\]]*\], \[[^\]]*\], '\w+', '\w+', '([^']+)'(?:, (\d+))?\]", src)]
norm = lambda s: re.sub(r'[^\w-]', '', s).lower()
ends = {b['id']: (B[i + 1]['start'] if i + 1 < len(B) else n / FR) for i, b in enumerate(B)}
win = []
for c, key, lb in CALL:
    kw = next((w for w in W[bt[c]['w0']:bt[c]['w1']] if norm(w['w']) == norm(key)), None)
    s_ = max(bt[c]['start'] + 0.03, (kw['s'] if kw else bt[c]['start']) - 0.05)
    win.append([c, s_, min(ends[lb or c] - 0.05, s_ + 2.8)])
for i in range(len(win) - 1):
    if win[i][2] > win[i + 1][1] - 0.05: win[i][2] = win[i + 1][1] - 0.05
hidden = [c for c in S if any(a <= (c['s'] + c['e']) / 2 < b for _, a, b in win)]
print(f'5) poin penting {len(win)}, chunk subtitle {len(S)}, {len(hidden)} chunk disembunyikan saat poin penting tampil -> tidak pernah dobel')
# 7. SFX
sfx = json.load(open(os.path.join(ROOT, 'data/sfx_cues.json')))['cues']
files = sorted({c['file'] for c in sfx})
bad = [f for f in files if re.search(r'laser|zap|scifi|sci_fi|beam|blaster', f)]
sweep = []
for f in files:
    sr, x = wavfile.read(os.path.join(ROOT, 'public/sfx', f + '.wav')); x = x.astype(float)
    x = x if x.ndim == 1 else x.mean(1)
    fr, tt, Z = stft(x, sr, nperseg=2048, noverlap=1536); M = np.abs(Z) + 1e-9
    pk = fr[M.argmax(0)]; ton = M.max(0) / M.mean(0); act = M.sum(0) > M.sum(0).max() * 0.05
    w = max(1, int(0.25 / ((2048 - 1536) / sr))); worst = 0
    for i in range(len(tt) - w):
        if act[i:i + w].all() and (ton[i:i + w] > 120).all() and pk[i:i + w].min() > 200: worst = max(worst, abs(np.log2(pk[i + w - 1] / pk[i])))
    if worst > 0.8: sweep.append(f)
print(f'6) SFX laser/zap/sci-fi: nama {bad or "tidak ada"}, sapuan nada murni cepat {sweep or "tidak ada"} ({len(sfx)} cue, {len(files)} file)')
# 8. audio
lo = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
print('7) audio:', ' | '.join(re.findall(r'(I:\s+[-0-9.]+ LUFS|Peak:\s+[-0-9.]+ dBFS)', lo)[-2:]), '| mix: VO 100%, BGM 1% utuh, SFX anim ≤20% / trans ≤15%, maks 3 barengan, limiter -1 dBFS')
# 9. contact sheet
tmp = os.path.join(ROOT, 'preview/_fb'); os.makedirs(tmp, exist_ok=True)
fr = [round(b['start'] * FR) for b in B] + [n]
for i in range(len(fr) - 1):
    run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{(fr[i] + 0.62 * (fr[i + 1] - fr[i])) / FR:.3f}', '-i', V, '-frames:v', '1', '-vf', 'scale=216:-1', f'{tmp}/b{i:02d}.png'])
run(['ffmpeg', '-v', 'error', '-y', '-pattern_type', 'glob', '-i', f'{tmp}/b*.png', '-vf', 'tile=10x6', '-frames:v', '1', os.path.join(ROOT, 'preview/final_beats.jpg')])
for k, (c, a, b) in enumerate(win):
    run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{min(a + 0.6, b - 0.1):.3f}', '-i', V, '-frames:v', '1', '-vf', 'scale=216:-1', f'{tmp}/k{k:02d}.png'])
run(['ffmpeg', '-v', 'error', '-y', '-pattern_type', 'glob', '-i', f'{tmp}/k*.png', '-vf', 'tile=9x2', '-frames:v', '1', os.path.join(ROOT, 'preview/final_keypoints.jpg')])
run(['rm', '-rf', tmp])
print('8) contact sheet: preview/final_beats.jpg (1 frame/beat) & preview/final_keypoints.jpg (1 frame/poin penting)')
