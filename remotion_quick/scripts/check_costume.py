#!/usr/bin/env python3
"""Cek kostum & warna tempat dari lembar Probe: suami selalu hoodie navy, istri selalu dress kuning, tempat bukan biru/navy & bukan kuning/zaitun, tempat jauh lebih gelap dari dress.
Pakai: python3 scripts/check_costume.py preview/_probe.png"""
import colorsys, json, subprocess, sys
import numpy as np
from PIL import Image
from meta import load, ts
D = ts("import {SHOTS} from './src/shots'; import {ACT} from './src/characterTrack'; console.log(JSON.stringify({s:SHOTS.map((x)=>({n:x.n,bg:x.bg})),a:Object.entries(ACT).map(([k,v])=>[+k,v.who])}))"); S = D['s']; KECIL = load()['cek']['navy_kecil']; bad = []
ok = lambda c, m: (print(('OK   ' if c else 'GAGAL') + ' ' + m), c or bad.append(m))
im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); w = (im.shape[1] + 8) // 16; h = (im.shape[0] + 8) // -(-len(S) * 2 // 16); Y = lambda c: float(np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4) @ [.2126, .7152, .0722]); cell = lambda i: im[(i // 16) * h:(i // 16) * h + h - 8, (i % 16) * w:(i % 16) * w + w - 8]
who = {}; [who.setdefault(k % 100, set()).add(v) for k, v in D['a']]; miss = []; hue = []; con = []
for s in S:
    n = s['n']; b, u = cell(n * 2 - 2), cell(n * 2 - 1); R, G, B = u[..., 0], u[..., 1], u[..., 2]
    navy = (B - R > 14) & (B > 40) & (B < 150) & (R < 90) & (G < 100); yel = (R > 190) & (G > 130) & (G < 225) & (B < 130) & (R - B > 110)
    for k, m, nm in (('m', navy, 'hoodie navy'), ('f', yel, 'dress kuning')):
        if k in who.get(n, ()) and m.mean() < .002 and not (k == 'm' and n in KECIL): miss.append(f"{n} {nm} {m.mean():.4f}")
    H, W = b.shape[:2]; z = b[int(H * .27):int(H * .74)].reshape(-1, 3); c = np.median(z, 0) / 255; hh = colorsys.rgb_to_hsv(*c)[0] * 360; hue.append((n, round(hh)))
    con.append((n, (Y(np.array([244, 186, 52]) / 255) + .05) / (Y(c) + .05)))
ok(not miss, f'kostum: suami hoodie navy & istri dress kuning di semua shot yang ada tokohnya {miss or ""}')
ok(not [q for q in hue if 180 < q[1] < 285], f'tempat tidak ada yang biru/navy'); ok(not [q for q in hue if 34 < q[1] < 95], 'tempat tidak ada yang kuning/mustard/zaitun'); print('     rona tempat:', ' '.join(f'{n}:{x}' for n, x in hue))
ok(min(x for _, x in con) >= 3, f'dress kuning kontras ke tempat ≥ 3:1 di semua shot (paling rendah {min(con, key=lambda q: q[1])[1]:.1f}:1 di shot {min(con, key=lambda q: q[1])[0]})')
m = [n for n in range(1, len(S) + 1) if who.get(n) == {'m'}]; f = [n for n in range(1, len(S) + 1) if who.get(n) == {'f'}]; mf = [n for n in range(1, len(S) + 1) if who.get(n) == {'m', 'f'}]; print(f'     porsi: suami saja {m}, istri saja {f}, berdua {mf}')
print('SEMUA OK' if not bad else f'{len(bad)} GAGAL'); sys.exit(bool(bad))
