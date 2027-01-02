# STYLE NOTES format `/quick` (versi terbaru: video nobar + 3 tambahan user)

| Elemen | Penerapan |
|---|---|
| Teks hook | 2 baris Plus Jakarta Sans ExtraBold (≤ 92 px), putih + kata kunci neon kuning #F5FF3B, frame 0 sampai akhir, pusat y 240, diam di luar kamera. Isi: `hook` di `data/video.json` |
| Subtitle | SATU KATA putih, garis tepi gelap, y 1574, pas di timestamp kata |
| Vignette | `TopVignette` (76% di y 0 → 0% di y 960) supaya hook kebaca + vignette tipis biasa |
| Ritme | 1 frasa = 1 shot = 1 tempat baru, semuanya hard cut (2 frame sebelum kata pertama) |
| Entrance | SELANG-SELING otomatis: shot ganjil zoom in 1,0→1,13, shot genap zoom out 1,18→1,0 (±11 frame), lalu drift pelan searah |
| Depth of field | 3 lapis: tempat blur (close 8,5 / medium 6,5 / wide 4,5 px), subjek tajam, benda depan di pojok bawah blur 15 px + bokeh cahaya; zoom in = fokus pindah dari tempat ke subjek; ⚡ = latar makin blur; tiap lapis geser beda (parallax) |
| Karakter | anatomi orang: ±4,5 kepala, leher & pundak nyambung, punggung melengkung, lengan/kaki menebal-menipis, tangan berjari, badan bertumpu di satu kaki |
| Jarak & angle | close / medium / wide campur, tidak pernah 3x sama berturut; POV, atas bahu, top-down, dari bawah, profil, dari pintu |
| Fokus | subjek di tengah, y 760-1450 (pusat kamera 540, 1080) |
| Idle | napas, pindah tumpuan, kedip, jari, rambut, rok; tidak ada shot yang beku (`scripts/motion_check.py`) |
| Warna tempat | hijau botol, cokelat tua, maroon, merah anggur, plum. Tidak pernah biru atau kuning; layar pink tidak pernah di tempat merah/plum |

## Batas konten
Layar 18+ cuma gumpalan warna blur + bar sensor + badge 18+ (`VeilTile`). Nggak ada ketelanjangan, pose sugestif, atau kontak fisik kasar; semua tokoh berpakaian lengkap; marah cuma ke benda / dari jarak aman.

## Yang TIDAK ditiru dari referensi
Watermark, nama akun, karakter, dan tulisan.
