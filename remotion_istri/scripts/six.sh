#!/bin/bash
# render still gaya (setengah ukuran) + susun: scripts/six.sh [nomor shot...] → preview/_sheet6.png
cd "$(dirname "$0")/.."; N=(${@:-5 8 17 28 42 63}); J=(); for n in "${N[@]}"; do J+=("Still:$n:_s$n:${SC:-0.5}"); done
timeout 170 node scripts/stills.mjs "${J[@]}" 2>&1 | grep -v -i "memory\|SwiftShader"
python3 - "${N[@]}" <<'P'
import sys
from PIL import Image
ims=[Image.open(f'preview/_s{n}.png').convert('RGB').resize((540,960),Image.LANCZOS) for n in sys.argv[1:]]
c=min(3,len(ims)); o=Image.new('RGB',(540*c,960*((len(ims)+c-1)//c))); [o.paste(i,((k%c)*540,(k//c)*960)) for k,i in enumerate(ims)]; o.save('preview/_sheet6.png')
P
