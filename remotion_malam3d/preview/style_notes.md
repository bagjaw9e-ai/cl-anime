# Style notes — referensi_baru.mp4 → video "onani malam 3D" (VO_11, 9:16, 1080x1920, 30 fps, 3303 frame = durasi bgm_11.m4a)

Frame diekstrak: 3 fps (226 frame) → `preview/ref/`, contact sheet 1 fps → `preview/ref_contact.jpg`, sampel besar → `preview/ref_sample{1,2,3}.jpg`,
frame di sekitar cut → `preview/ref_cuts.jpg`. Scene detection `select='gt(scene,0.3)'`: cut besar di **11,57 · 14,0 · 31,77 · 70,13 dtk**
(sisanya pergantian lewat gerak kamera 3D di ruangan yang sama: dolly, orbit, crane top-down, terbang menembus dinding).
Watermark akun, karakter, logo & gambar game di referensi TIDAK dipakai — yang ditiru hanya gayanya.

## 1. Karakter 3D (proporsi & material)
- **Kepala bola besar** ±45 % tinggi badan, kulit sangat terang (krem-putih); **wajah flat** digambar di permukaan kepala (decal): mata garis/titik
  hitam tegas, alis tebal pendek, mulut kecil; mata bintang kuning saat kagum, mata "> <" saat kesal.
- **Rambut** = topi mesh 3D hitam di atas kepala (poni rata/belah, tepi bergelombang), highlight putih tipis ("kilau" kartun).
- **Badan kapsul/kacang pendek** (lebih lebar di bawah) — hoodie dengan kerah tudung tebal di leher, tali hoodie, saku kanguru, jahitan garis.
- **Lengan kapsul tipis** dengan tangan bulat kecil (tanpa jari); **kaki SANGAT ramping panjang** (silinder lidi putih/abu + outline hitam), sepatu kecil bulat.
- **Outline hitam TEBAL** di semua tepi karakter (inverted hull), ruangan outline tipis. **Toon shading 3 tingkat** (terang / mid / bayangan ungu).
- **Bayangan elips lembut** keunguan di lantai + bayangan panjang miring dari matahari senja.
- Gerak: idle bouncing, kepala miring, lambaian tangan, kedip; muncul dengan pop overshoot; ekspresi ganti instan.

## 2. Ruangan 3D
- Ruangan **low-poly cutaway**: dinding dipotong rendah / tanpa atap sehingga kamera bisa mengintip dari atas (crane top-down memperlihatkan denah
  ruangan seperti diorama). Dinding **lavender/ungu pucat** `#B9B0D6`–`#9A8FC4` dengan **bata halus** (garis nat tipis), dinding **krem** `#E8D9C0`,
  plint/strip ungu tua `#3B3358` di bawah dinding.
- **Lantai mengkilap**: keramik krem kotak-kotak `#EFE3D3` atau parket kayu oranye-cokelat `#B5683F`; pantulan jelas karakter, perabot & lampu
  (memudar & sedikit buram). Karpet merah/pink dengan pinggir garis emas.
- Perabot sederhana tapi jelas: meja resepsionis/meja kerja kayu gelap, lampu berdiri dengan kap putih menyala, tanaman pot, rak buku, papan nama
  biru/merah bertulisan putih tebal ("HRD", "INTERVIEW") = plane bertekstur di dinding, whiteboard grafik, jam dinding, jendela kaca ke gedung kota.
- Di luar ruangan: langit senja gradasi **peach-pink-lavender** `#F3C3A5` → `#C9A9D9`, gedung-gedung kota low-poly krem di kejauhan (kabut).

## 3. Cahaya & warna
- **Directional light hangat** (matahari senja) dari samping-belakang → **bayangan panjang lembut** di lantai; **ambient/hemisphere lavender**
  (bayangan berwarna ungu, bukan hitam).
- **Sorot cahaya** diagonal (berkas terang lewat jendela) jatuh di lantai/dinding sebagai bidang terang bergradasi.
- Bloom tipis pada lampu & langit; sesekali **chromatic aberration** (pinggiran merah-biru) di frame penekanan; overexposure flash singkat
  saat pergantian. **Tanpa vignette** (tepi frame tetap terang).
- Palet: lavender/ungu pucat, peach & krem hangat, lantai kayu/keramik terang, langit senja oranye-pink, aksen **ungu tua** `#3B2A5C` & **emas** `#FFC23D`.

## 4. Kamera & transisi
- Kamera 3D sinematik: dolly push-in ke karakter, orbit pelan, **over-the-shoulder** (karakter di depan kamera besar & blur), **crane top-down**
  memperlihatkan ruangan dari atas lalu turun, **terbang melewati dinding** ke ruangan berikutnya, tilt ke papan/objek.
- Pergantian: flash putih/overexposure + chromatic aberration 3–6 frame, whip blur, ledakan garis-garis hitam ("speed burst" duri) di belakang subjek,
  confetti warna-warni kecil, bintang emas pop di atas kepala.

## 5. Grafis 2D di atas video
- **Medali bulat** (atas tengah): cincin **emas tebal** + isi **ungu tua**, outline gelap, sedikit timbul; isi teks/ikon emas. Pop + spin saat ganti.
- **Teks besar** penekanan: sans tebal kapital **kuning-emas** dengan outline gelap tebal di tengah frame subjek (pop scale).
- Subtitle referensi: putih kecil + kata kunci kuning (di video ini diganti gaya subtitle biasa sesuai brief: tengah bawah, maks 3 kata, kata aktif
  neon kuning `#F5FF3B`).

## 6. Penerapan di video ini
| elemen | penerapan |
|---|---|
| Render | `@remotion/three` ThreeCanvas + R3F + drei; semua animasi dari `useCurrentFrame()` (tanpa `useFrame`) |
| Material | `MeshToonMaterial` + gradient map 4 tingkat (DataTexture NearestFilter); outline inverted hull (karakter tebal, ruangan tipis) |
| Lantai | `MeshReflectorMaterial` (drei) mengkilap + warna keramik/kayu per ruangan |
| Cahaya | directional hangat + shadow map 1024 (PCFSoft) + hemisphere lavender; sorot cahaya = plane additive bergradasi; rim light navy |
| Post | bloom tipis, chromatic aberration singkat saat penekanan/transisi, BrightnessContrast + HueSaturation per zoom (tone berubah, tempat tetap); **tanpa vignette** |
| Karakter | `ToonMan3D` pria: kepala bola kulit langsat terang + decal wajah canvas, rambut hitam belah samping bervolume, hoodie NAVY `#1F2747`, celana navy, sepatu putih, gelang manik kayu kanan |
| Tempat | hook: kamar mandi → lorong malam → kamar tidur malam (= awal one shot); F1 ruang tengah apartemen malam; F2 kamar kos; F3 sleep lab; F4 kantor pagi; F5 dapur tengah malam; F6 atap/helipad fajar |
| Overlay 2D | medali fase + pill label (y 220-300), baterai toon emas-ungu (y 320-375), subtitle pusat y 1380, poin penting emas di plat ungu (paling depan) |
