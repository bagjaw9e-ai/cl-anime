# QA final — videoklip_suami_pengecut.mp4

## Format
- video: h264 1080x1920 @ 30/1, 3459 frame
- audio: 1 stream (aac 44100 Hz 2 ch)
- durasi file 115.300 dtk · durasi lagu (ffprobe song.m4a) 115.287 dtk · selisih 13 ms
- video 115.300 dtk = round(lagu × 30) = 3459 frame: OK

## Audio (lagu 100%, tanpa BGM/SFX, limiter master −1 dBFS)
- korelasi dengan lagu asli: 0.9982 (offset 44 sampel)
- sisa selisih vs lagu asli: -24.4 dB (hanya efek limiter puncak + encode AAC; SFX/BGM tambahan akan menaikkan angka ini)
- loudness: asli -10.5 LUFS → final -10.6 LUFS · true peak: asli 0.2 dBFS → final -1.1 dBFS (OK ≤ −1)

## Caption (crop zona caption, preview/qa_captions.jpg)
- 1.70 dtk: "ribuan suami"
- 42.60 dtk: "porn-induced erectile dysfunction"
- 58.15 dtk: "karena Coolidge effect"
- 90.60 dtk: "prefrontal korteks"
- 97.60 dtk: "Hormon oksitosinnya"
- 100.00 dtk: "sosok yang dingin,"
- 113.20 dtk: "Jangan biarkan cinta"

## Presenter selalu hidup (rata-rata beda piksel area presenter, frame t vs t+0,2 dtk; 0 = diam total)
- 3.0s Δ=6.62 · 6.0s Δ=8.39 · 11.0s Δ=2.48 · 17.0s Δ=5.74 · 21.0s Δ=9.70 · 40.2s Δ=28.44 · 47.0s Δ=9.20 · 53.0s Δ=9.59 · 59.5s Δ=24.24 · 87.8s Δ=7.51 · 92.5s Δ=5.32 · 95.0s Δ=7.27 · 100.3s Δ=30.81
- encode final: x264 preset slow crf 18 dari render Remotion crf 17 (62,7 MB, SSIM 0,994 vs render asli) supaya < 100 MB GitHub
