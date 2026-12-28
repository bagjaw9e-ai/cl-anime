#!/bin/bash
# contact sheet cepat: scripts/contact.sh <out.png> <kolom> <frame> <frame> ... (render Main per frame, gabung ffmpeg) (lebih cepat untuk banyak sheet: scripts/sheets.mjs)
cd "$(dirname "$0")/.."; out=$1; col=$2; shift 2; D=$(mktemp -d "${TMPDIR:-/tmp}/ctXXXX"); mkdir -p preview/_ct$$; rm -f preview/_ct$$/*
n=0; args=(); for fr in "$@"; do args+=("$(printf 'c%03d' $n):$fr"); n=$((n+1)); done
COMP=Main SUB=_ct$$ node scripts/stills_abs.mjs "${args[@]}" >/dev/null 2>&1 || { echo GAGAL; exit 1; }
row=$(( (n + col - 1) / col )); ffmpeg -v error -y -framerate 1 -i preview/_ct$$/c%03d.png -vf "scale=${W:-400}:-1,tile=${col}x${row}:padding=8" -frames:v 1 "$out"; rm -rf preview/_ct$$ "$D"
