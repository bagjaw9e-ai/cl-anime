"""Tulis preview/used_assets.md dari data/used_scan.json (scan_used.py) + daftar kumulatif remotion_nambah/preview/used_assets.md + larangan brief VO 17."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]; N = R.parent / 'remotion_nambah'
d = json.load(open(R / 'data/used_scan.json')); old = (N / 'preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
vo16 = set(re.findall(r'export const ([a-z_0-9]+): PoseFn', (N / 'src/components/flatPoses.ts').read_text()))
male = sorted(set(d['male']) | sec('## 1.', '## 2.') | vo16); fem = sorted(set(d['female']) | sec('## 2.', '## 3.')); child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
oe = {x.strip() for x in old.split('## 4.')[1].split('## 5.')[0].split('\n', 1)[1].replace('\n', ',').split(',') if x.strip()}
def exprs(p):
    s = p.read_text(); m = re.search(r'export const EXPR[^=]*= \{(.*?)\n\};', s, re.S); return re.findall(r'^\s*([a-z][a-z0-9_]+):\s*\{', m.group(1), re.M) if m else []
e16 = set(exprs(N / 'src/components/flatFace.tsx')); expr = sorted(set(d['expr']) | oe | e16)
src = (R / 'src/components/poses.ts').read_text(); a, b = src.split('ISTRI ====')
new = [re.findall(r'export const ([a-z_0-9]+): PoseFn', x) for x in (a, b)]; ne = exprs(R / 'src/components/flatFace.tsx')
clash = sorted(set(new[0] + new[1]) & (set(male) | set(fem) | set(child))); ce = sorted(set(ne) & set(expr))
q = lambda xs: ', '.join(f'`{x}`' for x in xs); ok = lambda c: '0 bentrok.' if not c else 'BENTROK ' + q(c)
L = ['# USED ASSETS: yang SUDAH PERNAH dipakai (dilarang dipakai ulang di video "nikah bukan solusi")', '',
     f'Dibuat otomatis (`scripts/scan_used.py` + `scripts/make_used_assets.py`) dari {len(d["components"])} project Remotion + daftar kumulatif `remotion_nambah/preview/used_assets.md`.', '',
     f'**Cek {len(new[0]) + len(new[1])} pose baru vs {len(male) + len(fem) + len(child)} pose lama:** {ok(clash)}', '', f'**Cek {len(ne)} ekspresi baru vs {len(expr)} ekspresi lama:** {ok(ce)}', '',
     '**Pose baru suami:** ' + q(new[0]), '', '**Pose baru istri:** ' + q(new[1]), '', '**Ekspresi baru:** ' + q(ne), '',
     '**Yang dilanjutkan dari repo** cuma identitas karakter (suami: rambut hitam belah samping bervolume, alis tebal, mata almond, wajah oval tirus, gelang manik kayu tangan kanan; istri: rambut hitam sebahu) '
     'dan komponen teknis yang diizinkan brief: subtitle, maskot baterai bertangan, stiker teks poin penting, transkrip, mixer, renderer.', '',
     '**Dilarang eksplisit oleh brief (VO 16):** bangku taman + swipe, model otak bergigi roda, widget fase refrakter, dua indikator badan/otak, badge dopamin ditangkap, meteran ingin vs puas, carousel kartu baru, '
     'kaca pembesar, rambu putar balik, kartu ronde tinju, tumpukan stiker sampai ambruk, jalur setapak menyala, jejak kaki melingkar, rambu jalan keluar, stik game kendali, HP nutupin muka, duduk sendiri di pasir.', '',
     '**Dilarang muncul:** anak, tokoh lain, tokoh/watermark referensi, gambar orang di layar HP, ketelanjangan, adegan/gerakan seksual, cairan tubuh.', '',
     '**Benda yang tetap ada karena diminta storyboard, digambar BARU:** HP sensor (`HusbandPhone`), laptop (`BlurLaptop`), kue pengantin, kartu identitas, stiker berat RAHASIA, folder rahasia, payung tertutup, hati retak, '
     'kartu definisi, kartu otak kartun diperban, HP bersih PMO SAVIOR (logo dari `assets/pmo_savior.png`).', '',
     f'## 1. Pose pria lama ({len(male)})', '', q(male), '', f'## 2. Pose wanita/siluet lama ({len(fem)})', '', q(fem), '', f'## 3. Pose anak lama ({len(child)})', '', q(child), '',
     f'## 4. Ekspresi lama ({len(expr)})', '', ', '.join(expr), '', '## 5. Ilustrasi / props / tempat / kartu / komponen lama', '']
for p, n in d['components'].items(): L += [f'**{p}** ({len(n)}): ' + q(n), '']
L += ['## 6. Larangan kumulatif dari video sebelumnya', '', old.split('## 6.')[1].split('\n', 2)[2].strip(), '']
(R / 'preview/used_assets.md').write_text('\n'.join(L)); print(len(new[0]), len(new[1]), 'pose;', len(ne), 'ekspresi baru; lama', len(male), len(fem), len(child), len(expr), '; VO16', len(vo16), len(e16), '; bentrok', clash, ce, '; nambah discan', 'remotion_nambah' in d['components'])
