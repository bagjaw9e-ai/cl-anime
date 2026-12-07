"""Tulis preview/used_assets.md (video "30 hari v3") dari data/used_scan.json + daftar manual lama remotion_emosian/preview/used_assets.md
+ larangan 30-hari v3 + gaya UI lama (baterai, poin penting, teks kiri bawah)."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
old = (R.parent / 'remotion_emosian/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | set(d['child']))
old5 = old.split('## 5.')[1].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)
L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "30 hari v3")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`FPOSES`/`CPOSES`/`*_POSES`/`PoseName` + semua komponen',
     f'di `src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + '.', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang kayu, ekspresi = bagian rig wajah) + `LitCharacter`',
     '(rim light) dan komponen subtitle (`SubtitleView`, 3 kata, kotak teal). Engine teknis (scene/kamera/transisi, mixer audio, renderer) bukan aset visual.',
     'Semua pose, gerak animasi, ilustrasi, tempat, kartu/mockup, props, baterai, teks poin penting, teks kiri bawah = BARU.', '',
     '**DILARANG muncul**: wanita, anak, siluet keluarga, dokter, presenter. Figur pendukung hanya siluet abu-abu polos tanpa identitas (bila perlu).', '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita/anak/siluet ({len(fem)}) — TIDAK dipakai', '', q(fem), '',
     f'## 3. Ekspresi lama ({len(d["expr"])}) — bagian rig wajah, boleh dipakai sebagai ekspresi (bukan pose)', '', ', '.join(d['expr']), '',
     '## 4. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
L += ['## 5. Ilustrasi DILARANG eksplisit', '',
      '**Larangan video 30-hari sebelumnya (brief ini):** kalender sobek/stempel 30, jam flip 01→30, X-ray kepala + gembok, otak di MRI, laci terkunci,',
      'batu/karung di bahu, tally marks di dinding, angin dalam ruangan, indikator bensin, domino di otak, bola tenis ke tembok, lampu jendela tetangga',
      'padam, HP meluncur kayak magnet, HP = peti harta, gorden menutup, sinyal 0 bar, bayangan ganda gemetar, termometer, selimut menggigil, jurnal + kaca',
      'pembesar, jurnal di bangku gym, bar chart 145%, alat uji kekuatan karnaval, molekul testosteron berputar, jubah pahlawan, barbel balon, kenop/',
      'termostat, rel lurus, payung layu, kembang api basah, papan split-flap, kereta jejak cahaya, EKG flatline, amigdala menyala di otak transparan,',
      'tangki/mixer dopamin, mesin slot, infus di otak, HP dibuang ke tong sampah, gorden dibuka pagi, menahan pintu dari bayangan merah, otak di',
      'persimpangan, jam saku, panahan, layang-layang, tali boneka digunting, maskot otak tengah tidur di keranjang, mercusuar PFC, kecambah 66, pita/garis',
      'finis, tongkat estafet, setir, awan mimpi + centang, diagram sperma kartun, bendungan pintu air, engkol/pompa dicoret, gembok terbuka, pohon neuron,',
      'kintsugi/otak retak sembuh, buku panduan bercahaya.', '',
      '**Larangan video-video sebelumnya:** ' + old5.replace('\n', ' '), '',
      '## 6. Gaya UI lama — DILARANG (baterai, teks poin penting, teks kiri bawah)', '',
      '| Elemen | Gaya lama yang sudah dipakai | Dipakai di |', '|---|---|---|',
      '| Baterai progress | `BatteryProgress` + `ChargeBolt`: casing baterai horizontal dengan **fill bar kontinu** (merah 0-33 / kuning 34-66 / hijau 67-100), '
      'kutub kanan kecil, petir di tengah, angka % di samping, y≈235 | tidur, stoppmo, suami, emosian, umur25, otakbodoh, 30hari16x9 |',
      '| Baterai neon | `NeonPanel` baterai charge: baterai neon besar di panel 9:16 + ikon | nikah, otakbodoh, 30hari16x9 |',
      '| Baterai ilustrasi | `Battery`/`BatteryLow` ilustrasi baterai drop | kejantanan, 30hari |',
      '| Teks poin penting | `KeyPointView`: kotak **mint-cyan** rounded, teks putih/hitam, pop-in | tidur, stoppmo, emosian, umur25 |',
      '| | `KeyPointText`: kotak rounded dark/yellow/red 80-90 px, layer depan | suami |',
      '| | `KeyPointTitle` / `CalloutView` / `CalloutText`: callout poster besar, judul bergaya poster, teks melayang | nikah, 3fase, promo, 30hari |',
      '| Teks kiri bawah | `PhaseLabelView`: **pill** rounded gelap + titik warna, slide dari kiri, x 80 y 1490 h 64 | tidur, stoppmo, emosian, umur25 |',
      '| | `PhaseLabel` / `PhaseHeader`: label fase atas/tengah, header retak | 30hari, 3fase |',
      '| | `ChipLabel` / `ChipPill`: chip pill abu | suami |', '',
      '**Gaya BARU video ini** (tidak pernah dipakai): baterai **LED segment** (10 segmen terpisah menyala satu-satu, gradasi merah→oranye→kuning→hijau,',
      'petir stroke-draw ulang tiap ±1,5 dtk), poin penting **label maker** (pita oranye #FF8A3D, huruf emboss hitam, ujung terpotong miring, efek cetak),',
      'teks kiri bawah **tracker card** (kartu kaca blur + bar aksen vertikal + ikon + teks monospace + 5 titik progres, ganti fase = flip vertikal).', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(d['components']))
