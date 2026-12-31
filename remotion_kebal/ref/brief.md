# Tugas: video animasi 3D vertikal "Udah Kebal Gue" (edukasi PMO)

Buat video 1080x1920, 30 fps, sekitar 2 menit 20 detik, dengan Remotion + `@remotion/three` (React Three Fiber). Gaya visual, ritme potongan, caption, dan pola skripnya mengikuti `referensi.mp4`. Cerita, tokoh, dan tempatnya baru.

PMO di sini berarti kebiasaan konsumsi konten dewasa yang susah dihentikan. Ini konten edukasi, jadi tidak ada visual atau ucapan seksual sama sekali.

## 0. File dan urutan kerja

File yang saya taruh di folder proyek:

- `referensi.mp4` : acuan gaya
- `logo-pmo-savior.png` : logo untuk watermark dan CTA
- `public/vo/L01.mp3` sampai `L35.mp3` : suara per baris (kalau ada)

Kerjakan berurutan:

1. Kamu tidak bisa menonton video, jadi ambil frame-nya dulu lalu lihat gambarnya:
   `ffmpeg -i referensi.mp4 -vf "fps=1,scale=270:-1,tile=8x3" ref/sheet_%02d.png`
   Ambil juga frame penuh di detik 0.6, 3, 8.6, 12, 18.5, 35.5, 57.5, 64, 77, 82, 88.5, 100.5, 106, 119, 131.
2. Siapkan suara dan timing kata (bagian 6).
3. Bangun tiga tokoh dan semua tempat.
4. Render 6 still: shot 5, 8, 17, 27, 40, 59. Bandingkan berdampingan dengan frame referensi, perbaiki sendiri yang masih jauh, lalu **tunjukkan ke saya dan tunggu persetujuan**.
5. Setelah saya setuju, animasikan semua shot, render penuh, lalu cek hasilnya (bagian 8).

## 1. Gaya visual (hasil bedah referensi)

**Render**
- 3D bergaya boneka vinil: bentuk sederhana dan membulat, bahan matte halus, bayangan lembut. Bukan flat 2D, bukan low-poly kasar, bukan realistis.
- Garis tepi hitam tipis (3-4 px) hanya pada tokoh dan pakaiannya, pakai teknik inverted hull. Properti dan bangunan tanpa garis tepi.
- Kabut kedalaman tebal: benda jauh memudar ke abu-abu kebiruan. Vignette tipis di tepi frame.
- Lantai basah yang memantulkan tokoh dan lampu secara buram. Ini ciri paling kuat dari referensi, wajib ada di lorong, teras, dan warmindo.
- Tekstur kecil yang terlihat saat close-up: garis rajut di baju, serat rambut, butiran aspal, tetes air di kaca.

**Warna**
- Dasar: abu kebiruan `#B3BDBE`, navy `#4F5A73`, aspal basah `#6F7286`
- Kepala tokoh krem `#F2E8D9`, pipi merah muda pucat
- Warna utama cerita: merah marun `#B32B3F` untuk sprei dan kasur Bang Jodi (perannya seperti mobil merah di referensi, selalu jadi benda paling mencolok)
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
- Sekitar 60 shot, rata-rata 2,3 detik. Semua pindah shot pakai hard cut tepat di awal frasa, tanpa fade atau wipe.
- Setiap shot punya gerak kecil: dolly masuk pelan, geser, atau goyang tangan halus. Tidak ada shot yang beku.
- Lensa bervariasi: low wide, POV tangan, frontal simetris, close-up samping, macro, top-down.
- Shot frontal kamar memakai trik referensi detik 8: dinding depan dihilangkan seperti rumah boneka, sehingga ketiga tokoh terlihat sekaligus.

**Caption**
- Montserrat ExtraBold (800), 96 px, putih, garis luar navy gelap `#141A26` sekitar 14 px (`paint-order: stroke`).
- Satu baris, 1-3 kata per tampilan. Kecilkan otomatis kalau lebih lebar dari 900 px.
- Kata yang sedang diucapkan berubah warna sesuai pembicara: Jodi `#8BC4FD`, Raka `#FEB049`, Ucup `#7CEEBD`, Narator `#FCD11F`.
- Muncul dan hilang langsung, tanpa animasi pop. Posisi tengah, y sekitar 1390. Turunkan ke y sekitar 1660 di shot penampang dan ilustrasi supaya objeknya tidak tertutup.

**Elemen tetap**
- Watermark logo PMO Savior: kotak membulat 58 px di x 96, y 48, opasitas 50%.
- Label "ILUSTRASI" di kanan atas (sekitar x 780-1025, y 172-230), putih di atas kotak gelap transparan, hanya di shot yang bertanda [IL].

## 2. Tokoh (desain baru, semua dewasa)

| Tokoh | Peran | Ciri |
|---|---|---|
| **Bang Jodi**, 38 | Penjaga kos, paling senior, pede berlebihan | Badan paling besar, rambut dicepol kecil, jenggot tipis, kaus biru bergaris `#5598E2`, celana training krem, serenceng kunci di pinggang, sandal jepit |
| **Raka**, 23 | Anak kos baru, hari pertama, cemas tapi paham | Rambut belah tengah, kemeja krem, jeans biru muda `#7B9ACF`, tali merah berisi kunci kamar di leher |
| **Ucup**, 27 | Tetangga kamar yang jago gadget | Kupluk hijau, kumis tipis, hoodie navy, celana cokelat, kabel LAN hijau menggantung di leher |

Narator hanya suara. Jangan pakai wajah, rambut, baju, pelat nomor, tulisan "PANTESAN", atau logo "P" dari referensi.

## 3. Tempat (berpindah mengikuti narasi)

| Kode | Tempat | Dipakai saat |
|---|---|---|
| **KAMAR** | Kamar kos Bang Jodi, malam, hujan di jendela. Kasur merah marun, meja kecil, lampu hangat redup, kalender dengan 30 tanda silang, jam digital 23:47, toples krupuk, colokan dengan kabel charger di samping bantal | Pede, diperingatkan, krisis |
| **LORONG** | Lorong kos panjang, ubin basah memantul, deretan pintu, rak kecil dengan colokan | Pemicu ngumpul, penutup |
| **DUNIA LAYAR** | Masuk ke dalam HP: feed berubah jadi jalan panjang berkabut dari kartu-kartu buram | Bahaya yang baru kelihatan |
| **TERAS** | Teras kos dan gerbang, hujan mereda | Setelah keluar kamar |
| **WARMINDO** | Warung mi depan kos, papan kuning dan merah, bangku kayu, gerobak, lantai basah memantulkan lampu, di sebelahnya lapangan rumput dengan jalan setapak | Hening, penjelasan, buka-bukaan |
| **PENAMPANG** | Potongan samping tanah: rumput tipis di atas, alur jalan setapak yang dalam di bawahnya berpendar oranye, telapak bersandal jepit di atasnya | Pengganti penampang ban di atas air, muncul berulang |

Isi layar HP selalu kartu buram, warna abstrak, dan ikon generik. Link berbahaya cukup digambar sebagai kartu biru menyala dengan ikon rantai.

## 4. Pola skrip referensi dan padanannya

| Fungsi | Referensi (ban mobil) | Video ini (PMO) |
|---|---|---|
| Tanda bahaya dikira kabar baik | Setir enteng, bangga habis servis | 30 hari enteng, merasa kebal |
| Orang baru melihat yang janggal | Setir belok, mobil lurus | Mulut bilang kebal, jempol scroll |
| Waktu berhenti, tokoh dikenalkan | Orbit mobil saat hujan membeku | Orbit kamar saat krupuk melayang |
| Lega palsu | Setir berat lagi | HP ditaruh, "gampang, kan?" |
| Alasan sehari-hari menolak saran | Rapat jam sembilan | Alarm ada di HP |
| Niat dan gerak tidak nyambung | Setir ke kiri, mobil lurus | Mau pasang alarm, malah scroll |
| Naluri yang salah | "Rem!" "Jangan direm!" | "Lawan!" "Jangan dilawan!" |
| Bahaya tersembunyi | Truk di lajur kiri | Link di ujung layar |
| Taruhan pribadi | "Pecat saya nanti!" | "Usir saya nanti!" |
| Detik penentu | Satu detik, dua detik | Lima menit, sepuluh menit |
| Analogi sederhana lalu nama istilah | Selokan, aquaplaning | Jalan setapak, craving |
| Angka yang dibuat kelihatan | 3 ember 10 liter | 3 jam pasir 10 menit |
| Komedi saling menyalahkan | "Kata Bapak, setirnya dulu aja!" | "Kata Abang, laptopnya dulu aja!" |
| Pengakuan yang bikin hening | Pernah muter di tol | Pernah jebol di hari ke-90 |
| Cek praktis yang bisa langsung dicoba | Segitiga dan tonjolan ban | Kabel charger dan bantal |
| Twist hangat | "Saya dipecat?" lalu dikasih kunci | "Saya diusir?" lalu dititipi HP |

## 5. Naskah dan shot list

Durasi adalah patokan. Timing akhir mengikuti suara: panjang shot = panjang frasa + jeda. Teks dialog jangan diubah.

### Babak 1: Pede (KAMAR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 1 | 2.8 | Low wide dari kaki kasur, kamera merapat. Jodi rebahan di kasur merah, HP di tangan, kaki goyang, hujan di jendela | **L01 JODI:** Enteng banget! Tiga puluh hari bersih dari PMO! |
| 2 | 1.4 | POV Jodi: dua tangan memegang HP, kalender bertanda silang di tembok belakang. Satu jari mengetuk kalender | Udah kebal gue! |
| 3 | 1.9 | Dari luar jendela, tetes air di kaca. Raka duduk di lantai dekat colokan, menoleh cemas | **L02 RAKA:** Bang, mulutnya bilang kebal, |
| 4 | 1.6 | Close samping layar HP. Jempol scroll makin cepat, kartu buram melesat | tapi jempolnya scroll terus! |
| 5 | 2.7 | Frontal simetris, dinding depan dihilangkan. Ucup di kusen pintu, tangan di dada, bangga | **L03 UCUP:** Blocker-nya saya yang pasang, Mas! Aman, kan? |
| 6 | 8.5 | **Bullet time, satu take.** Hujan, uap kopi, dan krupuk yang tumpah membeku di udara. Kamera mengorbit 180 derajat: Raka, lalu Jodi, lalu Ucup. Tokoh hanya berkedip | **L04 NARATOR:** Ini Raka, hari pertama ngekos, numpang ngecas di kamar Bang Jodi, penjaga kosnya. Yang di pintu itu Ucup, yang kemarin masang blocker di laptopnya. |

### Babak 2: Diperingatkan (KAMAR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 7 | 1.4 | Medium Raka. Waktu jalan lagi, krupuk jatuh ke lantai | **L05 RAKA:** Itu bukan kebal, Bang! |
| 8 | 2.2 | PENAMPANG. Sandal Jodi berdiri santai di rumput tipis, alur oranye dalam di bawahnya | Abang cuma belum ketemu pemicunya! |
| 9 | 2.0 | Close Jodi duduk tegak, alis turun | **L06 JODI:** Tiga puluh hari, masa belum kebal?! |
| 10 | 1.9 | POV tangan menekan tombol power, layar gelap, wajah Jodi terpantul | **L07 NARATOR:** Sedetik kemudian, layarnya dimatiin. |
| 11 | 1.4 | Top-down kasur. HP diletakkan di samping bantal, kabel charger terlihat jelas (petunjuk untuk shot 53) | HP-nya ditaruh lagi. |
| 12 | 1.8 | Medium Jodi nyengir, tangan mengibas | **L08 JODI:** Tuh! Gampang, kan? |
| 13 | 1.7 | Medium Raka, dua telapak terbuka | **L09 RAKA:** Taruh di luar kamar, Bang. |
| 14 | 1.4 | Insert jam digital 23:47, di belakangnya mata Jodi setengah tutup | Abang udah capek. |
| 15 | 1.4 | Insert layar alarm 05:00, jari Jodi mengetuk | **L10 JODI:** Alarm gue di HP! |
| 16 | 2.1 | Two-shot. Jodi menunjuk Raka, Raka menelan ludah, serenceng kunci bergoyang | Kalau kesiangan, lo yang buka gerbang? |

### Babak 3: Krisis (LORONG, KAMAR, DUNIA LAYAR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 17 | 4.2 | LORONG, kamera rendah menghadap kamar di ujung (komposisi referensi detik 35). Cahaya biru HP merembes dari bawah pintu dan menggenang di lantai seperti air, melebar ke kamera | **L11 NARATOR:** Jam dua belas kurang, badannya capek. Pemicunya ngumpul di situ. |
| 18 | 2.2 | POV: tangan mengambil HP, ibu jari menuju ikon alarm | Bang Jodi buka HP, mau pasang alarm. |
| 19 | 1.6 | Close samping: jempol melewati ikon alarm dan langsung scroll | Jempolnya malah scroll. |
| 20 | 1.8 | Close Jodi, mata membulat, cahaya biru di wajah | **L12 JODI:** Lho... kok nggak mau berhenti! |
| 21 | 1.3 | Frontal bertiga. Ucup mengepal | **L13 UCUP:** Lawan, Bang! |
| 22 | 1.4 | Raka berdiri, telapak ke depan, kamera sedikit goyang | **L14 RAKA:** Jangan dilawan! |
| 23 | 1.7 | Low wide. Raka menunjuk pintu yang terbuka | Taruh HP-nya, keluar kamar! |
| 24 | 0.9 | Close tangan Jodi mencengkeram HP | **L15 JODI:** Yang jaga kos |
| 25 | 1.4 | Two-shot. Jodi melotot, Raka mundur setengah langkah | di sini siapa, sih?! |
| 26 | 2.7 | DUNIA LAYAR. Kamera masuk ke layar, feed jadi jalan berkabut. Kartu link biru muncul samar di ujung | **L16 NARATOR:** Di ujung layar, baru kelihatan ada satu link. |
| 27 | 1.8 | Dari atas jempol raksasa (komposisi referensi detik 55). Chevron oranye menyala satu per satu menuju link | Jempolnya masih ngarah ke sana. |
| 28 | 3.0 | Lanjut, kamera maju, link membesar cepat, chevron makin rapat | Begitu dia lengah sedikit, bisa langsung nyelonong ke situ. |
| 29 | 1.5 | Two-shot KAMAR. Raka dengan dua tangan di udara | **L17 RAKA:** Usir saya nanti, Bang! |
| 30 | 1.0 | POV Jodi menatap pintu terbuka, gerimis di luar | Taruh dulu! |
| 31 | 1.5 | POV tangan: HP ditelungkupkan di meja, cahaya biru padam | **L18 NARATOR:** HP-nya ditaruh. |
| 32 | 1.6 | Close telapak kaki turun dari kasur ke sandal (komposisi referensi detik 64) | Kakinya turun dari kasur. |
| 33 | 3.6 | PENAMPANG. Sandal yang miring ke alur oranye pelan-pelan tegak lagi, cahaya alur meredup. Beri jeda antar kalimat | Lima menit. Sepuluh menit. |
| 34 | 1.5 | TERAS dari luar pagar. Gerimis menipis, bertiga berdiri | **L19 RAKA:** Udah reda, Bang? |
| 35 | 1.8 | Close Jodi, diam sebentar, embusan napas panjang terlihat | **L20 JODI:** ...Reda. |
| 36 | 1.5 | Frontal bertiga, bahu turun bersamaan | **L21 RAKA:** Alhamdulillah. |
| 37 | 1.5 | Wide dari belakang. Bertiga jalan keluar gerbang ke arah lampu warmindo, hujan berhenti | (tanpa dialog) |

### Babak 4: Penjelasan (WARMINDO)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 38 | 2.6 | Wide warmindo, pantulan lampu kuning di lantai. Tiga mi mengepul, tidak ada yang makan | **L22 NARATOR:** Di warmindo depan kos, nggak ada yang ngomong. |
| 39 | 2.3 | Kamera mengikuti Raka berjalan lalu jongkok di tepi rumput | Sampai Raka jongkok di pinggir lapangan. |
| 40 | 3.3 | Medium Raka jongkok menyibak rumput, Jodi membungkuk di belakangnya | **L23 RAKA:** Ini, Bang. Rumputnya udah tumbuh, tapi jalurnya masih ada. |
| 41 | 2.5 | Tracking rendah menyusuri jalan setapak (komposisi selokan di referensi detik 82) | **L24 NARATOR:** Kebiasaan di otak itu kayak jalan setapak. |
| 42 | 3.0 | [IL] Top-down. Jejak sandal lewat berulang, rumput menipis, jalur makin dalam | Makin sering dilewatin, makin gampang dilewatin lagi. |
| 43 | 2.3 | [IL] Top-down yang sama. Rumput tumbuh lagi, lalu bantal, bulan, dan HP jatuh satu per satu dan jalurnya menyala | Pas lagi capek, terus ketemu pemicunya, |
| 44 | 3.4 | [IL] PENAMPANG. Sandal melangkah sendiri masuk ke alur | kaki kita bisa balik ke situ sendiri. Namanya craving. |
| 45 | 4.4 | [IL] Meja warmindo. Tiga jam pasir merah, biru, kuning berlabel "10 MNT", pasirnya habis berurutan | Biasanya habis sendiri, nggak sampai tiga puluh menit, asal nggak diturutin. |
| 46 | 2.0 | Medium Raka menatap Jodi | **L25 RAKA:** Makanya dilawan di kasur juga percuma. |
| 47 | 1.9 | [IL] Jodi transparan di kasur, tangannya menggenggam HP yang menyala terang | Pemicunya masih Abang pegang. |
| 48 | 4.2 | [IL] Jodi transparan menekan balon pikiran bergambar HP ke bawah. Balon mental balik lebih besar, dua kali. Chevron oranye berbalik arah ke dia | **L26 NARATOR:** Malah bisa makin parah. Makin dipaksa nggak mikirin, pikirannya makin sering balik. |

### Babak 5: Buka-bukaan (WARMINDO, KAMAR)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 49 | 2.9 | Jodi berkacak pinggang menghadap Ucup, Ucup terlihat dari belakang | **L27 JODI:** Cup! Lo yang masang blocker, HP-nya nggak lo pasangin?! |
| 50 | 3.3 | Arah sebaliknya. Ucup mengangkat dua tangan | **L28 UCUP:** Udah saya bilangin, Bang! Kata Abang, laptopnya dulu aja! |
| 51 | 1.8 | Jodi menoleh ke Raka, nadanya turun | **L29 JODI:** Lo tahu dari mana, Ka? |
| 52 | 5.0 | Close Raka jongkok, menunduk, push-in pelan. Suasana nyaris hening, beri jeda sebelum kalimat kedua | **L30 RAKA:** Saya pernah jebol di hari kesembilan puluh, Bang. Waktu itu, saya lawan sendirian. |
| 53 | 2.3 | KAMAR, macro colokan di samping kasur. Jari Raka menunjuk, segitiga putih kecil muncul | **L31 RAKA:** Lihat kabel charger di samping kasur, Bang. |
| 54 | 1.6 | Macro mengikuti kabel. Garis oranye tergambar lurus dari colokan ke bantal | Lurusin ke bantal. |
| 55 | 4.2 | Macro bantal: ujung kabel masuk kotak oranye. Lalu kabel dicabut dan HP dicolok di rak LORONG | Kalau ujungnya nyampe, pindahin. HP-nya tidur di luar kamar. |

### Babak 6: Twist dan CTA (LORONG)

| # | Detik | Kamera dan aksi | Dialog |
|---|---|---|---|
| 56 | 3.1 | Two-shot. Jodi serius, menunjuk pintu kamar Raka | **L32 JODI:** Raka. Besok lo nggak usah tidur di kamar itu lagi. |
| 57 | 2.2 | Reverse. Alis Raka turun, memegang kunci di lehernya | **L33 RAKA:** ...Saya diusir, Bang? |
| 58 | 1.7 | Two-shot. Jodi tersenyum, mata melengkung | **L34 JODI:** Pindah ke sebelah kamar gue. |
| 59 | 3.4 | Jodi mengambil HP dari rak dan menaruhnya di telapak Raka. Kamera mundur, Ucup masuk frame dan ketawa | Tiap malem, HP gue lo yang pegang. |
| 60 | 3.8 | Kamera masuk ke layar HP di tangan Raka. Layar yang tadinya sumber masalah menampilkan `logo-pmo-savior.png`. Tahan 1 detik setelah suara selesai | **L35 NARATOR:** Kalau lo lagi di posisi Bang Jodi, ada PMO Savior di bio. |

## 6. Suara

**Dialog.** Pakai sumber pertama yang tersedia:
1. `public/vo/L01.mp3` dst. dari saya
2. ElevenLabs kalau `ELEVENLABS_API_KEY` ada di environment: empat suara pria Indonesia yang jelas berbeda
3. `edge-tts` suara `id-ID-ArdiNeural`, dibedakan lewat pitch dan rate: Jodi -14Hz +8%, Raka +8Hz +4%, Ucup +22Hz +12%, Narator 0Hz +8%. Beri tahu saya kalau jatuh ke opsi ini karena suaranya akan mirip satu sama lain

Arah suara: Jodi lantang lalu melunak setelah shot 35. Raka gugup, tegas di shot 22-30, pelan di shot 52. Ucup ceria dan defensif. Narator cepat, datar, seperti bercerita ke teman.

**Timing kata.** Ambil dari hasil alignment (faster-whisper atau word boundary TTS), simpan ke `src/data/timing.json`. Caption dan panjang shot dibaca dari file itu, jangan ditebak.

**SFX dan ambience, tanpa musik latar.**
- Hujan di atap sepanjang shot 1-33, menipis di 34-36, berhenti di 37
- Shot 6: ambience diredam dan bergaung, ditutup bunyi "whup" saat waktu jalan lagi
- Scroll: gesekan kulit di kaca, makin cepat di shot 4, 19, 20
- Shot 26-28: dengung rendah naik, satu "tik" untuk tiap chevron
- Shot 31: bunyi HP di kayu, lalu dengungnya putus seketika
- Shot 33: detak jam saja
- Warmindo: jangkrik, kompor, sendok beradu dengan gelas
- Shot 52: ambience turun hampir hilang
- Shot 59: bunyi pelan HP di telapak tangan, tawa kecil Ucup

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
- Kontinuitas: HP ada di meja KAMAR selama shot 31-52, lalu pindah ke rak LORONG di shot 55.
- Tidak ada konten dewasa di layar HP, dan tidak ada tokoh yang meniru tokoh referensi.

Serahkan `out/pmo-udah-kebal.mp4` dan contact sheet-nya. Setelah saya setujui, simpan aturan bagian 1, 6, 7, dan pola bagian 4 sebagai skill style baru, supaya video berikutnya cukup ganti topik dan naskah.
