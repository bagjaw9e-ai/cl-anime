"""Tulis preview/used_assets.md (video "onani malam 3D") dari data/used_scan.json (scan 16 project lama, termasuk remotion_kortisol)
+ daftar manual lama remotion_kortisol/preview/used_assets.md + larangan brief video ini + isi video kortisol (terakhir).
Juga cek 22 pose baru brief ini terhadap daftar pose lama."""
import json, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
old = (R.parent / 'remotion_kortisol/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | set(d['child']))
old5 = old.split('## 5.')[1].split('## 6.')[0].split('\n', 2)[2].strip()
NEW = ['wagging_finger_at_mirror', 'tiptoeing_with_phone_and_tissue', 'lying_in_bed_phone_glow', 'pushing_away_warm_milk',
       'staring_at_dark_tv_on_sofa', 'stepping_into_mousetrap', 'stretching_relaxed_on_sofa', 'sitting_on_kos_bed_wide_eyed',
       'twisting_motorbike_throttle', 'standing_alert_siren_on_head', 'collapsing_on_lab_bed', 'winding_down_like_toy', 'poking_hologram_bed',
       'dragging_feet_into_office', 'joint_creaking_bolt_falling', 'foggy_head_at_desk', 'leaning_on_cubicle_sleepy', 'covering_ears_denial',
       'staring_into_fridge_midnight', 'eyelids_springing_open', 'pressing_big_reset_button', 'crossing_out_planner']
clash = [p for p in NEW if p in male or p in fem]
q = lambda xs: ', '.join(f'`{x}`' for x in xs)
L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "onani malam 3D")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`FPOSES`/`CPOSES`/`*_POSES`/`PoseName` + semua komponen',
     f'di `src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + '.', '',
     '**Video ini 100% 3D** (`@remotion/three`): semua karakter, ruangan, perabot, ilustrasi dibuat ulang sebagai mesh 3D toon — TIDAK ADA komponen',
     'SVG/2D lama yang dipakai di layer 3D. Rig `Character` 2D lama TIDAK dipakai; karakter = rig 3D baru `ToonMan3D` (identitas sama: rambut hitam',
     'belah samping, alis tebal, mata almond, gelang manik kayu kanan, baju navy #1F2747). Yang boleh dipakai ulang hanya pipeline teknis',
     '(transcribe/align Whisper, mixer audio, skrip render/QA).', '',
     '**DILARANG muncul**: wanita, anak, siluet keluarga, dokter, presenter, tokoh lain. Hanya karakter pria.', '',
     f'**Cek 22 pose baru brief ini vs daftar pose lama:** {"SEMUA BARU (0 bentrok)" if not clash else "BENTROK: " + q(clash)}.', '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita/anak/siluet ({len(fem)}) — TIDAK dipakai', '', q(fem), '',
     f'## 3. Ekspresi lama ({len(d["expr"])}) — konsep ekspresi wajah (decal 3D baru digambar ulang)', '', ', '.join(d['expr']), '',
     '## 4. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
L += ['## 5. Ilustrasi DILARANG eksplisit', '',
      '**Larangan brief video ini (contoh dari user):** balon "KORTISOL", mesin tinju arcade, mesin capit, tuas kortisol, kartu tabel periodik Mg,',
      'pabrik rolling door, panci presto/katup, pagar bolong, papan info taman, sikat gigi montase, earphone dicolok diam-diam, laptop diredupin,',
      'peta navigasi, stiker di amigdala, kotak tisu diraih, komidi putar ikon, botol prolaktin/oksitosin, kelopak digantungi beban, bohlam putus,',
      'toggle deep sleep, kartu "tidur alami vs paksa", domba, palu & paku, checklist rutinitas malam, timeline tidur digunting, jam weker analog,',
      'termometer, kenop/dial, setir/joystick, papan skor, seismograf, mesin vending, AC 16°C, topeng senyum, adu panco, mesin slot, tali boneka,',
      'rantai, treadmill, roda hamster, tangga eskalasi, banjir partikel pink, domino, papan gabus, kloset di-flush, jurnal + kaca pembesar,',
      'EKG flatline, smartwatch BPM, pohon neuron, buku panduan bercahaya.', '',
      '**Catatan penerapan:** "kotak tisu" di beat 2 hanya DIBAWA (dikepit) saat jinjit, bukan diraih/dilempar; "jam dinding" beat 5 = jam DIGITAL',
      'flip (bukan weker analog); beat 27 otak lari DI TEMPAT tanpa treadmill; panel tombol beat 22 = tombol tekan berlabel (bukan botol/toggle).', '',
      '**Larangan video-video sebelumnya (diwarisi):** ' + old5.replace('\n', ' '), '',
      '## 6. Daftar aset BARU video ini (3D) — untuk dicek ulang di akhir', '',
      'Cermin kamar mandi + pantulan, lorong malam + pintu kamar, kamar tidur malam (bulan purnama, saklar), gelas susu hangat + uap, papan "ALASAN: BIAR',
      'NGANTUK" + stempel, ruang tengah apartemen (sofa, TV mati, jendela kota), jam digital flip, perangkap tikus raksasa + umpan HP, mesin berantai',
      '(bola→tuas→sendok→lonceng), papan timeline KLIMAKS + percikan, bantal sobek + kapuk + per mencuat, uap hangat, penyusup HP bertopeng + gunting',
      '+ kabel lampu berdiri, otak toon melayang (area reward), kamar kos (kasur single, kipas angin berdiri, meja kecil), setang motor + knalpot asap',
      '"DOPAMIN", jantung-drum + angka BPM, saklar besar "SIMPATIK", lampu sirene di kepala, papan siluet tubuh + suhu, keran "MELATONIN" + tetesan,',
      'sinar biru HP, sleep lab (kasur pasien, monitor, panel tombol), tombol PROLAKTIN/OKSITOSIN, kunci putar mainan di punggung, kasur hologram',
      'scanline, monitor "NATURAL" ✕, dua kasur TELER vs BERKUALITAS + 5 bintang, otak maraton bernomor dada, roda jam matahari-bulan, kantor open',
      'space pagi, baut copot dari siku, kabut di atas kepala + ikon loading, dinding kubikel, layar aplikasi tidur skor 23/100, dapur tengah malam +',
      'kulkas menyala, papan "DENIAL", amigdala almond bermuka, layar otomasi shortcut "MODE TIDUR"/"JALAN PINTAS", gelembung pikiran 3D, bangku',
      'dapur, atap/helipad fajar + kota low-poly, tombol RESET raksasa, chip "LINK DI BIO", gelombang cahaya emas + panel progres, otak di kursi pantai',
      'mini, buku agenda "23.00 – WAJIB" + spidol merah.', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem), len(d['components']), 'clash:', clash)
