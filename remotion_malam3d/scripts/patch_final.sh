#!/bin/bash
# tambal rentang frame di potongan final: scripts/patch_final.sh <part> <offset part> <frame global awal> <frame global akhir>
# render ulang rentang (Main, 1080x1920), sisipkan ke final_pN.mp4 (re-encode crf 16, format warna sama: yuvj420p full/bt470bg).
# Setelah semua tambalan: scripts/render_final.sh (melewati potongan yang ada) menggabung ulang + audio.
set -e
cd "$(dirname "$0")/.."
P=$1; OFF=$2; A=$3; Z=$4
npx remotion render src/index.ts Main out/parts/patch_${A}_${Z}.mp4 --frames=$A-$Z --muted --codec=h264 --crf=17 --gl=swangle --concurrency=3 --log=error
la=$((A - OFF)); lz=$((Z - OFF))
ffmpeg -v error -y -i out/parts/final_p$P.mp4 -i out/parts/patch_${A}_${Z}.mp4 -filter_complex \
  "[0:v]trim=end_frame=$la,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=$((lz + 1)),setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,format=yuvj420p[v]" \
  -map "[v]" -c:v libx264 -crf 16 -preset medium -pix_fmt yuvj420p -color_range pc -colorspace bt470bg -r 30 -video_track_timescale 90000 out/parts/tmp_patch_p$P.mp4
mv out/parts/final_p$P.mp4 out/parts/orig_p$P.mp4 2>/dev/null || true
mv out/parts/tmp_patch_p$P.mp4 out/parts/final_p$P.mp4
echo "patched p$P $A-$Z $(date +%T)" >> out/parts/final_status.log
