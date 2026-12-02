#!/bin/bash
# animatic 540x960 + VO saja (tanpa SFX/BGM) -> preview/animatic.mp4
cd "$(dirname "$0")/.." && npx remotion render src/index.ts Animatic preview/animatic.mp4 --codec=h264 --crf=23 --concurrency=4 --props='{"audio":"vo"}' --log=error
