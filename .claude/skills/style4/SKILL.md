---
name: style4
description: Bikin video motion graphic vertikal baru (Remotion) dengan GAYA VIDEO "SEBELUM TIDUR" (remotion_tidur/out/video_sebelum_tidur.mp4) — kombinasi ref-1 (gelap sinematik, objek dibahas menyala + partikel naik, lantai reflektif) + ref-2 (caption 3 kata kotak teal ber-handle, kartu/mockup miring ala editor), HANYA karakter pria (rig Character, outfit homewear), tempat nyata ber-reflection per fase dengan tone berubah tiap zoom, baterai progress + subtitle + poin penting mint-cyan + teks fase pill, VO + BGM 1% + SFX sintesis mengikuti narasi. Pakai ketika user mengetik /style4 atau minta video baru "pakai style video sebelum tidur".
---

# /style4 — gaya video "sebelum tidur" (referensi: `remotion_tidur/`, hasil: `remotion_tidur/out/video_sebelum_tidur.mp4`)

User akan melampirkan aset baru (VO, BGM, referensi, naskah, storyboard). Ikuti brief user; bila user tidak menyebut sesuatu, pakai
setelan di bawah (setelan terakhir yang di-approve). Komunikasi pakai gaya bahasa user (Indonesia santai, "gua/lo").
Berhenti dan TUNGGU konfirmasi user di setiap ⏸. Commit + push ke branch kerja setelah tiap langkah.

## 0. Setup project (JANGAN bikin kit dari nol)
1. Folder baru `remotion_<nama>/`. Copy dari `remotion_tidur/`: `package.json` (ganti name), `package-lock.json`, `remotion.config.ts`,
   `tsconfig.json`, `.gitignore` (`node_modules`, `out/parts/`), `public/fonts`, `public/sfx`, `public/pmo_savior*.png`, seluruh `src/` dan
   `scripts/`, lalu `cp -r remotion_tidur/node_modules` (jangan npm install).
2. Aset user: VO → `public/voiceover.m4a`, BGM → `public/bgm.m4a`, referensi → `reference/`. Ukur durasi BGM (ffprobe) →
   `TOTAL_FRAMES = round(BGM*30)` di `src/timeline.ts` (durasi video = durasi BGM PERSIS; VO mulai frame 0, frame terakhir ditahan).
3. Ekstrak frame referensi (2-3 fps + scene detection `select='gt(scene,0.25)'`) → contact sheet → tulis `preview/style_notes.md`.
4. "Serba baru": scan semua project lama (`POSES`/`PoseName`/komponen di `src/components|illustrations|scenes|cards|assets`) →
   `preview/used_assets.md` (pola script: lihat riwayat `remotion_tidur/preview/used_assets.md`). Yang boleh dipakai ulang hanya rig
   karakter + komponen teknis (engine, overlay UI, mixer). Pose/ilustrasi/aset/tempat yang mirip → bikin VARIASI baru + nama baru (cek bentrok nama).
5. Isi scene/ilustrasi/kartu lama adalah CONTOH — tulis ulang sesuai storyboard baru, pakai ulang engine & komponennya.

## 1. Gaya visual (dikunci)
- **Background = tempat nyata dengan REFLECTION** (lantai kayu/marmer mengkilap, kaca, ubin basah) — `src/places/Places.tsx` (`Base` + pantulan
  lampu memanjang di lantai, horizon `HZ = 1250` = kaki karakter). Tiap FASE beda tempat. Tiap tempat punya 2-5 `TONES` (warna/kontras/tekstur:
  `dots|scan|rain|grid|bokeh`) — SETIAP ZOOM-IN pindah tone, tempat tetap sama (otomatis di `cameraTrack.withTones`).
- **Fokus pakai LIGHTING** (ref-1): `FocusLight` (tengah terang, pinggir diredupkan) + subjek menyala (`glow` halo + `Rise` partikel naik di
  `ElDef`) + vignette + grain + `EdgeShade` (atas/bawah gelap untuk overlay). Warna background KONTRAS dengan karakter/aset.
- **Aset ala ref-2** (`src/assets/Card.tsx`, `cards.tsx`): kartu rounded miring ±2-3°, bayangan lembut besar, idle float, opsi selotip
  ("ditempel"), chrome browser, label mono kapital di pill gelap, cap karet `StampTd`, mockup HP `HandsetTd` (mode blur18/toggle/profile/search/back).
- Ilustrasi/aset utama lebar ±420-700 px, SELALU bergerak (prop `k` progres beat + `t` frame). Maks 3 elemen terlihat bareng
  (cek otomatis: bundle `src/Main` dengan esbuild lalu loop `elVisible` per frame — lihat riwayat langkah 6).
- Konten 18+ HANYA blur pixelate + sensor bar + badge "18+" (`Blur18`); karakter selalu berpakaian lengkap; "setelah klimaks" = terkulai,
  HP tertelungkup, kotak tisu. Tanpa ketelanjangan/adegan seksual/cairan tubuh.

## 2. Karakter (HANYA pria)
- Rig `src/components/Character.tsx` (rig lama + param baru), outfit `homewear` (hoodie navy bertali, kaos abu, training bergaris, kaus kaki).
  Karakter wanita/anak/dokter/siluet keluarga TIDAK dipakai.
- Pose baru = `Object.assign(POSES, {...})` pakai `mk()` + `ikArm(side, hx, hy)` (target tangan di koordinat torso; bahu (±66,-156), kepala
  (0,-296)); gerak sekunder lewat param (`doze`, `toss`, `rub`, `rollSh`, `hammer`, `bigBreath`, `melt`, `scroll`, `typeFast` — contoh).
  Props & furnitur pose di file props sendiri (pola `TidurProps.tsx`: hook `tdOuterBack/tdUnder/tdBack/tdMid/tdFront/tdHead/tdOuterFront`;
  furnitur di layer luar tanpa rim). Ekspresi baru di `EXPR` (+ kantung mata/pucat via hook kepala).
- Selalu `LitCharacter` (rim 2 sisi + halo) karena jaket navy; karakter tidak wajib di tiap frame; ganti pose saat kamera fokus ke objek lain.
- Preview: `src/CharacterSheet.tsx` → `preview/character_sheet.png` ⏸.

## 3. Layout 9:16 (1080x1920, 30 fps)
- Baterai progress tengah y ±215-255 (lebar ±270): fill merah ≤33 / kuning ≤66 / hijau, petir berdenyut, `%` = round(f/(N-1)*100) → 100% tepat
  di frame terakhir. Subtitle y 280-430. Zona ilustrasi/karakter tengah (x 140-940, y 480-1300), kamera membawa subjek ke (540, 890).
  Teks fase kiri bawah (x 80, y 1490-1555). 260 px bawah & 80 px kiri/kanan kosong.

## 4. Subtitle, poin penting, teks fase (`src/components/UI.tsx`, `src/subtitles.ts`, `src/phaseLabels.ts`)
- Transcribe Whisper small (faster-whisper; model di scratchpad lama `wmodel/small` atau bobot npm `@skillninja/shortmovie-telop-model-p0..p3`),
  decode VO ke f32 16 kHz, `initial_prompt` = istilah kunci → `data/whisper_words.json` → `scripts/build_words.py` (ejaan = naskah
  `data/script.txt`) → `scripts/build_timeline.py` (daftar beat = teks awal tiap beat; `OVR` untuk koreksi potongan) → `data/beats.json` + `subs.json`.
- Subtitle: Poppins 800 66 px putih, MAKS 3 KATA di layar, TANPA tanda baca, 1 baris; bila lebar > 820 px → 2 baris (isi sama, pembagian
  paling seimbang, font TIDAK dikecilkan). Satu kata aktif = neon kuning `#F5FF3B` + glow. Istilah kunci = kotak outline teal `#3FD0C0` + 2 handle.
- Poin penting 💬 (`KEYPOINTS`): maks 3 kata, 1 baris, 80-90 px, teks navy `#0E1420` di kotak mint-cyan `#3EE6D0` + glow tipis, layer paling
  depan, POP 8 frame (0→1,15→1) atau COUNT untuk angka; subtitle DISEMBUNYIKAN selama tampil; posisi per beat `KEY_POS` di `src/Main.tsx`
  digeser sedikit (±250-400 px) dari pusat subjek supaya subjek tetap terbaca.
- Teks fase: pill gelap 40 px ("FASE n · JUDUL", nomor teal), slide dari kiri saat ganti fase, tidak tampil di HOOK & ONE SHOT.

## 5. Kamera, scene, transisi (`src/cameraTrack.ts`, `src/scenes/engine.tsx`, `src/scenes/*.tsx`, `src/Main.tsx`)
- Satu `SectionDef` per TEMPAT: `place(tone,f)`, `tones`, `cams` (keyframe `{f,x,y,z,r,dur,tone,ease}`; zoom interpolasi log, ease-in-out,
  min 12 frame, `snap` untuk snap zoom/whip), `els` (`ElDef`: from/to, x/y/s, `enter` pop|slide|tape|glow|rise|flash, `exit`
  fade|slideOut|drop, `reflect`, `glow`), `shakes`. Motion blur otomatis dari kecepatan kamera. Overlay UI tidak ikut kamera.
- Tiap ilustrasi/aset/karakter muncul → zoom/tilt yang membawanya ke TENGAH. Beat > 2,5 dtk → mikro-beat (push kecil, elemen kedua,
  ganti ekspresi) kecuali one shot.
- HOOK: frame 0 langsung bergerak, hard cut tiap 0,6-1 dtk ke TEMPAT BERBEDA (section terpisah, trans `cut`), snap zoom/whip + overshoot.
- ONE SHOT: satu section, kamera 3 key `ease:'lin'` di jalur log (zoom konstan ±1x→2,8x), tone bergeser + grain naik (`grain(f)`), tanpa cut
  (verifikasi scene detection), elemen yang dipakai match cut diperpanjang `to: O1 + 12`.
- Transisi besar hanya saat ganti fase/tempat: `dissolve` (match cut), `whip` (slide + blur), `dark` (fade lewat gelap); elemen section lama
  harus masih visible selama jendela transisi.
- Frame elemen/SFX dihitung dari beat/kata (`bf`, `be`, `wf` di `src/scenes/common.ts`) — SAMA untuk animasi, shake, dan SFX
  (mis. pukulan palu = siklus rig; hitung frame kejadian, samakan shake & SFX).

## 6. Alur kerja (⏸ = tunggu konfirmasi)
1. Setup + style_notes + used_assets + ukur BGM. 2. Transcribe → timeline/subtitles/phaseLabels.
3. ⏸ Pose + ekspresi baru → `preview/character_sheet.png`.
4. ⏸ Ilustrasi (non-kartu) → `src/IllustrationSheet.tsx` → `preview/illustration_sheet.png`.
5. ⏸ Kartu/mockup/props → `src/AssetSheet.tsx` → `preview/asset_sheet.png` + 1 still per tempat dengan overlay nyata (`src/PlaceStills.tsx`
   → `preview/place_stills.jpg`): cek reflection, kontras, posisi tengah, layout baterai-subtitle-teks fase.
6. ⏸ Animatic 540x960 + VO (`scripts/render_animatic.sh`, ±30 menit) → `preview/animatic.mp4`. SEBELUM render: cek framing 2 still/beat
   via komposisi `BeatStills` (`<Freeze>`; durasi komposisi = TOTAL_FRAMES, render `--frames=0-97` ke scratchpad) + cek maks 3 elemen.
7. ⏸ Audio → `preview/sfx_map.txt` + `preview/audio_check.mp4` (animatic + `public/mix_final.wav`, mux tanpa render ulang).
8. Render final + QA → kirim video + `preview/final_beats.jpg`.

## 7. Audio (setelan terakhir yang di-approve)
- VO 100% frame 0. BGM 1% (−40 dB loudness relatif VO), diputar UTUH dari frame 0 sampai habis, fade in 1 dtk (tanpa fade out; video = BGM).
- SFX DISINTESIS mengikuti NARASI per kalimat (user: "sintesis ulang cocok dengan narasi, boleh SFX panjang & suara laser"):
  `scripts/make_sfx_narasi.py` (prefix `nx_`, durasi = panjang beat ±1-4 dtk; primitif `laser`, `riser`, `power_down`, `sparkle`, `boom`,
  `glitch`, `drone`, `heart` + foley modal/napas/kertas) + transisi kamera `scripts/make_sfx_tidur.py` (`td_` snap/whip/push).
  Momen kunci DI DALAM file SFX diletakkan supaya jatuh tepat di frame animasi (cap, palu, panah kartu, timer habis, dll).
- Cue `scripts/sfx_cues_narasi.py` → `data/sfx_cues.json`; mix `scripts/mix_audio.py`: animasi/ilustrasi/gerak 20% VO (−14,2 dB),
  transisi/kamera/teks fase 15% VO (−16,6 dB), cap dinamis K-weighted ≤20% VO, MAKS 2 SFX barengan, fade in 2 / out 3 frame, variasi pitch
  untuk SFX berulang, limiter master true-peak −1 dBFS. (Bila user minta SFX pendek/tanpa laser lagi: aturan lama 0,6 dtk + low-pass 7 kHz.)
- Bunyi yang tidak ada di library → tulis `preview/sfx_missing.txt` dan TANYA user sebelum menyintesis (kecuali user sudah minta sintesis semua).

## 8. Render final & QA
- `scripts/render_final.sh`: 4 potongan @1000 frame (`--muted --crf=17 --concurrency=4`, log progres `out/parts/render_pN.log`, potongan
  yang sudah ada dilewati) → concat lossless + `public/mix_final.wav` → `out/video_<nama>.mp4`. 1080x1920 ±25 menit/potongan (±90 menit total).
- Jalankan di background (maks 2 jam/proses; bila terpotong, jalankan ulang — potongan jadi dilewati). User minta update progres tiap 10%:
  pakai Monitor yang membaca `final_status.log` + `N/1000` terakhir di log potongan aktif, re-arm tiap 30 menit.
- QA `scripts/check_final_tidur.py` (sesuaikan nama): durasi = BGM, baterai 100% frame terakhir (warna fill), subtitle ≤3 kata tanpa tanda
  baca, poin penting tidak dobel, posisi teks fase, hanya karakter pria, 0 bentrok nama dengan used_assets, one shot tanpa cut & tanpa otak,
  loudness/true-peak, contact sheet `preview/final_beats.jpg`. Tambahkan catatan project ke `CLAUDE.md`.
