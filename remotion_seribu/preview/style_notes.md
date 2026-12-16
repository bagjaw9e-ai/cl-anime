# Style notes — referensi_baru.mp4 (26,6 dtk, 720x1280, 30 fps)

Frame: `preview/ref/f_*.jpg` (3 fps), kontak `preview/ref_contact.jpg`, keyframe `preview/ref_keyframes.jpg`.
Scene detection (`scene>0.25`) hanya menemukan 2 titik: **14,00 dtk** dan **14,47 dtk** → hampir seluruh video = gerak kamera
kontinu; satu-satunya "cut" = zoom masuk ke jam LED → layar hitam berisi jam saja → match cut ke lokasi baru (kantor tinggi).

## Struktur shot
| dtk | shot | kamera |
|---|---|---|
| 0–1,5 | Close-up jam LED merah "1:59" di meja, lampu sorot dari atas, monitor biru + kursi di depan/belakang BLUR (DOF dangkal) | push pelan |
| 1,5–2,5 | angka berganti "2:00" | statis + sedikit drift |
| 2,5–13 | pull-out pelan + tilt: ternyata 2 siluet (ME / BRO) duduk berhadapan di meja kerja, dinding bata + sticky note | zoom out sangat pelan, lalu tahan |
| 3–12 | jam time-lapse 2:00 → 5:58 (angka loncat cepat), karakter gerak kecil (ngetik, minum, garuk kepala) | kamera nyaris diam |
| 12–14 | high-five, push-in ke tangan + jam | zoom masuk |
| 14–14,5 | layar hitam, hanya jam "2:00" melayang (penghubung) | — |
| 14,5–16 | teks "1 YEAR LATER", jam yang sama, kota tinggi di jendela kaca → pull-out | match cut + zoom out |
| 16–26 | kantor gelap biru, siluet kecil, berdiri & berjalan | wide, sangat pelan |

## Cahaya & warna
- **Satu sumber cahaya utama per adegan**: lampu meja/sorot dengan kerucut cahaya hangat (oranye-krem) yang kelihatan, debu tipis di kerucut.
- **Glow biru dingin** dari monitor (#3A6FD8 → #9FC4FF) dan kota malam (#1A2A55).
- **Aksen merah** satu-satunya = angka LED jam (#FF2A1F, segmen mati merah sangat gelap kelihatan samar, glow merah halus).
- Background: cokelat bata gelap (#2A1E1A) di adegan 1, navy kehitaman (#0B1020 → #141C33) di adegan 2. Bagian bawah frame hampir hitam.
- Vignette: sangat tipis, pojok saja.
- Lantai adegan 2 mengkilap: pantulan figur & cahaya lampu samar, memanjang vertikal.

## Karakter
- Stickman siluet: kepala bulat besar, badan/anggota tubuh tebal, **isi hitam kecokelatan (#14100E)**, **rim light oranye hangat (#FF9A4A)**
  tipis di sisi yang menghadap lampu (outline 2–3 px + glow halus), sisi lain nyaris menyatu dengan gelap.
- Tanpa wajah di referensi. Di video kita: rig pria tetap punya wajah, tapi diredupkan (ekspresi samar), baju navy kebaca di area yang kena cahaya.
- Label kecil putih bold "ME" / "BRO" di atas kepala (dipakai seperlunya → label kecil di benda).
- Gerak: kecil & hidup (napas, kepala miring, tangan ngetik, minum), tidak pernah benar-benar diam.

## Properti khas
- Jam digital LED merah 7-segmen dalam kotak hitam membulat dengan bezel tipis; titik/kolon berkedip; angka bisa loncat cepat (time-lapse).
- Jam jadi **penghubung antar adegan** (frame terakhir adegan 1 = jam close-up → frame pertama adegan 2 = jam yang sama).

## Transisi yang dipakai
1. Zoom masuk ke objek bercahaya (jam) → latar gelap jadi hitam → match cut ke lokasi baru dengan objek yang sama di posisi sama.
2. Pull-out pelan dari close-up (reveal).
3. Rack focus: close-up awal fore/background blur, fokus tajam di jam.
4. Fade lewat gelap.

## Penerapan di video "seribu adegan"
- Semua tempat OUTDOOR malam, full-bleed, gelap tapi kontras, satu sumber cahaya utama + glow biru + LED merah, lantai/aspal basah memantul.
- Karakter = rig `Character` (navy) digambar ulang sebagai siluet: badan digelapkan (multiply), rim light oranye dari arah sumber cahaya.
- Counter/jam LED merah 7-segmen dipakai berulang (counter 1000, kalender, tahun 0→20, counter tiang listrik, jam 21.00→21.48, "20 TAHUN").
- Transisi fase = zoom ke objek bercahaya → match cut; antar beat = zoom/tilt ease-in-out ≥ 12 frame dengan tone bg berubah tiap zoom-in.
- DOF: close-up memblur latar depan (genangan, pagar) dan belakang.
