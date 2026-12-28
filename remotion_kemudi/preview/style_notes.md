# STYLE NOTES: "kemudi rumah tangga" (VO 18, 23 kalimat, 1080x1920, 30 fps, 3284 frame = BGM persis)

## Cara ref dibedah
Frame 3 fps + rapat di sekitar tiap potongan (ref-1 51 dtk, 13 potongan; ref-2 160 dtk). Yang diambil cuma TEKNIK. Yang TIDAK diambil: watermark / nama akun, karakter ref (termasuk maskot kepala bulat putih berdasi merah), logo & situs asli.

## ref-1 (karakter, stiker, widget)
| Elemen | Yang kelihatan | Dipakai jadi |
|---|---|---|
| Karakter | outline gelap tebal seragam, shading 1-2 tone, kepala besar, pipi merah, mata hati / senyum tertutup / garis capek, alis sedih, muka merah marah | rig suami & istri (`FlatCharacter`, `FlatFemale`), 45 ekspresi baru |
| Latar | gradasi gelap 1 warna + satu lampu lembut di lantai, titik cahaya kecil | latar per fase + kolam cahaya di bawah subjek |
| Stiker label | jatuh dari atas, numpuk di kepala, goyang ikut badan, sudut kecil, outline tebal | LEBIH LIAR (5), MINTA MAAF (17), dorongan di atas kepala (2) |
| Panel MODE | label + bar + 2 lingkaran putus berputar + 4 segitiga peringatan + toggle merah / mint | DIKENDALIKAN: PMO (1), FASE 2: MODE BAHAYA (10), PERCAYA ON/OFF (20, 22) |
| Balon | bulat untuk ngomong, bergerigi untuk emosi | "udah pulang", "kok belum tidur", "aku lagi nggak nyaman", ledakan (8, 13) |
| Potongan | hard cut antar tempat; kilat putih ±60% 1 frame lalu luruh 8-10 frame; fade gelap ±4 frame | ganti fase & momen puncak |
| Sinar radial | sinar emas berputar pelan + benda beterbangan | 8, 23 |
| Kamera | push-in pelan konstan | dasar tiap kalimat, ditambah zoom/tilt wajib per ilustrasi |

## ref-2 (kartu bukti, papan, cahaya)
| Elemen | Yang kelihatan | Dipakai jadi |
|---|---|---|
| Latar | navy hampir hitam, bokeh teal kiri + merah kanan bawah melayang | lapisan `BokehGlow` di atas ruangan tiap fase (warna ikut fase) |
| Kartu UI | sudut membulat, bayangan lembut, 3 titik + kolom alamat, label mono kecil di pojok | kartu LOGIKANYA, tab beranak, ceklis, anatomi kepala, NEUROPLASTICITY, penelitian, denah, RIWAYAT, loading 2% |
| Kertas & papan | kertas digantung tali + pin merah, jatuh lalu berayun; papan gabus bertekstur, bingkai kayu | JANJI BERHENTI (19-22), kalender (21) |
| Kotak seleksi | isi teal tembus, garis teal terang, titik kotak di 4 sudut muncul belakangan | gaya BARU teks poin penting |
| Titik merah | denyut + cincin melebar di titik yang dibahas | AMIGDALA (8), REM EMOSI (16), denah (18) |
| Masuk/keluar | motion blur dari atas/samping, defokus → fokus, sapuan vertikal, ikon membesar jadi jendela, sisa kartu digelapkan supaya 1 baris menonjol | transisi C, E + kartu |

## Gabungan yang dikunci
- Karakter, props, stiker, widget = flat outline tebal (ref-1). Kartu UI & barang bukti = bersih, bayangan lembut, tanpa outline tinta (ref-2).
- Latar = ruangan DALAM rumah/gedung, gelap, gradasi + bokeh, elemen bergerak kecil, lantai mengilap. Vinyet tipis di sudut saja.
- Pantulan lantai: salinan terbalik subjek, opacity 12-18%, blur 2-3 px, hilang dalam ±160 px, di belakang subtitle.
- Teks poin penting = kotak seleksi teal, huruf rapat (Barlow Condensed) supaya 3 kata tetap satu baris di 78-88 px; subtitle hilang selama kotak tampil.
- Baterai mentok 50%: persen = round(50 × frame / frame terakhir).

## Kostum pengantin (beda dari video sebelumnya)
- Video lama: beskap putih-krem + kebaya gaun putih berkerudung. Sekarang: suami beskap HITAM bordir emas + kain parang marun; istri kebaya KREM EMAS + jarik cokelat ber-wiru + selendang songket marun + cunduk mentul, tanpa kerudung.
