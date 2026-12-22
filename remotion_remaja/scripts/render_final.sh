#!/bin/bash
# render final 1080x1920 -> out/video_sejak_remaja.mp4: 4 potongan muted (2 paralel dari satu bundle, potongan jadi tidak diulang), gabung, tempel mix_final.wav
cd "$(dirname "$0")/.."; D=out/parts; mkdir -p $D
[ "$1" = resume ] || rm -rf $D/*
[ -d $D/bundle ] || npx remotion bundle src/index.ts --out-dir=$D/bundle > $D/bundle.log 2>&1 || { echo FAIL_BUNDLE; exit 1; }
part() { [ -s $D/p$1.mp4 ] && return; npx remotion render $D/bundle Main $D/tmp$1.mp4 --frames=$2 --muted --codec=h264 --crf=18 --concurrency=2 --props='{"audio":"none"}' > $D/render_p$1.log 2>&1 && mv $D/tmp$1.mp4 $D/p$1.mp4 || echo "FAIL p$1" >> $D/status.log; }
(part 0 0-822; part 1 823-1645) & (part 2 1646-2467; part 3 2468-3289) & wait
for i in 0 1 2 3; do [ -s $D/p$i.mp4 ] || { echo "FAIL potongan $i" | tee -a $D/status.log; exit 1; }; echo "file 'p$i.mp4'"; done > $D/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/list.txt -c copy $D/video_only.mp4 \
  && ffmpeg -v error -y -i $D/video_only.mp4 -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart out/video_sejak_remaja.mp4 \
  && echo "FINAL_OK" | tee -a $D/status.log || echo "FAIL mux" | tee -a $D/status.log
