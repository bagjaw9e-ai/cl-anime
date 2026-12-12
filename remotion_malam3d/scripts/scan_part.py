"""Cek frame rusak (render transien: frame kosong/putih atau dinding/ruangan hilang) pada potongan render final:
bandingkan tiap frame (gray 54x96) dengan animatic + lonjakan kecerahan. Pakai: python3 scripts/scan_part.py out/parts/final_p1.mp4 826"""
import subprocess, sys
import numpy as np
W, H = 54, 96
def gray(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'scale={W}:{H},format=gray', '-vsync', '0', '-f', 'rawvideo', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H * W).astype(float)
part, off = sys.argv[1], int(sys.argv[2])
a = gray(part); ref = gray('preview/animatic.mp4')[off:off + len(a)]
d = np.abs(a - ref).mean(1); ya = a.mean(1)
jump = np.r_[0, np.abs(np.diff(ya))]
bad = np.where((d > 12) | (ya < 6) | (ya > 235) | (a.std(1) < 2))[0]
rng = []
for i in bad:
    if rng and i - rng[-1][1] <= 2: rng[-1][1] = i
    else: rng.append([i, i])
print(f'{part}: {len(a)} frame (global {off}-{off + len(a) - 1}), beda vs animatic median {np.median(d):.1f}, maks {d.max():.1f}')
for s, e in rng:
    print(f'  beda besar global {off + s}-{off + e}: beda maks {d[s:e + 1].max():.1f}, luma final {ya[s:e + 1].mean():.0f} vs animatic {ref[s:e + 1].mean():.0f}')
sp = [off + int(i) for i in np.where(jump > 30)[0]]
print('  lonjakan kecerahan >30 (cek transisi):', sp)
