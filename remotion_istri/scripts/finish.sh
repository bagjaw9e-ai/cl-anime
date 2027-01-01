#!/bin/bash
# Gabungkan bagian render + suara → out/pmo-istri-diem-v2.mp4. Render Remotion = yuvj420p bt601 rentang penuh → diubah ke yuv420p bt709 rentang TV (standar HP/TikTok/IG) dalam satu encode.
cd "$(dirname "$0")/.."; set -e; ls out/parts/*-*.mp4 | grep -v tmp | sort -t/ -k3 -n | sed "s#^out/parts/#file '#; s#\$#'#" > out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/list.txt -i public/audio/mix.wav -map 0:v -map 1:a -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p" \
  -c:v libx264 -preset medium -crf ${CRF_AKHIR:-20} -profile:v high -g 60 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -metadata title="Istri Gue Diem Aja" out/pmo-istri-diem-v2.tmp.mp4
mv out/pmo-istri-diem-v2.tmp.mp4 out/pmo-istri-diem-v2.mp4
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_packets,duration,pix_fmt,color_range,color_space -of compact out/pmo-istri-diem-v2.mp4; ls -la out/pmo-istri-diem-v2.mp4
