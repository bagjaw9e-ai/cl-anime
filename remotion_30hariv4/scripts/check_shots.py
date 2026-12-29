#!/usr/bin/env python3
"""Cek 48 shot: data (durasi, tempat unik, nada tetangga, entrance tidak sama 3x, tilt) + kontras terukur dari render (rona tempat vs rona subjek ≥ 60°, luminans tempat < subjek)."""
import json, subprocess, sys, colorsys, re
import numpy as np
from PIL import Image
out = subprocess.run(['npx', 'tsx', '-e', "import {SHOTS,TOTAL} from './src/shots'; import {HUE} from './src/theme'; console.log(JSON.stringify({s:SHOTS,T:TOTAL,H:HUE}))"], capture_output=True, text=True)
if out.returncode: # tsx tidak ada → bundel cepat dengan esbuild bawaan remotion
    js = subprocess.run(['node', '-e', "const e=require('esbuild');const r=e.buildSync({stdin:{contents:\"import {SHOTS,TOTAL} from './src/shots'; import {HUE} from './src/theme'; console.log(JSON.stringify({s:SHOTS,T:TOTAL,H:HUE}))\",resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,platform:'node'});eval(r.outputFiles[0].text)"], capture_output=True, text=True, check=True).stdout
else: js = out.stdout
D = json.loads(js); S = D['s']; bad = []; ok = lambda c, m: (print(('OK   ' if c else 'GAGAL') + ' ' + m), c or bad.append(m))
ok(len(S) == 48 and S[-1]['end'] == D['T'] == 2162 and all(a['end'] == b['start'] for a, b in zip(S, S[1:])), '48 shot bersambung, total 2162 frame')
ok(len({s['bg'] for s in S}) == 48, '48 tempat berbeda'); ok(all(a['tone'] != b['tone'] for a, b in zip(S, S[1:])), 'nada tempat tidak pernah sama berturut-turut')
ok(all(not (a['ent'] == b['ent'] == c['ent']) for a, b, c in zip(S, S[1:], S[2:])), 'entrance tidak sama 3 shot berturut'); T = [s['n'] for s in S if s['tilt']]
ok(T == [4, 8, 11, 13, 16, 18, 22, 24, 25, 28, 34, 38, 41, 43, 46, 48], f'tilt di semua shot ⚡: {T}'); ok(all(6 <= abs(s['tl'][1]) <= 10 for s in S if s['tilt']), 'tilt 6-10°')
ok([s['n'] for s in S if not s['char']] == [28, 33, 35, 38], 'tanpa karakter hanya 28, 33, 35, 38')
if len(sys.argv) > 1: # sheet Probe 96 frame, 16 kolom
    im = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float); w = (im.shape[1] + 8) // 16; h = (im.shape[0] + 8) // 6; rows = []
    for s in S:
        def cell(i): y, x = divmod(i, 16); return im[y * h:y * h + h - 8, x * w:x * w + w - 8]
        k = (s['n'] - 1) * 2; b, u = cell(k), cell(k + 1); H, W = b.shape[:2]; z = slice(int(H * .27), int(H * .74)); b, u = b[z], u[z]
        m = ~((u[..., 1] > 200) & (u[..., 0] < 90) & (u[..., 2] < 90)); L = lambda a: a @ [.2126, .7152, .0722]; c = np.median(b.reshape(-1, 3), 0); hb = colorsys.rgb_to_hsv(*(c / 255))[0] * 360
        d = abs((hb - s['hue'] + 180) % 360 - 180); rows.append((s['n'], s['bg'], hb, s['hue'], d, L(b).mean(), L(u[m]).mean(), m.mean()))
    for r in rows: print('  %2d %-15s rona tempat %3.0f subjek %3.0f beda %3.0f° | lum tempat %3.0f subjek %3.0f | luas subjek %2.0f%%' % (r[:7] + (r[7] * 100,)))
    ok(all(r[4] >= 60 for r in rows), 'beda rona ≥ 60° semua shot'); ok(all(r[5] < r[6] for r in rows), 'tempat lebih gelap dari subjek semua shot'); ok(all(not 180 < r[2] < 280 for r in rows), 'tidak ada tempat biru/navy')
print('SEMUA OK' if not bad else f'{len(bad)} GAGAL'); sys.exit(bool(bad))
