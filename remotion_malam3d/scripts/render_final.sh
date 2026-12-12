#!/bin/bash
# render final 1080x1920 video "onani malam 3D": 3303 frame (= BGM) dalam 4 potongan (muted, log progres per potongan,
# bisa dilanjutkan), lalu digabung + public/mix_final.wav (VO + BGM 1% + SFX) -> out/video_onani_malam.mp4
cd "$(dirname "$0")/.."
mkdir -p out/parts
RANGES=("0-825" "826-1651" "1652-2477" "2478-3302")
for i in 0 1 2 3; do
  if [ ! -s out/parts/final_p$i.mp4 ]; then
    echo "start p$i ${RANGES[$i]} $(date +%T)" >> out/parts/final_status.log
    npx remotion render src/index.ts Main out/parts/tmp_p$i.mp4 --frames=${RANGES[$i]} --muted --codec=h264 --crf=17 --gl=swangle --concurrency=3 --log=error > out/parts/render_p$i.log 2>&1 \
      && mv out/parts/tmp_p$i.mp4 out/parts/final_p$i.mp4 && echo "done p$i $(date +%T)" >> out/parts/final_status.log \
      || { echo "FAIL p$i $(date +%T)" >> out/parts/final_status.log; exit 1; }
  fi
done
printf "file 'final_p0.mp4'\nfile 'final_p1.mp4'\nfile 'final_p2.mp4'\nfile 'final_p3.mp4'\n" > out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/list.txt -c copy out/parts/video_only.mp4 \
  && ffmpeg -v error -y -i out/parts/video_only.mp4 -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart out/video_onani_malam.mp4 \
  && echo "FINAL_OK $(date +%T)" >> out/parts/final_status.log
