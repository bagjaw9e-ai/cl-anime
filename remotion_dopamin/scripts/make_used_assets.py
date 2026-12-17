"""Tulis preview/used_assets.md (video "diguyur dopamin") dari data/used_scan.json (scan_used.py)
+ daftar lama remotion_seribu/preview/used_assets.md (bagian 1-6, kumulatif) + larangan brief video ini."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
cs = (R.parent / 'remotion_seribu/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', cs.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.'))
child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
old6 = cs.split('## 6.')[1].split('## 7.')[0].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)

NEW_M = ['sipping_coffee_at_stall', 'holding_phone_low_under_table', 'grinning_guilty_pleasure', 'nodding_slowly_hmm',
         'standing_under_dripping_bucket', 'raising_hands_asking_what', 'sitting_slumped_on_wooden_bench', 'chin_on_fist_listening',
         'yawning_stretching_on_dock', 'holding_head_heavy', 'shrugging_asking_result', 'staring_at_blank_map', 'nodding_quick_ok',
         'turning_away_from_hurdle', 'scratching_head_slow', 'nodding_twice_agree', 'scrolling_folders_under_streetlight',
         'gazing_far_empty_eyes', 'sitting_on_swing_daydreaming']
clash = [p for p in NEW_M if p in set(male) | set(fem) | set(child)]

L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "diguyur dopamin")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`*_POSES`/`PoseName` + semua komponen di',
     f'`src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + ',',
     '+ daftar kumulatif lama `remotion_seribu/preview/used_assets.md` (kumulatif: pose 3D malam3d + larangan manual semua video sebelumnya s/d VO 13).', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang manik kayu) sebagai RIG, ekspresi = bagian',
     'rig wajah, + komponen TEKNIS (subtitle, engine scene/kamera/transisi, mixer audio, renderer, font). Semua pose, gerak animasi, ilustrasi,',
     'tempat, properti, kartu/mockup, outfit (KEMEJA navy berkerah lengan digulung baru `rollshirt`; jaket `nightjacket` VO 13 DILARANG), gaya siluet + rim light oranye = BARU.', '',
     '**DILARANG muncul**: karakter wanita, anak, dokter, presenter, pewawancara, tokoh lain, karakter otak/maskot, gambar orang di layar/folder. Pewawancara = hanya suara (subtitle).', '',
     f'**Cek {len(NEW_M)} pose baru brief ini vs {len(male) + len(fem) + len(child)} pose lama:** ' +
     ('SEMUA BARU (0 bentrok).' if not clash else 'BENTROK: ' + q(clash)), '',
     '**Pose baru video ini:** ' + q(NEW_M), '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita / siluet ({len(fem)}) — TIDAK dipakai (wanita dilarang di video ini)', '', q(fem), '',
     f'## 3. Pose anak ({len(child)}) — karakter anak DILARANG di video ini', '', q(child), '',
     f'## 4. Ekspresi lama ({len(d["expr"])}) — bagian rig wajah (boleh sebagai ekspresi; ekspresi baru brief ini diberi nama baru)', '',
     ', '.join(d['expr']), '',
     '## 5. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
old6 = cs.split('## 6.')[1].split('## 7.')[0].split('\n', 2)[2].strip()
L += ['## 6. Ilustrasi DILARANG eksplisit', '',
      '**Isi video "seribu adegan" (VO 13, terakhir, juga dilarang):** tumpukan layar "1000 adegan" + counter 1000, halte bus + papan "DUNIA NYATA",',
      'poster FILM, bayangan orang lewat, lapangan parkir + papan reklame (research/stream/scan/kalender), kalender LED mingguan, `LedBox`/`LedCalendar`/',
      '`LedMeter`/`LedYears`, scan MRI sagittal di lembar film (PMO vs KOKAIN), kartu 18+ melayang bertumpuk, JPO + gelembung komentar + stempel jempol OK,',
      'meteran DOPA, kompleks perumahan + jendela padam, hati jatuh ke aspal, gelombang suara bergerigi, HP 18+ di lantai, sepeda kecil roda empat +',
      'mainan berserakan, jendela kamar mandi + siluet mondar-mandir, jam teras 21:MM, laptop di teras, apotek + pintu kaca otomatis, kertas resep,',
      'pantulan di kaca, jaket windbreaker `nightjacket`, 18 pose VO 13 (lihat bagian 1).', '',
      '**Catatan penerapan (storyboard user > daftar larangan lama):**',
      '- Counter LED merah = desain BARU `LedCounter`: badan kotak miring (trapesium) bertiang kecil + pelat label putih di bawah angka, angka',
      '  7-segmen segmen miring (italic) dengan titik desimal; bukan kotak bezel/kalender/meteran/tahun VO 13.',
      '- Otak = ilustrasi BARU `SpongeBrain`: otak bertekstur pori spons (lubang-lubang) tampak samping, bisa basah kuyup pink, berat, menetes,',
      '  terkulai; bukan otak kartun bermuka/otak toon/scan MRI/otak 3D lama.',
      '- Ikon loading (storyboard beat 14) = BARU `BulbLoader`: cincin 12 bohlam kecil berputar menyala bergiliran (bukan spinner/ikon loading + kabut',
      '  lama, bukan ekspresi `blank`).',
      '- 18+ = HP generik bezel tipis (`HandPhone` baru) / folder melayang `NationFolder` dengan isi blur + sensor bar + badge "18+", TANPA gambar orang.',
      '- Tanda tanya besar bercahaya = tabung neon berputar 3D (bukan tanda tanya kartun / QuestionMarks lama).',
      '- Warung kopi tenda, pasar malam sepi, dermaga danau, jalan buntu + papan arah, taman bermain = tempat outdoor BARU.', '',
      '**Larangan kumulatif video-video sebelumnya:** ' + old6.replace('\n', ' '), '',
      '## 7. Gaya UI (komponen teknis — BOLEH dipakai ulang, tampilan mengikuti brief video ini)', '',
      '- HANYA subtitle: tengah bawah (pusat y ≈1400), maks 3 kata, putih + stroke gelap tipis + shadow lembut, kata aktif neon kuning #F5FF3B',
      '  + glow, tanpa tanda baca, 2 baris (2+1 / 1+2 paling seimbang) bila lebar > 820 px, font tidak dikecilkan.',
      '- TIDAK ADA teks poin penting, teks fase, baterai, overlay lain. Label kecil di benda seperlunya ("JAM NONTON", "DOPAMIN", "MAX",',
      '  "MASA DEPAN", "KOREA", "JEPANG", "AMERIKA", "18+").', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(child), len(d['components']), 'clash', clash)
