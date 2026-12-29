# STYLE NOTES: Stop PMO 30 hari v4 (VO 19)

Dipelajari dari `reference/ref1.mp4` dan `reference/ref2.mp4` (frame 3 fps + frame di sekitar cut, `preview/ref/`).

## ref-1: minimalis gelap, cahaya keluar dari subjek
- Panggung nyaris kosong: latar navy/cokelat sangat gelap, polos, cuma ada garis lantai tipis.
- Subjek paling terang di frame, kena glow hangat; benda yang dipegang ikut memancarkan cahaya ke badan karakter.
- Partikel cahaya kecil, jarang, bergerak pelan. Pantulan lantai tipis di bawah kaki.
- Label kecil di atas objek, huruf renggang. Kamera pelan, nada warna ganti antar adegan.

## ref_2: flat vector, cut cepat per frasa
- Bentuk rounded tanpa outline, shading 2 tone lembut, ekspresi muka besar dan gampang kebaca.
- Tempat nyata tapi disederhanakan (kamar, ruang tamu, meja): jendela, poster, rak, lampu gantung; semua gelap (ungu, cokelat, maroon).
- Badge di atas: kotak warna berisi angka + pill gelap berlabel putih, bertahan sepanjang bagiannya.
- Ikon, kartu, dan label kecil melayang di sekitar subjek, masuk dengan pop.
- Hard cut tiap frasa, zoom masuk ke subjek; whip blur waktu ganti bagian.

## Gabungannya di video ini
| Elemen | Diambil dari | Penerapan |
|---|---|---|
| Karakter, props, tempat, badge | ref_2 | rig flat baru tanpa outline, 48 tempat, `PhaseBadge` kotak warna + pill |
| Ritme | ref_2 | 48 shot = 48 frasa, hard cut ±2 frame sebelum kata pertama |
| Cahaya | ref-1 | spotlight + `RimLight` di subjek, tempat diredupkan + blur 2,6 px, vignette tipis |
| Lantai & partikel | ref-1 | `FloorReflection` 10-15%, `Motes` jarang |
| Cahaya dari benda | ref-1 | layar HP pink, hologram otak cyan, matahari fajar jadi sumber rim light |
| Ganti fase | ref_2 | flash (shot 5, 39), whip blur (14, 46), zoom-through (29) |

## Warna
- Hoodie navy (rona 228°), jadi tempat cuma pakai maroon, rust, cokelat, mustard, zaitun, plum, hijau botol. Nggak ada tempat biru.
- Tone storyboard yang diganti karena bentrok sama subjek: shot 11 (plum → hijau botol, HP pink), 19-20 (biar nggak dua kali hijau berturut: 20 jadi zaitun), 21 (cokelat → mustard, HP pink), 25 (rust → hijau botol, logo merah), 28 (cokelat → zaitun, bendera teal + cahaya pink), 40 (maroon → zaitun, notif pink).
- Diukur dari render: `scripts/check_shots.py` (beda rona ≥ 60° dan tempat lebih gelap dari subjek di semua shot).

## Yang TIDAK ditiru
Watermark, nama akun, karakter (jin, stick figure), dan tulisan dari referensi. Nggak ada subtitle, nggak ada ikon baterai, nggak ada BGM.
