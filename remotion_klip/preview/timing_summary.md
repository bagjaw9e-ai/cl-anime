# Ringkasan timing — Bait.m4a (115,287 dtk = 3459 frame @30 fps)

## Pipeline
1. **Demucs htdemucs** (4 stem) — `scripts/demucs_onnx.py`: bobot `htdemucs.onnx` dari paket npm `demucs@1.0.0` (server bobot Meta & HuggingFace
   diblokir proxy), inferensi onnxruntime Python + STFT/iSTFT port sendiri. Residu rekonstruksi mix−(vokal+instrumen) = −45 dB.
   Hasil: `public/vocals.m4a` (lip-sync presenter) + stem instrumental (beat tracking, di scratch).
2. **Forced alignment** — `scripts/align_lyrics.py`: Whisper small (faster-whisper/CTranslate2) `model.align()` = DTW cross-attention untuk
   TOKEN LIRIK PATOKAN (bukan transkripsi bebas), per jendela ≤30 dtk; pass 2 dengan konteks 2 kata sebelum/sesudah supaya kata di batas
   jendela tidak "menempel". Cek silang ke transkripsi kasar (`data/asr_rough_words.json`): 107 anchor cocok, median selisih 0,00 dtk,
   rata-rata |selisih| 0,056 dtk. Koreksi manual (onset energi vokal 40 ms): "Lebih" → 88,95, "Hormon" → 96,86.
3. **Beat** — `scripts/beats.py`: lihat bawah. 4. **Section/scene** — `scripts/build_sections.py`.

## Tempo
- **75,00 BPM** (beat 0,800 dtk, bar 3,2 dtk), offset beat 0,23 dtk, 144 beat, 36 downbeat, 209 kick.
- librosa.beat_track sempat mengunci ±100 BPM dan goyah (std 51 ms) karena hi-hat 1/16 rapat; autokorelasi onset terkuat 0,8 dtk dan
  baris reff berjarak tepat 1 bar (3,2 dtk). Downbeat (0,23 + 3,2k) cocok dengan semua awal section: reff1 "Pikiran" 25,75 ↔ 25,83;
  bait2 38,59 ↔ 38,63; reff2 64,13 ↔ 64,23; reff3 102,59 ↔ 102,63; musik masuk lagi setelah break di 102,63.

## Section (di downbeat)
| section | mulai | akhir | catatan |
|---|---|---|---|
| bait1 | 0,00 | 25,83 | vokal langsung masuk di 0,00 → **tidak ada intro** (adegan 0 dilebur ke kartu 1) |
| reff1 | 25,83 | 38,63 | 4 baris × 1 bar |
| bait2 | 38,63 | 64,23 | |
| reff2 | 64,23 | 77,03 | vokal selesai 77,11 |
| **interlude** | 77,03 | 88,23 | **instrumental 11,2 dtk tanpa vokal — tidak ada di storyboard** |
| bridge | 88,23 | 102,63 | pickup "Lebih" 88,95 |
| reff3 | 102,63 | 115,29 | baris terakhir 112,19–115,15, lagu habis 115,29 |

## Pergantian kartu/adegan (start di-snap ke beat / 1/8 beat ≤ kata pertama)
```
  1 bait1    0.00  HP grid blur 18+ + counter        |  14 bait2   38.63 [db] HASIL KONSULTASI DOKTER
  2 bait1    2.23  KARTU SUAMI cap PENGECUT (1/8)    |  15 bait2   41.83 [db] diagnosis di-stabilo (zoom, 1,2 dtk)
  3 bait1    4.23  pintu kamar mandi (beat)          |  16 bait2   43.03      siluet + saraf putus
  4 bait1    7.03  chat WA istri                     |  17 bait2   45.03 [db] scan otak visual korteks/striatum
  5 bait1    9.43  tumpukan chat Sen-Min             |  18 bait2   48.63      grafik reaksi 18+
  6 bait1   13.03 [db] riwayat browser               |  19 bait2   51.43 [db] foto nikah + meter DOPAMIN (4,8 dtk)
  7 bait1   15.83  polaroid istri nangis 05.00       |  20 bait2   56.23      grafik gergaji COOLIDGE EFFECT
  8 bait1   19.43 [db] kloset                        |  21 bait2   58.23      split RANJANG
  9 bait1   22.63 [db] layar HP mati                 |  22 bait2   61.03 [db] split LAYAR
 10 reff1   25.83 [db] papan gabus                   | R2 reff2   64.23/67.43/70.63/73.83 [db] (variasi naik level)
 11 reff1   29.03 [db] foto nikah robek              |  0 interl. 77.03 [db] (usulan di bawah)
 12 reff1   31.83      kamar gelap gebrak meja       |  23 bridge  88.23      scan SEBELUM/SESUDAH
 13 reff1   35.43 [db] kertas hati tinta merah       |  24 bridge  91.83      Kartu Keluarga memudar
                                                     |  25 bridge  96.63      lab OKSITOSIN: RENDAH
                                                     |  26 bridge  98.63      3 stempel (DINGIN 99,86 / NGAMUK 100,62 / MISKIN GAIRAH 101,14)
                                                     | R3 reff3  102.63/105.43/109.03/112.23 → pull-out & titik merah
```
[db] = tepat di downbeat; lainnya di beat atau 1/8 beat. Kata "Coolidge effect" = 57,72–58,51 dtk (satu chunk caption berkotak teal).
