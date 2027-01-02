# STYLE NOTES: Efek Nobar Sudah Nikah (VO 21, format `/quick`)

Gaya dasar = video "Stop PMO 30 hari v4" (gabungan ref-1 gelap sinematik + ref-2 flat cut cepat). Yang beda di video ini (permintaan user, menang atas `/quick`):

| Elemen | Penerapan |
|---|---|
| Teks overlay | TEKS HOOK 2 baris (Plus Jakarta Sans ExtraBold 92 px, putih + neon kuning #F5FF3B), frame 0 sampai akhir, pusat y 240 (revisi user: lebih atas) + SUBTITLE SATU KATA putih di bawah subjek (y 1574, revisi user). Tidak ada teks fase |
| Vignette atas | `TopVignette` (76% di y 0 → 0% di y 960, kurva cosinus), di atas vignette biasa, di bawah teks hook |
| Ritme | 26 potongan = 26 shot = 26 tempat, semuanya hard cut (2 frame sebelum kata pertama) |
| Jarak | close-up / medium / wide campur, tidak pernah 3x sama berturut (`dist` di `src/shots.ts`) |
| Angle | POV istri, POV suami, atas bahu, top-down, dari bawah, profil, dari pintu (`angle` di `src/shots.ts`) |
| Fokus | subjek di tengah, y 760-1450 (pusat kamera 540, 1080) |
| Karakter | suami hoodie zip-up navy lis putih + istri dress kuning kerah krem, sabuk cokelat; tampak samping & belakang baru |
| Close-up | cuma tangan, kaki, wajah, samping kepala |
| Idle | jari ngetuk, jempol gerak, napas, kedip, rambut, kaki goyang; tidak ada shot yang beku (`scripts/motion_check.py`) |
| Warna tempat | hijau botol, cokelat tua, maroon, merah anggur, plum. Tidak pernah biru atau kuning; layar pink tidak pernah di tempat merah/plum |

## Batas konten
Layar 18+ cuma gumpalan warna blur + bar sensor + badge 18+ (`VeilTile`). "Artis" = ikon bintang. Nggak ada ketelanjangan, pose sugestif, atau kontak fisik kasar; suami marah cuma ke benda / dari jarak aman.

## Yang TIDAK ditiru dari referensi
Watermark, nama akun, karakter, dan tulisan.
