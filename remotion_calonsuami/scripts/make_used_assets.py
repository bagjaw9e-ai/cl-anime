"""Tulis preview/used_assets.md (video "calon suami pecandu PMO") dari data/used_scan.json (scan_used.py) + pose 3D malam3d
+ daftar manual lama (remotion_malam3d/preview/used_assets.md bagian 5 & 6) + larangan brief video ini."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
mal = (R.parent / 'remotion_malam3d/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', mal.split(a)[1].split(b)[0]))
p3d = set(re.findall(r"^\s{2}([a-z][a-z0-9_]+):", (R.parent / 'remotion_malam3d/src/three/character/poses.ts').read_text(), re.M)) - {'rest'}
male = sorted(set(d['male']) | sec('## 1.', '## 2.') | p3d)
fem = sorted(set(d['female']) | sec('## 2.', '## 3.'))
child = sorted(set(d['child']))
old5 = mal.split('## 5.')[1].split('## 6.')[0].split('\n', 2)[2].strip()
old6 = mal.split('## 6.')[1].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)

NEW_M = ['handing_over_seserahan', 'sitting_proper_at_lamaran', 'phone_vibrating_in_pocket', 'lying_in_bed_scrolling_one_hand',
         'turning_away_on_bed_sulking', 'kicking_blanket_angry', 'sneaking_to_bathroom_with_phone', 'flinching_from_mirror',
         'denying_with_both_hands_up', 'fist_on_dining_table', 'glaring_at_wife_over_plate', 'sitting_alone_in_bathroom_corner_phone',
         'nodding_without_listening', 'wearing_headphones_at_patio', 'typing_search_under_table', 'shaking_restless_on_rattan_chair',
         'staring_blank_at_family_shelf']
NEW_F = ['smiling_shy_at_lamaran', 'holding_wedding_ring_box', 'lying_awake_facing_wall', 'standing_up_taking_pillow_leaving',
         'flinching_at_dining_table', 'setting_down_plate_carefully', 'sitting_beside_husband_talking', 'showing_planner_to_husband',
         'waving_hand_in_front_of_husband', 'holding_tea_cup_alone', 'standing_at_window_thinking', 'looking_at_empty_frame']
allold = set(male) | set(fem) | set(child)
clash = [p for p in NEW_M + NEW_F if p in allold]

L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "calon suami pecandu PMO")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`FPOSES`/`CPOSES`/`*_POSES`/`PoseName` + semua komponen',
     f'di `src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + '.',
     '+ pose 3D `remotion_malam3d/src/three/character/poses.ts` + daftar manual lama (bagian 5).', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang kayu) + `LitCharacter` (rim light, WAJIB karena',
     'baju navy), rig wanita tanpa hijab `FemaleCharacterNoHijab` (badan, wajah, rambut sebahu) + `LitWife`, ekspresi = bagian rig wajah, + komponen',
     'TEKNIS (subtitle, baterai, teks fase, teks poin penting, engine scene/kamera/transisi, mixer audio, renderer). Semua pose, gerak animasi,',
     'ilustrasi, tempat, kartu/mockup, props, outfit (batik navy, kebaya krem, baju rumahan dusty rose) = BARU.', '',
     '**DILARANG muncul**: karakter anak, dokter, presenter. Keluarga di lamaran = siluet abu-abu polos tanpa wajah.', '',
     f'**Cek {len(NEW_M)} pose suami + {len(NEW_F)} pose istri baru brief ini vs daftar pose lama:** ' +
     ('SEMUA BARU (0 bentrok).' if not clash else 'BENTROK: ' + q(clash)), '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita / siluet ({len(fem)}) — TIDAK dipakai', '', q(fem), '',
     f'## 3. Pose anak ({len(child)}) — karakter anak DILARANG di video ini', '', q(child), '',
     f'## 4. Ekspresi lama ({len(d["expr"])}) — bagian rig wajah (boleh sebagai ekspresi, ekspresi baru brief ini dibuat dengan nama baru)', '',
     ', '.join(d['expr']), '',
     '## 5. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
L += ['## 6. Ilustrasi DILARANG eksplisit', '',
      '**Larangan brief video ini (naskah mirip "jangan nikah sama pecandu PMO"):** pelaminan + blitz, cincin + kabel charger, tinta di undangan,',
      'rumah kartu, jembatan kayu, hologram cewek, roda putar kartu, radar di kepala, sarung tangan karet, earphone gelombang suara, checklist',
      'kulkas, label barcode, ketel bersiul, duri kaktus, pintu ditahan istri, tanaman disiram racun, kerikil ke kaca, pensil empati, menara kontrol,',
      'senter, pabrik dopamin, sarung tangan baseball, stiker "AMAN" di dasbor, laci arsip JAMA, tabung 7 hari, sweater striatum, cabai level,',
      'kunang-kunang, jahitan emas, tombol lift, bayangan monster, telepon kaleng, tembok bata, perisai besar, banting pintu, kabel kusut di kepala,',
      'awan petir, payung sobek, mainan patah, remote dilempar, pintu mobil, kursi plastik & vas, papan skor nalar-nafsu, seismograf, slider watak,',
      'kompor gas, daftar alasan panjang, gelas S-XL, tombol "+", gembok D2, album foto, mesin vending, AC 16°C, selimut ditarik, pintu kaca kamar',
      'mandi, kertas "jangan ganggu", stiker panti rehab, formulir dirobek, topeng senyum, joystick, adu panco, laptop dibanting tutup, bunga + HP,',
      'brankas kalkulator, layar kunci berlapis, panah putar balik fakta, lampu interogasi, jam hitung mundur di album, mesin berantai, perangkap',
      'tikus, balon kortisol, kandang, anjing otak tengah, papan tulis 0/30, lemari ditahan, laundry, mesin capit.', '',
      '**Catatan penerapan (storyboard user > daftar larangan lama):**',
      '- Karakter otak = desain 2D BARU (pink-salem, mata besar, mulut, lengan ramping bersarung tangan putih + sepatu kecil). AMIGDALA almond',
      '  2D BARU (pernah ada "amigdala almond bermuka" versi 3D di malam3d → desain beda: almond pink tua, kaki kecil, hidup DI DALAM otak utama).',
      '  OTAK TENGAH merah berotot = desain BARU (bukan "anjing otak tengah" / "maskot otak tengah tidur di keranjang").',
      '- PFC diperban = perban KASA melilit (bukan plester "otak diplester"); retakan menutup dengan cahaya hangat, TANPA jahitan emas/kintsugi.',
      '- Chip "PMO SAVIOR · LINK DI BIO" diminta eksplisit di storyboard beat 15 → desain chip baru (menyala kuning ala ref-1, bukan chip lama).',
      '- Pintu kamar mandi = pintu kayu panel biasa (bukan pintu kaca kamar mandi), ditutup PELAN (bukan banting).',
      '- Headphone beat 17 = headphone besar over-ear dengan not musik bocor (bukan "earphone gelombang suara" / earphone dicolok diam-diam).',
      '- Kalender beat 21 = kalender dinding grid bulanan dengan lingkaran "BESOK" yang geser sendiri (bukan kalender sobek/split-flap/stempel 30).',
      '- Jam beat 15 = jam dinding bulat + tanda seru (bukan jam weker analog / jam flip / jam hitung mundur di album).',
      '- Foto pernikahan di dinding UTUH (bukan foto pernikahan robek/retak). Bingkai foto keluarga KOSONG di rak penutup.',
      '- Piring tidak pecah (abusive = gebrak meja, sendok loncat). Gelembung khayalan beat 8 = gelembung pikiran 2D (beda dari gelembung 3D malam3d).', '',
      '**Larangan video-video sebelumnya (diwarisi dari malam3d):** ' + old5.replace('\n', ' '), '',
      '**Isi video onani malam 3D (terakhir, juga dilarang):** ' + old6.replace('\n', ' '), '',
      '## 7. Gaya UI (komponen teknis — BOLEH dipakai ulang, tampilan mengikuti brief video ini)', '',
      '- Teks fase: chip label tier ala ref_2 ATAS TENGAH (y ±220-300): kotak warna nomor (pink/oranye/teal/merah) + pill gelap semi-transparan',
      '  judul putih 38 px; ganti fase = chip slide turun + pop kecil; tidak tampil di ONE SHOT.',
      '- Baterai: horizontal ±230x44 tepat di bawah teks fase (y ±322-366), casing rounded outline putih tipis, fill merah/kuning/hijau, petir kecil',
      '  berdenyut di TENGAH, angka % di kanan; 0→100% tepat di frame terakhir.',
      '- Subtitle: TENGAH BAWAH (pusat y ≈1380), maks 3 kata, putih + kata aktif neon kuning #F5FF3B, tanpa tanda baca, 2 baris bila > 820 px.',
      '- Poin penting 💬: kotak rounded MERAH CORAL #FF6B6B + teks hitam #111111 tebal 78-88 px, border gelap tipis, POP 0→1,2→1 (6 frame),',
      '  keluar scale→0 (5 frame), subtitle disembunyikan.', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(child), len(d['components']), 'clash', clash)
