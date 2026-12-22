#!/bin/bash
# animatic 540x960 + VO saja (tanpa SFX/BGM) -> preview/animatic.mp4. 3290 frame (= BGM) dalam 4 potongan muted, 2 paralel dari satu bundle,
# digabung lalu VO ditempel dari frame 0 (di-pad hening sampai akhir video).
cd "$(dirname "$0")/.."
D=preview/anim_parts; rm -rf $D; mkdir -p $D
npx remotion bundle src/index.ts --out-dir=$D/bundle > $D/bundle.log 2>&1 || { echo FAIL_BUNDLE; exit 1; }
part() { npx remotion render $D/bundle Animatic $D/p$1.mp4 --frames=$2 --muted --codec=h264 --crf=23 --concurrency=2 --props='{"audio":"none"}' > $D/render_p$1.log 2>&1 && echo "done p$1 $(date +%T)" || echo "FAIL p$1"; }
(part 0 0-822; part 1 823-1645) & (part 2 1646-2467; part 3 2468-3289) & wait
for i in 0 1 2 3; do [ -s $D/p$i.mp4 ] || { echo "FAIL potongan $i"; exit 1; }; echo "file 'p$i.mp4'"; done > $D/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/list.txt -c copy $D/video_only.mp4 \
  && ffmpeg -v error -y -i $D/video_only.mp4 -i public/voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -af apad -shortest -movflags +faststart preview/animatic.mp4 \
  && echo "ANIMATIC_OK $(date +%T)"
