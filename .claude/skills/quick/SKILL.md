---
name: quick
description: Bikin video motion graphic vertikal 9:16 baru (Remotion) dengan FORMAT QUICK CUT (template remotion_quick, contoh jadi remotion_nobar/out/video_efek_nobar_sudah_nikah.mp4 dan remotion_30hariv4/out/video_stop_pmo_30_hari_v4.mp4) — 1 frasa (koma/titik) = 1 shot = 1 tempat baru, TEKS HOOK 2 baris putih + kuning neon di atas dari awal sampai akhir, subtitle satu kata putih di bawah subjek, entrance zoom in / zoom out SELANG-SELING di tiap adegan, karakter flat beranatomi manusia (bukan puppet) ber-hoodie navy (+ istri dress kuning) dengan rim light, DEPTH OF FIELD (tempat & benda depan blur, subjek tajam), kamera miring di poin penting, VO tanpa BGM, SFX di tiap adegan + tiap cut dengan bunyi terkuat di poin penting. Pakai ketika user mengetik /quick atau minta video baru "pakai format/gaya video Stop PMO 30 hari v4" / "gaya video nobar" / "gaya quick cut".
---

# /quick — format quick cut (template: `remotion_quick/`, contoh jadi: `remotion_nobar/`)

User melampirkan VO baru (kadang + naskah, storyboard, referensi). Ikuti brief user; yang tidak disebut pakai setelan di bawah (setelan
terakhir yang di-approve). Jawab dengan gaya user (Indonesia santai, "gua/lu"). Kalau naskah tidak dikirim: transkrip dulu, tulis naskahnya,
susun storyboard sendiri. Kalau VO belum ada, minta VO dulu (durasi & jumlah shot ikut VO).

## 0. Mulai (1 perintah)
```
.claude/skills/quick/new.sh <nama> <file VO> "<Judul>" [ref1.mp4 ref2.mp4]     # -> remotion_<nama>/, output out/video_<slug judul>.mp4
cd remotion_<nama>;  tulis naskah -> data/script.txt  (persis yang diucapkan, tanda baca menentukan cut)
data/video.json: hook = ["baris 1 [kata neon]", "baris 2 [kata neon]"] (sementara diisi dari judul), kata_khusus = kata yang sulit didengar
                 (istilah, slang), ejaan = {ejaan_naskah: ejaan_tampil}, sembunyikan = kata yang diucapkan tapi tidak boleh tampil
scripts/get_whisper.sh <scratchpad>                                              # model Whisper small, sekali per container
python3 scripts/transcribe.py <scratchpad>/small && python3 scripts/build_words.py && python3 scripts/build_shots.py
```
Hasil: `data/shots.json` (tiap shot: start/end, kata + frame lokal), durasi = durasi VO persis. `build_words.py` berhenti kalau Whisper melewati
bagian naskah. Shot bertanda PENDEK (< 12 frame) → gabung ke tetangganya dengan membuang tanda baca di naskah (kecuali brief user minta frasa pendek tetap jadi shot sendiri).
Kalau batas cut dari Whisper meleset: isi `waktu` di `data/video.json` (kata → detik, dipakai apa adanya tanpa digeser ke jeda terdekat).
Project baru langsung bisa dirender: 26 adegan contoh (video nobar) tampil sebagai PENGGANTI SEMENTARA (diputar ulang kalau shot-nya lebih banyak). Semua yang bertanda "GANTI"
dan semua adegan/pose/tempat/ilustrasi lama wajib diganti; `scripts/make_used_assets.py` menampilkan daftar "bentrok" selama masih ada yang lama.
Dependensi Python: `pip install faster-whisper pyloudnorm scipy numpy pillow`. Kalau path Chromium di `remotion.config.ts`, `sheets.mjs`,
`stills_abs.mjs` tidak ada, cek `ls /opt/pw-browsers`.

## 1. Format yang dikunci
- 1080x1920, 30 fps, durasi = VO, VO 100% mulai frame 0 dan tidak diubah, TANPA BGM, tanpa ikon baterai, tanpa one shot.
- **1 frasa (koma/titik) = 1 shot**, SEMUA hard cut 2 frame sebelum kata pertama. TIAP SHOT TEMPAT BARU + pose baru + ilustrasi baru.
- **Teks hook** (judul video, revisi user: harus cukup atas): 2 baris rata tengah, pusat y 240, Plus Jakarta Sans ExtraBold ≤ 92 px, putih + kata kunci kuning neon #F5FF3B + glow tipis,
  tampil frame 0 sampai frame terakhir, diam di luar kamera. Di belakangnya `TopVignette` (76% di y 0 → 0% di y 960). Default TANPA teks/badge fase; kalau brief minta badge fase, salin
  `PhaseBadge` + `phases.ts` dari `remotion_30hariv4/`.
- **Subtitle SATU KATA putih** y 1574 (Poppins 800, 108 px, garis tepi gelap, entrance 4 frame, tersensor, diam di luar kamera). Tetap dipasang walau brief bilang "satu-satunya teks
  overlay adalah teks hook", kecuali user terang-terangan bilang tanpa subtitle.
- Susunan layar: teks hook → subjek utama di tengah (x 140-940, y 520-1450) → subtitle. Semua adegan naik `LIFT` 60 px (`src/Main.tsx`); masih nabrak subtitle → `up` di Scene.
- **Entrance SELANG-SELING di tiap adegan** (otomatis dari nomor shot, tidak diisi): shot ganjil ZOOM IN 1,0→1,13, shot genap ZOOM OUT 1,18→1,0, ±11 frame lalu drift pelan searah.
  Ujung zoom in ≈ awal zoom out, jadi nyambung di tiap cut. `slow` / `snap` hanya mengubah kecepatan. Jangan dibuat sama berurutan; `check_shots.py` mengukur ini dari kamera.
- **Depth of field** (otomatis di `ShotView`, `src/components/dof.tsx`): tempat blur (close 8,5 / medium 6,5 / wide 4,5 px), subjek tajam, benda dekat kamera di pojok bawah blur 15 px,
  bokeh cahaya di belakang, parallax antar lapis. Zoom in = fokus pindah dari tempat ke subjek di 6 frame pertama; ⚡ = latar makin blur. Atur per adegan: `blur` (pengali, 0,5 kalau tempat harus
  kebaca), `fg` ('leaf' | 'books' | 'lamp' | 'cup' otomatis; 'frame' | 'cloth' manual; `null` = tidak ada), `fgSide`. Tokoh/benda yang lebih jauh di dalam adegan: `<Depth b={3}>`; `b` boleh berubah per
  frame untuk geser fokus dari satu tokoh ke tokoh lain.
- **⚡ poin penting** (±1/3 shot: klaim, bahaya, CTA, kalimat penutup): kamera miring 6-10° + dorong kecil di frame kata kuncinya, `hold` atau `back`.
- **Jarak & angle bervariasi** (`dist` + `angle` di `META`): close / medium / wide, tidak pernah 3x sama berturut; POV, atas bahu, top-down, dari bawah, profil, dari pintu. Close-up cuma bagian netral
  (tangan, kaki, wajah, samping kepala) → `BigHand` / `Fing` / `Forearm` di `src/components/{BigPose,BigHand}.tsx`.
- **Warna**: hoodie navy (rona 228°) + dress kuning → tempat hanya maroon, merah anggur, cokelat tua, plum, hijau botol; TIDAK PERNAH biru, dan jangan kuning/mustard/zaitun kalau ada istri; tidak sama
  dengan shot sebelumnya; rona tempat ≥ 60° dari subjek (layar pink → jangan plum/maroon/anggur); tempat selalu lebih gelap.
- **Cahaya**: sorot + rim di subjek, tempat redup, vignette tipis, pantulan lantai 13%, partikel jarang (otomatis di `ShotView`).
- **Karakter**: suami (`Man`) hoodie zip-up navy #1F2747 bis putih, celana gelap, kaus kaki putih (sneakers di luar), gelang manik; istri (`Her`) dress kuning kerah krem, sabuk di pinggang, selop.
  Muncul di ±90% shot; sisanya close-up ilustrasi. Istri hanya kalau naskah butuh. Anatominya lihat bagian 2a.
- **Selalu hidup**: tidak ada shot yang beku (napas, kedip, pindah tumpuan otomatis + gerak kecil jari/benda di adegan); cek `motion_check.py`.
- **Aman tayang**: semua berpakaian lengkap; layar 18+ = `VeilTile` / `BlurredPhone` (gumpalan warna blur + bar sensor + badge 18+), isinya tidak pernah kelihatan; "artis" = ikon bintang; tanpa ketelanjangan,
  adegan seksual, pose sugestif, cairan tubuh; marah cuma ke benda / dari jarak aman. Teks aset ≤ 3 kata lewat `T`/`Tag` (tersensor: cr*t, on*ni, bok*p, c*li, p*rnogr*fi). CTA "link di bio" = HP berlogo
  `src/illustrations/logo.ts` (PMO SAVIOR) + tombol LINK DI BIO menyala. Jangan meniru watermark/karakter/tulisan dari referensi.
- **Serba baru**: pose, ekspresi, tempat, ilustrasi tidak boleh sama dengan daftar di `preview/used_assets.md` (kecuali user bilang boleh). Yang dipakai
  ulang hanya mesin: rig, kamera, DOF, cahaya, teks hook, subtitle, SFX pipeline.

## 2. File yang diisi (sisanya mesin, jangan diubah)
| File | Isi |
|---|---|
| `data/video.json` | `hook`, `poin` = nomor shot ⚡, `tanpa_karakter`, `kata_khusus`, `ejaan`, `waktu`, `sembunyikan`, `catatan_aset`, `cek` = pengecualian yang diminta brief: `nada_sama` [[10,11]], `rona` {"22": 35}, `navy_kecil` [nomor shot yang hoodie-nya cuma kelihatan sedikit] |
| `src/shots.ts` `META` | per shot: `[tempat, nada, jarak, angle, warna rim, rona subjek, {tl: [frame miring, derajat, 'hold'/'back'], char: false, slow, snap}]` (entrance TIDAK diisi) |
| `src/backgrounds/places.tsx` | 1 komponen per shot `({p, t})`, rakit dari `kit.tsx` (Wall, Floor, Win, Shelf, Pend, DoorB, ...), isi atas & bawah, warna hanya dari `p` |
| `src/characterTrack.ts` | `EV` = frame lokal kejadian (sumber tunggal untuk pose, adegan, DAN SFX), `POSES` = `(t, d) => mk({...})`, `ACT` = pose + ekspresi per shot (`who: 'm' | 'f'`, kunci n / n+100 / n+200 = tokoh ke-1/2/3) |
| `src/components/face.tsx` `EXPR` | ekspresi baru (mata, alis, mulut, keringat, kantung mata, merah); `rig_*` milik mesin, jangan dihapus |
| `src/illustrations/scenes/*.tsx` | adegan per shot `{Sub, Over, spot, blur, fg, up}`: `<Actor n t d x s part>` (y = telapak kaki), `<Up hy>` = setengah badan (hy = pinggul), benda pegangan ikut sendi lewat `slots(j)` |
| `src/sfxTrack.ts` | `CUTS` (bunyi tiap cut), `A` (aksi), `HIT` (⚡ berlapis), `AMB` (suasana); entrance otomatis |
| `src/sheetdata.ts`, `src/illustrations/catalog.tsx` | frame paling mewakili tiap shot + isi lembar ilustrasi |

### 2a. Anatomi & pose (permintaan user: JANGAN kayak puppet)
Rig `src/components/rig.tsx` + `FlatCharacter.tsx`: ±4,5 kepala, leher & pundak nyambung, punggung melengkung (baju ikut lewat `wp(path, j.W)`), bahu naik/maju waktu menjangkau, lengan & kaki menebal-menipis seperti
otot, pergelangan punya batas putar, tangan berjari, berdiri bertumpu di satu kaki dengan telapak diam.
- Titik nol = pinggul; bahu y −218, dagu −288, pusat wajah −366, puncak rambut −487, mata kaki +374, telapak +400 (`FOOT`). `A` = lengan kiri layar (tangan kanan, bergelang), `B` = kanan layar; target tangan dalam koordinat badan,
  jangkauan dari bahu ±265 px. Menghadap samping (`side: 1` kanan / `-1` kiri): lengan dekat kamera = A kalau side 1, B kalau side −1 (z 2), yang jauh z 0.
- Lengan yang tidak dipakai JANGAN ditulis: otomatis menggantung santai (`rest`). Tangan nempel benda diam (meja, mouse) → `fix: true`.
- Jangan simetris: dua lengan jangan cermin, bahu/pinggul/kepala miring beda arah (`lean` ke kiri → `ha` ke kanan), kaki tidak sejajar. Gerak pakai antisipasi → aksi → lewat sedikit → diam; kepala & tangan menyusul badan 2-4 frame.
- Siku/lutut jangan dipaksa tajam: kalau tangan dekat bahu, geser target atau pakai tampak samping. Duduk = isi `la.k`/`lb.k` (lutut); rok istri otomatis membungkus paha.
- Mengubah mesin rig? Cek `SheetRig` (pose netral depan/samping/belakang/duduk, suami + istri) sebelum lanjut: `node scripts/sheets.mjs out.png:1:0:SheetRig:2000`.
- Adegan setengah badan (meja, wastafel): `part="body"`, benda, `part="top"`. Kasur, selimut, tabung hormon siap salin di `remotion_suamitidur/src/illustrations/{bed,props}.tsx`. Waktu berpelukan: kepala bersebelahan,
  kepala istri lebih rendah, muka tokoh yang jadi fokus tidak ketutup.

## 3. Audio (setelan yang di-approve)
- **Semua cut dan semua adegan ada bunyinya, poin penting PALING KUAT.** Volume relatif VO: ⚡ 30% (berlapis: impact berat + bunyi khas adegan, bunyi lain
  ditekan sebentar), aksi & entrance 20%, transisi 15%, suasana lebih pelan. Maks 3 barengan, limiter −1 dBFS. Semua diatur `scripts/mix_audio.py`.
- Bunyi entrance sudah otomatis di `src/sfxTrack.ts` (zoom in = whoosh masuk, zoom out = whoosh dibalik); yang diisi cuma bunyi cut, aksi, ⚡, suasana.
- Bunyi cut dipilih sesuai tempat yang dimasuki (saklar lampu → kamar gelap, lembar buku → perpustakaan, pintu mobil → parkiran), beda dari cut sebelumnya.
  Bunyi aksi literal ke gerakannya, di frame `EV`. Library = semua `remotion_*/public/sfx` (disalin otomatis oleh `sfx_cues.py`).
- Tidak ada di library → `need: 'nama'` di cue + isi `NEED` di `scripts/sfx_cues.py`, pakai pengganti sementara, TANYA user sebelum menyintesis. Setelah boleh: tulis
  `scripts/make_sfx_<nama>.py` (pola & primitif: `remotion_30hariv4/scripts/make_sfx_30v4.py`, suara orang lewat edge-tts: `remotion_nobar/scripts/make_sfx_nobar.py`), wav ke `public/sfx`, jalankan ulang `sfx_cues.py`.
- Hanya bisa dicek lewat pengukuran (K-weighting), bukan didengar: bilang ke user bunyi mana yang perlu didengerin (terutama tiruan suara orang).

## 4. Alur (berhenti HANYA di ⏸, kecuali user minta lain)
1. Setup (bagian 0). Ada referensi baru → frame 3 fps + scene detection → `preview/style_notes.md`; tidak ada → `preview/style_notes.md` sudah ikut dari template.
   `python3 scripts/scan_used.py > data/used_scan.json && python3 scripts/make_used_assets.py`.
2. Storyboard: 1 baris per frasa (tempat + nada, jarak + angle, aksi/ilustrasi, pose, ⚡, bunyi) → `META`, `video.json` (termasuk `hook`).
3. Karakter: pose + ekspresi → `preview/character_sheet.png` (komposisi `SheetChar`); lihat satu-satu, yang masih kaku/simetris dibenerin dulu.
4. Tempat + adegan → `preview/bg_sheet.png` (`SheetBg`) + `preview/illustration_sheet.png` (`SheetIll`), lalu cek kontras:
   `node scripts/sheets.mjs preview/_probe.png:16:0,1,...,2N-1:Probe:135` → `python3 scripts/check_shots.py preview/_probe.png`.
   Sheet cepat (satu bundle): `node scripts/sheets.mjs out.png:<kolom>:<frame,frame,...>:<Main|SheetBg|...>:<lebar> ...`. LIHAT gambarnya, terutama posisi subjek, tangan, subtitle, dan benda depan yang blur (jangan nutup muka). Ada istri → `python3 scripts/check_costume.py preview/_probe.png`.
5. Animatic `scripts/render_animatic.sh` → `preview/animatic.mp4`; cek `scripts/motion_check.py`, `node scripts/text_check.mjs`, `scripts/check_shots.py`.
6. ⏸ SFX: `sfx_cues.py` → `mix_audio.py` → `audio_preview.sh` → `check_audio.py`. Kirim `preview/audio_check.mp4` + `sfx_map.txt` + daftar `sfx_missing.txt`, lalu minta izin
   sintesis bunyi yang belum ada + render final (satu pertanyaan di akhir).
7. Setelah oke: `scripts/render_final.sh video` di background (8 potongan, 3 paralel, ±7 menit untuk 72 dtk; `resume` / nomor potongan untuk mengulang) + kabari user **tiap naik 10%**
   (Monitor: `for q in 10 20 ... 100; do scripts/progress.sh $q; done`), sintesis & mix berjalan bersamaan. Lalu `render_final.sh mux`, sheet Probe, dan
   `python3 scripts/check_final.py out/video_<slug>.mp4 preview/_probe.png` → `preview/qa_final.txt` harus tanpa GAGAL (tiap frame final dibandingkan dengan animatic, jadi animatic harus versi terakhir).
8. Kirim video, commit + push ke branch kerja (tiap tahap juga), tambah bagian singkat di `CLAUDE.md`.

## 5. Jebakan yang sudah pernah kena
- Awal naskah JANGAN dimasukkan ke prompt Whisper (kalimat itu dilewati); isi `kata_khusus` saja.
- Teks hook, subtitle, vignette di luar kamera; bayangan & pantulan di dalam. Tiap tempat digambar di atas kotak polos `p.w3`, jadi celah horizon tidak hitam.
- Ilustrasi yang jatuh ke lantai harus di atas y 1420 atau di pinggir supaya tidak menabrak subtitle.
- VO stereo dirata-rata dengan numpy, jangan `-ac 1` (naik 3 dB). SFX dicek pakai K-weighting, bukan RMS mentah.
- `sfx_cues.py` menghapus wav di `public/sfx` yang tidak dipakai lagi; bunyi sintesis aman selama namanya ada di `NEED`.
- Benda depan setinggi layar (`frame`, `cloth`) pernah nutup muka tokoh di pinggir: pasang manual hanya kalau sisi itu kosong.
- Filter rim punya tinggi daerah sendiri (`RimLight`): kalau adegan dinaikkan dan muncul pita gelap di bawah, tinggikan daerahnya.
- Istri duduk menyamping: isi `side` + `la.k`/`lb.k`, rok punya jalur sendiri yang membungkus paha sampai betis (versi lama sempat bolong di paha).
