# Tugas: video animasi 3D vertikal "Istri Gue Diem Aja" (edukasi PMO)

Buat video 1080x1920, 30 fps, sekitar 2 menit 30 detik, dengan Remotion + `@remotion/three` (React Three Fiber). Gaya visual, ritme potongan, caption, dan pola skripnya mengikuti `referensi.mp4`. Cerita, tokoh, dan tempatnya baru.

PMO di sini berarti kebiasaan konsumsi konten dewasa yang susah dihentikan. Ini konten edukasi, jadi tidak ada visual atau ucapan seksual sama sekali.

Ceritanya: suami ketahuan karena HP-nya masih tersambung ke TV, lalu belajar bahwa bohong yang dicicil lebih merusak daripada satu pengakuan utuh. Komedi hanya datang dari Arga dan Pak Dedi. Nisa tidak pernah jadi bahan lelucon, dan tidak ada kekerasan atau bentakan antar pasangan.

## 0. File dan urutan kerja

File yang saya taruh di folder proyek:

- `referensi.mp4` : acuan gaya
- `logo-pmo-savior.png` : logo untuk watermark dan CTA
- `public/vo/L01.mp3` sampai `L34.mp3` : suara per baris (kalau ada)

Kerjakan berurutan:

1. Kamu tidak bisa menonton video, jadi ambil frame-nya dulu lalu lihat gambarnya:
   `ffmpeg -i referensi.mp4 -vf "fps=1,scale=270:-1,tile=8x3" ref/sheet_%02d.png`
   Ambil juga frame penuh di detik 0.6, 3, 8.6, 12, 18.5, 35.5, 57.5, 64, 77, 82, 88.5, 100.5, 106, 119, 131.
2. Siapkan suara dan timing kata (bagian 6).
3. Bangun empat tokoh dan semua tempat. Kalau proyek "Udah Kebal Gue" ada di folder ini, pakai ulang rig, caption, dan sistem shot-nya, tapi tokoh dan tempatnya tetap baru.
4. Render 6 still: shot 5, 8, 17, 28, 42, 63. Bandingkan berdampingan dengan frame referensi, perbaiki sendiri yang masih jauh, lalu **tunjukkan ke saya dan tunggu persetujuan**.
5. Setelah saya setuju, animasikan semua shot, render penuh, lalu cek hasilnya (bagian 8).

## 1. Gaya visual (hasil bedah referensi)

**Render**
- 3D bergaya boneka vinil: bentuk sederhana dan membulat, bahan matte halus, bayangan lembut. Bukan flat 2D, bukan low-poly kasar, bukan realistis.
- Garis tepi hitam tipis (3-4 px) hanya pada tokoh dan pakaiannya, pakai teknik inverted hull. Properti dan bangunan tanpa garis tepi.
- Kabut kedalaman tebal: benda jauh memudar ke abu-abu kebiruan. Vignette tipis di tepi frame.
- Lantai basah yang memantulkan tokoh dan lampu secara buram. Ini ciri paling kuat dari referensi, wajib ada di dapur dan lorong (basah karena rembesan) serta ubin ruang tamu yang mengilap.
- Tekstur kecil yang terlihat saat close-up: garis rajut di baju, serat rambut, sapuan kuas di cat, noda lembap di tembok, tetes air di kaca.

**Warna**
- Dasar: abu kebiruan `#B3BDBE`, navy `#4F5A73`, ubin basah `#6F7286`
- Kepala tokoh krem `#F2E8D9`, pipi merah muda pucat
- Warna utama cerita: merah marun `#B32B3F` untuk casing HP Arga dan sofa ruang tamu (perannya seperti mobil merah di referensi, selalu jadi benda paling mencolok). Koper Nisa biru terang `#2F6BD8`, seperti terpal truk di referensi
- Aksen: kuning `#E0AD1A`, hijau daun, toska `#5CC3DC`
- Penanda bahaya: chevron oranye `#FFAE70`
- Adegan malam tetap terang dan berkabut seperti referensi. Bayangan jatuh ke navy, jangan ke hitam pekat.

**Tokoh**
- Kepala bulat besar (sekitar sepertiga tinggi badan), badan bentuk buah pir, kaki ramping, tanpa leher.
- Tangan cokelat tua berjari lengkap, kontras dengan kepala krem.
- Wajah minimal: mata bulat bergaris luar, alis tebal pendek, mulut kecil, tanpa hidung.
- Ekspresi dibawa alis dan bentuk mata. Siapkan: senang (mata melengkung), cemas (alis naik di tengah), kaget (mata bulat besar, mulut O), marah (alis turun), lega (mata setengah tutup), sedih.
- Mulut bergerak mengikuti volume suara. Tokoh yang diam tetap hidup: berkedip, bernapas, kepala bergoyang pelan.

**Kamera dan ritme**
- Sekitar 64 shot, rata-rata 2,3 detik. Semua pindah shot pakai hard cut tepat di awal frasa, tanpa fade atau wipe.
- Setiap shot punya gerak kecil: dolly masuk pelan, geser, atau goyang tangan halus. Tidak ada shot yang beku.
- Lensa bervariasi: low wide, POV tangan, frontal simetris, close-up samping, macro, top-down.
- Shot frontal dapur dan kamar memakai trik referensi detik 8: dinding depan dihilangkan seperti rumah boneka, sehingga semua tokoh terlihat sekaligus.

**Caption**
- Montserrat ExtraBold (800), 96 px, putih, garis luar navy gelap `#141A26` sekitar 14 px (`paint-order: stroke`).
- Satu baris, 1-3 kata per tampilan. Kecilkan otomatis kalau lebih lebar dari 900 px.
- Kata yang sedang diucapkan berubah warna sesuai pembicara: Arga `#8BC4FD`, Bimo `#FEB049`, Pak Dedi `#7CEEBD`, Nisa `#FF9EC7`, Narator `#FCD11F`.
- Muncul dan hilang langsung, tanpa animasi pop. Posisi tengah, y sekitar 1390. Turunkan ke y sekitar 1660 di shot penampang dan ilustrasi supaya objeknya tidak tertutup.

**Elemen tetap**
- Watermark logo PMO Savior: kotak membulat 58 px di x 96, y 48, opasitas 50%.
- Label "ILUSTRASI" di kanan atas (sekitar x 780-1025, y 172-230), putih di atas kotak gelap transparan, hanya di shot yang bertanda [IL].

## 2. Tokoh (desain baru, semua dewasa)

| Tokoh | Peran | Ciri |
|---|---|---|
| **Arga**, 34 | Suami, merasa aman, jago ngeles | Badan paling besar, rambut pendek disisir samping, jenggot tipis, kaus biru bergaris `#5598E2`, celana krem, sandal rumah, cincin kawin kuning |
| **Nisa**, 32 | Istri, diam karena sudah tahu | Rambut sebahu dikuncir rendah, kardigan merah muda `#E79AB8`, celana panjang abu, cincin kawin kuning |
| **Bimo**, 29 | Adik Nisa, baru numpang hari ini, cemas tapi paham | Rambut belah tengah, kemeja krem, jeans biru muda `#7B9ACF`, ransel besar, bekas garis cincin di jari manis |
| **Pak Dedi**, 55 | Tukang cat, ceria dan defensif | Topi dari lipatan koran, jenggot putih pendek, baju kerja hijau bernoda cat, celana cokelat, kuas yang selalu menetes |

Narator hanya suara. Jangan pakai wajah, rambut, baju, pelat nomor, tulisan "PANTESAN", atau logo "P" dari referensi.

## 3. Tempat (berpindah mengikuti narasi)

Semua di satu rumah, malam hari, hujan deras.

| Kode | Tempat | Dipakai saat |
|---|---|---|
| **DAPUR** | Dapur kecil dengan tembok yang baru dicat putih, kaleng cat dan tangga lipat, meja dapur, jendela berhujan, lampu kuning. Ambang pintunya tembus ke ruang tamu, jadi sofa dan TV terlihat dari sini | Merasa aman, penjelasan, buka-bukaan |
| **RUANG TAMU** | Sofa merah marun, TV besar, meja dengan dua cangkir teh, ubin mengilap | HP nyambung ke TV, penutup |
| **LORONG** | Lorong rumah menuju kamar, lemari tinggi dengan bekas tempat koper di atasnya, ubin tergenang air rembesan | Suasana memburuk, transisi |
| **KAMAR** | Kamar tidur suami istri, lampu nakas hangat, kabut tipis, koper biru besar di sisi kasur yang jauh dari pintu | Krisis dan pengakuan |
| **PENAMPANG** | Potongan samping tembok: lapisan cat putih tipis di depan, bata retak di tengah, air toska `#5CC3DC` mengalir di dalamnya | Pengganti penampang ban di atas air, muncul berulang |

Isi layar HP dan TV selalu kartu buram, warna abstrak, dan ikon generik. Penonton cukup paham dari reaksi tokoh.

## 4. Pola skrip referensi dan padanannya

| Fungsi | Referensi (ban mobil) | Video ini (PMO) |
|---|---|---|
| Tanda bahaya dikira kabar baik | Setir enteng, bangga habis servis | Istri diam, dikira aman |
| Orang baru melihat yang janggal | Setir belok, mobil lurus | Nisa diam, matanya ke TV terus |
| Waktu berhenti, tokoh dikenalkan | Orbit mobil saat hujan membeku | Orbit dapur saat cipratan cat membeku |
| Lega palsu | Setir berat lagi | TV mati, "nggak marah, kan?" |
| Alasan sehari-hari menolak saran | Rapat jam sembilan | Besok meeting pagi |
| Niat dan gerak tidak nyambung | Setir ke kiri, mobil lurus | Mau minta maaf, yang keluar alasan |
| Naluri yang salah | "Rem!" "Jangan direm!" | "Bilang aja dibajak!" "Jangan ngeles!" |
| Bahaya tersembunyi | Truk di lajur kiri | Koper di samping kasur |
| Taruhan pribadi | "Pecat saya nanti!" | "Marahin saya nanti!" |
| Detik penentu | Satu detik, dua detik | Satu tarikan napas, dua tarikan napas |
| Analogi sederhana lalu nama istilah | Selokan, aquaplaning | Tembok rembes dicat, ngaku dicicil |
| Angka yang dibuat kelihatan | 3 ember 10 liter | 3 ember: hari ini, besok, lusa |
| Komedi saling menyalahkan | "Kata Bapak, setirnya dulu aja!" | "Kata Mas, yang penting nggak kelihatan!" |
| Pengakuan yang bikin hening | Pernah muter di tol | Pernah ketahuan, ngeles, sekarang numpang |
| Cek praktis yang bisa langsung dicoba | Segitiga dan tonjolan ban | Refleks tangan saat HP dipinjam |
| Twist hangat | "Saya dipecat?" lalu dikasih kunci | "Aku diusir?" lalu disuruh duduk dan cerita |

## 5. Naskah dan shot list

Durasi adalah patokan. Timing akhir mengikuti suara: panjang shot = panjang frasa + jeda. Teks dialog jangan diubah.

### Babak 1: Merasa aman (DAPUR, tembus ke RUANG TAMU)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 1 | 1.9 | Low wide dapur, kamera merapat. Arga bersandar di meja dapur, HP marun di tangan, nyengir, hujan di jendela. Di belakang, lewat ambang pintu, Nisa duduk di sofa membelakangi kamera | **L01 ARGA:** Aman! History udah gue hapus. |
| 2 | 1.8 | POV Arga: jempol menekan ikon tempat sampah. Di balik HP terlihat punggung Nisa yang diam | Istri gue diem aja, tuh! |
| 3 | 1.6 | Dari luar jendela dapur, tetes air di kaca. Bimo baru menurunkan ransel besarnya, menoleh cemas | **L02 BIMO:** Mas, Mbak Nisa emang diem, |
| 4 | 1.9 | Close samping Nisa, cahaya biru TV di wajahnya, matanya terkunci ke depan. Layar TV belum diperlihatkan | tapi matanya ke TV terus! |
| 5 | 2.7 | Frontal simetris, dinding depan dapur dihilangkan. Pak Dedi menepuk tembok yang baru dicat, bangga | **L03 PAK DEDI:** Tembok juga aman, Mas! Rembesnya udah saya cat! |
| 6 | 8.5 | **Bullet time, satu take.** Hujan, uap teh, dan cipratan cat dari kuas membeku di udara. Kamera mengorbit 180 derajat: Bimo, lalu Arga, lalu Pak Dedi. Tokoh hanya berkedip | **L04 NARATOR:** Ini Bimo, hari pertama numpang di rumah kakaknya. Yang panik itu Arga, kakak iparnya. Yang megang kuas itu Pak Dedi, yang kemarin ngecat tembok rembes. |

### Babak 2: Lega palsu (DAPUR, RUANG TAMU)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 7 | 1.4 | Medium Bimo. Waktu jalan lagi, cipratan cat jatuh ke lantai | **L05 BIMO:** Itu bukan aman, Mas! |
| 8 | 1.9 | Wide dari atas meja dapur. Chevron oranye menyala satu per satu dari HP Arga, menyeberang ruangan, berakhir di TV yang menampilkan kartu-kartu buram dan ikon sambungan layar | HP Mas masih nyambung ke TV! |
| 9 | 2.6 | Close Arga, mata membulat, lalu alisnya turun | **L06 ARGA:** Cuma kebuka sebentar, masa kelihatan?! |
| 10 | 2.2 | Close remote di tangan Nisa. Layar TV padam, wajah Nisa terpantul di layar gelap | **L07 NARATOR:** Sedetik kemudian, TV-nya mati. |
| 11 | 1.3 | Wide ruang tamu. Nisa berjalan ke lorong tanpa menoleh. Di atas lemari lorong ada bekas debu berbentuk kotak, tempat koper yang sudah kosong (petunjuk untuk shot 26) | Nisa masuk kamar. |
| 12 | 1.1 | Medium Arga nyengir lega, tangan mengibas | **L08 ARGA:** Tuh! Nggak marah, kan? |
| 13 | 0.9 | Medium Bimo, dua telapak terbuka | **L09 BIMO:** Samperin, Mas. |
| 14 | 1.1 | Insert meja ruang tamu: dua cangkir teh, yang satu masih penuh dan sudah tidak beruap | Ngomong duluan. |
| 15 | 1.6 | Insert jam digital 20:47, jari Arga mengetuk-ngetuk di sebelahnya | **L10 ARGA:** Besok gue meeting pagi! |
| 16 | 2.4 | Two-shot. Arga menunjuk Bimo, Bimo menelan ludah | Kalau malam ini ribut, lo yang gantiin? |

### Babak 3: Krisis (LORONG, KAMAR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 17 | 3.0 | LORONG, kamera rendah menghadap kamar di ujung (komposisi referensi detik 35). Air rembesan dari dapur menggenang di ubin, melebar ke kamera, memantulkan cahaya kuning dari celah pintu kamar | **L11 NARATOR:** Hujan makin deres. Lampu kamar masih nyala. |
| 18 | 1.8 | POV: tangan Arga mendorong pintu kamar. Nisa duduk di tepi kasur, membelakangi | Arga masuk, mau minta maaf. |
| 19 | 1.8 | Close samping mulut Arga: terbuka, menutup lagi, matanya lari ke HP | Yang keluar malah alasan. |
| 20 | 1.9 | Close Arga, senyum dipaksakan, HP disembunyikan di belakang punggung | **L12 ARGA:** Itu... iklan, Nis. Kepencet! |
| 21 | 1.6 | Frontal simetris, dinding depan dihilangkan: Nisa di kasur, Arga berdiri, Bimo dan Pak Dedi mengintip dari pintu. Koper belum boleh terlihat | **L13 PAK DEDI:** Bilang aja dibajak, Mas! |
| 22 | 0.9 | Close Bimo di kusen pintu, telapak ke depan, kamera sedikit goyang | **L14 BIMO:** Jangan ngeles! |
| 23 | 2.2 | Low wide. Bimo menunjuk ke arah Nisa | Akuin semuanya, terus dengerin! |
| 24 | 1.1 | Close tangan Arga mencengkeram HP, cincin kawinnya terlihat | **L15 ARGA:** Yang suaminya |
| 25 | 1.4 | Two-shot. Arga melotot ke pintu, Bimo mundur setengah langkah | di sini siapa, sih?! |
| 26 | 3.0 | Kamera menyusuri sisi kasur yang berkabut. Koper biru besar muncul samar, lalu jelas, seperti truk di referensi detik 52 | **L16 NARATOR:** Di samping kasur, baru kelihatan ada satu koper. |
| 27 | 1.8 | Macro kepala resleting yang sudah mentok di ujung | Resletingnya udah ketutup. |
| 28 | 2.1 | Dari atas koper (komposisi referensi detik 55). Chevron oranye menyala satu per satu di lantai, dari koper menuju pintu depan | Sekali lagi Nisa dibohongin, |
| 29 | 2.4 | Lanjut, kamera maju mengikuti chevron yang makin rapat. Pintu depan membesar cepat, hujan di luarnya | koper itu bisa langsung keluar pintu. |
| 30 | 1.6 | Two-shot dari pintu. Bimo dengan dua tangan di udara | **L17 BIMO:** Marahin saya nanti, Mas! |
| 31 | 0.9 | POV Arga menatap punggung Nisa | Jujur dulu! |
| 32 | 1.3 | POV tangan: HP diletakkan di nakas dengan layar menghadap ke atas, tidak ditelungkupkan | **L18 NARATOR:** HP-nya ditaruh. |
| 33 | 1.4 | Close lutut dan telapak kaki Arga turun ke lantai (komposisi referensi detik 64) | Arga duduk di lantai. |
| 34 | 4.0 | PENAMPANG. Cat baru menggembung menahan air, lalu retak sedikit. Air keluar pelan dan tekanan di baliknya turun. Beri jeda antar kalimat | Satu tarikan napas. Dua tarikan napas. |
| 35 | 2.3 | Close Arga dari depan, sejajar mata, tidak lagi senyum | **L19 ARGA:** Bukan iklan, Nis. Aku nonton. |
| 36 | 2.6 | Dari balik bahu Nisa. Bahu Arga turun, chevron di lantai padam satu per satu | Udah dua tahun, dan aku susah berhenti. |
| 37 | 3.0 | Close Nisa menoleh pelan, mata sedih, diam sebentar sebelum bicara | **L20 NISA:** ...Aku udah tahu dari minggu lalu. |
| 38 | 1.8 | Two-shot lebar. Nisa di tepi kasur, Arga di lantai, koper di antara mereka | Aku nunggu kamu yang ngomong. |
| 39 | 1.8 | Wide dari LORONG. Pintu kamar menutup pelan, Arga berdiri sendirian di luar | (tanpa dialog) |

### Babak 4: Penjelasan (DAPUR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 40 | 1.8 | Wide dapur, lampu kuning terpantul di lantai basah. Tiga gelas kopi mengepul, tidak ada yang minum | **L21 NARATOR:** Di dapur, nggak ada yang ngomong. |
| 41 | 2.1 | Kamera mengikuti Bimo berjalan lalu jongkok | Sampai Bimo jongkok di depan tembok. |
| 42 | 3.0 | Medium Bimo menyentuh noda basah di cat baru, Arga membungkuk di belakangnya | **L22 BIMO:** Ini, Mas. Catnya baru, tapi rembesnya keluar lagi. |
| 43 | 2.2 | Tracking rendah menyusuri tembok (komposisi selokan di referensi detik 82). Rol cat lewat, noda basah muncul lagi di belakangnya | **L23 NARATOR:** Bohong itu kayak ngecat tembok rembes. |
| 44 | 2.6 | [IL] PENAMPANG. Sisi luar putih bersih, di balik lapisan cat air tetap mengalir lewat retakan | Luarnya bersih, airnya tetep jalan di dalam. |
| 45 | 4.8 | [IL] Lantai dapur. Tiga ember merah, biru, kuning berlabel "HARI INI", "BESOK", "LUSA". Bocoran jatuh ke tiap ember bergantian, pas dengan kalimatnya | Hari ini ngaku sedikit. Besok ketahuan lagi. Lusa ketahuan lagi. |
| 46 | 2.7 | [IL] Hati keramik yang retaknya hampir tertutup plester. Tiap tetes jatuh, plesternya lepas lagi | Tiap ketahuan, sakitnya ngulang dari awal. |
| 47 | 1.6 | [IL] Ketiga ember penuh dan meluber bersamaan | Namanya ngaku dicicil. |
| 48 | 2.2 | Medium Bimo menatap Arga | **L24 BIMO:** Makanya hapus history juga percuma. |
| 49 | 2.1 | [IL] PENAMPANG. Foto pernikahan tergantung di sisi luar tembok, air merembes tepat di baliknya | Yang bocor itu kepercayaannya. |
| 50 | 3.4 | [IL] Nisa transparan menunjuk TV. Rol cat raksasa menyapu dan menutup layarnya | **L25 NARATOR:** Malah bisa makin parah. Kalau terus dibilang salah lihat, |
| 51 | 2.9 | [IL] Nisa transparan di depan cermin, pantulannya makin buram, chevron oranye berputar mengelilinginya | dia bisa mulai ragu sama dirinya sendiri. |

### Babak 5: Buka-bukaan (DAPUR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 52 | 2.4 | Arga berkacak pinggang menghadap Pak Dedi, Pak Dedi terlihat dari belakang | **L26 ARGA:** Pak! Bapak yang ngecat, bocornya nggak ditambal?! |
| 53 | 3.4 | Arah sebaliknya. Pak Dedi mengangkat dua tangan, kuas masih menetes | **L27 PAK DEDI:** Udah saya bilangin, Mas! Kata Mas, yang penting nggak kelihatan! |
| 54 | 1.6 | Arga menoleh ke Bimo, nadanya turun | **L28 ARGA:** Lo tahu dari mana, Bim? |
| 55 | 4.4 | Close Bimo jongkok, menunduk, push-in pelan. Suasana nyaris hening, beri jeda sebelum kalimat kedua | **L29 BIMO:** Saya pernah ketahuan juga, Mas. Waktu itu, saya ngeles. |
| 56 | 2.4 | Insert jari manis Bimo dengan bekas garis cincin, fokus pindah ke ransel besarnya di pojok | Makanya sekarang saya numpang di sini. |
| 57 | 2.7 | [IL] Macro HP marun di tangan Arga. Tangan Nisa terulur meminta, segitiga putih kecil muncul menunjuk layar | **L30 BIMO:** Coba bayangin istri minjem HP Mas sekarang. |
| 58 | 2.1 | [IL] Macro. Telapak Arga refleks menutup layar, garis oranye menandai tepi tangannya | Kalau tangan Mas refleks nutup layar, |
| 59 | 2.6 | [IL] Macro. Kotak oranye mengunci celah di antara jari, ada kartu buram yang masih menyala di baliknya | berarti masih ada yang belum diomongin. |

### Babak 6: Twist dan CTA (RUANG TAMU)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 60 | 2.7 | Nisa berdiri di samping sofa marun, memegang HP Arga. Koper masih tertutup di lorong belakangnya | **L31 NISA:** Arga. Malam ini kamu nggak usah tidur dulu. |
| 61 | 1.9 | Reverse. Alis Arga turun, matanya melirik koper | **L32 ARGA:** ...Aku diusir, Nis? |
| 62 | 2.1 | Two-shot. Nisa duduk dan menggeser bantal di sebelahnya. Wajahnya serius, bukan tersenyum | **L33 NISA:** Duduk sini. Aku belum maafin. |
| 63 | 3.4 | HP diletakkan di meja, layar ke atas, di antara dua cangkir teh baru. Kamera mundur, Bimo dan Pak Dedi mengintip dari dapur, Pak Dedi membawa semen penambal | Tapi ceritain semuanya, HP-nya kita beresin bareng. |
| 64 | 5.0 | Kamera masuk ke layar HP di meja. Layar yang tadinya sumber masalah menampilkan `logo-pmo-savior.png`. Tahan 1 detik setelah suara selesai | **L34 NARATOR:** Kalau lo lagi di posisi Arga, ada PMO Savior di bio. |

## 6. Suara

**Dialog.** Pakai sumber pertama yang tersedia:
1. `public/vo/L01.mp3` dst. dari saya
2. ElevenLabs kalau `ELEVENLABS_API_KEY` ada di environment: empat suara pria dan satu suara wanita Indonesia yang jelas berbeda
3. `edge-tts`: Nisa pakai `id-ID-GadisNeural` rate -6%. Empat suara pria pakai `id-ID-ArdiNeural`, dibedakan lewat pitch dan rate: Arga -6Hz +8%, Bimo +12Hz +4%, Pak Dedi -20Hz +6%, Narator 0Hz +8%. Beri tahu saya kalau jatuh ke opsi ini karena suara prianya akan mirip satu sama lain

Arah suara: Arga pede dan cepat, panik di shot 20-25, pelan dan jujur mulai shot 35. Bimo gugup, tegas di shot 22-31, lirih di shot 55-56. Pak Dedi ceria dan defensif. Nisa tenang, pelan, tidak pernah membentak. Narator cepat, datar, seperti bercerita ke teman. Di shot 21-31, Arga, Bimo, dan Pak Dedi bicara dengan bisikan keras karena Nisa ada di ruangan yang sama.

**Timing kata.** Ambil dari hasil alignment (faster-whisper atau word boundary TTS), simpan ke `src/data/timing.json`. Caption dan panjang shot dibaca dari file itu, jangan ditebak.

**SFX dan ambience, tanpa musik latar.**
- Hujan di atap shot 1-33, makin deras di shot 17, mereda mulai 35, tinggal tetesan sejak shot 40
- Shot 6: ambience diredam dan bergaung, ditutup bunyi "whup" saat waktu jalan lagi
- Shot 8: satu "tik" untuk tiap chevron, lalu bunyi "ding" sambungan TV
- Shot 10: klik remote, dengung TV putus seketika
- Shot 26-29: dengung rendah naik, bunyi roda koper samar, "tik" untuk tiap chevron
- Shot 32: bunyi HP di kayu, dengungnya berhenti
- Shot 34: hanya suara napas dan satu tetes air
- Shot 45: tiga nada tetesan berbeda untuk tiap ember, shot 47 bunyi air meluber
- Dapur: tetesan bocor, kuas, sendok beradu dengan gelas
- Shot 55: ambience turun hampir hilang
- Shot 63: bunyi pelan HP di meja, cangkir teh digeser

Mix akhir sekitar -14 LUFS. Dialog selalu paling jelas.

## 7. Aturan teknis

- Semua gerak dihitung dari `useCurrentFrame()`. Acak hanya lewat `random(seed)` dari Remotion. Jangan pakai `Math.random`, `Date.now`, atau animasi CSS, karena hasil render akan berkedip.
- Satu rig tokoh dipakai bersama, dibedakan lewat props (bentuk, rambut, baju, warna). Lengan dan kaki pakai IK dua ruas supaya tangan benar-benar menempel di benda yang dipegang.
- Setiap shot satu komponen di `src/shots/`, urutan dan durasi di `src/data/shots.ts`.
- Bentuk mulut dari amplop volume yang dihitung lebih dulu ke JSON.
- Pantulan lantai: coba reflektor. Kalau tidak stabil saat render, pakai salinan scene yang dicerminkan dengan blur.
- Render dengan `--gl=angle`, atau `--gl=swangle` kalau tidak ada GPU. Render per babak lalu gabungkan, supaya revisi satu shot tidak mengulang semuanya.

## 8. Cek sebelum diserahkan

- Ambil satu frame dari tengah setiap shot, susun jadi contact sheet, dan lihat satu per satu.
- Tidak ada tangan, kepala, atau benda yang saling tembus. Tidak ada caption yang menutupi wajah atau keluar frame.
- Tempat di setiap shot cocok dengan kalimat yang sedang diucapkan.
- Caption pas dengan suara, warnanya sesuai pembicara, ejaannya sama dengan naskah.
- Kontinuitas HP: di tangan Arga sampai shot 31, di nakas KAMAR sejak shot 32, dibawa Nisa di shot 60, di meja RUANG TAMU sejak shot 63. Shot 57-59 hanya ilustrasi.
- Kontinuitas koper: belum terlihat sebelum shot 26, lalu tetap ada dan tetap tertutup sampai akhir.
- TV mati terus sejak shot 10, kecuali di ilustrasi shot 50.
- Tidak ada konten dewasa di layar HP atau TV, dan tidak ada tokoh yang meniru tokoh referensi.

Serahkan `out/pmo-istri-diem.mp4` dan contact sheet-nya. Setelah saya setujui, simpan aturan bagian 1, 6, 7, dan pola bagian 4 sebagai skill style baru (atau perbarui skill dari video sebelumnya kalau sudah ada), supaya video berikutnya cukup ganti topik dan naskah.
