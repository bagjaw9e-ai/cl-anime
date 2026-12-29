"""src/sfxTrack.ts → data/sfx_cues.json + salin file yang dipakai dari library SFX project lama ke public/sfx + preview/sfx_missing.txt.
PUNCAK/awal bunyi disejajarkan ke frame kejadian lewat LEAD (frame dari awal file). NEED = bunyi yang tidak ada di library; dianggap sudah ada begitu public/sfx/<nama>.wav disintesis."""
import json, os, re, shutil, subprocess, sys
import numpy as np
from meta import load
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); REPO = os.path.dirname(R); P = lambda *a: os.path.join(R, *a)
LIBS = [f'{REPO}/remotion_{d}/public/sfx' for d in ('kemudi', 'solusi', 'nambah', 'remaja', 'calonsuami', 'nikah', 'suami', 'emosian', '30hariv3', 'malam3d', 'kortisol', 'dopamin', 'seribu', 'tidur', '30hariv4')]
NEED = {'helmet_slam': (8, 'helm dibanting ke jok motor "plak" (batok plastik + jok busa)'), 'shoelace_pull': (14, 'tali sepatu ditarik kenceng (gesekan kain "srrt")'), 'eraser_wipe': (22, 'tanda X di kalender kehapus (usapan penghapus)'),
        'rope_strain': (24, 'tali tambang tegang (derit serat tali)'), 'ahem': (36, '"ehem" kepedean di depan cermin'), 'resto_ambience': (44, 'suasana restoran pelan (gumam + denting piring)'), 'crowd_cheer_small': (46, 'sorak kecil penonton waktu pita finis putus')}
START = {q['n']: q['start'] for q in json.load(open(P('data/shots.json')))}; have = set(sys.argv[1:]) | {k for k in NEED if os.path.exists(P('public/sfx', k + '.wav'))}; js = "const e=require('esbuild');const r=e.buildSync({stdin:{contents:\"import {SFX} from './src/sfxTrack'; console.log(JSON.stringify(SFX))\",resolveDir:process.cwd(),loader:'ts'},bundle:true,write:false,platform:'node',jsx:'automatic'});eval(r.outputFiles[0].text)"
C = json.loads(subprocess.run(['node', '-e', js], cwd=R, capture_output=True, text=True, check=True).stdout)
SOFT = {'whoosh_soft', 'whoosh_air', 'whoosh_up', 'td_whoosh_new', 'push_whoosh', 'tr_snap_zoom', 'cam_swell', 'tr_whip', 't30_light', 'loop_whoosh', 'tr_air_rise', 'hand_swat', 'td_block_tok', 'cloth_drop', 'wood_plank_crack', 'plug_pull', 'shoelace_pull'}  # puncak di tengah file → digeser maju
os.makedirs(P('public/sfx'), exist_ok=True); out, cache = [], {}
def peak(f, rev, off):  # frame puncak energi
    k = (f, rev, off)
    if k not in cache:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', P('public/sfx', f + '.wav'), '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32); x = (x[::-1] if rev else x)[int(off * 24000):]
        cache[k] = int(round(np.convolve(x ** 2, np.ones(480) / 480, 'same').argmax() / 800))
    return cache[k]
for c in C:
    if c.get('need') in have: c['file'] = c.pop('need')
    f = c['file']; dst = P('public/sfx', f + '.wav')
    if not os.path.exists(dst):
        src = next((f'{d}/{f}.wav' for d in LIBS if os.path.exists(f'{d}/{f}.wav')), None)
        if not src: sys.exit(f'TIDAK ADA: {f}')
        shutil.copy(src, dst)
    lead = peak(f, c.get('rev', False), c.get('off', 0)) if (f in SOFT or c.get('cut')) and c['cls'] != 'amb' else 0; s = c['event'] - lead; off = c.get('off', 0.0)
    if c.get('cut'):  # puncak tepat di frame cut, lari-an maksimal 0,45 dtk, ekor 0,2 dtk
        if lead > 13: off += (lead - 13) / 30; s += lead - 13; lead = 13
        c['dur'] = lead / 30 + 0.2
    cs = START[c['n']]
    if c['cls'] == 'ent' and s < cs: off += (cs - s) / 30; s = cs  # entrance mulai di frame cut (sebelum itu giliran bunyi transisi)
    if s < 0: off += -s / 30; s = 0
    out.append({'frame': s, 'event': c['event'], 'n': c['n'], 'cls': c['cls'], 'file': f, 'note': c['note'], 'dur': c.get('dur'), 'g': c['g'], 'off': off, 'rev': c.get('rev', False), 'fade': c.get('fade'), 'missing': c.get('need'), 'cut': c.get('cut', False)})
used = {c['file'] for c in out}
for f in os.listdir(P('public/sfx')):
    if f[:-4] not in used and f[:-4] not in NEED: os.remove(P('public/sfx', f))
json.dump({'cues': sorted(out, key=lambda c: (c['frame'], c['event']))}, open(P('data/sfx_cues.json'), 'w'), indent=1, ensure_ascii=False)
miss = [k for k in NEED if k not in have]; sub = {c['missing']: c['file'] for c in out if c['missing']}
open(P('preview/sfx_missing.txt'), 'w').write('SFX YANG BELUM ADA FILENYA (video ' + load()['judul'] + ')\n' + '=' * 60 + '\n\n' + ('\n'.join(f'{i + 1}. {k}.wav | shot {NEED[k][0]} | {NEED[k][1]}\n   sementara di audio_check pakai: {sub.get(k, "-")}.wav (dari library lama)' for i, k in enumerate(miss)) if miss else 'Semua sudah ada.') + ('\n\nBelum disintesis: nunggu izin.\n' if miss else '\n'))
print(len(out), 'cue', len(used), 'file; belum ada:', miss, '| per kelas', {k: sum(c['cls'] == k for c in out) for k in ('poin', 'ent', 'aksi', 'trans', 'amb')})
