"""Cue yang berhenti SEBELUM puncaknya (kejadian) karena batas 3 bunyi barengan -> harus digeser/dibuang."""
import re, os, json
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C = json.load(open(os.path.join(R, 'data/sfx_cues.json')))['cues']; st = {(c['event'], c['file'] + '.wav'): c['frame'] for c in C}; n = 0
for l in open(os.path.join(R, 'preview/sfx_map.txt')):
    p = [s.strip() for s in l.split('|')]
    if len(p) >= 6 and p[0].split(' ')[0] in ('animasi', 'transisi'):
        ev = int(re.search(r'frame\s+(\d+)', p[2])[1]); end = st[(ev, p[1])] / 30 + float(p[4][:-1])
        if end < ev / 30 + 0.07: n += 1; print(ev, p[1], p[4], p[5])
print('kepotong sebelum/di puncak:', n)
