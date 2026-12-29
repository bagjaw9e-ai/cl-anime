"""data/words.json + jeda VO -> data/shots.json: 1 frasa (tanda , . ? !) = 1 shot, cut 2 frame sebelum kata pertama frasa berikutnya. Total frame = durasi VO x 30 dibulatkan ke atas (VO tidak terpotong).
Cetak panjang tiap shot + kata@frame lokal untuk menentukan EV / tl. Shot < 12 frame ditandai (terlalu pendek untuk kebaca)."""
import json, math, os, re, subprocess
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); VO = 'public/voiceover.m4a'
w = json.load(open('data/words.json')); S = []; cur = []
for x in w:
    cur.append(x)
    if x['w'][-1] in ',.?!': S.append(cur); cur = []
if cur: S.append(cur)
log = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', VO, '-af', 'silencedetect=noise=-30dB:d=0.05', '-f', 'null', '-'], capture_output=True, text=True).stderr
v = [float(q) for q in re.findall(r'silence_(?:start|end): ([0-9.]+)', log)]; sil = list(zip(v[::2], v[1::2])); on = []
for i, c in enumerate(S):  # awal frasa = akhir jeda terdekat (Whisper sering menaruh awal kata di dalam jeda)
    a = c[0]['s']; pe = S[i - 1][-1]['e'] if i else 0; cand = [q for q in sil if a - .25 < q[1] < a + .4 and q[1] > pe - .12]; on.append(min(cand, key=lambda q: abs(q[1] - a))[1] if cand else a)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', VO], capture_output=True, text=True).stdout); T = math.ceil(dur * 30 - 1e-6); cut = [0] + [round(o * 30) - 2 for o in on[1:]] + [T]
for k, f in json.load(open('data/video.json')).get('cut', {}).items(): cut[int(k) - 1] = f; on[int(k) - 1] = (f + 2) / 30  # koreksi manual: jeda terdekat ternyata letupan konsonan di DALAM kata (dicek di spektrogram)
json.dump([{'n': i + 1, 'start': cut[i], 'end': cut[i + 1], 'onset': round(on[i], 3), 'text': ' '.join(x['w'] for x in c), 'words': [{'w': x['w'], 'f': max(0, round(x['s'] * 30) - cut[i])} for x in c]} for i, c in enumerate(S)], open('data/shots.json', 'w'), ensure_ascii=False, indent=0)
for i, c in enumerate(S): d = cut[i + 1] - cut[i]; print(f"{i + 1:2d} f{cut[i]} ({d} f){' PENDEK' if d < 12 else ''}", ' '.join(f"{x['w']}@{max(0, round(x['s'] * 30) - cut[i])}" for x in c))
print(len(S), 'shot,', T, 'frame, VO', dur, 'dtk')
