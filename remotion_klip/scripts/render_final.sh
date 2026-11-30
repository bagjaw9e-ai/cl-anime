#!/usr/bin/env bash
# Render final video klip: Remotion 1080x1920 (±80 menit, 4 core) -> master audio (lagu + limiter true-peak -1 dBFS)
# -> encode x264 slow crf 18 (< 100 MB GitHub) -> QA.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/parts
npx remotion render src/index.ts Main out/parts/videoklip_raw.mp4 --codec=h264 --crf=17 --audio-codec=aac --audio-bitrate=320k --timeout=120000
ffmpeg -v error -y -i public/song.m4a -af "aresample=176400,alimiter=limit=0.8710:attack=1:release=60:level=disabled,aresample=44100" -c:a aac -b:a 320k out/parts/song_lim.m4a
ffmpeg -v error -y -i out/parts/videoklip_raw.mp4 -i out/parts/song_lim.m4a -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p \
  -profile:v high -tune animation -c:a copy -movflags +faststart out/videoklip_suami_pengecut.mp4
python3 scripts/check_final.py out/videoklip_suami_pengecut.mp4 out/parts/song_lim.m4a "${TMPDIR:-/tmp}/klip_qa"
