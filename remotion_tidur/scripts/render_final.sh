#!/bin/bash
# render final 1080x1920 per potongan (≤1300 frame, muted) -> gabung lossless + public/mix_final.wav -> out/video_suami_pengecut.mp4
cd "$(dirname "$0")/.."
RANGES=("0-1019" "1020-2040")
for i in 0 1; do
  [ -s out/parts/final_p$i.mp4 ] && { echo "skip p$i" >> out/parts/final_status.log; continue; }
  scripts/render_part.sh $i ${RANGES[$i]}
done
printf "file 'final_p0.mp4'\nfile 'final_p1.mp4'\n" > out/parts/final_list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/final_list.txt -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/video_suami_pengecut.mp4 \
  && echo FINAL_OK >> out/parts/final_status.log
