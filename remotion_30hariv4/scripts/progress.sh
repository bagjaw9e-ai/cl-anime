#!/bin/bash
# persen frame final yang sudah dirender (dari log tiap potongan). pakai: progress.sh          -> persen sekarang
#                                                                        progress.sh <target> -> tunggu sampai persen >= target / render selesai
cd "$(dirname "$0")/.." || exit 1; N=8; TOTAL=$(python3 scripts/meta.py total); L=$(((TOTAL + N - 1) / N)); cd out/parts || exit 1
now() { local s=0 i k; for i in $(seq 0 $((N - 1))); do if [ -s f$i.mp4 ]; then k=$L; [ $i -eq $((N - 1)) ] && k=$((TOTAL - L * (N - 1))); else k=$(tr '\r' '\n' < f$i.log 2>/dev/null | grep -oE '^(Rendered|Encoded) [0-9]+/' | tail -1 | grep -oE '[0-9]+'); fi; s=$((s + ${k:-0})); done; echo $((100 * s / TOTAL)); }
p=$(now); while [ -n "$1" ] && [ "$p" -lt "$1" ]; do sleep 2; p=$(now); done; echo "render $p%"
