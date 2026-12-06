#!/bin/bash
# render final 1080x1920 video promo Stop PMO (470 frame = 1 potongan, muted, log progres) + public/mix_final.wav -> out/video_promo_stop_pmo.mp4
cd "$(dirname "$0")/.."
mkdir -p out/parts
if [ ! -s out/parts/final_p0.mp4 ]; then
  echo "start p0 $(date +%T)" >> out/parts/final_status.log
  npx remotion render src/index.ts Main out/parts/tmp_p0.mp4 --frames=0-469 --muted --codec=h264 --crf=17 --concurrency=4 --props='{"audio":"none"}' > out/parts/render_p0.log 2>&1 \
    && mv out/parts/tmp_p0.mp4 out/parts/final_p0.mp4 && echo "done p0 $(date +%T)" >> out/parts/final_status.log || { echo "FAIL p0" >> out/parts/final_status.log; exit 1; }
fi
ffmpeg -v error -y -i out/parts/final_p0.mp4 -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/video_promo_stop_pmo.mp4 \
  && echo FINAL_OK >> out/parts/final_status.log
