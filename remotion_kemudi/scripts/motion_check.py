"""Cari loncatan & beku di video: python3 scripts/motion_check.py [file]. Beda antar frame (abu-abu 135x240, area adegan) vs tetangganya; transisi yang memang disengaja ditandai."""
import subprocess, sys
import numpy as np
f = sys.argv[1] if len(sys.argv) > 1 else 'preview/animatic.mp4'; W, H = 135, 240
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H}:flags=area,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16); a = a[:, 40:, :]  # tanpa baterai
d = np.abs(np.diff(a, axis=0)).mean((1, 2)); d = np.concatenate([[0], d])
import json
starts = [round((b['start'] if isinstance(b, dict) else b[0]) * 30) for b in json.load(open('data/beats.json'))]  # detik → frame
print('frame', len(a), 'median beda', round(float(np.median(d)), 2), 'kalimat', starts)
for i in range(3, len(d) - 3):
    nb = np.median(np.r_[d[i - 3:i], d[i + 1:i + 4]])
    if d[i] > 7 and d[i] > nb * 2.6 + 2:
        k = max(n for n, s in enumerate(starts) if s <= i); near = min(abs(i - s) for s in starts)
        if near > 2: print(f'loncat f{i} kal {k + 1}+{i - starts[k]} beda {d[i]:.1f} (tetangga {nb:.1f})')
run = 0
for i in range(1, len(d)):
    run = run + 1 if d[i] < 0.12 else 0
    if run == 12: print('beku mulai f', i - 11)
