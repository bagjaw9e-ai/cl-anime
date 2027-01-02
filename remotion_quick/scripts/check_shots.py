#!/usr/bin/env python3
"""Cek semua shot: data (durasi, tempat unik, nada tetangga, entrance zoom in/out selang-seling, depth of field, tilt) + kontras terukur dari render (rona tempat vs rona subjek ≥ 60°, luminans tempat < subjek)."""
import json, subprocess, sys, colorsys, re
import numpy as np
from PIL import Image
from meta import load, ts
M = load(); D = ts("import {SHOTS,TOTAL} from './src/shots'; import {camAt} from './src/cameraTrack'; import {focusAt} from './src/components/dof'; import {SCENES} from './src/illustrations/scenes'; console.log(JSON.stringify({s:SHOTS,T:TOTAL,z:SHOTS.map((q)=>[0,3,6].map((t)=>camAt(q.n,t).s)),f:SHOTS.map((q)=>[0,7,Math.min(20,q.d-1)].map((t)=>focusAt(q.n,t,SCENES[q.n]?.blur))) }))"); S = D['s']; bad = []; ok = lambda c, m: (print(('OK   ' if c else 'GAGAL') + ' ' + m), c or bad.append(m))
ok(S[-1]['end'] == D['T'] == M['total'] and all(a['end'] == b['start'] for a, b in zip(S, S[1:])), f"{len(S)} shot bersambung, total {D['T']} frame")
ok(len({s['bg'] for s in S}) == len(S), f'{len(S)} tempat berbeda'); same = [(a['n'], b['n']) for a, b in zip(S, S[1:]) if a['tone'] == b['tone']]; ex = [tuple(q) for q in M['cek']['nada_sama']]; ok(all(q in ex for q in same), f'nada tempat tidak sama berturut-turut (pengecualian dari brief: {ex or chr(45)}): {same or chr(45)}')
ok(all(not (a['dist'] == b['dist'] == c['dist']) for a, b, c in zip(S, S[1:], S[2:])), 'jarak shot (close/medium/wide) tidak sama 3x berturut: ' + ''.join(x['dist'][0].upper() for x in S))
glow = [x['n'] for x in S if x['hue'] == 318 and x['tone'] in ('maroon', 'wine', 'plum')]; ok(not glow, f'shot dengan glow pink tidak memakai tempat maroon/plum/anggur {glow or chr(45)}')
ok(all(x['ent'] == ('in' if x['n'] % 2 else 'out') for x in S) and all((z[0] < z[1] < z[2]) if x['ent'] == 'in' else (z[0] > z[1] > z[2]) for x, z in zip(S, D['z'])), 'entrance selang-seling di semua shot: ganjil zoom in, genap zoom out (diukur dari kamera)')
F = D['f']; ok(all(q[2]['bg'] >= 2.5 and q[1]['sub'] < .3 and q[2]['fg'] > q[2]['bg'] for q in F), f"depth of field: tempat blur {min(q[2]['bg'] for q in F):.1f}-{max(q[2]['bg'] for q in F):.1f} px, subjek tajam dari frame 7, benda depan blur {F[0][2]['fg']:.0f} px")
T = [s['n'] for s in S if s['tilt']]
ok(T == M['poin'], f'tilt di semua shot ⚡: {T}'); ok(all(6 <= abs(s['tl'][1]) <= 10 for s in S if s['tilt']), 'tilt 6-10°')
ok([s['n'] for s in S if not s['char']] == M['tanpa_karakter'], f"tanpa karakter hanya {M['tanpa_karakter'] or '-'}")
if len(sys.argv) > 1: # sheet Probe (2 frame per shot, 16 kolom)
    im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float); w = (im.shape[1] + 8) // 16; h = (im.shape[0] + 8) // -(-len(S) * 2 // 16); rows = []
    for s in S:
        def cell(i): y, x = divmod(i, 16); return im[y * h:y * h + h - 8, x * w:x * w + w - 8]
        k = (s['n'] - 1) * 2; b, u = cell(k), cell(k + 1); H, W = b.shape[:2]; z = slice(int(H * .27), int(H * .74)); b, u = b[z], u[z]
        m = ~((u[..., 1] > 200) & (u[..., 0] < 90) & (u[..., 2] < 90)); L = lambda a: a @ [.2126, .7152, .0722]; c = np.median(b.reshape(-1, 3), 0); hb = colorsys.rgb_to_hsv(*(c / 255))[0] * 360
        d = abs((hb - s['hue'] + 180) % 360 - 180); rows.append((s['n'], s['bg'], hb, s['hue'], d, L(b).mean(), L(u[m]).mean(), m.mean()))
    for r in rows: print('  %2d %-15s rona tempat %3.0f subjek %3.0f beda %3.0f° | lum tempat %3.0f subjek %3.0f | luas subjek %2.0f%%' % (r[:7] + (r[7] * 100,)))
    PIN = {int(k): q for k, q in M['cek']['rona'].items()} # pengecualian dari brief (nomor shot -> batas rona); kontras terangnya dicek check_costume.py
    ok(all(r[4] >= PIN.get(r[0], 60) for r in rows), f'beda rona ≥ 60° semua shot (pengecualian dari brief: {PIN or chr(45)})'); ok(all(r[5] < r[6] for r in rows), 'tempat lebih gelap dari subjek semua shot'); ok(all(not 180 < r[2] < 280 for r in rows), 'tidak ada tempat biru/navy')
print('SEMUA OK' if not bad else f'{len(bad)} GAGAL'); sys.exit(bool(bad))
