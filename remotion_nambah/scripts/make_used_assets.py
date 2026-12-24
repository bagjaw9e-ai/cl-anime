"""Tulis preview/used_assets.md dari data/used_scan.json (scan_used.py) + daftar kumulatif remotion_remaja/preview/used_assets.md + larangan brief."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json')); old = (R.parent / 'remotion_remaja/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.') | sec('**Pose baru video ini:**', '## 1.')); fem = sorted(set(d['female']) | sec('## 2.', '## 3.')); child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
new = re.findall(r'export const ([a-z_]+): PoseFn', (R / 'src/components/flatPoses.ts').read_text()); clash = sorted(set(new) & (set(male) | set(fem) | set(child)))
q = lambda xs: ', '.join(f'`{x}`' for x in xs)
L = ['# USED ASSETS: yang SUDAH PERNAH dipakai (dilarang dipakai ulang di video "nambah lagi")', '',
     f'Dibuat otomatis (`scripts/scan_used.py` + `scripts/make_used_assets.py`) dari {len(d["components"])} project Remotion + daftar kumulatif `remotion_remaja/preview/used_assets.md`.', '',
     f'**Cek {len(new)} pose baru vs {len(male) + len(fem) + len(child)} pose lama:** ' + ('0 bentrok.' if not clash else 'BENTROK ' + q(clash)), '', '**Pose baru video ini:** ' + q(new), '',
     '**Yang dilanjutkan dari repo hanya identitas karakter** (rambut hitam belah samping bervolume, alis tebal, mata almond, wajah oval tirus, gelang manik kayu tangan kanan) dan alat teknis (transkrip, mixer, renderer). Rig, wajah, props, tempat, maskot baterai, dan komponen UI digambar baru.', '',
     '**Dilarang eksplisit oleh brief (VO 13-15):** tumpukan layar 1000, halte, papan reklame, JPO, apotek, warung kopi tenda, ember dopamin, otak spons, ayunan, cermin cembung, hidran & selang, APAR, dispenser bensin, papan harga LED, tombol X kabur, backspace, kabel kusut.', '',
     '**Dilarang muncul:** wanita, anak, tokoh lain, tokoh/watermark referensi, gambar orang di layar HP.', '',
     '**Benda yang tetap ada karena diminta storyboard, digambar BARU:** otak (`GearBrain`: jendela roda gigi, bermata, di atas telapak), HP sensor (`CensorPhone`: mozaik + bar + 18+), kotak tisu (`TissuePack`), kaca pembesar (`BigLens`), baterai bertangan (`BatteryMascot`: cangkang krem, mata nongol di atas; versi VO 15 = gelap neon), meteran (`TwinGauge`), bangku, mobil, bulan.', '',
     f'## 1. Pose pria lama ({len(male)})', '', q(male), '', f'## 2. Pose wanita/siluet lama ({len(fem)})', '', q(fem), '', f'## 3. Pose anak lama ({len(child)})', '', q(child), '',
     f'## 4. Ekspresi lama ({len(d["expr"])})', '', ', '.join(d['expr']), '', '## 5. Ilustrasi / props / tempat / kartu / komponen lama', '']
for p, n in d['components'].items(): L += [f'**{p}** ({len(n)}): ' + q(n), '']
L += ['## 6. Larangan kumulatif dari video sebelumnya', '', old.split('## 6.')[1].split('## 7.')[0].split('\n', 2)[2].strip(), '']
(R / 'preview/used_assets.md').write_text('\n'.join(L)); print(len(new), 'baru;', len(male), len(fem), len(child), 'lama; bentrok', clash)
