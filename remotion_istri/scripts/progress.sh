#!/bin/bash
# kemajuan render akhir: scripts/progress.sh [target%]  (dengan target: menunggu sampai tercapai / ada bagian GAGAL)
cd "$(dirname "$0")/.."; N=4327
p() { local s=0 v; for f in out/parts/*-*.log; do v=$(grep '^F ' "$f" 2>/dev/null | tail -1 | cut -d' ' -f2); s=$((s + ${v:-0})); done; echo $((s * 100 / N)); }
q=$(p); while [ -n "$1" ] && [ "$q" -lt "$1" ] && ! grep -q GAGAL out/parts.log out/parts2.log && pgrep -f scripts/render.sh >/dev/null; do sleep 5; q=$(p); done; echo "$q% · $(ls out/parts/*-*.mp4 2>/dev/null | grep -vc tmp) bagian selesai $(grep -c ulang out/parts.log) ulang $(grep GAGAL out/parts.log | tr '\n' ' ')"
