#!/bin/bash
# render final 1080x1920 per potongan (<=1000 frame, muted) -> gabung lossless + public/mix_final.wav -> out/video_sebelum_tidur.mp4
# potongan yang sudah ada dilewati (aman diulang bila proses terputus)
cd "$(dirname "$0")/.."
RANGES=("0-999" "1000-1999" "2000-2999" "3000-3999")
for i in 0 1 2 3; do
  [ -s out/parts/final_p$i.mp4 ] && { echo "skip p$i" >> out/parts/final_status.log; continue; }
  echo "start p$i $(date +%T)" >> out/parts/final_status.log
  npx remotion render src/index.ts Main out/parts/tmp_p$i.mp4 --frames=${RANGES[$i]} --muted --codec=h264 --crf=17 --concurrency=4 --props='{"audio":"none"}' > out/parts/render_p$i.log 2>&1 \
    && mv out/parts/tmp_p$i.mp4 out/parts/final_p$i.mp4 && echo "done p$i $(date +%T)" >> out/parts/final_status.log || { echo "FAIL p$i" >> out/parts/final_status.log; exit 1; }
done
printf "file 'final_p0.mp4'\nfile 'final_p1.mp4'\nfile 'final_p2.mp4'\nfile 'final_p3.mp4'\n" > out/parts/final_list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/final_list.txt -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/video_sebelum_tidur.mp4 \
  && echo FINAL_OK >> out/parts/final_status.log
