cd /home/user/cl-anime/remotion_istri
for r in "1 16" "17 32" "33 48" "49 64"; do set -- $r; L=""; for n in $(seq $1 $2); do L="$L $n@.03 $n@.97"; done; BUILD=build SC=0.24 RES=0.5 node scripts/cek.mjs preview/_e_$1.png 8 $L 2>&1 | tail -2; done
