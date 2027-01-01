#!/bin/bash
# still per shot dari komposisi Main: scripts/shots.sh out.png <kolom> <shot[@posisi 0..1]> ... (skala SC=0.34) → lembar preview/_<...>
cd "$(dirname "$0")/.."; O=$1; C=$2; shift 2; L=$(python3 - "$@" <<'P'
import json,sys
T={s['n']:s for s in json.load(open('src/data/timing.json'))['shots']}
for a in sys.argv[1:]:
    n,_,u=a.partition('@'); s=T[int(n)]; print(f"Main:{s['from_']+round((s['dur']-1)*float(u or .6))}:_m{n}_{u or '.6'}")
P
)
A=(); for j in $L; do A+=("$j:${SC:-0.34}"); done
LG=$(mktemp); node scripts/stills.mjs "${A[@]}" > "$LG" 2>&1; grep -i "gagal\|\[log\]\|error" "$LG" | sort | uniq -c | cut -c1-600 | head -${ERR:-8}; rm -f "$LG" # ke berkas dulu: "| head" langsung mematikan node (SIGPIPE)
python3 - "$O" "$C" $L <<'P'
import sys
from PIL import Image,ImageDraw,ImageFont
c=int(sys.argv[2]); N=[x.split(':')[2] for x in sys.argv[3:]]; I=[]
for n in N:
    try: I.append(Image.open(f'preview/{n}.png').convert('RGB'))
    except Exception: I.append(Image.new('RGB',(367,653),'red'))
w,h=I[0].size; o=Image.new('RGB',(w*c,h*((len(I)+c-1)//c))); d=ImageDraw.Draw(o); F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20)
for k,i in enumerate(I): o.paste(i,((k%c)*w,(k//c)*h)); d.text(((k%c)*w+w-90,(k//c)*h+6),N[k][2:].replace('_',' '),fill='#ff0',font=F,stroke_width=2,stroke_fill='#000')
o.save(sys.argv[1]); print(sys.argv[1],o.size)
P
