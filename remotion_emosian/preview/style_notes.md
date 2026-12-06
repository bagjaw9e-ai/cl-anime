# Style notes — ref-1 + ref-2 → video "suami emosian" (VO_8, 9:16, 1080x1920, 30 fps)

Frame diekstrak ulang: ref-1 3 fps (37 frame) → `preview/ref1_contact.jpg`, ref-2 2 fps (320 frame) → `preview/ref2_contact.jpg`.
Scene detection `select='gt(scene,0.25)'`: **ref-1 = 0 hard cut** (12,3 dtk, semua pergantian lewat fade/tone shift);
**ref-2 = 4 cut besar** saja (21,8 · 34,9 · 122,1 · 126,9 dtk) — sisanya pergantian kartu (slide/pop/ditempel) di panggung yang sama.

## ref-1 (12 dtk, "CH. 1 vs CH. 20") — CAHAYA & SUASANA
- Latar gelap sinematik navy-arang `#1A1F2A` → `#0E1118` dengan gradasi vertikal halus; di tengah video tone bergeser ke
  **cokelat hangat gelap** `#2A231C` ("EARLY") lalu kembali navy → *tone shift* dipakai sebagai transisi, tempatnya tetap.
- **Lantai reflektif**: horizon lantai jelas, figur & toko dipantulkan samar (opacity ±25 %, blur, makin pudar ke bawah).
- **Objek yang dibahas MENYALA**: buku di tangan tokoh jadi sumber cahaya amber `#FFB648` + halo radial besar + 3–6 titik cahaya kecil naik pelan.
  Etalase "CH. 20" putih krem menyala + glow lembut.
- Hierarki: tokoh utama paling terang, tokoh lain abu `#8A8F98` redup → mata langsung ke objek yang menyala.
- Caption Plus Jakarta Sans Bold putih, kata kunci amber, kata belum diucap abu redup. Label kecil kapital spasi lebar abu ("EARLY").
- Gerak kalem: jalan pelan, glow tumbuh ±1 dtk, fade lewat gelap.

## ref-2 (160 dtk, OSINT) — CAPTION, KARTU, RITME
- Panggung navy `#0F1622`→`#0A0E15`, kadang ruang nyata gelap (meja kayu, papan gabus) → *tempat nyata redup*.
- **Caption atas tengah**: sans tebal ±60–70 px putih, 1–3 kata per tampilan (kadang 2 baris 2+1), kata selesai abu `#B8BEC8`.
  Istilah kunci dibungkus **kotak outline teal** `#3FD0C0` 3 px + isi teal ±12 % + **2 handle bulat** (kiri-atas, kanan-bawah) ala objek terpilih di editor.
- **Aset = kartu/mockup rapi**: browser, terminal, dokumen putih, layar HP, grafik batang, kalender, notifikasi, map. Sudut 12–16 px,
  **bayangan lembut besar**, **miring ±2–6°**, **melayang** pelan; kartu "**ditempel**" (selotip/pin) dan "**difoto**" (flash putih + bingkai).
- Kartu baru: slide-up + pop overshoot (6–8 frame); kartu lama slide-out/turun pudar; maks 2–3 kartu bertumpuk. Klik = lingkaran teal.
- Label mono kapital kecil di pill gelap ("SIMULASI · CONTOH FIKTIF"). Presenter figur putih — TIDAK dipakai.
- Ritme: ganti visual tiap 0,7–1,5 dtk mengikuti kata.

## Cara kombinasi di video ini
| elemen | dari | penerapan |
|---|---|---|
| Background | ref-1 gelap + lantai reflektif, ref-2 tempat nyata redup | 6 tempat nyata (ruang tamu, carport, sudut kamar, ruang makan, kamar pasangan, lorong rehab, ruang keluarga) digelapkan, lantai keramik/kayu/linoleum/marmer/beton basah memantulkan lampu & figur (`Reflect`), vignette + grain |
| Fokus | ref-1 | subjek yang dibahas menyala (glow + halo + partikel naik), sisanya diredupkan `FocusLight`; tone tempat berganti tiap zoom-in |
| Aksen | ref-1 amber, ref-2 teal | amber = solusi/hangat (lorong rehab ujung), teal = UI/caption; merah/oranye = amarah (alasan 1), biru = dingin (alasan 2), ungu-magenta = manipulasi (alasan 3) |
| Karakter | — | suami kaos abu tua + training hitam (kontras ke tempat), istri tanpa hijab dusty rose; selalu rim light 2 sisi + halo |
| Aset | ref-2 | kartu/mockup (peta HP, EEG, papan skor, seismograf, slider watak, tagihan, gelas S–XL, gembok D2, vending, AC, formulir, bar pemulihan, brankas kalkulator, layar kunci) miring ±3°, bayangan, idle float, masuk slide-up + pop, efek ditempel (selotip) & difoto (flash) |
| Caption | ref-2 | maks 3 kata, y 280–430, kata aktif neon kuning `#F5FF3B` + glow, istilah kunci kotak teal + handle, tanpa tanda baca |
| Transisi | ref-1 fade lewat gelap + tone shift; ref-2 slide/flash/tempel | + zoom tembus objek, tilt, whip, dissolve/match cut; transisi besar hanya ganti bagian/tempat |
| Ritme | ref-2 cepat, ref-1 kalem | HOOK quick cut 0,6–1,2 dtk; ONE SHOT kalem tanpa cut; tiap bagian mikro-beat ±1,5–2,5 dtk |

## Tempat & tone (tiap zoom-in pindah tone, tempat tetap)
- HOOK: (a) ruang tamu — sofa, lantai kayu mengkilap, lampu lantai oranye; (b) carport malam — beton basah memantulkan lampu mobil;
  (c) sudut kamar gelap — glow pink HP memantul di lantai.
- ONE SHOT: ruang makan, lampu gantung kuning redup, keramik mengkilap; tone kuning hangat → oranye → merah gelap, kontras & grain naik.
- ALASAN 1: ruang makan + dapur terbuka (kompor, rak vas), keramik mengkilap; tone oranye panas → merah.
- ALASAN 2: kamar tidur pasangan + pintu kamar mandi kaca buram, lantai kayu mengkilap; tone biru dingin.
- BUKAN PANTI REHAB: lorong rehab sepi & bersih, linoleum mengkilap, neon putih → cahaya amber di ujung lorong.
- ALASAN 3: ruang keluarga (sofa, TV mati, lampu lantai), marmer mengkilap; tone ungu-magenta gelap.
