# Style notes — ref-1 + ref-2 → video "kortisol & magnesium" (VO_10, 9:16, 1080x1920, 30 fps, 1976 frame = durasi BGM_10)

Frame diekstrak: ref-1 3 fps (37 frame) → `preview/ref1/`, `preview/ref1_contact.jpg`; ref-2 2,5 fps (400 frame) → `preview/ref2/`,
`preview/ref2_contact.jpg` (1 fps). Scene detection `select='gt(scene,0.25)'`: **ref-1 = 0 hard cut** (12,3 dtk; semua pergantian lewat
pergeseran tone/fade); **ref-2 = 4 cut besar** (21,8 · 34,9 · 122,1 · 126,9 dtk), sisanya pergantian kartu di panggung yang sama.

## ref-1 (12 dtk, "CH. 1 vs CH. 20") — CAHAYA & SUASANA
- Latar gelap sinematik navy-arang `#1A1F2A`→`#0E1118` gradasi vertikal halus; di tengah video tone bergeser ke **cokelat hangat** `#2A231C`
  (label "EARLY") lalu kembali navy → **tone shift = transisi, tempat tetap**.
- **Lantai reflektif**: horizon jelas, figur & toko dipantulkan samar (±25 % opacity, blur, makin pudar ke bawah).
- **Objek yang dibahas MENYALA**: kotak di tangan tokoh jadi sumber cahaya **amber** `#FFB648` + halo radial besar + 3–6 titik cahaya kecil
  **naik** pelan. Etalase "CH. 20" krem menyala + glow lembut.
- Hierarki cahaya: tokoh utama paling terang, tokoh lain abu `#8A8F98` redup → mata langsung ke objek menyala.
- Label kecil kapital spasi lebar abu di atas objek ("CH. 1", "EARLY"). Gerak kalem: jalan pelan, glow tumbuh ±1 dtk.
- Catatan: ref-1 memakai pinggiran gelap — **di video ini TIDAK dipakai (tanpa vignette)**; fokus hanya lewat spotlight/glow + blur kedalaman.

## ref-2 (160 dtk, OSINT) — CAPTION, KARTU, RITME
- Panggung navy `#0F1622`, kadang tempat nyata hangat (meja kayu + papan) → **tempat nyata** dengan kartu di depannya.
- **Caption**: sans tebal ±60–70 px putih, 1–3 kata per tampilan (kadang 2 baris 2+1), kata lewat abu `#B8BEC8`; istilah kunci dibungkus
  **kotak outline teal** `#3FD0C0` 3 px + isi teal ±12 % + **2 handle bulat** (kiri-atas, kanan-bawah) ala objek terpilih di editor.
- **Aset = kartu/mockup rapi**: browser, terminal, dokumen, layar HP, kalender, peta, papan info. Sudut 12–16 px, **bayangan lembut besar**,
  **miring ±2–6°**, **melayang** pelan; kartu "**ditempel**" (selotip/pin) & "**difoto**" (flash putih + bingkai polaroid).
- Kartu baru: slide-up + pop overshoot 6–8 frame; kartu lama slide-out; maks 2–3 bertumpuk. Klik = lingkaran teal.
- Ritme: ganti visual tiap 0,7–1,5 dtk mengikuti kata. Presenter putih ref-2 TIDAK dipakai.

## Cara kombinasi di video ini
| elemen | dari | penerapan |
|---|---|---|
| Background | ref-2 tempat nyata + ref-1 lantai reflektif | 7 tempat nyata FULL BLEED (wastafel kamar mandi, meja kerja kamar, kamar tidur malam, arcade, dapur apartemen, taksi hujan, jalur jogging taman) dengan permukaan mengkilap (ubin, lantai arcade, marmer, kaca basah, lintasan basah) memantulkan lampu & subjek. **Tanpa vignette / tanpa gradasi hitam di tepi.** Warna latar kontras dengan karakter navy & aset terang |
| Fokus | ref-1 | spotlight + glow/halo + partikel cahaya naik pada subjek yang dibahas; sisanya diredupkan dengan blur kedalaman (DOF) & penurunan saturasi lokal, BUKAN vignette |
| Aksen | ref-1 amber + ref-2 teal | amber = solusi/hangat (magnesium, papan info, fajar); teal = UI caption; tone per fase: ungu-neon (arcade), hijau segar + putih (dapur), merah-oranye (taksi), biru gelap → emas fajar (taman) |
| Tone per zoom | ref-1 tone shift | SETIAP zoom-in pindah tone (warna dan/atau kontras), tempat tetap; zoom-out kembali ke tone dasar |
| Aset | ref-2 | kartu/mockup miring ±3° + bayangan + idle float: tabel periodik Mg, pabrik tubuh, peta navigasi HP, kartu otak amigdala, papan info taman; efek ditempel (selotip) & difoto (flash) |
| Caption | ref-2 | maks 3 kata, TENGAH BAWAH (pusat y ≈1380), kata aktif neon kuning `#F5FF3B` + glow, istilah kunci kotak teal + handle, tanpa tanda baca |
| Overlay atas | — | teks fase pill atas tengah (y 230-300) + baterai progress di bawahnya (y 320-370); poin penting = badge lime `#B8F35C` teks navy `#0E1A33` |
| Transisi | ref-1 fade lewat gelap, tone shift, pull-out; ref-2 slide/flash/tempel | + zoom tembus objek, tilt, whip, match cut; transisi besar hanya saat ganti fase/tempat; hook terakhir → one shot TANPA transisi |
| Ritme | ref-2 cepat, ref-1 kalem | HOOK quick cut 0,7–1,2 dtk; ONE SHOT slow zoom tanpa cut; fase mikro-beat ±1–2,5 dtk |

## Layout 9:16 (overlay tidak ikut kamera)
- Teks fase y 230-300 · baterai y 320-370 · zona ilustrasi x 140-940, y 440-1250 (kamera membawa subjek ke ±(540, 850)) · subtitle y 1310-1470 ·
  260 px bawah & 80 px kiri/kanan kosong.
