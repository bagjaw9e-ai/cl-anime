"""QA audio dari file jadi (default preview/audio_check.mp4): VO utuh & sinkron, sisa (mix - VO) = SFX saja (tanpa BGM), puncak SFX vs frame kejadian, jeda sunyi."""
import json, os, re, subprocess, sys
import numpy as np
from scipy.io import wavfile
from meta import load
META = load()
SR = 48000; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); f = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'preview/audio_check.mp4')
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-map', '0:a', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float).reshape(-1, 2)
m, v = dec(f).mean(1), dec(os.path.join(R, 'public/voiceover.m4a')).mean(1); n = min(len(m), len(v)); a, c = m[:n], v[:n]; L = 2 * SR; lag = []
for s in range(3 * SR, n - 5 * SR, 10 * SR):
    x, y = a[s:s + L], c[s:s + L]; k = np.fft.irfft(np.fft.rfft(x, 2 * L) * np.conj(np.fft.rfft(y, 2 * L))); q = int(k.argmax()); lag.append((q - 2 * L if q > L else q) / SR * 1000)
g = [np.dot(a[i:i + 4800], c[i:i + 4800]) / np.dot(c[i:i + 4800], c[i:i + 4800]) for i in range(0, n - 4800, 4800) if np.sqrt(np.mean(c[i:i + 4800] ** 2)) > .03]; G = 20 * np.log10(np.array(g))
print(f'VO: geser maks {max(map(abs, lag)):.2f} ms | level median {np.median(G):+.2f} dB, 5% terendah {np.percentile(G, 5):+.2f} dB, terendah {G.min():+.2f} dB | durasi audio {len(m) / SR:.3f} dtk')
r = a - c; C = json.load(open(os.path.join(R, 'data/sfx_cues.json')))['cues']; act = np.zeros(n, bool)
mp = [[s.strip() for s in l.split('|')] for l in open(os.path.join(R, 'preview/sfx_map.txt')) if l.startswith('  ') and l.count('|') >= 5]
D = {(int(re.search(r'frame\s+(\d+)', p[2])[1]), p[1][:-4]): float(p[4][:-1]) for p in mp}
for q in C: d = D.get((q['event'], q['file']), 0); act[int(max(0, q['frame'] / 30 - .03) * SR):int((q['frame'] / 30 + d + .05) * SR)] = True
q = np.convolve(np.abs(c), np.ones(2400) / 2400, "same"); sil = ~act & (q < .002); rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print(f'sisa (mix - VO) waktu nggak ada SFX & VO diam: {rms(r[sil]):.1f} dBFS di {sil.sum() / SR:.2f} dtk (nggak ada BGM kalau < -60) | waktu ada SFX: {rms(r[act]):.1f} dBFS')
bad = []
for q in C:
    if q['cls'] == 'amb': continue
    sr, x = wavfile.read(os.path.join(R, 'public/sfx', q['file'] + '.wav')); x = x / 32768; x = x.mean(1) if x.ndim > 1 else x; x = (x[::-1] if q['rev'] else x)[int(q['off'] * sr):]; x = x[:int(q['dur'] * sr)] if q['dur'] else x
    w = int(.02 * sr); e = np.convolve(x ** 2, np.ones(w) / w, 'same'); on, pk = np.argmax(e > e.max() * .2) / sr * 30, e.argmax() / sr * 30; ev = q['event'] - q['frame']
    if not (on - 3 <= ev <= pk + 3): bad.append((q['n'], q['event'], q['file'], f'mulai {on - ev:+.0f} puncak {pk - ev:+.0f} f'))
print('SFX yang mulai/puncaknya jauh (> 3 frame) dari kejadian:', bad or '-')
ev = np.array(sorted(q['event'] for q in C)); gap = np.diff(np.concatenate([[0], ev, [META['total']]])); print(f'jeda terpanjang tanpa SFX {gap.max() / 30:.1f} dtk | shot tanpa SFX: {sorted(set(range(1, META['shots'] + 1)) - {q["n"] for q in C}) or "-"} | {len(C)} cue')
