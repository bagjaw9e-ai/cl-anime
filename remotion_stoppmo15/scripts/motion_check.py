"""Cari loncatan, beku, dan cut yang hilang: python3 scripts/motion_check.py [file]. Beda antar frame (RGB 135x240, tanpa area badge) vs tetangganya; batas shot dari src/shots.ts (data/shots.json)."""
import json, subprocess, sys
import numpy as np
f = sys.argv[1] if len(sys.argv) > 1 else 'preview/animatic.mp4'; W, H = 135, 240
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H}:flags=area,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3).astype(np.int16)[:, 52:]
d = np.concatenate([[0], np.abs(np.diff(a, axis=0)).mean((1, 2, 3))]); S = json.load(open('data/shots.json')); S = S if isinstance(S, list) else S['shots']; st = [s['start'] for s in S]
print('frame', len(a), '| median beda', round(float(np.median(d)), 2)); no = [n + 1 for n, s in enumerate(st) if n and d[max(1, s - 1):s + 2].max() < 6]; print('cut tidak terasa di shot:', no or 'tidak ada')
for i in range(3, len(d) - 3):
    nb = np.median(np.r_[d[i - 3:i], d[i + 1:i + 4]])
    if d[i] > 5 and d[i] > nb * 2.6 + 2 and min(abs(i - s) for s in st) > 1: k = max(n for n, s in enumerate(st) if s <= i); print(f'loncat f{i} shot {k + 1}+{i - st[k]} beda {d[i]:.1f} (tetangga {nb:.1f})')
run = 0
for i in range(1, len(d)):
    run = run + 1 if d[i] < 0.05 else 0
    if run == 10: k = max(n for n, s in enumerate(st) if s <= i); print('beku mulai f', i - 9, 'shot', k + 1)
