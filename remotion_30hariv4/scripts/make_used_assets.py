"""Tulis preview/used_assets.md: kumulatif (remotion_kemudi) + aset kemudi sendiri + scan ulang semua project (data/used_scan.json), sekalian cek bentrok nama pose/ekspresi/ilustrasi/tempat baru.
Pakai: python3 scripts/scan_used.py > data/used_scan.json && python3 scripts/make_used_assets.py"""
import json, re, subprocess
from pathlib import Path
R = Path(__file__).resolve().parents[1]; K = R.parent / 'remotion_kemudi'
d = json.load(open(R / 'data/used_scan.json')); old = (K / 'preview/used_assets.md').read_text()
tick = lambda s: set(re.findall(r'`([A-Za-z][A-Za-z0-9_]+)`', s)); sec = lambda a, b: tick(old.split(a)[1].split(b)[0])
line = lambda h: tick(re.search(re.escape(h) + r'\*\*(.*)', old).group(1)) if h in old else set()
male = sorted(set(d['male']) | sec('## 1.', '## 2.') | line('**Pose baru suami:')); fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | line('**Pose baru istri:')); child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
expr = sorted(set(d['expr']) | {x.strip() for x in old.split('## 4.')[1].split('## 5.')[0].split('\n', 1)[1].replace('\n', ',').split(',') if x.strip()} | line('**Ekspresi baru:'))
js = "const e=require('esbuild');const r=e.buildSync({stdin:{contents:\"import {ACT} from './src/characterTrack'; import {EXPR} from './src/components/face'; import {SHOTS} from './src/shots'; console.log(JSON.stringify({a:Object.values(ACT).map((x)=>x.name),e:Object.keys(EXPR),p:SHOTS.map((x)=>x.bg)}))\",resolveDir:process.cwd(),loader:'tsx'},bundle:true,write:false,platform:'node',jsx:'automatic'});eval(r.outputFiles[0].text)"
new = json.loads(subprocess.run(['node', '-e', js], cwd=R, capture_output=True, text=True, check=True).stdout)
ill = sorted({x for f in (R / 'src/illustrations').rglob('*.tsx') for x in re.findall(r'export const ([A-Z]\w+)', f.read_text())} | {x for n in ('BlurredPhone', 'UrgeGauge', 'CheckpointTrack', 'PhaseBadge', 'light') for x in re.findall(r'export const ([A-Z]\w+)', (R / f'src/components/{n}.tsx').read_text())})
olds = {x for v in d['components'].values() for x in v} | tick(old.split('## 5.')[1]); TECH = {'ILL', 'SCENES', 'T', 'S'}
cp = sorted(set(new['a']) & (set(male) | set(fem) | set(child))); ce = sorted(set(new['e']) & set(expr)); ci = sorted((set(ill) & olds) - TECH); cb = sorted(set(new['p']) & olds)
q = lambda xs: ', '.join(f'`{x}`' for x in xs); ok = lambda c: '0 bentrok.' if not c else f'{len(c)} NAMA sama, gambar & kode ditulis baru: ' + q(c)
L = ['# USED ASSETS: yang SUDAH PERNAH dipakai (dilarang dipakai ulang di video "Stop PMO 30 hari v4", VO 19)', '',
     f'Dibuat otomatis (`scripts/scan_used.py` + `scripts/make_used_assets.py`) dari {len(d["components"])} project Remotion + daftar kumulatif `remotion_kemudi/preview/used_assets.md`.', '',
     f'**{len(new["a"])} pose baru vs {len(male) + len(fem) + len(child)} pose lama:** {ok(cp)}', '', f'**{len(new["e"])} ekspresi baru vs {len(expr)} ekspresi lama:** {ok(ce)}', '',
     f'**{len(ill)} komponen ilustrasi baru vs {len(olds)} komponen lama:** {ok(ci)}', '', f'**{len(new["p"])} tempat baru:** {ok(cb)}', '',
     '**Pose baru:** ' + q(new['a']), '', '**Ekspresi baru:** ' + q(new['e']), '', '**Tempat baru:** ' + q(new['p']), '', '**Ilustrasi & komponen baru:** ' + q(ill), '',
     '**Yang dilanjutkan dari repo** cuma identitas karakter (rambut hitam belah samping, wajah, gelang manik kayu tangan kanan; pasangan: rambut hitam sebahu) dan mesin teknis (Remotion, sheet, render, mixer). '
     'Rig, hoodie zip-up raglan, wajah, tempat, dan props digambar ulang untuk video ini. Logo PMO SAVIOR di shot 25 = aset CTA wajib.', '',
     '**Sengaja beda dari tiga video "30 hari" sebelumnya** (`remotion_30hari`, `remotion_30hariv2/v3`): bukan kamar yang sama terus, bukan karung/jubah/kalender dinding raksasa, bukan baterai LED, tracker card, atau label maker. '
     'Sekarang 48 tempat berbeda + badge fase kotak warna.', '',
     '**Dilarang muncul:** watermark/nama akun/karakter (jin, stick figure)/tulisan dari referensi, subtitle, ikon baterai, ketelanjangan, adegan seksual, cairan tubuh.', '',
     f'## 1. Pose pria lama ({len(male)})', '', q(male), '', f'## 2. Pose wanita/siluet lama ({len(fem)})', '', q(fem), '', f'## 3. Pose anak lama ({len(child)})', '', q(child), '',
     f'## 4. Ekspresi lama ({len(expr)})', '', ', '.join(expr), '', '## 5. Ilustrasi / props / tempat / kartu / komponen lama', '']
for p, n in d['components'].items(): L += [f'**{p}** ({len(n)}): ' + q(n), '']
ban = '\n\n'.join(x for x in old.split('\n') if x.startswith('**Dilarang eksplisit'))
L += ['## 6. Larangan kumulatif dari video sebelumnya', '', ban, '', old.split('## 6.')[1].split('\n', 2)[2].strip(), '']
(R / 'preview/used_assets.md').write_text('\n'.join(L)); print(len(new['a']), 'pose', len(new['e']), 'ekspresi', len(new['p']), 'tempat', len(ill), 'ilustrasi baru; lama', len(male), len(fem), len(child), len(expr), len(olds), '; bentrok', cp, ce, ci, cb)
