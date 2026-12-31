#!/bin/bash
# Gabungkan bagian render + suara → out/pmo-istri-diem.mp4 (tanpa encode ulang gambar)
cd "$(dirname "$0")/.."; set -e; ls out/parts/*-*.mp4 | grep -v tmp | sort -t/ -k3 -n | sed "s#^out/parts/#file '#; s#\$#'#" > out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/list.txt -i public/audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -metadata title="Istri Gue Diem Aja" out/pmo-istri-diem.mp4
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_packets,duration,pix_fmt -of compact out/pmo-istri-diem.mp4; ls -la out/pmo-istri-diem.mp4
