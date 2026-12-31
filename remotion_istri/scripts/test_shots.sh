#!/bin/bash
# uji gerak: scripts/test_shots.sh <frame akhir> <shot> [shot...] (maks 3 sekaligus, 1 tab per proses; 3 tab dalam satu browser macet di swangle)
cd "$(dirname "$0")/.."; E=$1; shift; L=${LOGDIR:-out/parts}; mkdir -p $L
export B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell E L
one(){ timeout 110 npx remotion render build ShotTest preview/_t$1.mp4 --props="{\"n\":$1}" --frames=0-$E --concurrency=1 --gl=swangle --timeout=60000 --log=verbose --browser-executable=$B > $L/r$1.log 2>&1; echo "shot $1 rc=$? $(grep -o 'frames done in [0-9]*ms' $L/r$1.log)"; }
export -f one; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'one {}'
F=(); for n in "$@"; do F+=(preview/_t$n.mp4); done; python3 scripts/flicker.py "${F[@]}"
