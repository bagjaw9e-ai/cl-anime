# Style notes — `reference/ref.mp4` → video "suami pengecut" (Main_VO_6, 9:16)

Sumber: `reference/ref.mp4` (720x1280, 30 fps, 30,12 dtk). Diekstrak 3 frame/detik → 90 frame `preview/ref_frames/f_001..090.jpg`,
contact sheet `preview/ref_contact.jpg`. Scene detection (`select=gt(scene,0.2)`) = **0 hard cut**: semua pergantian halus
(fade lewat gelap / slide / dissolve).

## 1. Struktur & komposisi
- **3 babak**: (a) 0–14 dtk "2020" adegan halte kampung (strip cerita horizontal), (b) 14–16 dtk **kartu judul** "3 tahun kemudian..",
  (c) 16–24 dtk **panel split atas-bawah** "YANG PAMER / YANG DIAM" dengan counter, (d) 24–30 dtk adegan rumah "LEBARAN 2026".
- **Chip label** di atas tengah (±y 7% frame): pill abu gelap `#3A3F46` (opacity ±85%), teks putih Poppins SemiBold kecil-medium,
  padding lebar. Isi ganti per babak ("2020" → "2023" → "LEBARAN 2026"). Kartu judul tidak pakai chip.
- **Panggung = strip horizontal** di tengah layar (y ≈ 30–55% frame ref): langit gradasi navy → biru keabu di horizon,
  pohon/rumah siluet, garis lantai lurus; di atas & bawah strip → gradasi ke hitam (`#11181E` atas, `#080D10` bawah).
  Banyak ruang negatif atas-bawah, semua aksi rapi di satu garis lantai.
- Teks narasi ref (kalimat putih 2 baris, kata kunci amber) muncul di bawah chip → di video ini diganti subtitle 3 kata + 💬.

## 2. Warna (sampel piksel ref)
| bagian | warna |
|---|---|
| atas frame | `#11181E` |
| langit strip (tengah) | `#2E394F` → horizon `#525A65` |
| lantai/jalan | `#202328` |
| bawah frame | `#080D10`–`#0C1114` |
| panel split | atas cokelat-ungu gelap `#302A2C`, bawah abu-navy `#212429`, sudut membulat ±8 px, border tipis lebih terang |
| aksen | amber `#FFC21A` / kuning jendela `#FFD23A` (uang, rumah nyala, kata kunci) ; merah bata `#A0413D` (baju tokoh pamer, label RENTAL) |
- **Hierarki cahaya**: tokoh utama = figur **putih krem** (`#F2EFE8`) dengan outline gelap → paling terang di frame;
  tokoh lain abu/biru/ungu redup (`#5B6470`, `#6B5A7A`, `#7A3E3E`) → mata langsung ke tokoh putih.
- Rumah gelap abu (`#3B3F46`) lalu **jendela menyala kuning hangat** saat narasi "rumah" → simbol keluarga/hasil.

## 3. Karakter & properti
- Figur flat sederhana, kepala bulat, badan tebal, outline tipis gelap `#1A1D22` ±2 px, tanpa tekstur, bayangan minimal.
- Properti flat dengan **label kecil**: teks putih/abu kapital spasi lebar (letter-spacing ±0,15em), ±10 px di ref
  (→ ±24–28 px di 1080), kadang di kotak gelap (`KAFE`, `PAYLATER`, `RENTAL`, `CICILAN HP`), kadang teks polos (`KAMPUNG`, `RUMAH BARU IBU`).
- Selalu bergerak: tokoh jalan masuk/keluar frame, mengangkat tas, menoleh; bus melaju masuk & keluar; hati melayang; koin terbang.

## 4. Perangkat visual khas
- **Counter naik** ("LIKES 12 → 1.248", "Rp 0 JT → Rp 72 JT"): angka putih bold besar + label kecil abu di kiri, naik terus
  mengikuti narasi (easing, tidak linear), warna aksen amber untuk angka "positif".
- **Panel split atas-bawah** = perbandingan 2 nasib; label kecil di pojok kiri atas tiap panel ("YANG PAMER", "YANG DIAM"),
  panel atas & bawah beda tone (hangat vs dingin), counter di kanan atas tiap panel.
- **Benda terbang sebagai sebab-akibat**: koin amber terbang dari tokoh ke rumah → rumah makin terang (glow tumbuh).
- **Rumah/jendela nyala kuning hangat** + halo lembut = keluarga/rumah tangga hidup.
- **Kartu judul**: layar hampir hitam `#0E151B`, teks putih tengah "3 tahun kemudian.." (titik muncul satu-satu), sub-teks kecil
  abu "2023" spasi lebar. Teks fade-in dari blur.

## 5. Cara masuk & transisi
- Objek masuk: **slide/jalan masuk dari sisi frame** (bus dari kanan, tokoh jalan), **fade + blur-in** (teks, label), **pop kecil**
  untuk label/kotak, **glow pelan** untuk jendela/rumah.
- Transisi antar babak: **fade lewat gelap** (strip meredup → layar hitam → kartu judul) dan **slide horizontal**
  (kartu judul digeser keluar, panel split masuk dari kanan, ada garis tepi panel terlihat sepintas ±0,2 dtk);
  panel split → rumah: fade ke hitam (1 frame hitam) lalu adegan baru fade-in.
- Kamera ref sangat kalem (praktis statis); dinamika datang dari gerak objek. Di video ini kamera ditambah sesuai brief
  (zoom/tilt mengarahkan ilustrasi ke tengah, quick cut di HOOK, one shot slow zoom).

## 6. Penerapan di video ini
- Background = **tempat nyata** flat sederhana dalam strip panggung tengah (y 560–1240), tone navy dasar dengan langit/dinding
  sesuai tempat, gradasi ke hitam di atas & bawah; karakter/ilustrasi kontras (rim light + figur fokus paling terang).
  - HOOK: kamar gelap (merah tua), deretan rumah kompleks malam (navy + jendela), lorong rumah (cokelat redup), cermin kamar mandi (teal dingin).
  - ONE SHOT + B1: potongan rumah (dollhouse) — kiri kamar mandi lampu putih dingin, kanan kamar tidur lampu kuning hangat.
  - B2: ruang konsultasi dokter (krem-hijau klinik, papan diagram, lampu periksa) + panel split ala ref.
  - B3: ruang makan + ruang keluarga malam (cokelat hangat ↔ biru dingin).
  - CTA: rumah tampak depan menjelang subuh (persis pola adegan "RUMAH BARU IBU": rumah kiri, langit navy-ungu, jendela nyala satu-satu).
- Chip label ala ref (pill abu gelap, y ±200), label properti kapital spasi lebar, counter ala "LIKES", panel split ala "YANG PAMER/YANG DIAM",
  kartu judul ala "3 tahun kemudian..".
- Tiap zoom-in: tone background bergeser halus (tempat tetap), chip/subtitle/💬 overlay tidak ikut kamera.
