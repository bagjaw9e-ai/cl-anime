#!/bin/bash
# animatic 540x960: semua visual + subtitle + poin penting + baterai + VO saja (tanpa SFX/BGM) -> preview/animatic.mp4.
# 3284 frame dalam 8 potongan muted (4 paralel dari satu bundle), digabung, VO ditempel dari frame 0 lalu hening sampai akhir.
# pakai: render_animatic.sh          -> semua potongan;  render_animatic.sh 1 3 -> render ulang potongan itu saja, sisanya dipakai lagi
cd "$(dirname "$0")/.."; D=preview/anim_parts; P="${*:-0 1 2 3 4 5 6 7}"; [ $# -eq 0 ] && rm -rf $D; mkdir -p $D; S=411
npx remotion bundle src/index.ts --out-dir $D/bundle > $D/bundle.log 2>&1 || { echo FAIL_BUNDLE; tail -5 $D/bundle.log; exit 1; }
part() { local a=$(($1 * S)) b=$(($1 * S + S - 1)); [ $1 -eq 7 ] && b=3283; npx remotion render $D/bundle Main $D/p$1.mp4 --frames=$a-$b --scale=0.5 --muted --codec=h264 --crf=20 --concurrency=2 > $D/r$1.log 2>&1 && echo "done p$1 $(date +%T)" || { echo "FAIL p$1"; tail -5 $D/r$1.log; }; }
for i in $P; do rm -f $D/p$i.mp4; while [ $(jobs -rp | wc -l) -ge 4 ]; do wait -n; done; part $i & done; wait
for i in 0 1 2 3 4 5 6 7; do [ -s $D/p$i.mp4 ] || { echo "FAIL potongan $i"; exit 1; }; echo "file 'p$i.mp4'"; done > $D/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $D/list.txt -c copy $D/video.mp4 && ffmpeg -v error -y -i $D/video.mp4 -i public/voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -af apad -shortest -movflags +faststart preview/animatic.mp4 && echo "ANIMATIC_OK $(date +%T)"
