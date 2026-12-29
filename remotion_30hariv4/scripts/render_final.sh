#!/bin/bash
# Render final 1080x1920 -> out/video_<slug>.mp4 (data/video.json). 8 potongan sama panjang, muted (3 paralel dari satu bundle), digabung + public/mix_final.wav (AAC 320k).
# pakai: render_final.sh video [resume | potongan...]   -> hanya gambar;  render_final.sh mux -> gabung + audio
cd "$(dirname "$0")/.."; D=out/parts; mkdir -p $D; N=8; TOTAL=$(python3 scripts/meta.py total); L=$(((TOTAL + N - 1) / N)); OUT=$(python3 scripts/meta.py out)
if [ "$1" = video ]; then shift
  [ "$1" = resume ] || [ $# -gt 0 ] || rm -f $D/f*.mp4
  P="$*"; { [ -z "$P" ] || [ "$P" = resume ]; } && P=$(seq 0 $((N - 1)))
  { [ "$1" = resume ] && [ -d $D/bundle ]; } || { rm -rf $D/bundle; npx remotion bundle src/index.ts --out-dir $D/bundle > $D/bundle.log 2>&1 || { echo FAIL_BUNDLE; exit 1; }; }
  part() { local a=$(($1 * L)) b; b=$((a + L - 1)); [ $b -ge $TOTAL ] && b=$((TOTAL - 1)); npx remotion render $D/bundle Main $D/tmp$1.mp4 --frames=$a-$b --muted --codec=h264 --crf=18 --jpeg-quality=95 --concurrency=2 > $D/f$1.log 2>&1 && mv $D/tmp$1.mp4 $D/f$1.mp4 && echo "done f$1 $(date +%T)" || { echo "FAIL f$1"; tail -4 $D/f$1.log; }; }
  echo "mulai $(date +%T)"; for i in $P; do [ "$1" = resume ] && [ -s $D/f$i.mp4 ] && continue; while [ $(jobs -rp | wc -l) -ge 3 ]; do wait -n; done; part $i & done; wait
  for i in $(seq 0 $((N - 1))); do [ -s $D/f$i.mp4 ] || { echo "KURANG f$i"; exit 1; }; done; echo "VIDEO_OK $(date +%T)"
elif [ "$1" = mux ]; then
  for i in $(seq 0 $((N - 1))); do echo "file 'f$i.mp4'"; done > $D/list.txt
  ffmpeg -v error -y -f concat -safe 0 -i $D/list.txt -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart $OUT && echo "MUX_OK $OUT $(du -h $OUT | cut -f1)"
fi
