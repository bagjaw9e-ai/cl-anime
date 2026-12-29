#!/bin/bash
# Siapkan project /quick baru dari remotion_30hariv4 (mesin + rig + skrip; isi adegan lama ikut sebagai contoh/pengganti sementara).
# Pakai: .claude/skills/quick/new.sh <nama> <file VO> "<Judul video>" [ref1.mp4 ref2.mp4 ...]   -> remotion_<nama>/
# Naskah: tulis dulu ke <nama>/data/script.txt setelah project jadi (langkah berikutnya dicetak di akhir).
set -e; [ $# -ge 3 ] || { sed -n 2,4p "$0"; exit 1; }; REPO=$(cd "$(dirname "$0")/../../.." && pwd); T=$REPO/remotion_30hariv4; N=$1; VO=$(realpath "$2"); JUDUL=$3; D=$REPO/remotion_$N; shift 3; REFS=(); for r in "$@"; do REFS+=("$(realpath "$r")"); done
[[ $N =~ ^[a-z0-9]+$ ]] || { echo "nama: huruf kecil/angka saja"; exit 1; }; [ -e "$D" ] && { echo "SUDAH ADA: $D"; exit 1; }; [ -s "$VO" ] || { echo "VO tidak ada: $VO"; exit 1; }
mkdir -p "$D"/{public/sfx,public/img,data,preview,reference,out}; cd "$T"; cp -r package.json package-lock.json tsconfig.json remotion.config.ts .gitignore src scripts "$D/"; cp -r public/fonts "$D/public/"; cp public/img/pmo_savior.png "$D/public/img/"; rm -rf "$D"/scripts/{make_sfx_30v4.py,__pycache__}
case "$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$VO")" in aac) cp "$VO" "$D/public/voiceover.m4a";; *) ffmpeg -v error -i "$VO" -vn -c:a aac -b:a 320k "$D/public/voiceover.m4a"; echo "VO bukan AAC -> dikonversi ke AAC 320k (isi suara sama)";; esac
i=1; for r in "${REFS[@]}"; do cp "$r" "$D/reference/ref$i.mp4"; i=$((i + 1)); done; sed -i "s/remotion-30hariv4/remotion-$N/" "$D/package.json" "$D/package-lock.json"
NM=$(ls -d "$T/node_modules" "$REPO"/remotion_*/node_modules 2>/dev/null | head -1); if [ -n "$NM" ]; then cp -al "$NM" "$D/node_modules"; else (cd "$D" && npm ci --silent --no-audit --no-fund); fi
JUDUL="$JUDUL" python3 - "$D" <<'P'
import json, os, re, sys
from pathlib import Path
D = Path(sys.argv[1]); J = os.environ['JUDUL']; slug = re.sub(r'[^a-z0-9]+', '_', J.lower()).strip('_')
(D / 'data/video.json').write_text(json.dumps({'slug': slug, 'judul': J, 'vo': '', 'dari': 'remotion_30hariv4', 'poin': [], 'tanpa_karakter': [], 'kata_khusus': [], 'ejaan': {}, 'catatan_aset': []}, ensure_ascii=False, indent=1) + '\n')
def ed(f, pat, new):
    p = D / f; s, k = re.subn(pat, lambda m: new, p.read_text(), flags=re.S); assert k == 1, (f, k, pat); p.write_text(s)
ed('src/phases.ts', r"export const PHASES: Phase\[\] = \[.*?\n\];", "export const PHASES: Phase[] = [ // GANTI: satu baris per bagian video (from/to = s(nomor shot pertama bagian itu))\n  {id: 'intro', mark: 'cal', label: %s, from: 0, to: TOTAL, last: true},\n];\nvoid s;" % json.dumps(J.upper()[:22], ensure_ascii=False))
ed('src/cameraTrack.ts', r"(?<=PHASE_TR: Record<number, TransK> = )\{.*?\}", "{}")
ed('src/sfxTrack.ts', r"(?<=const CUTS: Record<number, \[file: string, note: string\]> = )\{.*?\n\};", "{}; // GANTI: tiap shot selain ganti fase -> [file, catatan], contoh di remotion_30hariv4")
ed('src/sfxTrack.ts', r"(?<=\{cut: true\}\);\n).*?(?=export const SFX)", "void [A, T, AMB, IN, OUT, FLAT, HIT, POIN, EV, W]; // GANTI: SFX per shot\n")
ed('scripts/sfx_cues.py', r"NEED = \{.*?\n.*?\}\nSTART", "NEED = {}  # GANTI: 'nama_bunyi': (shot, 'keterangan') yang tidak ada di library\nSTART")
P
cat <<X
SIAP: $D
1. tulis naskah -> data/script.txt; ejaan/kata sulit -> data/video.json (kata_khusus, ejaan)
2. scripts/get_whisper.sh <scratchpad>; python3 scripts/transcribe.py <scratchpad>/small && python3 scripts/build_words.py && python3 scripts/build_shots.py
X
