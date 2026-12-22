"""Tulis preview/used_assets.md (video "sejak remaja") dari data/used_scan.json (scan_used.py)
+ daftar lama remotion_dopamin/preview/used_assets.md (bagian 1-6, kumulatif) + larangan brief video ini."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
cs = (R.parent / 'remotion_dopamin/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', cs.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.'))
child = sorted(set(d['child']) | sec('## 3.', '## 4.'))
old6 = cs.split('## 6.')[1].split('## 7.')[0].split('\n', 2)[2].strip()
q = lambda xs: ', '.join(f'`{x}`' for x in xs)

NEW_M = '''cradling_glowing_brain holding_old_teen_photo staring_into_convex_mirror pushing_school_gate_open balancing_brain_on_palm
catching_floating_icons wearing_hardhat_holding_cone picking_up_sliding_phone gripping_spraying_hose measuring_with_tall_pole holding_grey_book_yawning
zoning_out_on_bleacher_call chewing_bland_gum staring_at_locked_watch arriving_at_gas_station unfolding_map_pins_shifting legs_walking_on_their_own
leaning_on_pump_bored spraying_fire_extinguisher looking_back_at_unsolved_pile refueling_nonstop staring_up_at_price_board choosing_highest_nozzle
tiny_relief_sigh watching_brain_sprout_wires putting_plaster_on_brain pointing_at_canopy_sign looking_around_lights_off holding_heavy_wobbling_head
walking_into_fog getting_zapped_by_sparks watching_slow_signal_brain chasing_runaway_close_buttons sitting_bench_laptop_revision holding_module_page
eyes_empty_after_three_lines reading_friend_chat blank_memory_bubble hammering_backspace relieved_at_steady_meter untangling_kinked_cable yawning_phone_glow
followed_by_thought_bubble'''.split()
clash = [p for p in NEW_M if p in set(male) | set(fem) | set(child)]

L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "sejak remaja")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`*_POSES`/`PoseName` + semua komponen di',
     f'`src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + ',',
     '+ daftar kumulatif lama `remotion_dopamin/preview/used_assets.md` (kumulatif: pose 3D malam3d + larangan manual semua video sebelumnya s/d VO 14).', '',
     '**Boleh dipakai ulang HANYA**: rig pria `Character` (badan, wajah, rambut belah samping, gelang manik kayu) sebagai RIG, ekspresi = bagian',
     'rig wajah, + komponen TEKNIS (subtitle, engine scene/kamera/transisi, mixer audio, renderer, font). Semua pose, gerak animasi, ilustrasi,',
     'tempat, properti, kartu/mockup, outfit (outfit `rollshirt` = kemeja navy digulung diminta lagi oleh brief, jadi DIPERTAHANKAN), gaya siluet + rim light oranye = BARU.', '',
     '**DILARANG muncul**: karakter wanita, anak, dokter, presenter, pewawancara, tokoh lain, karakter otak bermuka, gambar orang di layar. "Teman" = hanya chat di HP. Maskot = HANYA baterai bertangan. Masa remaja = foto lama karakter.', '',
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
      '**Isi video "diguyur dopamin" (VO 14, terakhir):** warung kopi tenda + bohlam gantung, gelas kopi, kotak tisu, tanda tanya neon berputar, pasar malam +',
      'mesin permen kapas, ember "DOPAMIN" + genangan pink, dermaga danau + riak, HP tergeletak, lampu pikiran padam, jalan buntu + papan "MASA DEPAN", rintangan lari,',
      '`BulbLoader`, sinyal lambat, siput, `NationFolder` (folder negara), close-up mata `EyesCloseUp`, tetes pink, `SpongeBrain` (otak spons), `LedCounter` miring',
      '14-segmen + pelat label, taman bermain + ayunan, peta kosong `BlankMap`, bangku kayu `WoodBench`, `HandPhone`, 19 pose VO 14 (bagian 1).', '',
      '**Isi video "seribu adegan" (VO 13):** tumpukan layar 1000, halte, papan reklame, kalender LED, JPO, sepeda kecil, apotek (rinci di bawah).', '',
      '**Catatan penerapan (storyboard user > daftar larangan lama):**',
      '- Otak = ilustrasi BARU `LumenBrain`: model otak kaca bercahaya (lobus tembus pandang + sulkus neon di dalam) yang dipegang; bukan spons/toon/scan/3D lama.',
      '- Counter LED = BARU `TubeLed`: modul tegak bezel hitam bundar dengan segmen meruncing + titik (dekat jam referensi), dipasang di tiang/papan harga/dispenser.',
      '- HP 18+ = BARU `PinkSlab`: HP landai dengan isi blur + sensor bar + badge "18+", tanpa gambar orang.',
      '- Peta (beat 15) = peta BERCAHAYA dengan jalur sirkuit + pin merah (bukan peta kosong VO 14). Buku (10), laptop (32-39), bangku (33) digambar baru.',
      '- Dorongan lewat selang hidran (8), APAR (18), nozzle bensin (20-22) = properti BARU, belum pernah ada.',
      '- Gembok (13) hanya di jam tangan (bukan gembok rantai/pintu lama). Papan "PMO SAVIOR · LINK DI BIO" = signage kanopi pom.', '',
      '**Larangan kumulatif video-video sebelumnya:** ' + old6.replace('\n', ' '), '',
      '## 7. Overlay video ini', '', '- HANYA subtitle (maks 3 kata, y 1400) + IKON BATERAI BERTANGAN (BARU, y 210-330). Tanpa poin penting / teks fase.', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(child), len(d['components']), 'clash', clash)
