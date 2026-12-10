"""Tulis preview/used_assets.md (video "kortisol & magnesium") dari data/used_scan.json + daftar manual lama remotion_30hariv3/preview/used_assets.md
+ larangan brief video ini + isi video 30 hari v3."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
old = (R.parent / 'remotion_30hariv3/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | set(d['child']))
old5 = old.split('## 5.')[1].split('## 6.')[0].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)
L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "kortisol & magnesium")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`FPOSES`/`CPOSES`/`*_POSES`/`PoseName` + semua komponen',
     f'di `src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + '.', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang kayu, ekspresi = bagian rig wajah) + `LitCharacter`',
     '(rim light, WAJIB karena jaket navy) + komponen TEKNIS overlay (subtitle, baterai progress, teks fase, teks poin penting — tampilannya disesuaikan brief)',
     '+ engine (scene/kamera/transisi, mixer audio, renderer). Semua pose, gerak animasi, ilustrasi, tempat, kartu/mockup, props = BARU.', '',
     '**DILARANG muncul**: wanita, anak, siluet keluarga, dokter, presenter. Figur pendukung hanya siluet abu-abu polos tanpa identitas (bila perlu).', '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita/anak/siluet ({len(fem)}) — TIDAK dipakai', '', q(fem), '',
     f'## 3. Ekspresi lama ({len(d["expr"])}) — bagian rig wajah, boleh dipakai sebagai ekspresi (bukan pose)', '', ', '.join(d['expr']), '',
     '## 4. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
L += ['## 5. Ilustrasi DILARANG eksplisit', '',
      '**Larangan brief video ini (contoh dari user):** otak di toples, kotak tisu dilempar ke tong, hapus aplikasi 18+, papan tulis 0/30, lemari ditahan,',
      'mesin cuci reset dopamin, struk flatline, shot clock 145%, kandang, anjing otak tengah, bendera PFC, jejak di pasir, patch panel kabel, botol',
      'prolaktin/oksitosin, toggle deep sleep, palu & paku, subway map HPA, smartwatch BPM, timer 5 menit, labirin jalan pintas, autoplay queue, piramida',
      'kebutuhan, kotak tisu diraih, termometer, ketel bersiul, korek/sumbu, kenop/dial, setir/joystick, papan skor, seismograf, tombol alarm amigdala,',
      'gembok D2, mesin vending, AC 16°C, topeng senyum, adu panco, brankas kalkulator, mesin slot, tali boneka, rantai, treadmill, roda hamster, tangga',
      'eskalasi, banjir partikel pink, kartu hasil lab, papan gabus, kloset di-flush, jurnal + kaca pembesar, pohon neuron, buku panduan bercahaya.', '',
      '**Isi video 30 hari v3 (terakhir):** otak di toples kaca, kotak tisu dilempar ala basket, ikon aplikasi 18+ pecah, whiteboard mini 0/30, kipas',
      'langit-langit, bohlam gantung, cek tubuh (lapar/haus/sakit), merangkak ke HP di charger, lemari bergetar, lampu sorot lapangan + ring basket +',
      'shot clock, tablet studi Zhejiang + stabilo, mesin cuci laundry 24 jam (LCD, timer 28:00, reset dopamin), struk flatline, rak jemuran, kartu',
      'amigdala, konfeti dopamin dari HP, panel kabel kepala, tombol pilihan besar, menara balok, kandang besi dibuka, anjing merah duduk, tiang bendera',
      'PFC, ombak + jejak kaki pasir + kayak, sprei dilepas, kartu NORMAL / gelas ORGANIK / stempel PAKSAAN, chip LINK DI BIO.', '',
      '**Larangan video-video sebelumnya:** ' + old5.replace('\n', ' '), '',
      '## 6. Gaya UI (komponen teknis — BOLEH dipakai ulang, tampilan mengikuti brief video ini)', '',
      '- Teks fase: pill gelap semi-transparan ATAS TENGAH (y ±230-300), border tipis warna aksen fase + ikon kecil di kiri (koin/daun/magnet/rambu),',
      '  slide dari atas saat ganti fase; tidak tampil di HOOK & ONE SHOT.',
      '- Baterai: horizontal ±220x44 tepat di bawah teks fase (y ±320-370), casing rounded tipis, fill halus merah/kuning/hijau, petir kecil berdenyut',
      '  di ujung, angka % di kanan; 0→100% tepat di frame terakhir.',
      '- Subtitle: TENGAH BAWAH (pusat y ≈1380, area 1310-1470), maks 3 kata, kata aktif neon kuning #F5FF3B, istilah kunci kotak teal.',
      '- Poin penting: badge rounded LIME #B8F35C + teks navy #0E1A33 + border navy tipis, 78-88 px, 1 baris, POP/COUNT, subtitle disembunyikan.', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(d['components']))
