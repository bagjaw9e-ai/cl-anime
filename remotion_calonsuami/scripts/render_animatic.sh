#!/bin/bash
# animatic 540x960 + VO saja (tanpa SFX/BGM) -> preview/animatic.mp4. 3675 frame (= BGM) dalam 4 potongan (muted, bisa dilanjutkan),
# digabung lalu VO ditempel dari frame 0 (audio dipotong/di-pad ke durasi video).
cd "$(dirname "$0")/.."
mkdir -p preview/anim_parts
RANGES=("0-919" "920-1839" "1840-2759" "2760-3674")
for i in 0 1 2 3; do
  if [ ! -s preview/anim_parts/p$i.mp4 ]; then
    echo "start p$i ${RANGES[$i]} $(date +%T)" >> preview/anim_parts/status.log
    npx remotion render src/index.ts Animatic preview/anim_parts/tmp_p$i.mp4 --frames=${RANGES[$i]} --muted --codec=h264 --crf=23 --concurrency=4 --props='{"audio":"none"}' > preview/anim_parts/render_p$i.log 2>&1 \
      && mv preview/anim_parts/tmp_p$i.mp4 preview/anim_parts/p$i.mp4 && echo "done p$i $(date +%T)" >> preview/anim_parts/status.log \
      || { echo "FAIL p$i $(date +%T)" >> preview/anim_parts/status.log; exit 1; }
  fi
done
printf "file 'p0.mp4'\nfile 'p1.mp4'\nfile 'p2.mp4'\nfile 'p3.mp4'\n" > preview/anim_parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i preview/anim_parts/list.txt -c copy preview/anim_parts/video_only.mp4 \
  && ffmpeg -v error -y -i preview/anim_parts/video_only.mp4 -i public/voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -af apad -shortest -movflags +faststart preview/animatic.mp4 \
  && echo "ANIMATIC_OK $(date +%T)" >> preview/anim_parts/status.log
