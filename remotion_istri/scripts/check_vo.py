"""Cek dialog dengan Whisper: teks terdengar vs naskah, dan selisih waktu kata vs timing.json. python3 scripts/check_vo.py <model> [bagian 0..3]"""
import json, re, sys, difflib, numpy as np
from faster_whisper import WhisperModel
import soundfile as sf
from scipy.signal import resample_poly
import os; x, sr = sf.read(os.environ.get('SRC', 'public/vo/dialog.wav')); x = x.mean(1) if x.ndim > 1 else x; T = json.load(open('src/data/timing.json')); k = int(sys.argv[2]) if len(sys.argv) > 2 else None
W = [(s['n'], w, (s['from_'] + a) / 30, (s['from_'] + b) / 30) for s in T['shots'] for w, a, b in s['words']]
if k is not None: # potong di batas shot supaya bisa paralel
    b = [T['shots'][i]['from_'] / 30 for i in (0, 20, 38, 51)] + [T['frames'] / 30]; t0, t1 = b[k], b[k + 1]
else: t0, t1 = 0, len(x) / sr
W = [w for w in W if t0 - 1e-3 <= w[2] < t1]; y = resample_poly(x[int(t0 * sr):int(t1 * sr)], 1, 3).astype(np.float32)
m = WhisperModel(sys.argv[1], device='cpu', compute_type='int8', cpu_threads=2)
seg, _ = m.transcribe(y, language='id', word_timestamps=True, beam_size=2, condition_on_previous_text=False, initial_prompt='Arga, Bimo, Pak Dedi, Nisa, tembok rembes, HP, TV, PMO Savior.')
H = [(w.word.strip(), w.start + t0, w.end + t0) for s in seg for w in s.words]
n = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('hape', 'hp')); A = [n(w[1]) for w in W]; B = [n(h[0]) for h in H]
D = []; miss = []
for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes():
    if op == 'equal': D += [H[b0 + i][1] - W[a0 + i][2] for i in range(a1 - a0)]
    else: miss.append((W[a0][0] if a0 < len(W) else '-', ' '.join(A[a0:a1]), '→', ' '.join(B[b0:b1])))
D = np.array(D); print(f'bagian {k}: {len(D)}/{len(A)} kata sama · selisih awal kata median {np.median(D) * 1000:+.0f} ms, |p90| {np.percentile(abs(D), 90) * 1000:.0f} ms'); [print('  shot', *q) for q in miss]
