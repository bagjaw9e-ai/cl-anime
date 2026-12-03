# Style notes — ref-1 + ref-2 (gaya /style4) → video promo "Stop PMO" (kbthan_story, 9:16, ±15 dtk)

> Video ini tidak membawa referensi baru: gaya = kombinasi ref-1 + ref-2 yang dikunci di skill /style4 (analisis asli di bawah,
> contact sheet `ref1_contact.jpg` / `ref2_contact.jpg`). Penyesuaian video ini: TANPA BGM, durasi = VO + 1 dtk, ritme cepat
> (beat ±1-2 dtk, camera move 8-12 frame), teks fase → LABEL BAGIAN ("RAHASIA DIBONGKAR", "STOP PMO · PMO SAVIOR").

Frame diekstrak: `preview/ref1_frames/` (3 fps, 37 frame), `preview/ref2_frames/` (2 fps, 320 frame); contact sheet
`preview/ref1_contact.jpg`, `preview/ref2_contact.jpg`. Scene detection (`select=gt(scene,0.25)`):
ref-1 = **0 hard cut** (12,3 dtk, semua pergantian lewat fade/tone shift); ref-2 = 4 cut besar saja (21,8 · 34,9 · 122,1 · 126,9 dtk),
sisanya pergantian kartu (slide/pop/ditempel) di atas panggung yang sama → ritme visual cepat tanpa terasa "cut".

## ref-1 (12 dtk, "CH. 1 vs CH. 20") — CAHAYA & SUASANA
- Latar gelap sinematik **navy-arang** `#1A1F2A` → `#0E1118` (atas) dengan gradasi vertikal halus; ada fase tone bergeser ke
  **cokelat hangat gelap** `#2A231C` (adegan "EARLY") lalu kembali navy → *pergeseran tone* sebagai transisi, tempat tetap.
- **Lantai reflektif**: garis horizon lantai jelas, figur & bangunan dipantulkan samar (opacity ±25%, blur, makin pudar ke bawah).
- **Objek yang dibahas menyala**: buku di tangan tokoh jadi sumber cahaya amber `#FFB648` + halo radial besar, partikel/titik cahaya
  kecil naik pelan (3–6 titik, berkelip). Toko "CH. 20" jendela putih krem menyala + glow lembut.
- Hierarki: tokoh utama krem-putih paling terang, tokoh lain abu `#8A8F98` redup → mata langsung ke objek yang menyala.
- Label kecil kapital spasi lebar ("GARIS HIDUP", "EARLY") abu redup ±0,3em letter-spacing.
- Caption: Plus Jakarta Sans Bold putih-abu, kata kunci amber `#F2A93B`, kata yang belum diucap abu redup (karaoke). Dua baris rata tengah.
- Gerak kalem: tokoh jalan pelan, glow tumbuh perlahan (±1 dtk), fade lewat gelap.

## ref-2 (160 dtk, OSINT "Bendalogi") — CAPTION, KARTU, RITME
- Panggung navy gelap `#0F1622`→`#0A0E15`, kadang foto/ruang nyata gelap blur di belakang (meja kayu, papan gabus) → *tempat nyata redup*.
- **Caption atas tengah** (y ±200–260 di 1080p, area ±280–430 di layout kita): sans-serif tebal ala Plus Jakarta/Poppins Bold
  ±60–70 px, putih; kata yang belum/selesai diucap abu `#B8BEC8`; **1–3 kata** per tampilan, kadang 2 baris (2+1).
  Istilah kunci dibungkus **kotak outline teal** `#3FD0C0` 3 px, latar teal transparan ±12%, + **2 handle bulat** (kiri-atas & kanan-bawah)
  seperti objek yang dipilih di editor.
- **Aset = kartu/mockup rapi**: jendela browser (titik merah-kuning-hijau + URL bar), terminal gelap ber-border teal, kartu putih
  dokumen, layar HP, grafik batang, kalender, notifikasi, map folder. Sudut membulat 12–16 px, **bayangan lembut** besar, sering
  **miring sedikit** (±2–6°) dan **melayang** pelan. Ada kartu yang **ditempel** (selotip/pin) dan **"difoto"** (flash putih singkat + frame foto).
- Kartu baru masuk: slide-up + pop overshoot kecil (±6–8 frame), kartu lama slide-out/turun pudar; sering kartu kedua menumpuk di
  depan kartu pertama (maks 2–3 kartu). Kursor/klik ditandai lingkaran teal + kotak seleksi.
- Label kecil mono kapital di pojok kartu ("SIMULASI · …", "OPS · KASUS #4821 · CONTOH FIKTIF") abu di pill gelap.
- Presenter (figur putih dasi merah) setengah badan di bawah — **TIDAK dipakai** (karakter kita = rig pria, full body di tengah).
- Ritme: ganti visual tiap 0,7–1,5 dtk mengikuti kata.

## Cara kombinasi di video ini
| elemen | diambil dari | penerapan |
|---|---|---|
| Background | ref-1 (gelap + lantai reflektif) + ref-2 (tempat nyata redup) | tempat nyata per fase, digelapkan, lantai/kaca/genangan memantulkan (`Reflect`, `GlossFloor`), vignette + grain |
| Fokus | ref-1 | subjek yang dibahas menyala (glow + halo + partikel naik), sisanya `Dim` 0,35–0,6 + blur tipis |
| Aksen warna | ref-1 amber `#FFB648`, ref-2 teal `#3FD0C0` | amber = solusi/cahaya hangat, teal = UI/caption, tone tempat sesuai brief |
| Karakter | — | rig pria (hoodie navy) + **rim light 2 sisi + halo** karena bg kebiruan |
| Aset kartu | ref-2 | kartu/mockup rounded, miring ±3°, bayangan lembut, idle float, masuk slide-up+pop, keluar slide-out; efek "ditempel" (selotip) & "difoto" (flash) |
| Caption | ref-2 | maks 3 kata, atas tengah y 280–430, kata aktif neon kuning `#F5FF3B` + glow, istilah kunci kotak teal + handle |
| Transisi | ref-1 fade lewat gelap & tone shift; ref-2 slide/flash/tempel | + zoom tembus, tilt, whip, match cut; transisi besar hanya ganti fase/tempat |
| Ritme | ref-2 cepat, ref-1 kalem | HOOK quick cut 0,6–1 dtk; ONE SHOT kalem; fase = mikro-beat tiap ±1,5–2,5 dtk |

## Tempat & tone (video ini)
- HOOK (quick cut 4 tempat): sudut kamar + stop kontak (dinding gelap, lantai kayu mengkilap), meja nakas (kayu gelap mengkilap + lampu),
  wastafel kamar mandi + cermin (keramik putih-teal basah, pantulan cermin), jendela kamar pagi (lantai kayu memantulkan cahaya pagi).
- ONE SHOT: meja belajar malam, lampu meja hangat, lantai kayu mengkilap; tone kuning hangat → teal lembut + kontras naik.
- BEAT 5-6: ruang kerja/studio kecil gelap, layar laptop menyala, lantai mengkilap, tone ungu-teal.
- BEAT 7-9: ruang tamu pagi cerah hangat, lantai keramik mengkilap, tone amber-hijau segar.
- Tiap zoom-in: warna/kontras/tekstur background diganti (`TONES` per tempat), tempat tetap.
