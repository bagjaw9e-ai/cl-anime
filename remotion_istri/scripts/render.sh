#!/bin/bash
# Render bagian video tanpa suara: scripts/render.sh <skala> <folder> <JOBS> <a-b> [a-b ...]   (satu proses per bagian, satu tab per proses; bagian yang sudah utuh dilewati; log kemajuan di <folder>/<a-b>.log)
cd "$(dirname "$0")/.."; export SC=$1 D=$2; J=$3; shift 3; mkdir -p "$D"
one() { r=$1; o="$D/$r.mp4"; n=$(( ${r#*-} - ${r%-*} + 1 )); c=$(ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$o" 2>/dev/null); [ "$c" = "$n" ] && { echo "lewati $r"; return; }
  for k in 1 2 3; do node scripts/part.mjs "$SC" "$r" "$o" "${CRF:-16}" > "$D/$r.log" 2>&1 && { echo "selesai $r"; return; }; echo "ulang $r ($k)"; done; echo "GAGAL $r"; }
export -f one; printf '%s\n' "$@" | xargs -P "$J" -I{} bash -c 'one {}'
