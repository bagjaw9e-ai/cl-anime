"""Tinjau potongan video. python3 scripts/review.py <folder> <kelipatan> cek                  → frame kosong, kedip, beku, loncatan di dalam shot
                    python3 scripts/review.py <folder> <kelipatan> <keluar.png> <n per shot> <shot> ...  → lembar: 1 baris per shot
kelipatan 2 = animatic 15 fps (komposisi Anim), 1 = render penuh."""
import glob, json, os, re, subprocess, sys, numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
D, K = sys.argv[1], int(sys.argv[2]); T = json.load(open('src/data/timing.json')); P = sorted((tuple(map(int, re.findall(r'(\d+)-(\d+)\.mp4', f)[0])) + (f,)) for f in glob.glob(D + '/*.mp4') if re.search(r'\d+-\d+\.mp4$', f))
def read(f, w, h, a=0, n=None):
    q = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', (f'trim=start_frame={a}:end_frame={a + n},' if n else '') + f'scale={w}:{h}:flags=area', '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(q, np.uint8).reshape(-1, h, w, 3)
def shot(i): return next(s for s in T['shots'] if s['from_'] <= i < s['from_'] + s['dur'])
if sys.argv[3] == 'cek':
    def job(p):
        a, b, f = p; v = read(f, 180, 320).astype(np.int16); out = []; n = b - a + 1
        if len(v) != n: out.append(f'{f}: {len(v)} frame, harusnya {n}')
        for i, x in enumerate(v):
            if x.std() < 12: out.append(f'frame {a+i} (shot {shot((a+i)*K)["n"]}) hampir polos std {x.std():.0f}')
        sh = [shot((a + i) * K)['n'] for i in range(len(v))]; mv = {}
        for i in range(1, len(v)):
            if sh[i] == sh[i - 1]:
                e = np.abs(v[i] - v[i - 1]).max(2); mv.setdefault(sh[i], []).append((e.mean(), a + i))
                if i + 1 < len(v) and sh[i + 1] == sh[i]:
                    e2 = np.abs(v[i + 1] - v[i]).max(2); nb = np.abs(v[i + 1] - v[i - 1]).max(2); q = (np.minimum(e, e2) > 22) & (nb < 10); q = q[1:-1, 1:-1] & q[:-2, 1:-1] & q[2:, 1:-1] & q[1:-1, :-2] & q[1:-1, 2:] & q[:-2, :-2] & q[2:, 2:] & q[:-2, 2:] & q[2:, :-2]; k = int(q.sum()) # hanya bercak utuh ≥ 3x3, bukan garis tipis yang bergeser
                    if k > 25: out.append(f'kedip frame {a+i} (shot {sh[i]}) {k} px')
        return out, mv
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(job, P))
    M = {}
    for o, m in R:
        for q in o: print(' ', q)
        for k, z in m.items(): M.setdefault(k, []).extend(z)
    print(len(P), 'potongan')
    for k in sorted(M):
        z = np.array([q[0] for q in M[k]]); md = np.median(z); j = [f'{q[1]}:{q[0]:.0f}' for q in M[k] if q[0] > max(14, md * 5)]; still = (z < .12).mean()
        if j or still > .15 or md < .25: print(f'  shot {k}: gerak median {md:.2f}, diam {still*100:.0f}%', 'loncatan ' + ' '.join(j) if j else '')
else:
    out, n, S = sys.argv[3], int(sys.argv[4]), list(map(int, sys.argv[5:])); w, h = 216, 384; im = Image.new('RGB', (w * n, (h + 4) * len(S)), 'black'); dr = ImageDraw.Draw(im)
    def cell(q):
        r, c, s = q; i = int(s['from_'] / K + (c + .5) / n * s['dur'] / K); p = next((p for p in P if p[0] <= i <= p[1]), None)
        if p: x = read(p[2], w, h, i - p[0], 1); return r, c, x[0] if len(x) else None, s['n'], i
        return r, c, None, s['n'], i
    with ThreadPoolExecutor(4) as ex:
        for r, c, x, k, i in ex.map(cell, [(r, c, next(s for s in T['shots'] if s['n'] == k)) for r, k in enumerate(S) for c in range(n)]):
            if x is not None: im.paste(Image.fromarray(x), (c * w, r * (h + 4)))
            dr.text((c * w + 4, r * (h + 4) + h - 14), f'{k} · {i}', fill='yellow')
    im.save(out)
