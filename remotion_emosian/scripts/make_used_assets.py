"""Tulis preview/used_assets.md dari data/used_scan.json (+ daftar manual lama remotion_stoppmo/preview/used_assets.md)."""
import json, re
from pathlib import Path
R = Path(__file__).resolve().parents[1]
d = json.load(open(R / 'data/used_scan.json'))
old = (R.parent / 'remotion_stoppmo/preview/used_assets.md').read_text()
sec = lambda a, b: set(re.findall(r'`([a-z][a-z0-9_]+)`', old.split(a)[1].split(b)[0]))
male = sorted(set(d['male']) | sec('## 1.', '## 2.'))
fem = sorted(set(d['female']) | sec('## 2.', '## 3.') | set(d['child']))
q = lambda xs: ', '.join(f'`{x}`' for x in xs)
L = ['# USED ASSETS — semua yang SUDAH PERNAH dipakai (DILARANG dipakai ulang di video "suami emosian")', '',
     'Dibuat otomatis oleh `scripts/scan_used.py` + `scripts/make_used_assets.py` (scan `POSES`/`FPOSES`/`CPOSES`/`PoseName` + semua komponen',
     f'di `src/components|illustrations|scenes|cards|assets|places`) dari {len(d["components"])} project Remotion: ' + ', '.join(f'`{p}`' for p in d['components']) + '.', '',
     '**Boleh dipakai ulang** (rig & komponen teknis): bentuk badan/wajah/rambut/gelang rig pria `Character`, rig wanita `FemaleCharacter` (bentuk wajah/mata/',
     'badan — hijab DIBUANG, kostum baru), ekspresi lama (bagian rig wajah), `LitCharacter`, `Halo`, `Rise`, `Reflect`, `Grain`, `Vignette`, engine',
     'scene/kamera/transisi (`scenes/engine.tsx`, `cameraTrack.ts`), base `Card`/`BrowserBar`, `GlowTd`, overlay UI (`BatteryProgress`, `ChargeBolt`,',
     '`SubtitleView`, `KeyPointView`, `PhaseLabelView`), mixer audio.', '',
     '**DILARANG muncul**: karakter anak, dokter, siluet keluarga, presenter. Wanita HANYA istri tanpa hijab (rig baru `WifeCharacter`).', '',
     f'## 1. Pose pria yang sudah ada ({len(male)}) — TIDAK dipakai', '', q(male), '',
     f'## 2. Pose wanita/anak/siluet ({len(fem)}) — TIDAK dipakai', '', q(fem), '',
     f'## 3. Ekspresi lama ({len(d["expr"])}) — bagian rig wajah, boleh dipakai sebagai ekspresi (bukan pose)', '', ', '.join(d['expr']), '',
     '## 4. Ilustrasi / props / tempat / kartu / komponen yang sudah ada — TIDAK dipakai (kecuali komponen teknis di atas)', '']
for p, names in d['components'].items():
    L.append(f'**{p}** ({len(names)}): ' + q(names)); L.append('')
L += ['## 5. Ilustrasi DILARANG eksplisit (brief video ini + semua larangan video sebelumnya)', '',
      'kotak tisu diraih, komidi putar ikon, botol prolaktin/oksitosin, kelopak mata digantungi beban, bohlam putus, toggle deep sleep, kartu "cara tidur",',
      'reseptor antena parabola/berkarat/colokan/sarung tangan baseball, kabel charger kayak infus, domba, palu & paku "POLA", checklist rutinitas malam,',
      'peta subway HPA, kipas dengan sticky note, smartwatch BPM, timer 5 menit, labirin jalan pintas, autoplay queue, piramida kebutuhan, timeline tidur',
      'digunting, tab browser, grafik gergaji Coolidge, tangga eskalasi, banjir partikel pink, mesin slot, kenop/dial, rantai di kepala, tali boneka, roda',
      'hamster, treadmill, chat WhatsApp istri, riwayat browser, kloset di-flush, papan gabus + benang merah, tembok bata, perisai besar, telepon kaleng,',
      'ketel bersiul, duri kaktus, sarung tangan karet, earphone gelombang suara, radar di kepala, label barcode, jembatan kayu, cincin + kabel charger, tinta',
      'di undangan, rumah kartu, kotak pengunci HP, cabut charger, tombol skip intro, folder "RAHASIA", es di dada, foto pernikahan robek/retak, piring pecah;',
      '+ larangan video promo Stop PMO: rantai putus, otak diplester, tabung reaksi + mikroskop, jaringan neuron, peti harta kebuka, pita digunting, kartu',
      'e-book + video melayang, gedung dengan papan nama neon, ikon link + panah ke atas.', '']
(R / 'preview/used_assets.md').write_text('\n'.join(L))
print(len(male), len(fem))
