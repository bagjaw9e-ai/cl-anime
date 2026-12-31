# cari frame "berkedip": piksel yang beda dari frame sebelum DAN sesudahnya padahal dua tetangganya sama. python3 scripts/flicker.py a.mp4 [b.mp4 ...]
import subprocess, sys, numpy as np
bad = 0
for p in sys.argv[1:]:
    W, H = 270, 480
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    a = np.frombuffer(r, np.uint8).reshape(-1, H, W, 3).astype(np.int16); out = []
    for i in range(1, len(a) - 1):
        d1 = np.abs(a[i] - a[i - 1]).max(2); d2 = np.abs(a[i] - a[i + 1]).max(2); nb = np.abs(a[i - 1] - a[i + 1]).max(2)
        n = int(((np.minimum(d1, d2) > 22) & (nb < 10)).sum())
        if n > 260: out.append((i, n))
    m = a.reshape(len(a), -1).std(1).min(); bad += len(out)
    print(p, len(a), 'frame · kedip:', out if out else 'tidak ada', '· kontras min %.0f' % m)
sys.exit(1 if bad else 0)
