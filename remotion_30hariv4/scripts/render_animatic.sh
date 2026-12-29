#!/bin/bash
# animatic 540x960: semua visual (entrance + tilt + transisi + badge) + VO saja (tanpa SFX) -> preview/animatic.mp4. 8 potongan muted (4 paralel dari satu bundle).
# pakai: render_animatic.sh          -> semua potongan;  render_animatic.sh 1 3 -> render ulang potongan itu saja, sisanya dipakai lagi
cd "$(dirname "$0")/.."; D=preview/anim_parts; P="${*:-0 1 2 3 4 5 6 7}"; [ $# -eq 0 ] && rm -rf $D; mkdir -p $D; T=$(python3 scripts/meta.py total); S=$(((T + 7) / 8))
npx remotion bundle src/index.ts --out-dir $D/bundle > $D/bundle.log 2>&1 || { echo FAIL_BUNDLE; tail -5 $D/bundle.log; exit 1; }
part() { local a=$(($1 * S)) b=$(($1 * S + S - 1)); [ $b -ge $T ] && b=$((T - 1)); npx remotion render $D/bundle Main $D/p$1.mp4 --frames=$a-$b --scale=0.5 --muted --codec=h264 --crf=20 --concurrency=2 > $D/r$1.log 2>&1 && echo "done p$1 $(date +%T)" || { echo "FAIL p$1"; tail -5 $D/r$1.log; }; }
for i in $P; do rm -f $D/p$i.mp4; while [ $(jobs -rp | wc -l) -ge 4 ]; do wait -n; done; part $i & done; wait
for i in 0 1 2 3 4 5 6 7; do [ -s $D/p$i.mp4 ] || { echo "FAIL potongan $i"; exit 1; }; echo "file 'p$i.mp4'"; done > $D/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/list.txt -c copy $D/video.mp4 && ffmpeg -v error -y -i $D/video.mp4 -i public/voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart preview/animatic.mp4 && echo "ANIMATIC_OK $(date +%T)"
