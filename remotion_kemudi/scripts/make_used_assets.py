"""Tulis preview/used_assets.md: kumulatif (remotion_solusi) + scan ulang semua project (data/used_scan.json) + larangan brief VO 16 & 17.
Sekalian cek bentrok nama pose/ekspresi/komponen baru. Pakai: python3 scripts/scan_used.py > data/used_scan.json && python3 scripts/make_used_assets.py"""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]; S = R.parent / 'remotion_solusi'
d = json.load(open(R / 'data/used_scan.json')); old = (S / 'preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
fns = lambda p, re_=r'export const ([a-z_0-9]+): PoseFn': re.findall(re_, p) if isinstance(p, str) else []
a17, b17 = (S / 'src/components/poses.ts').read_text().split('ISTRI ====')
male = sorted(set(d['male']) | sec('## 1.', '## 2.') | set(fns(a17))); fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | set(fns(b17))); child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
def exprs(p):
    m = re.search(r'export const EXPR[^=]*= \{(.*?)\n\};', p.read_text(), re.S); return re.findall(r'^\s*([a-z][a-z0-9_]+):\s*\{', m.group(1), re.M) if m else []
oe = {x.strip() for x in old.split('## 4.')[1].split('## 5.')[0].split('\n', 1)[1].replace('\n', ',').split(',') if x.strip()}
expr = sorted(set(d['expr']) | oe | set(exprs(S / 'src/components/flatFace.tsx')))
src = (R / 'src/components/poses.ts').read_text(); a, b = src.split('ISTRI ====')
new = [fns(a), fns(b)]; ne = exprs(R / 'src/components/flatFace.tsx')
clash = sorted(set(new[0] + new[1]) & (set(male) | set(fem) | set(child))); ce = sorted(set(ne) & set(expr))
ill = sorted({x for p in ('illustrations', 'backgrounds') for f in (R / 'src' / p).glob('*.tsx') for x in re.findall(r'export const ([A-Z]\w+)', f.read_text())})
olds = {x for v in d['components'].values() for x in v}; TECH = {'HOME', 'HZ', 'S', 'Txt', 'StickerLabel', 'Lyr', 'CX', 'CY'}; ci = sorted((set(ill) & olds) - TECH)
q = lambda xs: ', '.join(f'`{x}`' for x in xs); ok = lambda c: '0 bentrok.' if not c else 'BENTROK ' + q(c)
L = ['# USED ASSETS: yang SUDAH PERNAH dipakai (dilarang dipakai ulang di video "kemudi rumah tangga")', '',
     f'Dibuat otomatis (`scripts/scan_used.py` + `scripts/make_used_assets.py`) dari {len(d["components"])} project Remotion + daftar kumulatif `remotion_solusi/preview/used_assets.md`.', '',
     f'**Cek {len(new[0]) + len(new[1])} pose baru vs {len(male) + len(fem) + len(child)} pose lama:** {ok(clash)}', '', f'**Cek {len(ne)} ekspresi baru vs {len(expr)} ekspresi lama:** {ok(ce)}', '',
     f'**Cek {len(ill)} ilustrasi/tempat baru vs {len(olds)} komponen lama:** {ok(ci)}', '',
     '**Pose baru suami:** ' + q(new[0]), '', '**Pose baru istri:** ' + q(new[1]), '', '**Ekspresi baru:** ' + q(ne), '', '**Ilustrasi & tempat baru:** ' + q(ill), '',
     '**Yang dilanjutkan dari repo** cuma identitas karakter (suami: rambut hitam belah samping bervolume, alis tebal, mata almond, wajah oval tirus, gelang manik kayu tangan kanan; istri: rambut hitam sebahu), '
     'mesin rig, dan komponen teknis yang diizinkan brief: subtitle, maskot baterai bertangan, transkrip, mixer, renderer. Stiker poin penting lama DIGANTI kotak seleksi teal.', '',
     '**Dilarang eksplisit oleh brief (VO 16):** bangku taman + swipe, model otak bergigi roda, widget fase refrakter, dua indikator badan/otak, badge dopamin ditangkap, meteran ingin vs puas, carousel kartu baru, '
     'kaca pembesar, rambu putar balik, kartu ronde tinju, tumpukan stiker ambruk, jalur setapak menyala, jejak kaki melingkar, rambu jalan keluar, stik game, HP nutupin muka, duduk sendiri di pasir.', '',
     '**Dilarang eksplisit oleh brief (VO 17):** pelaminan bunga outdoor + HP di saku beskap, meja kue pengantin + notif, jempol "nanti juga hilang", kartu identitas status, glow HP ngerembet lewat pintu, widget "STATUS: AMAN", '
     'stiker "RAHASIA" nimpa punggung, laptop diputar + tudung ditarik, jam digital 02.13 + bentak di pintu ruang kerja, folder rahasia di balik punggung, gauge gairah terbalik, swipe kartu "VIDEO BARU" + meteran respons, '
     'tangan di jidat di kasur, bubble pikiran melayang ke nakas, payung tertutup di teras hujan, hati retak menyala di dada, pantulan di pintu kaca hujan, kartu definisi betrayal trauma, timeline adiksi vs menikah, '
     'nyoret stiker sendiri, kartu otak diperban, HP bersih saat fajar.', '',
     '**Dilarang muncul:** watermark/nama akun/karakter/logo dari referensi, anak sebagai karakter (cuma gambar krayon di bingkai), ketelanjangan, adegan/gerakan seksual, cairan tubuh, kontak fisik saat marah.', '',
     '**Benda yang ada lagi karena diminta storyboard, digambar BARU:** HP sensor, bubble chat, bentakan bergerigi, panel widget + toggle, sofa, kasur, pintu, papan gabus, kalender, cermin.', '',
     f'## 1. Pose pria lama ({len(male)})', '', q(male), '', f'## 2. Pose wanita/siluet lama ({len(fem)})', '', q(fem), '', f'## 3. Pose anak lama ({len(child)})', '', q(child), '',
     f'## 4. Ekspresi lama ({len(expr)})', '', ', '.join(expr), '', '## 5. Ilustrasi / props / tempat / kartu / komponen lama', '']
for p, n in d['components'].items(): L += [f'**{p}** ({len(n)}): ' + q(n), '']
L += ['## 6. Larangan kumulatif dari video sebelumnya', '', old.split('## 6.')[1].split('\n', 2)[2].strip(), '']
(R / 'preview/used_assets.md').write_text('\n'.join(L)); print(len(new[0]), len(new[1]), 'pose;', len(ne), 'ekspresi;', len(ill), 'ilustrasi baru; lama', len(male), len(fem), len(child), len(expr), '; bentrok', clash, ce, ci)
