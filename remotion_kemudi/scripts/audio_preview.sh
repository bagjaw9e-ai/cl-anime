#!/bin/bash
# gabung gambar animatic + mix final -> preview/audio_check.mp4 (cek suara vs gerakan)
cd "$(dirname "$0")/.." && ffmpeg -v error -y -i preview/animatic.mp4 -i public/mix_final.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart preview/audio_check.mp4 && echo AUDIO_CHECK_OK
