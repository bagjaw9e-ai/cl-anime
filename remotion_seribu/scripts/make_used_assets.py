"""Tulis preview/used_assets.md (video "seribu adegan") dari data/used_scan.json (scan_used.py)
+ daftar lama remotion_calonsuami/preview/used_assets.md (bagian 1-6, kumulatif) + larangan brief video ini."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
cs = (R.parent / 'remotion_calonsuami/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', cs.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.'))
child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
old6 = cs.split('## 6.')[1].split('## 7.')[0].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)

NEW_M = ['turning_head_following_passerby', 'tapping_temple_imagining', 'reaching_hand_into_empty_air', 'standing_alone_at_bus_stop',
         'leaning_on_parked_car_hood', 'looking_up_at_billboard', 'counting_on_fingers', 'walking_along_long_road',
         'comparing_two_scans_in_hands', 'waving_off_hands_dismissive', 'typing_angry_comment', 'shrugging_whatever',
         'standing_at_gate_yelling', 'kicking_away_small_bicycle', 'pacing_outside_bathroom_window', 'sitting_on_porch_laptop_frozen',
         'standing_hesitant_at_pharmacy_door', 'holding_prescription_paper']
clash = [p for p in NEW_M if p in set(male) | set(fem) | set(child)]

L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "seribu adegan")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`*_POSES`/`PoseName` + semua komponen di',
     f'`src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + ',',
     '+ daftar kumulatif lama `remotion_calonsuami/preview/used_assets.md` (pose 3D malam3d + larangan manual semua video sebelumnya).', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang manik kayu) sebagai RIG, ekspresi = bagian',
     'rig wajah, + komponen TEKNIS (subtitle, engine scene/kamera/transisi, mixer audio, renderer, font). Semua pose, gerak animasi, ilustrasi,',
     'tempat, properti, kartu/mockup, outfit (jaket navy siluet baru `nightjacket`), gaya siluet + rim light oranye = BARU.', '',
     '**DILARANG muncul**: karakter wanita, anak, dokter, presenter, tokoh lain, karakter otak/maskot. Orang lain = benda, suara, bayangan di luar frame.', '',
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
L += ['## 6. Ilustrasi DILARANG eksplisit', '',
      '**Isi video "calon suami pecandu PMO" (terakhir, juga dilarang):** lamaran + seserahan, ruang tamu lamaran, kamar tidur suami-istri,',
      'kamar mandi + cermin, meja makan + piring + sendok loncat, teras rotan + headphone, rak keluarga + bingkai kosong, karakter otak/amigdala/',
      'otak tengah bersarung tangan, PFC diperban, HP bergetar di saku (zoom 1→8x), kalender dinding "BESOK", jam dinding bulat + tanda seru,',
      'chip "PMO SAVIOR · LINK DI BIO", flare pink, poin penting kotak coral, chip fase, baterai horizontal.', '',
      '**Catatan penerapan (storyboard user > daftar larangan lama):**',
      '- Scan otak di video ini = scan MRI SAMPING (sagittal) monokrom kebiruan di layar reklame / lembar film, area gelap + retak berpola (desain',
      '  baru, bukan otak kartun/otak 3D/otak dengan perban). Label "PMO" & "KOKAIN" ditulis di strip putih film.',
      '- Layar kecil 18+ = kartu tipis melayang bertumpuk (blur + sensor bar + badge "18+") gaya baru siluet bercahaya, bukan HP/hologram lama.',
      '- Counter / jam / kalender / meteran = semua LED merah 7-segmen BARU (`LedDigits`), bukan jam weker/flip/kalender sobek/split-flap lama.',
      '- Bubble komentar = kotak chat bercahaya tanpa nama/avatar asli (desain baru), bukan kartu sosmed / mockup HP lama.',
      '- Hati retak = hati bercahaya kecil yang melayang dari jendela lalu jatuh ke aspal (bukan "hati tinta" / hati anatomis).',
      '- Sepeda kecil roda empat + mainan berserakan = desain baru (bukan "mainan patah" lama); TANPA anak.',
      '- Apotek, halte, JPO, lapangan parkir, kompleks perumahan = tempat outdoor BARU (semua tempat lama indoor/berbeda).', '',
      '**Larangan kumulatif video-video sebelumnya (dari calonsuami):** ' + old6.replace('\n', ' '), '',
      '## 7. Gaya UI (komponen teknis — BOLEH dipakai ulang, tampilan mengikuti brief video ini)', '',
      '- HANYA subtitle: tengah bawah (pusat y ≈1400), maks 3 kata, putih + stroke gelap tipis + shadow lembut, kata aktif neon kuning #F5FF3B',
      '  + glow, tanpa tanda baca, 2 baris (2+1 / 1+2 paling seimbang) bila lebar > 820 px, font tidak dikecilkan.',
      '- TIDAK ADA teks poin penting, teks fase, baterai, overlay lain. Label kecil di benda seperlunya ("FILM", "DUNIA NYATA", "RESEARCH", "PMO",',
      '  "KOKAIN", "DOPAMIN", "DISFUNGSI EREKSI", "20 TAHUN").', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(child), len(d['components']), 'clash', clash)
