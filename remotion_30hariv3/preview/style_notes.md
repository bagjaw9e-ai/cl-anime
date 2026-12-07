# Style notes — ref-1 (baru) + ref-2 → video "30 hari v3" (VO_9, 9:16, 1080x1920, 30 fps)

Durasi = BGM_9 **101,239 dtk → 3037 frame** (ffprobe). VO_9 100,774 dtk (3023 frame) mulai frame 0; frame 3023-3036 = tahan frame akhir.

Frame diekstrak: ref-1 3 fps (38 frame, `preview/ref1/`, contact `preview/ref1_contact.jpg`), ref-2 2 fps (320 frame, `preview/ref2/`,
contact `preview/ref2_contact.jpg`). Scene detection: `gt(scene,0.3)` → **ref-1 = 0 cut** (12,7 dtk satu shot), ref-2 = cut 21,8 & 126,9;
`gt(scene,0.12)` → ref-2 21 pergantian (kartu ganti/slide di panggung yang sama, cut besar hanya ganti tempat).

## ref-1 baru (12,7 dtk, "TAMU 5 MENIT LAGI" — "GARIS HIDUP") — PANGGUNG DIORAMA + KOMEDI FISIK
- **Panggung samping (side-view stage)**: kamar dipotong seperti diorama/rumah boneka, tampak samping datar — dinding abu-biru `#2E333E`,
  lantai pita gelap `#1E222A`, ranjang (rangka kayu, kasur biru, bantal), lemari kayu 2 pintu, jendela ungu senja `#5A5480→#8A6A8A`,
  pigura miring, **lampu gantung** (kabel tipis + bohlam kuning menyala + halo). Panggung = pita horizontal di tengah (±y 300-1480 di 1920),
  atas & bawah gelap pekat `#14171D` dengan gradasi halus; watermark kecil kapital berspasi lebar di bawah lantai.
- **Objek penting MENYALA KUNING** `#FFC93A`/`#FFD84A` + glow (amplop "TAGIHAN", bohlam); sisanya redup flat tanpa gradasi.
- **Label putih kecil** kapital Bold ±18 px di atas/di prop ("TAGIHAN", "CALON MERTUA").
- **Chip konteks** di atas panggung, teks putih kapital kecil berspasi ("TAMU 5 MENIT LAGI" → "RAPI (KELIHATANNYA)"), ganti dengan fade.
- Karakter figur putih outline gelap, figur pendukung = **siluet abu polos** `#6E727B` tanpa wajah.
- **Komedi fisik jelas**: buru-buru jongkok, menjejalkan barang ke lemari, menahan pintu, lemari meledak dan barang berhamburan,
  pose kaku "ketahuan". Gerak cepat-berhenti (anticipation + settle), barang jatuh dengan pantulan kecil.
- Kamera statis (wide), satu shot. Caption muncul di akhir, putih Bold dengan kata kunci kuning.

## ref-2 (160 dtk, OSINT) — CAPTION, KARTU, RITME
- Panggung navy `#0F1622→#0A0E15`, kadang ruang nyata gelap (meja kayu, papan gabus) dengan tone hangat.
- **Caption atas tengah**: sans tebal ±60-70 px putih, 1-3 kata (kadang 2 baris), istilah kunci dalam **kotak outline teal** `#3FD0C0`
  + isi teal tipis + 2 handle bulat (kiri-atas, kanan-bawah) ala objek terpilih di editor.
- **Kartu/mockup rapi**: browser, terminal, HP, dokumen, grafik, kalender, nota. Sudut 12-16 px, **bayangan lembut besar**, **miring ±2-6°**,
  **melayang pelan**; kartu **ditempel** (selotip) dan **difoto** (flash putih + bingkai polaroid).
- Kartu baru: slide-up + pop overshoot 6-8 frame; kartu lama slide-out; maks 2-3 kartu. Klik = lingkaran teal.
- Ritme cepat: visual ganti tiap 0,7-1,5 dtk mengikuti kata. Presenter figur putih = TIDAK dipakai.

## Cara kombinasi di video ini
| elemen | dari | penerapan |
|---|---|---|
| Tempat | ref-1 panggung diorama | tiap tempat = **panggung samping** di pita tengah (dinding + lantai + furnitur + jendela + lampu gantung), atas/bawah gelap. Tapi bukan flat polos: tempat nyata (kos, lapangan basket, laundry koin, rooftop, pantai) dengan **lantai reflektif** (keramik mengkilap, lapangan basah, genangan, pasir basah) |
| Fokus | ref-1 | objek penting **menyala kuning** + halo + label putih kecil; sisanya diredupkan `FocusLight`; tone tempat berganti tiap zoom-in |
| Chip konteks | ref-1 | `StageChip` di atas panggung ("MALAM KE-1", "JAM 23.47", "MINGGU KE-2", "LINK DI BIO", "MINGGU KE-3") — di dalam dunia (ikut kamera) |
| Karakter | ref-1 komedi fisik | hanya pria (rig `Character`), outfit baru `tee30` kaos rumah abu muda + training gelap (jaket olahraga di luar ruangan), rim light; gerak fisik besar & lucu, selalu bergerak. Pendukung hanya siluet abu polos (`GreySilhouette`) bila perlu |
| Aset | ref-2 | kartu/mockup (HP, tablet, nota, infografis, agenda) miring ±3°, bayangan lembut, idle float, slide-up + pop, ditempel selotip / difoto (flash + bingkai). Ukuran 420-700 px, selalu bergerak |
| Caption | ref-2 | maks 3 kata, y 280-430, kata aktif neon kuning `#F5FF3B` + glow, istilah kunci kotak teal + handle, tanpa tanda baca |
| Overlay baru | — | baterai **LED segment** (y 205-255), poin penting **label maker** (pita oranye), teks kiri bawah **tracker card** (kartu kaca + 5 titik) |
| Transisi | ref-1 + ref-2 | ref-1: pindah panggung (pan samping), lampu gantung padam/nyala, karakter jalan keluar/masuk, objek kuning sebagai penghubung; ref-2: kartu slide-up/out, flash "difoto", kartu "ditempel"; + zoom-through, tilt, whip, match cut. Transisi besar hanya saat ganti fase/tempat |
| Ritme | ref-2 cepat | HOOK quick cut 0,6-1 dtk (frame 0 sudah bergerak, overshoot, SFX rapat); beat lain 1-2,5 dtk + mikro-beat |
| Kamera | — | setiap elemen muncul → zoom/tilt membawa ke tengah layar (ease-in-out, min 10 frame); overlay tidak ikut kamera |

## Tempat & tone (tiap zoom-in ganti warna/kontras/tekstur, tempat tetap)
| bagian | tempat (panggung samping) | tone |
|---|---|---|
| HOOK | quick cut 4 panggung mini: meja kamar + toples kaca, pojok kamar + tong sampah, meja belajar, dinding kamar + whiteboard kecil | gelap netral, objek kuning |
| HARI 1-3 | kamar kos sempit malam: kasur, lemari kayu, jendela, lampu gantung, nakas; keramik mengkilap | ungu-navy → ungu lebih pekat → navy dingin kontras tinggi |
| HARI 7 | lapangan basket outdoor malam, lampu sorot, lapangan basah memantul | biru-oranye → oranye hangat → biru tajam |
| MINGGU 2 | laundry koin malam: deret mesin cuci, kursi plastik, neon, lantai mengkilap | teal pucat → teal kusam (desaturasi) → teal kontras |
| CTA | panggung minimal gelap, spotlight amber, lantai reflektif | amber |
| MINGGU 3-4 | rooftop garden pagi, genangan air | hijau-emas → emas → hijau segar |
| 66 HARI | pantai pagi, pasir basah mengkilap → callback kamar kos yang sama, kini pagi, rapi & terang | pagi biru-emas → kamar pagi krem terang |
