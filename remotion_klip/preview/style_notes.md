# Style notes — referensi `reference/ref.mp4` (720x1280, 160 dtk, 30 fps)

Frame: `preview/ref_frames/` (2 fps, 320 frame), contact sheet `preview/ref_sheet_0..3.jpg` (1 fps, 40 dtk per lembar),
frame penuh `preview/ref_cuts/` (a.jpg = papan gabus & peta, b.jpg = kartu UI). Scene detection (ambang 0,25) hanya
menemukan 4 hard cut (21,8 / 34,9 / 122,1 / 126,9 dtk); ambang 0,08 → 53 titik (sebagian besar kartu ganti di tempat).
Artinya: referensi hampir tidak pernah cut keras — kartu berganti DI DALAM panggung yang sama.

## Layout (dikonversi ke 1080x1920)
- **Caption**: tengah atas, baris 1 ±y 358, baris 2 ±y 440 (maks 2 baris, ±3 kata). Font sans geometris (mirip Inter/Plus Jakarta),
  ±64 px. Kata biasa = Regular/Medium abu terang (#C9D1DC), kata penekanan = Bold putih.
- **Kotak kata kunci**: persegi outline teal tipis (±3 px) + fill teal gelap transparan, dengan **2 titik handle bulat** di pojok
  kiri-atas & kanan-bawah (seperti kotak seleksi di editor). Kotak "digambar" saat kata muncul.
- Kata muncul per kata sinkron vokal (ketik progresif: "Rp4" → "Rp4 juta"); chunk lama keluar dengan blur+fade cepat
  (terlihat kata ter-blur saat transisi).
- **Kartu konten**: tengah, ±y 470–1140, lebar ±860–900 px. Jenis: browser mockup (titik merah-kuning-hijau + URL bar),
  terminal gelap, chat WhatsApp mode gelap, dokumen kertas krem (UU), kartu data/grafik batang, peta titik-titik, kalender, folder
  "BUKTI KASUS". Elemen aktif di dalam kartu diberi **outline teal menyala** (input yang sedang diketik, baris yang dibahas).
- **Presenter**: maskot kepala bulat putih + dasi merah, SETENGAH BADAN, terpotong tepi bawah frame, kepala ±y 1450–1650,
  posisi tengah / tengah-kanan. Gestur ganti tiap frasa: menunjuk kartu, jari ke atas, tangan di pipi (kaget), kaca pembesar,
  tangan "stop", peace, tangan menyatu, menunjuk kamera. Ekspresi sederhana (mata titik, alis, mulut).
- **Label kecil**: chip mono kapital ber-letter-spacing di kiri bawah (±y 1660–1700): "CONTOH KASUS (FIKTIF)",
  "SIMULASI · PENCARIAN GOOGLE". Watermark kecil di kiri atas (tidak kita tiru).

## Warna & tekstur
- Panggung presenter: navy sangat gelap (#0B1220 → #152030), vignette kuat, tekstur halftone/grid titik samar di sudut kiri
  bawah, glow merah-marun samar di kanan bawah, partikel debu halus.
- Aksen: teal (#2EC4B6) untuk kotak kata & highlight UI; merah untuk alarm/stempel/titik lokasi; kuning untuk stabilo dokumen.
- Adegan **papan gabus**: ruangan gelap hangat (cokelat-oranye), lampu dari kiri atas, papan gabus berbingkai kayu, kertas &
  polaroid ditancap pin merah, benang merah, bayangan lembut, depth of field, partikel debu melayang. Tanpa presenter.

## Gerak & transisi
- Kartu masuk: slide-up kecil + fade + sedikit rotasi; keluar: fade/slide cepat (6–8 frame). Kadang kartu kedua menumpuk.
- Di dalam kartu: mengetik, kursor, highlight teal, counter angka besar naik cepat (70.744 / 17.863.315.853), stempel merah miring,
  kalender flip, titik merah berkedip di peta.
- Papan gabus: kamera push-in pelan, pan antar kertas, blur gerak saat pindah; transisi presenter↔papan = cut + blur singkat.
- Ritme: kartu/elemen berganti tiap 1–3 dtk mengikuti frasa narasi.

## Adaptasi untuk video klip ini
- Presenter = rig `Character` (suami, bomber navy) setengah badan, bukan maskot putih (sesuai brief).
- Caption pakai Plus Jakarta Sans (SemiBold untuk kata biasa, ExtraBold untuk kata kunci), kotak teal ala ref + handle bulat.
- Kartu tetap flat 2D rapi dengan teks Indonesia fiktif; konten 18+ hanya thumbnail blur + sensor bar + badge 18+.
- Reff = adegan papan gabus/ruangan gelap hangat (sinematik), punch-in kamera 1.00→1.03→1.00 di tiap downbeat/kick.
