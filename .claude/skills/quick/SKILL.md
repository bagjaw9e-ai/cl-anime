---
name: quick
description: Bikin video motion graphic vertikal 9:16 baru (Remotion) dengan FORMAT VIDEO "STOP PMO 30 HARI v4" (remotion_30hariv4/out/video_stop_pmo_30_hari_v4.mp4) — FAST QUICK CUT, 1 frasa (koma/titik) = 1 shot = 1 tempat baru, karakter pria flat tanpa outline ber-hoodie navy + rim light, kamera miring di poin penting, badge fase di atas, subtitle satu kata putih di bawah subjek, VO tanpa BGM, SFX di tiap adegan + tiap cut dengan bunyi terkuat di poin penting. Pakai ketika user mengetik /quick atau minta video baru "pakai format/gaya video Stop PMO 30 hari v4" / "gaya quick cut".
---

# /quick — format video "Stop PMO 30 hari v4" (contoh jadi: `remotion_30hariv4/`)

User melampirkan VO baru (kadang + naskah, storyboard, referensi). Ikuti brief user; yang tidak disebut pakai setelan di bawah (setelan
terakhir yang di-approve). Jawab dengan gaya user (Indonesia santai, "gua/lu"). Kalau naskah tidak dikirim: transkrip dulu, tulis naskahnya,
susun storyboard sendiri. Kalau VO belum ada, minta VO dulu (durasi & jumlah shot ikut VO).

## 0. Mulai (1 perintah)
```
.claude/skills/quick/new.sh <nama> <file VO> "<Judul>" [ref1.mp4 ref2.mp4]     # -> remotion_<nama>/, output out/video_<slug judul>.mp4
cd remotion_<nama>;  tulis naskah -> data/script.txt  (persis yang diucapkan, tanda baca menentukan cut)
data/video.json: kata_khusus = kata yang sulit didengar (istilah, slang), ejaan = {ejaan_naskah: ejaan_tampil}
scripts/get_whisper.sh <scratchpad>                                              # model Whisper small, sekali per container
python3 scripts/transcribe.py <scratchpad>/small && python3 scripts/build_words.py && python3 scripts/build_shots.py
```
Hasil: `data/shots.json` (tiap shot: start/end, kata + frame lokal), durasi = durasi VO persis. `build_words.py` berhenti kalau Whisper melewati
bagian naskah. Shot bertanda PENDEK (< 12 frame) → gabung ke tetangganya dengan membuang tanda baca di naskah (kecuali brief user minta frasa pendek tetap jadi shot sendiri).
Kalau batas cut dari Whisper meleset: isi `waktu` di `data/video.json` (kata → detik, dipakai apa adanya tanpa digeser ke jeda terdekat).
Project baru langsung bisa dirender: isi adegan lama tampil sebagai PENGGANTI SEMENTARA. Semua yang bertanda "GANTI" dan semua adegan/pose/
tempat/ilustrasi lama wajib diganti; `scripts/make_used_assets.py` menampilkan daftar "bentrok" selama masih ada yang lama.
Dependensi Python: `pip install faster-whisper pyloudnorm scipy numpy pillow`. Kalau path Chromium di `remotion.config.ts`, `sheets.mjs`,
`stills_abs.mjs` tidak ada, cek `ls /opt/pw-browsers`.

## 1. Format yang dikunci
- 1080x1920, 30 fps, durasi = VO, VO 100% mulai frame 0 dan tidak diubah, TANPA BGM, tanpa ikon baterai, tanpa one shot.
- **1 frasa (koma/titik) = 1 shot**, hard cut 2 frame sebelum kata pertama. TIAP SHOT TEMPAT BARU + pose baru + ilustrasi baru.
- Susunan layar: badge fase pusat y 330 → subjek utama di tengah (x 140-940, y 520-1420, lantai/kaki y 1404) → **subtitle SATU KATA putih**
  y 1574 (Poppins 800, 108 px, entrance 4 frame, tersensor, diam di luar kamera). Atas & bawah tidak kosong tapi redup + sedikit blur.
- **Entrance** tiap shot: `in` 1,0→1,12 / `out` 1,15→1,0 / `flat` pop + geser kecil, 6-10 frame lalu drift ≤ 2%; jangan sama 3x berturut.
- **⚡ poin penting** (±1/3 shot: klaim, bahaya, CTA, kalimat penutup): kamera miring 6-10° + dorong kecil di frame kata kuncinya, `hold` atau `back`.
- **Ganti fase**: `flash` / `whip` / `through` + badge baru pop (kotak warna berisi angka/ikon + pill gelap 56 px). Selain itu hard cut.
- **Warna**: hoodie navy (rona 228°) → tempat hanya maroon, rust, brown, mustard, olive, plum, green; TIDAK PERNAH biru; tidak sama dengan shot
  sebelumnya; rona tempat ≥ 60° dari subjek (HP pink → jangan plum/maroon; bendera/hologram teal → jangan green); tempat selalu lebih gelap.
- **Cahaya**: sorot + rim di subjek, tempat redup + blur 2,6 px, vignette tipis, pantulan lantai 13%, partikel jarang (otomatis di `ShotView`).
- **Karakter**: pria (rig `Man`), hoodie zip-up navy #1F2747, raglan #2C3A66, resleting & tali putih, celana gelap, sneakers putih, gelang manik kayu.
  Muncul di ±90% shot; sisanya close-up ilustrasi. Pasangan (rig `Her`, baju krem sopan) hanya kalau naskah butuh, cuma ngobrol/makan.
- **Aman tayang**: semua berpakaian lengkap; HP 18+ = `BlurredPhone` (blur + bar sensor + badge 18+); tanpa ketelanjangan, adegan seksual, cairan
  tubuh. Teks aset ≤ 3 kata lewat `T`/`Tag` (tersensor: cr*t, on*ni, bok*p, c*li, p*rnogr*fi). CTA "link di bio" = HP berlogo `src/illustrations/logo.ts`
  (PMO SAVIOR) + tombol LINK DI BIO menyala. Jangan meniru watermark/karakter/tulisan dari referensi.
- **Serba baru**: pose, ekspresi, tempat, ilustrasi tidak boleh sama dengan daftar di `preview/used_assets.md` (kecuali user bilang boleh). Yang dipakai
  ulang hanya mesin: rig, kamera, cahaya, badge, subtitle, SFX pipeline.

## 2. File yang diisi (sisanya mesin, jangan diubah)
| File | Isi |
|---|---|
| `src/shots.ts` `META` | per shot: `[tempat, nada, entrance, warna rim, rona subjek, {tl: [frame miring, derajat, 'hold'/'back'], char: false, slow, snap}]` |
| `data/video.json` | `poin` = nomor shot ⚡, `tanpa_karakter`, `kata_khusus`, `ejaan`, `waktu` (waktu kata manual), `sembunyikan` (kata yang diucapkan tapi TIDAK BOLEH muncul di subtitle, pola di `remotion_suamitidur/src/subtitles.ts`), `catatan_aset` (dipakai skrip cek) |
| `src/phases.ts` + `PHASE_TR` di `src/cameraTrack.ts` | badge per bagian + transisi di shot pertama tiap bagian |
| `src/backgrounds/places*.tsx` | 1 komponen per shot `({p, t})`, rakit dari `kit.tsx` (Wall, Floor, Win, Shelf, Pend, DoorB, ...), isi atas & bawah, warna hanya dari `p` |
| `src/characterTrack.ts` | `EV` = frame lokal kejadian (sumber tunggal untuk pose, adegan, DAN SFX), `POSES` = `(t, d) => mk({...})`, `ACT` = pose + ekspresi per shot |
| `src/components/face.tsx` `EXPR` | ekspresi baru (mata, alis, mulut, keringat, kantung mata, merah) |
| `src/illustrations/scenes/s*.tsx` | adegan per shot `{Sub, Over, spot}`: `<Actor n t d x s part>` + ilustrasi; benda pegangan ikut sendi lewat `slots(j)` |
| `src/sfxTrack.ts` | `CUTS` (bunyi tiap cut), `IN/OUT/FLAT` (entrance), `A` (aksi), `HIT`/`POIN` (⚡), `AMB` (suasana), `T` (ganti fase) |
| `src/sheetdata.ts`, `src/illustrations/catalog.tsx` | frame paling mewakili tiap shot + isi lembar ilustrasi |

Rig: titik nol = pinggul, bahu y −222, wajah y −392, telapak kaki +330; `A` = lengan kiri layar (tangan kanan, bergelang), `B` = kanan layar; target tangan dalam
koordinat badan. Pose tidak boleh statis (napas & kedip otomatis, tambah gerak kecil + antisipasi). Adegan setengah badan (meja, wastafel): `part="body"`, benda, `part="top"`.

**Video dua tokoh (suami + istri) seimbang**: contoh & rig siap salin di `remotion_suamitidur/` (`who: 'm' | 'f'` di `ACT`, kunci n / n+100 / n+200 = tokoh ke-1/2/3 di shot n,
piyama navy + daster kuning, kasur/selimut/bantal/tabung hormon di `src/illustrations/{bed,props}.tsx`, tokoh setengah badan di kasur = `Up`). Waktu berpelukan: kepala bersebelahan, kepala istri lebih rendah,
muka tokoh yang jadi fokus nggak boleh ketutup. Kostum kuning → tempat jangan kuning/mustard/zaitun; cek `scripts/check_costume.py preview/_probe.png`.

**Versi teks hook (judul tetap di atas)**: contoh siap salin di `remotion_nobar/` (`HookText` pusat y 240, `TopVignette`, `LIFT`, tanpa badge fase, `dist` + `angle` per shot). Subtitle satu kata TETAP dipasang walau brief bilang
"satu-satunya teks overlay adalah teks hook", kecuali user terang-terangan bilang tanpa subtitle.

## 3. Audio (setelan yang di-approve)
- **Semua cut dan semua adegan ada bunyinya, poin penting PALING KUAT.** Volume relatif VO: ⚡ 30% (berlapis: impact berat + bunyi khas adegan, bunyi lain
  ditekan sebentar), aksi & entrance 20%, transisi 15%, suasana lebih pelan. Maks 3 barengan, limiter −1 dBFS. Semua diatur `scripts/mix_audio.py`.
- Bunyi cut dipilih sesuai tempat yang dimasuki (saklar lampu → kamar gelap, lembar buku → perpustakaan, pintu mobil → parkiran), beda dari cut sebelumnya.
  Bunyi aksi literal ke gerakannya, di frame `EV`. Library = semua `remotion_*/public/sfx` (disalin otomatis oleh `sfx_cues.py`).
- Tidak ada di library → `need: 'nama'` di cue + isi `NEED` di `scripts/sfx_cues.py`, pakai pengganti sementara, TANYA user sebelum menyintesis. Setelah boleh: tulis
  `scripts/make_sfx_<nama>.py` (pola & primitif: `remotion_30hariv4/scripts/make_sfx_30v4.py`), wav ke `public/sfx`, jalankan ulang `sfx_cues.py`.
- Hanya bisa dicek lewat pengukuran (K-weighting), bukan didengar: bilang ke user bunyi mana yang perlu didengerin (terutama tiruan suara orang).

## 4. Alur (berhenti HANYA di ⏸, kecuali user minta lain)
1. Setup (bagian 0). Ada referensi baru → frame 3 fps + scene detection → `preview/style_notes.md`; tidak ada → salin gaya dari `remotion_30hariv4/preview/style_notes.md`.
   `python3 scripts/scan_used.py > data/used_scan.json && python3 scripts/make_used_assets.py`.
2. Storyboard: 1 baris per frasa (tempat + nada, aksi/ilustrasi, pose, entrance, ⚡, bunyi) → `META`, fase, `video.json`.
3. Karakter: pose + ekspresi → `preview/character_sheet.png` (komposisi `SheetChar`).
4. Tempat + adegan → `preview/bg_sheet.png` (`SheetBg`) + `preview/illustration_sheet.png` (`SheetIll`), lalu cek kontras:
   `node scripts/sheets.mjs preview/_probe.png:16:0,1,...,2N-1:Probe:135` → `python3 scripts/check_shots.py preview/_probe.png`.
   Sheet cepat (satu bundle): `node scripts/sheets.mjs out.png:<kolom>:<frame,frame,...>:<Main|SheetBg|...>:<lebar> ...`. LIHAT gambarnya, terutama posisi subjek, tangan, dan subtitle.
5. Animatic `scripts/render_animatic.sh` → `preview/animatic.mp4`; cek `scripts/motion_check.py`, `node scripts/text_check.mjs`, `scripts/check_shots.py`.
6. ⏸ SFX: `sfx_cues.py` → `mix_audio.py` → `audio_preview.sh` → `check_audio.py`. Kirim `preview/audio_check.mp4` + `sfx_map.txt` + daftar `sfx_missing.txt`, lalu minta izin
   sintesis bunyi yang belum ada + render final (satu pertanyaan di akhir).
7. Setelah oke: `scripts/render_final.sh video` di background (8 potongan, 3 paralel, ±7 menit untuk 72 dtk; `resume` / nomor potongan untuk mengulang) + kabari user **tiap naik 10%**
   (Monitor: `for q in 10 20 ... 100; do scripts/progress.sh $q; done`), sintesis & mix berjalan bersamaan. Lalu `render_final.sh mux`, sheet Probe, dan
   `python3 scripts/check_final.py out/video_<slug>.mp4 preview/_probe.png` → `preview/qa_final.txt` harus tanpa GAGAL (tiap frame final dibandingkan dengan animatic, jadi animatic harus versi terakhir).
8. Kirim video, commit + push ke branch kerja (tiap tahap juga), tambah bagian singkat di `CLAUDE.md`.

## 5. Jebakan yang sudah pernah kena
- Awal naskah JANGAN dimasukkan ke prompt Whisper (kalimat itu dilewati); isi `kata_khusus` saja.
- Badge, subtitle, vignette di luar kamera; bayangan & pantulan di dalam. Tiap tempat digambar di atas kotak polos `p.w3`, jadi celah horizon tidak hitam.
- Ilustrasi yang jatuh ke lantai harus di atas y 1420 atau di pinggir supaya tidak menabrak subtitle.
- VO stereo dirata-rata dengan numpy, jangan `-ac 1` (naik 3 dB). SFX dicek pakai K-weighting, bukan RMS mentah.
- `sfx_cues.py` menghapus wav di `public/sfx` yang tidak dipakai lagi; bunyi sintesis aman selama namanya ada di `NEED`.
