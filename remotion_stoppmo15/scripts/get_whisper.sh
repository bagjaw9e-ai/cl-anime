#!/bin/bash
# Model Whisper small (faster-whisper int8, 248 MB) dari npm registry (HuggingFace diblokir). Pakai: get_whisper.sh <folder tujuan>  -> <folder>/small
set -e; D="$1/small"; [ -s "$D/model.bin" ] && { echo "sudah ada: $D"; exit 0; }; mkdir -p "$D" "$1/dl"; cd "$1/dl"; B=https://registry.npmjs.org/@skillninja/shortmovie-telop-model-p
for i in 0 1 2 3; do (mkdir -p p$i; curl -sSf --max-time 280 -o p$i.tgz $B$i/-/shortmovie-telop-model-p$i-1.0.0.tgz && tar xzf p$i.tgz -C p$i) & done; wait
cp p0/package/{config.json,tokenizer.json,vocabulary.json,preprocessor_config.json} "$D/"; cat p0/package/model.bin.part0 p1/package/model.bin.part1 p2/package/model.bin.part2 p3/package/model.bin.part3 > "$D/model.bin"
H=$(cut -c1-64 p0/package/model.sha256); [ "$(sha256sum "$D/model.bin" | cut -c1-64)" = "$H" ] || { echo "GAGAL: sidik jari model beda"; rm "$D/model.bin"; exit 1; }; cd "$1"; rm -rf dl; echo "OK $D"
