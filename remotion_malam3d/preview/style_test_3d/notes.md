# Langkah 4: tes gaya 3D (kamar tidur malam)

File:
- `still_A_wide_cutaway.jpg`: wide cutaway (dinding belakang + kiri, tanpa atap), tone malam ungu-biru.
- `still_B_medium_pushin.jpg`: push-in ke subjek, tone zoom-in (magenta-lavender, kontras naik), key point "MALAM HARI".
- `still_C_topdown.jpg`: top-down, tone campuran.
- `test_3detik.mp4`: 90 frame, dolly A→B (f8-40, tone ganti saat zoom-in), glitch CA + key point POP (f59), push B→C (f58-80).
  Subtitle dan key point diambil dari VO asli (frame 0-89). Medal FASE 1 dipaksa tampil sebagai demo, karena di video final medal tidak muncul di HOOK.
- `compare_ref.jpg`: perbandingan dengan frame referensi. Area watermark dipotong.

Isi scene: kamar `Bedroom` (`src/three/environments/Bedroom.tsx`), cahaya `RoomLights` + `SubjectLight` (fill + rim yang ikut kamera), dan `PostFx`:
- SMAA, lalu DOF tipis yang fokus ke subjek.
- Bloom, BrightnessContrast, HueSaturation, dan tint.
- CA singkat.
- TANPA vignette.

Lantai memakai MeshReflectorMaterial. Kamera di-offset `sy=115`, jadi target tampil di y≈845 (pusat zona fokus y 440-1250).

Perbandingan dengan referensi:
- Palet: lavender/ungu dengan aksen hangat (lampu tidur, karpet merah-emas) dan krem/peach. Malam digeser ke ungu-biru, mengikuti brief. Referensi lebih terang dan pastel; kamar malam ini sengaja lebih gelap tapi tetap pastel, tidak hitam.
- Outline: karakter tebal, ruangan tipis. Ini sesuai brief. Outline ruangan di referensi lebih tebal.
- Cahaya: key light bulan dengan bayangan lembut (shadow map 1024), hemisphere lavender, lampu praktikal hangat, sorot cahaya bulan palsu dari jendela.
- Lantai: pantulan kasur dan lampu terlihat di parket, setara dengan lantai keramik mengkilap di referensi.
- Tanpa vignette: fokus didapat dari cahaya subjek dan DOF.

Kecepatan render (SwiftShader `--gl=swangle`, CPU 4 core, concurrency 4, 1080x1920):
- 90 frame selesai dalam 147,9 dtk, atau ±1,64 dtk/frame (±6,6 dtk per frame per tab).
- Satu still ±5-7 dtk, ditambah bundle.
- Estimasi video penuh 3303 frame: ±90 menit. Untuk final, render dipecah 4 potongan.
