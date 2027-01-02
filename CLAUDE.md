# cl-anime: pedoman produksi video stickman neon

Repo ini membuat video pendek 9:16 dari **audio voice-over + transkrip** yang di-attach user.
Video pertama (`out/pmo_savior_neon_stickman.mp4`, kode di `src/`) adalah **referensi utama** yang sudah
di-approve user. Video baru harus mengikuti gaya yang dikunci di bawah.

## DIKUNCI: selalu pertahankan di setiap video
1. **Image CTA**: `assets/pmo_savior.png` (logo "PMO / SAVIOR") tampil di layar HP pada scene CTA
   (kalimat "link di bio"), dengan panah ke atas + jari mengetuk. Logo digambar **setelah bloom**
   (lihat `CTA_POST` di `src/render.py`) supaya tulisannya tajam dan jelas, ukurannya hampir selebar layar HP.
2. **Colour tone** (ikuti video referensi grok): latar hitam berasap, siluet figur diisi hitam dengan
   outline **neon merah** (`RED (255,34,44)`, aksen `HOT`/`WHT`), bloom/glow, lantai neon merah dengan pantulan.
   Tidak ada warna lain selain variasi merah/putih (pengecualian kecil: es/ICE untuk efek "dingin").
3. **Gaya ilustrasi**: stickman tebal ber-outline (rig di `src/engine.py`: `fig()`, pose dict, ekspresi wajah),
   pria berkepala bulat, wanita berambut panjang + dress; props neon (HP, ranjang, pintu, otak, hati, dll);
   motion graphic simbolik (baterai, gauge, jaringan saraf, molekul, HUD medis).
4. **Fokus objek di tengah**: tiap scene punya framing kamera `FOCUS = (cx, cy, zoom)` di `src/scenes.py`
   sehingga subjek utama ada di tengah frame 9:16 (jangan menumpuk di bawah).
5. **Ilustrasi eksplisit (sugestif, tanpa ketelanjangan/adegan seks)**: siluet wanita berlekuk berlingerie
   (`fig(..., curvy=True)`), versi lebih eksplisit siluet bikini/lingerie minim (`curvy=2`, pose sensual
   `SEXY`/`sexy_screen` di `src/b3d_video.py`), ikon bibir/peach, penari di layar HP (`screen_girl`), hologram
   dari HP, kotak tisu & tisu remas, pisang layu sebagai simbol DE, dll. Tetap aman untuk TikTok/IG.
6. **Tanpa teks / caption** (selain logo CTA), **tanpa BGM**: hanya voice-over + SFX.
7. **Ganti ilustrasi per kalimat / titik** sesuai transkrip; 9:16, 1080x1920, 30 fps, durasi = durasi audio.

## BISA BERUBAH per video (user akan kasih adjustment tiap video)
- SFX (jenis, volume; terakhir bus SFX `volume=0.375` di `build.sh`)
- Pergerakan kamera (push-in, zoom, shake)
- Gaya animasi & transisi (terakhir: crossfade halus seragam `TRANS = ['fade'] * n`, `TR = 0.6`)
Tanyakan/ikuti adjustment dari user; kalau tidak disebut, pakai setelan video terakhir.

## Alur kerja video baru
1. Simpan audio ke `assets/`, transkrip dipecah per kalimat.
2. Timing: cari jeda dengan `ffmpeg -af silencedetect=noise=-30dB:d=0.15`, cocokkan dengan estimasi
   proporsi panjang karakter tiap kalimat (HuggingFace/whisper diblokir di environment ini).
   Kalimat panjang boleh dipecah jadi 2 scene di koma.
3. Buat modul scene baru (salin pola `src/scenes.py`): isi `B` (batas scene), `SCENES`, `FOCUS`, `TRANS`,
   event `SHAKES/FLASHES/GLITCHES`, lalu jadwal SFX di `src/sfx.py`. Gunakan ulang helper engine.
4. Preview cepat: `cd src && python3 preview.py <out.png> <t1> <t2> ...` (contact sheet), cek framing.
5. Build: `./build.sh` → `out/<nama>.mp4` (render paralel ~6 menit untuk 68 detik), kirim ke user.
6. Commit + push ke branch yang ditentukan.

Dependensi: `pip install skia-python scipy numpy` + `apt-get install -y libegl1`.

## Format kedua: one-shot otak 3D (video ke-2, `out/pmo_brain3d_oneshot.mp4`)
- Kode: `src/b3d_mesh.py` (mesh otak realistis: korteks fsaverage5 dari paket nilearn + cerebellum/batang otak
  dari volume MNI152 via marching cubes, cache `assets/brain_mesh.npz`; renderer painter's-algorithm skia
  dengan shading per-vertex), `src/b3d_video.py` (timeline `BEATS` per kalimat/koma, kamera instan
  zoom/pan/tilt + motion blur, state otak: highlight PFC, penyusutan, retak, pecah, rewire; ilustrasi di
  kiri/kanan/atas otak), `src/b3d_sfx.py` (palet SFX FM/tonal/granular + mix), build: `./build_b3d.sh`.
- Otak selalu berputar pelan ke samping (`YAW_SPEED` deg/s; `choose_yaw()` memilih sudut awal supaya lobus
  frontal menghadap kamera di beat PFC). Satu shot tanpa cut.
- Area atas & bawah frame dibiarkan kosong (user mengisi teks manual): semua konten di pita y≈560–1360.
- Neon tidak berlebihan: bloom lebih rendah (`bloom(amt1=.55, amt2=.42)`).
- SFX = 50% volume voice: mix mengukur LUFS (pyloudnorm) dan menaruh bus SFX −6 dB di bawah voice, lalu
  seluruh mix dinormalkan ke −14 LUFS. Dependensi tambahan: `pip install nilearn scikit-image pyloudnorm`.

## Format ketiga: stickman neon oranye tanpa wajah (video ke-3, `out/pmo_stickman_v3.mp4`)
- Referensi warna: video lv_0 (hitam kecoklatan, neon oranye-merah hangat, inti garis putih-krem). Palet di
  `src/scenes3.py`: `CORE/ORG/DEEP/EMB/DARK`.
- Stickman garis menyala tanpa wajah/ekspresi, kepala bulat penuh cahaya (`stick()`); wanita = rambut + dress merah.
- Garis tanah tetap `FLOOR=1330` sepanjang video, ilustrasi di tengah (pita y≈560–1330).
- Area atas & bawah tanpa ilustrasi tapi tidak kosong: kunang-kunang/bara bergerak pelan + nyala api lembut di dasar
  (`background()` di `src/render3.py`).
- Transisi crossfade (`TR=0.6`), SFX hanya angin (`src/sfx3.py`) di −6 dB LUFS dari voice. Build: `./build_v3.sh`.

## Format keempat: video 3 versi merah neon (video ke-4, `out/pmo_stickman_v4_red.mp4`)
- Skrip/audio sama dengan video 3 (`assets/voiceover_v3.mp3`), referensi warna/objek/subjek = video grok (merah neon,
  figur hitam ber-outline merah, asap). Figur tanpa wajah dengan kepala penuh neon (`person()` di `src/scenes4.py`).
- Ilustrasi jelas (tidak abstrak) per kalimat, tanah tetap `FLOOR=1330`, objek di tengah, atas/bawah sepi dengan asap
  bergerak pelan (`background()` di `src/render4.py`).
- Transisi: kamera pan dinamis, scene baru masuk bergantian dari kanan/kiri + zoom-out/in + tilt + motion blur (`cam()`).
- SFX hanya pada animasi (tidak ada SFX transisi), relevan dengan aksinya (`src/sfx4.py`), −6 dB LUFS dari voice.
  Build: `./build_v4.sh`.

## Format kelima: revisi video 4 (video ke-5, `out/pmo_stickman_v5_red.mp4`) — setelan terbaru gaya merah
- Beat baru di setiap titik/koma/jeda (26 beat, `B` di `src/scenes5.py`; cari jeda dengan
  `silencedetect=noise=-30dB:d=0.07`).
- Stickman hidup: gerak sekunder (napas, goyang, lengan lentur, kepala mengangguk) via `alive()`; kepala tanpa wajah
  dengan warna menyatu dengan badan (`BODY` fill + gradasi neon lembut).
- Objek realistis bila narasi membahas objek: otak 3D mesh (`brain3d()` memakai renderer video 2), jantung anatomis
  (`anat_heart`), cincin berlian, HP/laptop/rumah/mobil/sofa/ranjang detail. Stickman tidak selalu objek utama.
- Transisi: crossfade saja (`TRW=0.7`, `src/render5.py`), SFX hanya animasi (`src/sfx5.py`). Build: `./build_v5.sh`.

## KIT REUSE (Remotion) — karakter, pose, background yang sudah jadi
Pakai versi terbaru di `remotion_30hari/` (copy ke project baru, jangan bikin ulang):
- `src/components/Character.tsx`: rig pria Asia Tenggara (bomber navy, gelang kayu). Ekspresi ±35 (neutral, happy,
  smirk, sad, guilty, shocked, worried, angry, thinking, determined, dazed, crying, bored, curious, hooked, panicked,
  hypnotized, sweaty_stressed, jittery, lonely, tempted, proud, laughing, lethargic, restless, focused, relieved, sleepy,
  confused_morning, confident, nervous, flat). Pose ±50 (standing_relaxed, arms_crossed, holding_phone, head_in_hands,
  sitting_desk, pointing_up, shaking_head, walking, running, shrug, tapping_phone, carrying_weight, sitting_bed_bored,
  grabbing_phone, shaking_cold, hero_pose_cape, cape_falls, slumped, pacing, pushing_phone_away, blocking_hand,
  reading_focused, playing_guitar, workout, holding_scissors, steering_wheel, sleeping, waking_up, yawning, dll.)
  + props otomatis per pose (karung, selimut, jubah polos, buku, gitar, barbel, gunting, setir, HP).
  Prop `pose`/`expression` bisa string atau keyframe `[[frame, nilai], ...]`; lip-sync `talking`, `lookAt`, `rim`.
  Preview: `remotion_30hari/preview/character_sheet.png` (+ `remotion_kejantanan/preview/character_sheet.png`).
- `src/components/Rooms.tsx`: background `Bedroom` (mood night/rain/morning; lampOn, doorClosed, hanger, curtainOpen,
  dim), `Lab`, `RoadScene`, `CtaStage`, `StringLights`, `Bokeh`. Preview: `remotion_30hari/preview/phase_stills.png`.
- Komponen lain: `Brain`, `MidbrainMascot`, `Phone`, `NeonLogo`, `Calendar`, `UI` (label fase, subtitle karaoke, callout),
  `src/shot.tsx` (renderer storyboard: kamera, transisi whip/blur/light/push).
- Zona layout 9:16: label y140-260, karakter (kaki y1250, skala 1.1) & ilustrasi y420-1250, subtitle y≈1380, 260px bawah kosong.
- Audio: `scripts/make_foley.py` (foley sintesis), `scripts/mix_audio.py` (VO+BGM+SFX, limiter -1 dBFS);
  setelan terakhir user: BGM 1%, SFX maks 20% VO. Transcribe: Whisper small (bobot via npm, lihat riwayat) + `scripts/build_words.py`.

## Video promo ±15 dtk (Remotion, `remotion_promo/`, `out/video_promo.mp4`)
- Gaya ref "Video-39893" (`preview/style_notes.md`): panggung minimalis navy ↔ cokelat hangat, lantai + pantulan (`Reflect`),
  objek utama menyala amber/putih hangat + halo, pendukung abu-abu, merah neon hanya PMO SAVIOR/CTA.
- Karakter = rig `Character` lama + pose baru (struggling_chains, breaking_free, thinking, opening_chest, lifting_lid,
  pointing_side), lirikan otomatis, anticipation; `LitCharacter` = rim light 2 sisi + backlight + halo (wajib di bg navy).
- Scene per beat `src/scenes.tsx`, transisi/tone di `src/Main.tsx`, subtitle karaoke 3 kata + poin penting `src/components/UI.tsx`.
- Audio: `scripts/sfx_cues.py` (cue di frame kejadian) → `scripts/mix_audio.py` (VO 100%, tanpa BGM, SFX ≤20% VO, maks 2 barengan,
  limiter -1 dBFS). Foley tambahan: `scripts/make_foley_promo.py`. Whisper small (faster-whisper, bobot npm @skillninja/shortmovie-telop-model-p0..p3).
- Render ±15 menit (501 frame): jalankan di background dengan timeout panjang.

## Video 3 fase (Remotion, `remotion_3fase/`, `out/video_3fase.mp4`) — dipanggil ulang dengan `/style3`
- Skill project `.claude/skills/style3/SKILL.md` berisi resep lengkap gaya ini (kit, layout, subtitle/callout, audio, alur ⏸, render per potongan).

## Video nikah dengan pecandu (Remotion, `remotion_nikah/`, `out/video_nikah_pecandu.mp4`)
- Brief "serba baru": semua pose/ilustrasi baru (daftar aset lama: `remotion_nikah/preview/used_assets.md`). Rig dipakai ulang: `Character`
  (+ outfit `koko`), `FemaleCharacter` (+ outfit `kebaya`), rig anak BARU `ChildCharacter`; props pose baru di `src/components/NikahProps.tsx`.
- Tempat samar + tone per zoom: `src/components/PlacesNikah.tsx` (`TONES`), kamera+tone `src/scenes/track.ts` (`makeTrack`), renderer `src/Main.tsx`
  (transisi cut/whip/dark/dissolve/zoomThrough/dust), scene per bagian `src/scenes/*.tsx`, ilustrasi `src/illustrations/nk/*`.
- Panel neon 9:16 + ikon + baterai charge: `src/components/NeonPanel.tsx`, jadwal `src/neonPanel.ts`; poin penting 💬 `src/subtitles.ts` (muncul di kata kunci).
- Audio: library foley gabungan `public/sfx` + sintesis `scripts/make_sfx_nikah.py`, cue `scripts/sfx_cues_nikah.py`, mix `scripts/mix_audio.py`
  (VO 100%, BGM 1% utuh, SFX ≤20% volume VO per jendela 0,4 dtk). Render per part `scripts/render_part.sh`, QA `scripts/check_final.py`.

## Video suami pengecut (Remotion, `remotion_suami/`, `out/video_suami_pengecut.mp4`)
- Ref gaya `reference/ref.mp4` (`preview/style_notes.md`): panggung strip tengah (atas-bawah gelap via `ScreenStrip`), chip pill abu (`chipLabels.ts`),
  label kecil kapital, counter ala "LIKES", panel split atas-bawah, jendela nyala kuning; figur fokus paling terang (rim + halo).
- Tempat flat jelas + tone per zoom: `src/components/PlacesSuami.tsx` (`TONES`), kamera `src/cameraTrack.ts`, pose/ekspresi per kata `src/characterTrack.ts`,
  scene `src/scenes/{hook,oneShot,bagian1,bagian2,bagian3,cta,titleCard}.tsx`, ilustrasi `src/illustrations/sp/*`. Rig: pose/ekspresi baru suami & istri
  (props `src/components/SuamiProps.tsx`, istri duduk di tepi kasur = `perch`, outfit `dressed`), DOKTER baru gaya figur putih ref (`Doctor.tsx`).
- Teks poin penting 💬 = kotak rounded (dark/yellow/red) 80-90 px, layer paling depan (`KeyPointText` di `UI.tsx`, posisi `setKeyPos` di `scenes/index.ts`).
- Audio: cue `scripts/sfx_cues_suami.py` (offset dB per cue), mix `scripts/mix_audio.py`; foley baru `scripts/make_sfx_suami.py`.
  Setelan terakhir user: SFX KALEM & literal ke kata narasi, SFX transisi HANYA saat ganti tempat (tanpa whoosh tiap zoom), tanpa bunyi kartun/UI,
  ambience -5..-8 dB. Render `scripts/render_final.sh` (2 potongan), QA `scripts/check_final.py`.

## Video klip lagu "Bait" (Remotion, `remotion_klip/`, `out/videoklip_suami_pengecut.mp4`)
- Audio = lagu saja (`public/song.m4a`), tanpa BGM/SFX; master = limiter true-peak −1 dBFS (`alimiter` oversampling, `level=disabled`).
- Ref gaya `reference/ref.mp4` (`preview/style_notes.md`): panggung navy + kartu konten tengah (UI rapi, teks fiktif) + PRESENTER setengah badan
  (rig `Character`, 13 pose baru via IK `ikArm()` di `Character.tsx`) + caption atas maks 3 kata, kata kunci berkotak teal ber-handle (`Caption.tsx`).
- Timing: Demucs htdemucs ONNX (`scripts/demucs_onnx.py`, bobot dari npm `demucs@1.0.0`) -> forced alignment Whisper DTW (`scripts/align_lyrics.py`)
  -> `src/lyrics.ts`; beat 75 BPM/downbeat (`scripts/beats.py` -> `src/beats.ts`); scene di-snap ke beat (`scripts/build_sections.py` -> `src/sections.ts`).
- Kartu 1 file per kartu `src/cards/*`; adegan reff sinematik (papan gabus, foto nikah robek, gebrak meja, hati tinta) `src/scenes/reffScenes.tsx`.
- Kamera virtual sinkron beat + cahaya per shot (tempat tetap, cahaya berubah): `src/cameraTrack.ts`, `components/LightRig.tsx`.
- Render final `scripts/render_final.sh` (±80 menit), QA `scripts/check_final.py`, cek sinkron `scripts/sync_check.py`.

## Video sebelum tidur (Remotion, `remotion_tidur/`, `out/video_sebelum_tidur.mp4`)
- Dipanggil ulang dengan `/style4` — skill project `.claude/skills/style4/SKILL.md` berisi resep lengkap gaya ini (kit, layout, kamera+tone, overlay, audio narasi, alur ⏸, render per potongan + update progres).
- Gaya kombinasi ref-1 (gelap sinematik, objek dibahas menyala + partikel, lantai reflektif) + ref-2 (caption 3 kata kotak teal ber-handle,
  kartu/mockup miring + bayangan + selotip): `preview/style_notes.md`; daftar aset lama terlarang `preview/used_assets.md`.
- HANYA karakter pria, outfit baru `homewear`; 21 pose + 7 ekspresi baru, props & furnitur per pose di `src/components/TidurProps.tsx`.
- Engine scene: `src/scenes/engine.tsx` (elemen masuk/keluar, pantulan lantai), kamera `src/cameraTrack.ts` (subjek ke tengah, tone tempat ganti
  tiap zoom-in), karakter `src/characterTrack.tsx`, tempat + TONES `src/places/Places.tsx`, ilustrasi `src/illustrations/*`, kartu `src/assets/*`.
- Overlay `src/components/UI.tsx`: baterai progress (y 235, 0→100% di frame terakhir), subtitle maks 3 kata (2 baris otomatis bila > 820 px),
  poin penting mint-cyan (posisi per beat `KEY_POS` di `src/Main.tsx`), teks fase pill kiri bawah. Cek framing: komposisi `BeatStills` (Freeze).
- Audio: SFX v2 disintesis mengikuti narasi (`scripts/make_sfx_narasi.py` nx_*, boleh panjang & sci-fi/laser atas permintaan user) + transisi
  td_* (`scripts/make_sfx_tidur.py`), cue `scripts/sfx_cues_narasi.py`, mix `scripts/mix_audio.py` (VO 100%, BGM 1% utuh, SFX ≤20% VO, maks 2 barengan).
- Render `scripts/render_final.sh` (4 potongan @1000 frame, ±90 menit, log progres per potongan), QA `scripts/check_final_tidur.py`.

## Video promo Stop PMO ±15 dtk (Remotion `/style4`, `remotion_stoppmo/`, `out/video_promo_stop_pmo.mp4`)
- Skill `/style4` + penyesuaian: TANPA BGM, durasi = VO + 1 dtk (470 frame, frame CTA ditahan), teks fase → LABEL BAGIAN ("RAHASIA DIBONGKAR",
  "STOP PMO · PMO SAVIOR"), ritme cepat (beat ±1-2 dtk, kamera 8-12 frame; `cameraTrack` min 8 frame).
- Baru: 10 pose + 2 ekspresi (`PromoProps.tsx`), HP `PhonePromo` (adult/off/product/player/social), mockup `assets/mockups.tsx`, ilustrasi
  `illustrations/promoIll.tsx`, 7 tempat `places/Places.tsx`. Logo PMO SAVIOR hanya di layar product/social (tidak pernah sendirian).
- SFX pendek ≤0,6 dtk tanpa laser (`scripts/sfx_cues_promo.py`, 3 sintesis `scripts/make_sfx_promo.py`), mix tanpa BGM, QA `scripts/check_final_promo.py`.

## Video suami emosian (Remotion, `remotion_emosian/`, `out/video_suami_emosian.mp4`)
- Brief "serba baru" (daftar aset lama terlarang `preview/used_assets.md`), gaya ref-1 + ref-2 (`preview/style_notes.md`), durasi = BGM persis (3929 frame).
- Rig: suami `Character` outfit `tee` (24 pose baru, props `src/components/EmosiProps.tsx`), istri TANPA hijab rig baru `FemaleCharacterNoHijab`
  (13 pose, `LitWife`). Elemen karakter/ilustrasi: `src/characterTrack.tsx` (`man`/`wife`/`ill`/`setPiece`, pose KF frame global, `flip`, `dx`).
- Tempat + TONES per zoom: `src/places/PlacesEm.tsx`; scene per bagian `src/scenes/{hook,oneShot,alasan1,alasan2,bukanPantiRehab,alasan3}.tsx`
  (engine `scenes/engine.tsx`, kamera `cameraTrack.ts`), ilustrasi `src/illustrations/emIll.tsx`, kartu/mockup `src/assets/emCards.tsx` + `HandsetEm.tsx`.
- Audio: cue `scripts/sfx_cues_emosian.py`, sintesis `scripts/make_sfx_emosian.py`, mix `scripts/mix_audio_emosian.py` (VO 100%, BGM 1% + fade-in 1 dtk,
  SFX anim 20% / transisi 15%, maks 3 barengan, low-pass master 15,5 kHz karena VO sangat panas, true-peak dicek SETELAH encode AAC).
- Render `scripts/render_final.sh` (4 potongan @1000 frame), QA `scripts/check_final_emosian.py` -> `preview/qa_final.txt`.

## Video 30 hari v3 (Remotion, `remotion_30hariv3/`, `out/video_30hari_v3.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`, dibuat `scripts/scan_used.py`), gaya ref-1 (panggung diorama side-view, objek
  penting menyala kuning + label putih, chip konteks, aksi fisik kocak) + ref-2 (caption 3 kata kotak teal, kartu miring + selotip/polaroid, ritme cepat):
  `preview/style_notes.md`. Durasi = BGM persis (3037 frame), VO mulai frame 0.
- HANYA pria: rig `Character` outfit `tee30`/`jacket30`/`bare30` (pantai, kaos + celana gulung), 32 pose baru `TH_POSES` + props di
  `src/components/ThirtyProps.tsx`. Tempat panggung + `TONES_TH` per zoom: `src/places/Stages.tsx`; ilustrasi `src/illustrations/thIll.tsx`;
  kartu/mockup `src/assets/thCards.tsx` (18+ = blur pink + sensor + badge `Censor18Th`; mimpi basah = ganti sprei tenang + kartu NORMAL/ORGANIK).
- UI baru: baterai LED 10 segmen `SegmentBattery` (y 205-255), poin penting label maker `LabelMakerText` (posisi `KEY_POS` di `src/Main.tsx`),
  tracker card flip kiri bawah `TrackerCard` (y 1470-1570, jadwal `src/phaseCards.ts`), subtitle `SubtitleView` (y 280-430).
- Scene per bagian `src/scenes/{hook,hari1to3,hari7,minggu2,cta,minggu3to4,hari66}.tsx` (helper `common.ts`: `B(beat)`, `W(beat, kata)`).
- Audio: cue `scripts/sfx_cues_30v3.py`, 15 SFX sintesis `scripts/make_sfx_30v3.py`, mix `scripts/mix_audio_30v3.py` (VO 100%, BGM 1% + fade-in
  1 dtk, SFX anim 20% / transisi+kamera+tracker 15%, maks 3 barengan, true-peak dicek setelah AAC). Render `scripts/render_final.sh`
  (4 potongan @1000 frame, ±1,5 jam), QA `scripts/check_final_30v3.py` -> `preview/qa_final.txt`.

## Video kortisol & magnesium (Remotion, `remotion_kortisol/`, `out/video_kortisol_magnesium.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`), gaya ref-1 + ref-2 (`preview/style_notes.md`), durasi = BGM persis (1976 frame),
  VO mulai frame 0, background full-screen TANPA vignette (fokus lewat cahaya objek + DOF blur `bgBlur`).
- HANYA pria: rig `Character` outfit `bomber` (jaket navy #1F2747 + celana navy), rim + halo; 21 pose baru `KT_POSES` + props di
  `src/components/KortisolProps.tsx` (18+ = `Censor18Kt` blur + sensor + badge; "air mani" = tong kecil penuh tisu di bawah meja `TissueBinKt`).
- Tempat + `TONES_KT` per zoom: `src/places/PlacesKt.tsx` (HOOK quick cut wastafel → meja → kasur = awal ONE SHOT; F1 arcade ungu, F2 dapur hijau/putih,
  F3 taksi hujan macet merah-oranye, F4 taman malam → fajar emas). Scene `src/scenes/{hook,oneShot,fase1,fase2,fase3,fase4}.tsx`, renderer + transisi
  + `KEY_POS` di `src/Main.tsx`; ilustrasi `src/illustrations/ktIll.tsx`, kartu/polaroid `src/assets/ktCards.tsx`. Maks 3 elemen: `node scripts/check_scene.mjs`.
- Overlay `src/components/Overlay.tsx`: teks fase pill (y 232-300, tidak di HOOK/ONE SHOT, `src/phaseLabels.ts`), baterai horizontal (y 324-368, f/(N-1)),
  poin penting badge LIME #B8F35C teks navy POP/COUNT (`K` di `src/subtitles.ts`: lastBeat + maxDur), subtitle maks 3 kata pusat y 1380.
- Still akurat pose rig: `COMP=Main SUB=<dir> node scripts/stills_abs.mjs nama:frame ...` (komposisi Freeze/BeatStills TIDAK memutar pose keyframe).
- Audio: cue `scripts/sfx_cues_kortisol.py` (arg = SFX baru yang sudah ada), 8 SFX sintesis `scripts/make_sfx_kortisol.py`, mix `scripts/mix_audio_kortisol.py`
  (VO 100%, BGM 1% + fade-in 1 dtk, SFX anim 20% / transisi+kamera+fase 15%, maks 3 barengan). Render `scripts/render_final.sh` (4 potongan @500 frame,
  ±35 menit), QA `scripts/check_final_kortisol.py` (data per frame dari `scripts/check_overlay.mjs`) -> `preview/qa_final.txt`.

## Video onani malam 3D (Remotion + three.js, `remotion_malam3d/`, `out/video_onani_malam.mp4`)
- Brief "serba baru" FULL 3D (aset lama terlarang `preview/used_assets.md`), gaya ref (`preview/style_notes.md`), durasi = BGM persis (3303 frame), VO frame 0.
- 1 `ThreeCanvas` per frame (`src/Main.tsx`, render `--gl=swangle`): karakter pria 3D toon `src/three/character/ToonMan3D.tsx` (hoodie navy #1F2747, 36 pose
  `poses.ts`, ekspresi decal `expressions.ts`), 9 ruangan 3D `src/three/environments/*`, props `src/three/props/*`, PostFx tanpa vignette. Kamera `aim()` di
  `src/cameraTrack.ts` (sy = posisi subjek di layar), scene per bagian `src/scenes/{hook,oneShot,fase1..6}.tsx`, transisi fase `src/transitions.ts`.
- Overlay: medali fase + baterai kartun (`src/overlay/`), subtitle maks 3 kata y 1380, poin penting plat ungu-emas (`KEY_Y` per beat di `Main.tsx`).
- Audio: cue `scripts/sfx_cues_malam.py`, 6 SFX sintesis `scripts/make_sfx_malam.py`, mix `scripts/mix_audio_malam.py` (VO 100%, BGM 1% + fade-in, SFX anim 20% /
  transisi 15%, maks 3 barengan, limiter → true-peak ≤ −1 dBFS setelah AAC).
- Render `scripts/render_final.sh` (4 potongan, ±75 menit, concurrency 3). PENTING: render paralel swangle kadang menghasilkan frame kosong/putih ATAU ruangan
  hilang (dinding hitam) untuk sisa potongan → scan tiap potongan `scripts/scan_part.py <part> <offset>`, tambal rentang `scripts/patch_final.sh`.
  QA `scripts/check_final_malam.py` (data overlay `scripts/check_overlay.mjs`) -> `preview/qa_final.txt`.

## Video calon suami pecandu PMO (Remotion, `remotion_calonsuami/`, `out/video_calon_suami_pmo.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`), gaya ref-1 + ref-2 (`preview/style_notes.md`), durasi = BGM persis (3675 frame),
  VO mulai frame 0 (dunia dibekukan di frame terakhir VO, overlay tetap jalan), background full-bleed TANPA vignette.
- HANYA suami + istri (tanpa anak). Suami rig `Character` outfit `batik` (lamaran) / `henley` (rumah), selalu navy; 21 pose baru `CS_POSES` + props di
  `src/components/CalonProps.tsx`. Istri TANPA hijab rig baru `WifeCharacter.tsx` (`LitWifeCs`, outfit `kebaya`/`home`, 17 pose `W_POSES`).
  Karakter otak `BrainCharacter.tsx` (`BrainCharacter`/`AmygdalaCharacter`/`MidbrainCharacter`: pink-salmon, mata, mulut, sarung tangan, sepatu).
- Tempat + `TONES_CS` per zoom: `src/places/PlacesCs.tsx`; ilustrasi `src/illustrations/csIll.tsx` (18+ = `BlurCs` blur + sensor + badge). Scene
  `src/scenes/{oneShotIn,oneShotOut,fase1,fase2,fase3,penutup}.tsx` (helper `common.ts`: `B`, `W`, `glide`), renderer + transisi + flare `src/Main.tsx`.
- Kamera `cameraTrack.ts`: CamKey mulai bergerak DI frame `f` dan sampai di `f+dur` (interpolasi dari key sebelumnya) → untuk zoom bertahap beri key ke-i
  `f = segs[i-1]`. ONE SHOT: IN zoom 1→8x ke HP di saku, OUT mulai 4,5x dari HP di tangan (ukuran HP disamakan), tanpa transisi, flare pink simetris di sambungan.
- Overlay `src/components/Overlay.tsx`: chip fase (y 220-300, tidak di ONE SHOT), baterai (y 324-368, f/(N-1)), poin penting kotak coral #FF6B6B teks
  #111111 (2 baris seimbang bila > 900 px, font tidak mengecil, `maxDur` per poin di `src/subtitles.ts`), subtitle maks 3 kata y 1380 (`Subtitle.tsx`).
- Ekspresi lama `blank` menggambar spinner loading (aset lama) → pakai `absent`.
- Still: `npx remotion still ... --frame=N` JANGAN paralel (sering hang) — jalankan berurutan dengan `timeout 110`. Contact sheet: `BeatStills`.
- Audio: cue `scripts/sfx_cues_calon.py` (arg = SFX sintesis yang sudah ada), 8 SFX sintesis `scripts/make_sfx_calon.py`, mix `scripts/mix_audio_calon.py`
  (VO 100%, BGM 1% + fade-in 1 dtk, SFX anim 20% / transisi+kamera+fase 15%, maks 3 barengan). Animatic `scripts/render_animatic.sh`.
- Render `scripts/render_final.sh` (4 potongan ±920 frame, ±90 menit, log `out/parts/final_status.log`), QA `scripts/check_final_calon.py`
  (data per frame dari `scripts/check_overlay_calon.mjs`) -> `preview/qa_final.txt`.

## Video seribu adegan (Remotion, `remotion_seribu/`, `out/video_seribu_adegan.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`), ref `reference/ref.mp4` (`preview/style_notes.md`: siluet + rim oranye, satu sumber
  cahaya, glow biru, LED merah 7-segmen). Durasi = VO (2819 frame), TANPA BGM, overlay HANYA subtitle (maks 3 kata, kata aktif #F5FF3B, y 1400).
- HANYA pria: rig `Character` outfit `nightjacket` (navy #1F2747) + filter SILUET (`sil`, `light`, `silRim`, `silCold`) via `SilMan` (`components/Night.tsx`);
  18 pose baru + props `components/SeribuProps.tsx`, scan otak `ScanFilm.tsx`, LED `Led.tsx` (LedBox/LedCalendar/LedMeter), ilustrasi `illustrations/sbIll.tsx`.
- 5 tempat outdoor malam + `TONES` per zoom: `places/Places.tsx` (FLOOR 1200, halte, parkir+reklame, JPO, kompleks, apotek). Kamera `cameraTrack.ts` (CY 790,
  zoom-in → tone berikutnya + CSS contrast di lapis background, `linPath` untuk one shot konstan), engine `scenes/engine.tsx` (DOF `bgBlur`, latar depan `fg`,
  pantulan lantai basah), scene `scenes/{oneShotIn,oneShotOut,oneShot,fase1..4}.tsx` (ONE SHOT = satu section → IN→OUT kontinu), transisi match cut
  cahaya / fade gelap di `Main.tsx`. Still akurat: `COMP=Main SUB=<dir> node scripts/stills_abs.mjs nama:frame ...`.
- Audio: cue `scripts/sfx_cues_seribu.py` (arg = SFX sintesis yang sudah ada), 3 sintesis `scripts/make_sfx_seribu.py`, mix `scripts/mix_audio_seribu.py`
  (VO 100% tidak diubah, SFX anim 20% / transisi+kamera 15% / ambience 10%, maks 3 barengan di luar ambience, limiter -1 dBFS dicek setelah AAC).
  Render: `npx remotion render src/index.ts Main out/video_seribu_adegan.mp4 --crf=18` (±30 menit), QA `scripts/check_final_seribu.py` -> `preview/qa_final.txt`.

## Video diguyur dopamin (Remotion, `remotion_dopamin/`, `out/video_diguyur_dopamin.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`, termasuk aset VO13), ref `reference/ref.mp4` (`preview/style_notes.md`). Durasi = BGM persis
  (2027 frame), VO frame 0, dunia DITAHAN di frame akhir VO (`VO_END_F` 2010, `Freeze` di `Main.tsx`) sampai BGM habis. Overlay HANYA subtitle (maks 3 kata, y 1400).
- HANYA pria: rig `Character` outfit `rollshirt` (kemeja navy #1F2747 berkerah, lengan digulung) + siluet tersorot `SilMan` (`sil` 0,46, rim oranye);
  19 pose baru + props `components/DopaminProps.tsx` (bangku/ayunan: `noFurn` + gambar bangku di scene). LED merah BARU 14-segmen miring `components/LedCounter.tsx`,
  otak spons `components/BrainIllustration.tsx`, ilustrasi `illustrations/dpIll.tsx` (18+ = blur + sensor + badge, folder negara tanpa gambar orang).
- 5 tempat outdoor malam + `TONES` per zoom: `places/Places.tsx` (warung tenda, pasar malam, dermaga, jalan buntu, taman; FLOOR 1200). Engine/kamera sama dengan
  seribu (`scenes/engine.tsx`, `cameraTrack.ts`), scene `scenes/{oneShotIn,oneShotOut,oneShot,fase1..4}.tsx`. Transisi: match cut bohlam/lampu, fade gelap.
- Audio: cue `scripts/sfx_cues_dopamin.py` (arg = SFX sintesis yang sudah ada), 3 sintesis `scripts/make_sfx_dopamin.py`, mix `scripts/mix_audio_dopamin.py`
  (VO 100% tidak diubah, BGM 2% utuh + fade-in 1 dtk, SFX anim 15% / transisi+kamera 20% / ambience 10%, maks 3 barengan, limiter -1 dBFS dicek setelah AAC).
  Render: `npx remotion render src/index.ts Main out/video_diguyur_dopamin.mp4 --crf=18` (±13 menit), QA `scripts/check_final_dopamin.py` -> `preview/qa_final.txt`.

## Video sejak remaja (Remotion, `remotion_remaja/`, `out/video_sejak_remaja.mp4`)
- Brief "serba baru" (aset lama terlarang `preview/used_assets.md`, termasuk VO13 & 14), ref `reference/ref.mp4`. Durasi = BGM persis (3290 frame), VO frame 0,
  dunia DITAHAN di `VO_END_F` 3262. Overlay HANYA subtitle (maks 3 kata, y 1400) + MASKOT baterai bertangan `components/BatteryMascot.tsx` (y 270, gestur
  idle/wave/cover/palm/thumb dijadwal di `BAT_CUES` `src/Main.tsx`, persen = f/(N-1)).
- HANYA pria: rig `Character` outfit `rollshirt` + `SilMan` (`SIL_LIT` 0,2 = subjek terang); 43 pose baru + gerak khas `components/rigRemaja.ts` (IK, `rjMove`,
  arti propK per pose di komentar), props otomatis per pose `components/RemajaProps.tsx`, otak `BrainModel.tsx`, LED `TubeLed.tsx`, ilustrasi `illustrations/rjIll.tsx`.
- 4 tempat outdoor malam + `TONES` per zoom: `places/Places.tsx` (gang bercermin cembung, lapangan sekolah, pom bensin 24 jam, jembatan sungai). Scene
  `scenes/{oneShotIn,oneShotOut,oneShot,jebakan1..3}.tsx`; pindah zona dalam satu tempat = karakter + kamera meluncur searah (`trk()` di `common.ts`, easing sama).
- `man()` mengirim `propKPrev` otomatis selama crossfade pose (tanpa ini pose lama "meloncat"); k per jendela pose, 0 kadang berarti default → pakai 0.001.
- Audio: cue `scripts/sfx_cues_remaja.py` (arg = SFX sintesis yang sudah ada), 4 sintesis `scripts/make_sfx_remaja.py`, mix `scripts/mix_audio_remaja.py` (VO 100%,
  BGM 2%, SFX anim 15% / transisi+kamera 20% / ambience 10%). PENTING: VO stereo dibaca `dec(p, 2).mean(1)`, JANGAN `-ac 1` (ffmpeg float menaikkan +3 dB →
  VO kena limiter; script mix video-video sebelumnya masih begitu).
- Animatic `scripts/render_animatic.sh` (±3 menit), render `scripts/render_final.sh` (4 potongan, 2 paralel dari satu bundle, ±10 menit; `resume` untuk melanjutkan),
  QA `scripts/check_final_remaja.py` -> `preview/qa_final.txt`.

## Video nambah lagi (Remotion, `remotion_nambah/`, `out/video_nambah_lagi.mp4`)
- Rig BARU gaya flat referensi `src/components/FlatCharacter.tsx` (hoodie navy #1F2747, outline tinta tebal; pose = fungsi `(t, k)` di `flatPoses.ts`, sendi IK `Joints`,
  ekspresi `flatFace.tsx`, props menempel tangan/kepala `PoseKit.tsx`), props `src/illustrations/props.tsx`, maskot `BatteryMascot.tsx`. Durasi = BGM 3360 frame, VO frame 0.
- Timeline 21 kalimat `src/timeline.ts` (`B`, `E`, `W`), subtitle + poin penting `src/subtitles.ts` (data dari `scripts/build_timeline.py`), sensor kata `src/utils/censor.ts`.
- Dunia = fungsi murni frame: `src/World.tsx` (segmen `src/scenes/index.ts` + transisi flash/dark/burst/blend/cut/rewind), adegan `src/scenes/fase{A..E}.tsx`, karakter `src/characterTrack.ts`
  (`ACT`: pose/ekspresi/k per segmen, `Man` di `scenes/engine.tsx` otomatis pasang props), kamera + tone per zoom `src/cameraTrack.ts` (`CAM`), 5 tempat `src/places/Places.tsx` (`TONES`).
- UI `src/components/ui.tsx`, ilustrasi besar `src/illustrations/big.tsx`, poin penting `src/components/KeySticker.tsx` (`KEY_POS`). Cek cepat: `W=360 scripts/contact.sh out.png <kolom> <frame>...`,
  sheet `python3 scripts/make_illustration_sheet.py`.
- HANYA pria, tempat outdoor malam per fase (taman, atap parkiran, trotoar ruko, bukit, pantai); aset lama terlarang `preview/used_assets.md`, gaya ref `preview/style_notes.md`.
  Stiker poin penting & subtitle tidak pernah tampil bersamaan; sensor cr*t / on*ni / bok*p di semua teks layar.
- Audio: cue `scripts/sfx_cues_nambah.py` (frame = kejadian, PUNCAK bunyi disejajarkan lewat `LEAD`; arg = SFX sintesis yang sudah ada: `phone_unlock round_bell`), sintesis
  `scripts/make_sfx_nambah.py`, mix `scripts/mix_audio_nambah.py` (VO 100%, BGM 2%, SFX animasi 10% / transisi+kamera 10% dibatasi per jendela 0,4 dtk, maks 3 barengan), cek `scripts/check_audio.py <file>`.
- Animatic `scripts/render_animatic.sh [potongan...]` (±2 menit, bisa render ulang per potongan). Render `scripts/render_final.sh video [resume | potongan...]` lalu `mux` (8 potongan @420 frame, 2 paralel, ±8 menit),
  QA `scripts/check_final_nambah.py` -> `preview/qa_final.txt` (termasuk banding tiap frame final vs animatic yang disetujui).

## Video nikah bukan solusi (Remotion, `remotion_solusi/`, `out/video_nikah_bukan_solusi.mp4`)
- Rig flat dilanjutkan dari `remotion_nambah` + rig ISTRI baru: `src/components/{FlatCharacter,FlatFemale}.tsx` (sendi `rigCore.tsx`, pose `poses.ts` = 20 suami + 14 istri, ekspresi `flatFace.tsx`,
  props menempel tangan `PoseKit.tsx`). Kostum: `beskap`/`gown` HANYA kal. 1-3, lalu `hoodie` navy / `dress` kuning (`costume()` di `src/characterTrack.ts`). Durasi = BGM 3622 frame, dunia ditahan di `VO_END_F` 3608.
- 26 kalimat `src/timeline.ts` (`B`, `W`), track `SUAMI`/`ISTRI` di `src/characterTrack.ts`, kamera + tone per zoom `src/cameraTrack.ts` (`CAM`; prop `top` = y elemen teratas → kamera otomatis menjaga jarak dari ikon baterai),
  adegan `src/scenes/fase{A..F}.tsx` (engine `Man`/`Wife`/`Pop`/`Stage`, gerak badan sekunder `Alive`), renderer + transisi flash/dark/burst/whip/blend/cut + jadwal baterai `src/World.tsx`.
- 6 tempat (3 outdoor, 3 indoor) x 4 tone: `src/backgrounds/{PlacesABC,PlacesDEF,tones}`; sofa/meja/kasur/pintu digambar adegan dari `src/illustrations/furniture.tsx`. Widget & bubble `src/components/ui.tsx`,
  ilustrasi besar `src/illustrations/big.tsx`, poin penting `src/components/KeySticker.tsx` (`KEY_POS`). Pasangan di kasur = rig `layer="under"` → `BedBlanket` → `layer="over"` (selalu berbaju lengkap).
- Sheet `python3 scripts/make_illustration_sheet.py [ui]`, still `COMP=Main SUB=<dir> node scripts/stills_abs.mjs nama:frame ...`, contact `W=360 scripts/contact.sh out.png <kolom> <frame>...`, tempat bergerak = komposisi `PlaceReel`.
- Audio: cue `scripts/sfx_cues_solusi.py` (kelas `anim`/`trans`/`amb`; `amb` = suasana yang tidak dihentikan bunyi lain), 4 sintesis `scripts/make_sfx_solusi.py`, mix `scripts/mix_audio_solusi.py` (VO 100%, BGM 2%, SFX 10%/10%,
  maks 3 barengan), cek `scripts/check_audio.py` + `scripts/check_cut.py` (bunyi yang berhenti sebelum puncaknya).
- Animatic `scripts/render_animatic.sh` (±3 menit). Render `scripts/render_final.sh video [resume | potongan...]` lalu `mux` (8 potongan @453 frame, 2 paralel, ±12 menit), QA `scripts/check_final_solusi.py` -> `preview/qa_final.txt`.

## Video kemudi rumah tangga (Remotion, `remotion_kemudi/`, `out/video_kemudi_rumah_tangga.mp4`)
- Lanjutan rig flat `remotion_solusi`: suami + istri, 21 pose suami + 19 pose istri + ekspresi baru, kostum `beskapHitam`/`kebaya` HANYA kal. 1-3 lalu hoodie navy / dress kuning (`costume()` di
  `src/characterTrack.ts`). Durasi = BGM 3284 frame, 23 kalimat `src/timeline.ts`; `EV` di `src/characterTrack.ts` = frame kejadian (banting HP, kertas sobek, dll.) yang dipakai adegan, kamera, DAN cue SFX.
- 6 tempat INDOOR malam (akad, kamar pengantin, lorong pintu, dapur, ruang keluarga hujan, ruang ganti cermin) `src/backgrounds/{PlacesABC,PlacesDEF}.tsx`; adegan `src/scenes/fase{A..F}.tsx`, renderer + transisi
  none/cut/flash/burst/dark/defocus/smear/blend/whip `src/World.tsx`. Kartu gaya ref-2 (motion blur) `src/components/UICard.tsx` (`CardFly`) + `src/illustrations/cards.tsx`, widget `ModeWidget`, kertas berayun `PinnedNote`.
- Kamera `src/cameraTrack.ts`: titik awal tiap key = keadaan nyata key sebelumnya (tidak pernah loncat); kalimat bersambung (`tr: 'none'`) → key pertama harus sama dengan akhir kalimat sebelumnya, termasuk `tone` + `c`.
  Subjek + kasur/lantai harus di atas y 1360 supaya subtitle (y 1420) kebaca.
- Poin penting = selection box teal gelap bertitik sudut `SelectionBoxText.tsx` (`KEY_POS`, min 1 dtk); baterai bertangan 0→50% tepat (`round(50*f/(N-1))`).
- Cek cepat: `node scripts/sheets.mjs out.png:<kolom>:<f,f,...>:Main:<lebar> ...` (satu bundle + satu browser), `scripts/motion_check.py` (loncatan/beku), `node scripts/text_check.mjs` (subtitle, sensor, dobel).
- Audio: cue `scripts/sfx_cues_kemudi.py`, 3 sintesis `scripts/make_sfx_kemudi.py`, mix `scripts/mix_audio_kemudi.py` (VO 100%, BGM 2%, SFX 10%/10%, maks 3 barengan; `MASTER` = +5 dB untuk semuanya atas permintaan
  user karena VO asli cuma −22 LUFS), cek `scripts/check_audio.py` + `scripts/check_cut.py`, `scripts/audio_preview.sh`.
- Animatic `scripts/render_animatic.sh [potongan...]` (8 potongan, ±4 menit). Render `scripts/render_final.sh video [resume | potongan...]` lalu `mux` (8 potongan @411 frame, 3 paralel, ±13 menit; `scripts/progress.sh [target%]` = progres, user minta dikabari tiap naik 10%), QA `scripts/check_final_kemudi.py` -> `preview/qa_final.txt`.

## Video Stop PMO 30 hari v4 (Remotion, `remotion_30hariv4/`, `out/video_stop_pmo_30_hari_v4.mp4`)
- Asal format `/quick`; project baru sekarang dibuat dari template `remotion_quick/` (lihat bagian "Template /quick"). Di sini masih ada `PhaseBadge` + `phases.ts` kalau brief minta badge fase.
- Brief "serba baru", gaya ref-1 + ref-2 (`preview/style_notes.md`), durasi = VO persis (2162 frame), TANPA BGM, 48 shot = 48 tempat beda, cut keras di tiap koma/titik, kamera miring 6-10° di 16 shot ⚡.
- Data shot `src/shots.ts` + `data/shots.json`; `EV` di `src/characterTrack.ts` = frame kejadian (dipakai pose, adegan, DAN SFX). Karakter hoodie navy, adegan `src/illustrations/scenes/*`, tempat + nada warna `src/theme.ts`
  (rona tempat beda ≥ 60° dari subjek, tempat selalu lebih gelap, tidak pernah biru). Badge fase di atas.
- Subtitle SATU KATA putih (permintaan user): `src/subtitles.ts` (y 1574 = di bawah kaki, min 5 frame per kata, tersensor) + `components/WordSubtitle.tsx` (entrance 4 frame, di luar kamera). Cek `node scripts/text_check.mjs`.
- SFX (permintaan user: tiap adegan + tiap transisi ada bunyi, ⚡ paling kuat): `src/sfxTrack.ts` (`CUTS` = bunyi tiap cut, `HIT`/`POIN` = ⚡ berlapis) → `scripts/sfx_cues.py` → `scripts/mix_audio.py`
  (⚡ 30% VO + bunyi lain ditekan sebentar, aksi/entrance 20%, transisi 15%, maks 3 barengan, limiter -1 dBFS) → `scripts/audio_preview.sh`. 7 sintesis `scripts/make_sfx_30v4.py`. Ukur kekerasan pakai K-weighting, bukan RMS mentah.
- Cek: `scripts/check_shots.py [sheet Probe]`, `scripts/motion_check.py`, `scripts/check_audio.py`; sheet cepat `node scripts/sheets.mjs out.png:<kolom>:<f,f,...>:Main:<lebar>`. Animatic `scripts/render_animatic.sh` (±1,5 menit).
- Render `scripts/render_final.sh video [resume | potongan...]` lalu `mux` (8 potongan @271 frame, 3 paralel, ±10 menit; `scripts/progress.sh [target%]`, user minta dikabari tiap naik 10%), QA `scripts/check_final.py` -> `preview/qa_final.txt`.

## Video suami langsung tidur (Remotion `/quick`, `remotion_suamitidur/`, `out/video_suami_langsung_tidur.mp4`)
- Format `/quick` dengan DUA TOKOH SEIMBANG (contoh untuk video pasangan berikutnya): suami piyama navy + istri daster kuning (rig `Man`/`Her`, `who: 'm' | 'f'`, kunci `ACT` n / n+100 / n+200 = tokoh ke-1/2/3),
  29 shot = 29 frasa, 1584 frame, VO saja tanpa BGM. Frasa pendek ("Lalu" 11 frame) tetap shot sendiri atas permintaan user.
- Tempat hanya maroon/merah anggur/plum/cokelat tua/hijau botol (kostum navy + kuning): cek `scripts/check_costume.py preview/_probe.png`. Sudut kamar yang beda = tempat beda.
- Tema sensitif: selalu berpakaian lengkap, kontak cuma peluk/usap rambut/nyender; "ejakulasi" & "orgasme" tidak pernah tampil (`sembunyikan` di `data/video.json`, kata sebelumnya ditahan), "crot" → "cr*t".
- Kasur, selimut, bantal, sandaran `src/illustrations/bed.tsx`; tabung hormon, jam detak, X-ray, grafik, kartu `props.tsx`; tokoh setengah badan di kasur = `Up` (posisi pinggul `hy`). Berpelukan: kepala bersebelahan, muka tokoh fokus tidak tertutup.
- SFX lebih lembut dari contoh `/quick` (⚡ dilapis chime/hangat), 1 sintesis `scripts/make_sfx_tidur20.py` (bisikan "sayang kamu").

## Video efek nobar sudah nikah (Remotion `/quick`, `remotion_nobar/`, `out/video_efek_nobar_sudah_nikah.mp4`)
- Format `/quick` versi TEKS HOOK (contoh kalau brief minta judul tetap di atas): 2 baris putih + neon kuning #F5FF3B, tampil frame 0 sampai akhir, pusat y 240 (`src/components/HookText.tsx`), vignette atas `TopVignette`,
  TANPA badge fase, semua hard cut. Subtitle SATU KATA tetap ada (user protes waktu dicabut, walau brief bilang hook "satu-satunya teks overlay"): y 1574, garis tepi gelap. Semua adegan naik `LIFT` 60 px (`src/Main.tsx`).
- 26 shot = 26 tempat, 1452 frame, suami hoodie navy + istri dress kuning model baru. Tiap shot punya `dist` (close/medium/wide, tidak boleh 3x sama) + `angle` di `src/shots.ts`; tangan besar close-up `src/components/BigPose.tsx` (`BigHand`),
  props layar sensor `src/illustrations/gear.tsx` (`VeilTile` = blur + bar + 18+).
- Tema sensitif: isi layar tidak pernah kelihatan, "artis" = ikon bintang, close-up cuma bagian netral, marah cuma ke benda / dari jarak aman; "JAV" tidak ditulis (`sembunyikan`).
- SFX `src/sfxTrack.ts` sesuai kolom SFX storyboard; 1 baru `scripts/make_sfx_nobar.py` (suara istri "enggak!", edge-tts). `text_check.mjs` + `check_final.py` di sini sudah memeriksa teks hook + subtitle.

## Template /quick (`remotion_quick/`) — dipakai `.claude/skills/quick/new.sh` untuk semua video `/quick` baru
- **Dipanggil dengan `/quick`**: resep lengkap `.claude/skills/quick/SKILL.md`, project baru = `new.sh <nama> <VO> "<Judul>"`. Isi template = mesin terbaru + 26 adegan video nobar sebagai pengganti sementara
  (video nobar aslinya di `remotion_nobar/` tidak diubah; `remotion_quick/out/contoh_mesin_baru.mp4` = adegan yang sama dengan mesin baru).
- Permintaan user yang dikunci di sini: teks hook 2 baris (`hook` di `data/video.json`, kata dalam [kurung] = kuning neon, y 240) + subtitle satu kata; **entrance zoom in / zoom out selang-seling otomatis** (`entOf` di
  `src/shots.ts`, `ZOOM` di `src/cameraTrack.ts`); **anatomi manusia, bukan puppet** (`src/components/rig.tsx`: `solve()` punggung melengkung + bahu ikut, `Limb` lebar otot, `HAND`; `FlatCharacter.tsx`; cek `SheetRig`);
  **depth of field** (`src/components/dof.tsx`: `focusAt`, `Fore`, `Bokeh`, `Depth`).
- Ukuran rig baru: telapak kaki +400 (`FOOT`), kepala diskala 0,58; pose dari project lama harus digeser (kaki 306 → 374, `330 * s` → `FOOT * s`).
- Mesin diubah → jalankan semua cek di template dulu (`check_shots.py preview/_probe.png`, `check_costume.py`, `text_check.mjs`, `motion_check.py`), lalu uji `new.sh` dengan VO lain.

## Video istri gue diem aja (Remotion + three.js 3D, `remotion_istri/`, `out/pmo-istri-diem.mp4`)
- Brief `ref/brief.md` (64 shot, 5 tokoh suara; naskah TIDAK boleh diubah), 1080x1920, 4327 frame. Tokoh kepala bulat krem + tangan cokelat (Arga, Bimo, Pak Dedi, Nisa) satu rig
  `src/three/character/Rig.tsx` (IK dua ruas, `poses.ts`, `hands.ts`), tangan POV lepas `HandProp.tsx`; tempat `src/three/places/*` (dapur, lorong, kamar, ruang tamu, penampang tembok).
- Satu komponen per shot `src/shots/S01..S64.tsx` = fungsi `(ctx) → {cam, light, look, mirror, node}`; semua bahan lewat `src/shots/kit.tsx`. `w(i)` = detik awal kata ke-i di shot itu, `u` = 0..1, `s` = detik di dalam shot.
  `Stage.tsx`: 1 `ThreeCanvas` per frame, pantulan lantai, kabut, `look.dof {d, r, k}`, lapis hantu `look.ghost` + `<Ghost>`. Bidang besar harus dipecah segmennya, `near` 0.14 (kalau tidak: kedip di swangle).
- Suara: `scripts/make_vo.py` (edge-tts, 5 suara) → `scripts/build_timing.py` (`src/data/timing.json` + mulut `mouth.json`) → `scripts/make_audio.py` (semua SFX & ambience disintesis, waktu dari timing.json; bisikan keras
  Arga/Bimo/Dedi shot 21-31 = LPC + desis; −14 LUFS, puncak ≤ −1 dBTP). Cek kata dengan Whisper: `SRC=public/audio/mix.wav python3 scripts/check_vo.py <model> <0..3>`.
- Caption: 1-3 kata, 96 px, kata aktif sewarna pembicara (`COLOR` di `src/data/script.ts`), label ILUSTRASI hanya shot 44-47, 49-51, 57-59.
- Cek: `scripts/shots.sh out.png <kolom> <shot@posisi>...` (still), animatic 15 fps `COMP=Anim REMOTION_RES=0.35 scripts/render.sh 0.35 out/anim 3 <a-b>...` (±10 menit), `scripts/review.py <folder> <2|1> cek` / lembar per shot.
- Render: `npx remotion bundle src/index.ts --out-dir build`, `CRF=16 scripts/render.sh 1 out/parts 3 <a-b>...` (1 proses per bagian, `--concurrency` HARUS 1: 3 tab dalam satu browser menggantung; bagian utuh dilewati, jadi revisi cukup
  hapus bagian yang memuat shot itu), `scripts/progress.sh`, lalu `scripts/finish.sh` dan `python3 scripts/qa.py` (→ `preview/qa_final.txt` + `out/contact-sheet.jpg`). ±1 jam untuk video penuh.

### Versi 2: dunia 3D ditingkatkan (`out/pmo-istri-diem-v2.mp4`; cerita, suara, caption, durasi sama)
- Semua prosedural, tanpa foto: `src/three/surface.ts` (plester + bata rontok, ubin batu, kayu, batu, tanah, kulit pohon, tenunan, logam; tiap `Surf` = warna + normal map + roughness dari noise),
  `fx.ts` (kabut menebal menurut jarak + kabut rendah, pola cahaya jendela + daun `cookie`, `inject()` = acak warna / debu / lumut per objek), `inst.tsx` (InstancedMesh, daun murah bergoyang),
  `garden.tsx` (`Garden` pohon bercabang + ribuan daun/rumput, `Vine` sulur, `Tuft` pakis), `build.tsx` (tembok berskala nyata, bata di irisan atas, plin, kusen, pintu panel, jendela berparalaks, balok, pondasi batu).
- Bahan: `mat('#ffffff', {sf: wood(...), box: meter per ulangan, rot, wx: [variasi, debu, lumut]})`. `wallTex(kunci)` / `tileTex(kunci, warna)` mengembalikan `Surf`.
- Cahaya kunci selalu dari samping kamera (`sideKey` di `Stage.tsx`, memakai kamera tengah shot `cam0`), dinding tidak menjatuhkan bayangan; grading film, berkas cahaya, dan pantulan air/lantai juga di `Stage.tsx` / `water.ts`.
- `Garden`: `clear` = jalur kamera (tanpa pohon), `holes` = bangunan lain. Sulur dekat kamera harus dimatikan (lihat `back` di `House.tsx`).
- Lembar cek cepat: `BUILD=build SC=0.34 node scripts/cek.mjs out.png <kolom> <shot[@0..1]>...` (±2,5 detik per gambar karena tekstur tidak dibuat ulang; tanpa `BUILD` = bundle baru).
- Jangan `| head` keluaran render (SIGPIPE mematikan node). Render 1080x1920 ±3,8 detik/frame/proses; potongan di batas shot.
