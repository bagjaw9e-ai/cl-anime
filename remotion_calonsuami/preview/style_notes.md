# Style notes — ref-1 + ref_2 → video "calon suami pecandu PMO" (VO_12, 9:16, 1080x1920, 30 fps, 3675 frame = durasi BGM_12 122,508 dtk)

Frame diekstrak: ref-1 3 fps (38 frame) → `preview/ref1/`, `preview/ref1_contact.jpg`; ref_2 1 fps (106 frame) → `preview/ref2/`,
`preview/ref2_contact.jpg`. Scene detection `select='gt(scene,0.25)'`: **ref-1 = 0 hard cut** (12,7 dtk, satu panggung, semua perubahan lewat
aksi karakter + objek + label); **ref_2 = 13 cut** (2,9 · 5,1 · 8,1 · 17,4 · 38 · 44,5 · 53 · 63 · 64,2 · 65,1 · 81,3 · 84,9 · 94 dtk) =
pergantian "tier"/tempat, sisanya pergantian elemen di ruangan yang sama.

## ref-1 (12,7 dtk, "TAMU 5 MENIT LAGI" → "RAPI (KELIHATANNYA)" → "CALON MERTUA") — PANGGUNG RUANGAN SAMPING
- **Panggung potongan ruangan dari samping** di tengah layar (pita y ±30-75 % tinggi): dinding abu-arang `#3A3D45` rata, lantai gelap
  `#1C1E24` dengan garis horizon tegas, atas & bawah frame gelap polos. Perabot flat sederhana: kasur rangka kayu (bantal putih, selimut biru),
  lemari 2 pintu kayu cokelat, jendela 4 kaca senja ungu, bingkai lukisan gunung, **lampu bohlam gantung kuning** di tengah atas.
- **Karakter melakukan AKSI FISIK jelas** (stickman putih tebal kepala bulat): jongkok menyembunyikan barang ke kolong kasur, mendorong
  kardus ke lemari, menutup pintu lemari dengan badan, menepuk dahi; tokoh kedua (abu) masuk dari kanan. Aksi = cerita, tanpa teks panjang.
- **Objek penting MENYALA KUNING** (amplop "TAGIHAN" kuning terang + glow amber), sisanya redup/desaturasi. Objek kuning = penghubung cerita
  (disembunyikan → terbongkar → dipegang). Label objek kecil putih/hitam kapital di permukaan objek.
- **Label status** kecil putih kapital di atas panggung ("TAMU 5 MENIT LAGI", "RAPI (KELIHATANNYA)") + label kecil di atas tokoh
  ("CALON MERTUA") yang fade in/out. Gerak kalem tapi terus ada (lukisan miring, pintu lemari terbuka, barang berjatuhan dengan bounce).
- Caption ref-1 (kalimat 2 baris putih + 1 kata kuning) TIDAK dipakai — subtitle mengikuti brief.

## ref_2 (105 dtk, "TIER LIST JIN") — RUANGAN FLAT DETAIL, CHIP TIER, RITME
- **Ruangan flat vector detail & hangat**: kamar malam ungu-biru dengan **string lights** bohlam kecil di atas, jendela kota/bulan, bokeh,
  glow lembut; ruang tamu siang **krem-peach** (dinding bergaris, sofa oranye, jendela, lampu berdiri); gurun malam ungu; istana emas; ruang
  gelap merah. Lantai/ruangan mengisi layar, karakter di tengah-bawah.
- **Chip label tier** di atas: kotak kecil berwarna berisi NOMOR tebal (hijau 1, kuning 3, oranye 4, merah 6-7) + pill gelap berisi judul
  kapital putih ("JIN SALEH", "AMIR", "QARIN") — dipakai untuk TEKS FASE.
- **Elemen masuk pop overshoot** (skala 0→1,15→1), bubble/kartu putih rounded dengan ikon emoji, **garis putus-putus** dari label ke objek,
  tanda STOP, kubah pelindung transparan, hadiah pink; maks 2-3 elemen baru per kalimat.
- Ritme: visual berganti per kalimat/frasa (±1-2,5 dtk), kamera kecil push-in; transisi tier = slide/whip horizontal + blur, blur dissolve,
  flash/light sweep. Caption kata aktif kuning (sesuai brief kita: neon kuning #F5FF3B).

## Cara kombinasi di video ini
| elemen | dari | penerapan |
|---|---|---|
| Tempat | ref-1 panggung samping + ref_2 ruangan flat detail | 6 TEMPAT NYATA full screen (ruang tamu lamaran sore, kamar pasangan malam, kamar pasangan panggung samping + pintu kamar mandi, ruang makan+dapur malam, teras belakang senja basah, ruang keluarga malam sepi). Perabot ala ref-1 (siluet rapi, kontras) dengan detail & kehangatan ref_2 (string lights, bokeh, jendela kota/bulan, lampu). Dinding + lantai mengisi seluruh 1080x1920 (lantai turun sampai bawah frame), **TANPA vignette** |
| Reflection | brief | lantai keramik/kayu mengkilap/ubin teras basah: pantulan terbalik karakter + perabot (opacity ±22-30 %, blur 3-6 px, pudar ke bawah) + pantulan lampu memanjang vertikal |
| Fokus | ref-1 objek kuning | objek/karakter yang dibahas MENYALA KUNING (glow amber `#FFC93C` + halo), lainnya diredupkan dengan blur kedalaman (DOF) + turun saturasi; spotlight lembut dari lampu gantung. BUKAN vignette |
| Label | ref-1 | label kecil putih kapital (pill gelap tipis) di atas properti: "BULAN 1", "BULAN 6", "OBJEK", "RUTINITAS LAMA", "EMPATI", "DOPAMIN", "BIASA", "BARU & LEBIH BARBAR", "1.000" |
| Elemen | ref_2 | pop overshoot 6-8 frame, garis putus-putus putih dari label ke objek, bubble rounded putih |
| Teks fase | ref_2 chip tier | kotak nomor berwarna (1 pink, 2 oranye, 3 teal, ! merah) + pill gelap semi-transparan judul putih 38 px, y 230-298; ganti fase = slide turun + pop kecil |
| Lampu gantung | ref-1 | jadi penanda transisi panggung: padam → panggung baru nyala (fase 1 → fase 2), bergoyang saat istri keluar kamar (beat 6) |
| Karakter | brief | suami rig `Character` (batik navy di lamaran, kaos henley navy di rumah) + rim light; istri rig tanpa hijab (kebaya krem di lamaran, tunik dusty rose di rumah). Gestur besar & jelas ala ref-1 (jinjit, nendang selimut, gebrak meja, angkat 2 tangan) |
| Otak | brief | KARAKTER OTAK 2D baru (pink-salem, mata besar, mulut, lengan ramping + sarung tangan putih, kaki + sepatu kecil) + AMIGDALA almond + OTAK TENGAH merah berotot |
| Kamera | brief | tiap subjek baru → zoom/tilt ke tengah; tiap zoom-in tone tempat berganti (warna dan/atau kontras), tempat tetap |
| Transisi | ref-1 + ref_2 | ganti fase/tempat: lampu padam-nyala, whip slide + motion blur, blur dissolve, light sweep, zoom tembus objek; ONE SHOT IN → OUT TANPA transisi (frame terakhir zoom in = frame pertama zoom out, kontinu di objek HP) |

## Palet tempat (tone dasar → tone tiap zoom-in)
- ONE SHOT IN — ruang tamu lamaran sore: peach hangat `#F2C9A8`/`#E9A97F` → ungu `#7A4E8C` → merah gelap `#5A1420` (kontras naik).
- ONE SHOT OUT — kamar pasangan malam: merah gelap → ungu-biru malam `#2B2A5A`/`#1B1D40`.
- FASE 1 — kamar pasangan panggung samping: ungu gelap `#2A2140` + glow kuning; terang-hangat (beat 3) → merah (beat 4) → dingin.
- FASE 2 — ruang makan + dapur malam: oranye hangat `#8A4A26`/`#C9773E` → merah `#7A1C1C` saat ngamuk → kuning hangat (beat 15).
- FASE 3 — teras belakang senja: teal `#1F5A62` – ungu `#4A3A6E`, ubin basah memantul.
- PENUTUP — ruang keluarga malam sepi: biru gelap `#121A30` + satu cahaya hangat lampu berdiri `#FFB65C`.

## Layout 9:16 (overlay TIDAK ikut kamera)
- Teks fase y 230-298 · baterai y 322-366 · zona ilustrasi/karakter x 140-940, y 440-1250 (kamera membawa subjek ke ±(540, 850)) ·
  subtitle pusat y 1380 · 260 px bawah & 80 px kiri/kanan kosong.
