"""Data video dipakai semua skrip: data/video.json (slug, judul, poin ⚡, shot tanpa karakter) + data/shots.json (jumlah shot & frame).
Dari shell: python3 scripts/meta.py total | shots | out | judul"""
import json, os, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load():
    v = json.load(open(os.path.join(R, 'data/video.json'))); p = os.path.join(R, 'data/shots.json'); s = json.load(open(p)) if os.path.exists(p) else []
    v = {'tanpa_karakter': [], **v, 'cek': {'nada_sama': [], 'rona': {}, 'navy_kecil': [], **v.get('cek', {})}}
    return {**v, 'out': f"out/video_{v['slug']}.mp4", 'shots': len(s), 'total': s[-1]['end'] if s else 0}
def ts(code):
    """jalankan sepotong TypeScript (import dari ./src/...) lewat esbuild bawaan remotion, kembalikan JSON dari console.log"""
    js = "const e=require('esbuild');const r=e.buildSync({stdin:{contents:process.argv[1],resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,platform:'node',jsx:'automatic'});eval(r.outputFiles[0].text)"
    return json.loads(subprocess.run(['node', '-e', js, code], cwd=R, capture_output=True, text=True, check=True).stdout)
if __name__ == '__main__': print(load()[sys.argv[1]])
