"""Whisper word-level -> kata dengan EJAAN NASKAH (data/script.txt) + timestamp Whisper.
Penyelarasan difflib per token ternormalisasi; blok beda panjang dibagi rata waktunya.
Output data/words.json (+ laporan perbedaan). Token halusinasi berdurasi nol di awal dibuang."""
import json, os, re, difflib
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/whisper_words.json')))
ws = [{'w': w.strip(), 's': s, 'e': e} for s, e, w in W]
while ws and ws[0]['e'] - ws[0]['s'] < 0.01: ws.pop(0)          # halusinasi prompt di awal
i = 0
while i < len(ws) - 1:                                           # "hal" "-hal." -> "hal-hal."
    if ws[i + 1]['w'].startswith('-'): ws[i]['w'] += ws[i + 1]['w']; ws[i]['e'] = ws[i + 1]['e']; del ws[i + 1]; continue
    i += 1
script = open(os.path.join(ROOT, 'data/script.txt')).read().split()
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
A = [norm(w['w']) for w in ws]; B = [norm(x) for x in script]
out = []; diffs = []
for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if op == 'equal':
        for k in range(a1 - a0): out.append({'w': script[b0 + k], 's': ws[a0 + k]['s'], 'e': ws[a0 + k]['e']})
        continue
    diffs.append((op, ' '.join(w['w'] for w in ws[a0:a1]), ' '.join(script[b0:b1])))
    if b1 == b0: continue  # kata ekstra Whisper dibuang
    if a1 > a0: s, e = ws[a0]['s'], ws[a1 - 1]['e']
    else: s = ws[a0 - 1]['e'] if a0 > 0 else 0; e = ws[a0]['s'] if a0 < len(ws) else s + 0.3
    n = b1 - b0; d = max(e - s, 0.05 * n)
    for k in range(n): out.append({'w': script[b0 + k], 's': round(s + d * k / n, 3), 'e': round(s + d * (k + 1) / n, 3)})
assert [o['w'] for o in out] == script
# OVERRIDE waktu manual (dtk): celetukan pewawancara tidak tertangkap Whisper → posisi dari jejak pitch (suara pewawancara rendah ±95-130 Hz,
# narasumber ±140-300 Hz, librosa.pyin) + energi; ujung kalimat yang Whisper salah tempatkan dari transkripsi per jendela.
FIX_T = [  # (kata, kemunculan ke-n, start, end)
 ('Hmm.', 0, 9.40, 9.80), ('Onani,', 0, 9.82, 10.28),
 ('Hmm.', 1, 24.26, 24.80), ('Kita', 0, 24.86, 25.10),
 ('tidur.', 0, 26.16, 26.40), ('Akibatnya', 0, 26.42, 26.84),
 ('depan.', 0, 37.56, 37.92), ('Oke.', 0, 37.98, 38.40), ('Orang', 1, 38.60, 39.10),
 ('Iya,', 0, 47.36, 47.62), ('iya.', 0, 47.70, 48.02), ('Yang', 0, 48.08, 48.28),
 ('loh.', 0, 60.04, 60.28), ('Hmm.', 2, 60.32, 60.72), ('Eh,', 0, 60.74, 60.90), ('banyak', 2, 60.90, 61.40),
 ('tidak,', 0, 39.30, 39.62), ('eh,', 0, 39.66, 40.12), ('tidak', 2, 40.16, 40.45), ('bergairah', 0, 40.45, 40.92),
 ('eh,', 1, 49.40, 49.86), ('bagaimana', 0, 49.88, 50.30), ('kan', 0, 62.42, 62.58), ('sudah', 3, 62.58, 62.80),
 ('oleh', 0, 64.00, 64.30), ('dopamin', 1, 66.23, 66.62), ('tadi.', 0, 66.62, 67.00),
]
for w, n, s0, e0 in FIX_T:
    hits = [o for o in out if o['w'] == w]
    hits[n]['s'], hits[n]['e'] = s0, e0
for i in range(1, len(out)):  # jaga urutan monoton
    if out[i]['s'] < out[i - 1]['e'] - 1e-6:
        if out[i - 1]['s'] < out[i]['s']: out[i - 1]['e'] = out[i]['s']
        else: out[i]['s'] = out[i - 1]['e']; out[i]['e'] = max(out[i]['e'], out[i]['s'] + 0.08)
json.dump(out, open(os.path.join(ROOT, 'data/words.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), 'kata; perbedaan Whisper -> naskah:')
for d in diffs: print('  ', d)
