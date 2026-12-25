"""QA audio dari file jadi: VO utuh & sinkron, sisa (mix - VO) = SFX+BGM pas level, puncak tiap SFX vs frame kejadian, cue yang kepotong."""
import json, os, re, subprocess, sys
import numpy as np, pyloudnorm as pyln
from scipy.io import wavfile
SR = 48000; R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); f = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'preview/audio_check.mp4')
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-map', '0:a', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float).reshape(-1, 2)
m, v, b = dec(f).mean(1), dec(os.path.join(R, 'public/voiceover.m4a')).mean(1), dec(os.path.join(R, 'public/bgm.m4a')).mean(1); n = min(len(m), len(v)); a, c = m[:n], v[:n]
L = 2 * SR; lag = []
for s in range(5 * SR, n - 5 * SR, 20 * SR):
    x, y = a[s:s + L], c[s:s + L]; k = np.fft.irfft(np.fft.rfft(x, 2 * L) * np.conj(np.fft.rfft(y, 2 * L))); q = int(k.argmax()); lag.append((q - 2 * L if q > L else q) / SR * 1000)
g = [np.dot(a[i:i + 4800], c[i:i + 4800]) / np.dot(c[i:i + 4800], c[i:i + 4800]) for i in range(0, n - 4800, 4800) if np.sqrt(np.mean(c[i:i + 4800] ** 2)) > .03]; G = 20 * np.log10(np.array(g))
print(f'VO: geser maks {max(map(abs, lag)):.2f} ms | level median {np.median(G):+.2f} dB, 5% terendah {np.percentile(G, 5):+.2f} dB, terendah {G.min():+.2f} dB')
tail = m[int(120.52 * SR):]; print(f'ekor setelah VO habis: {20 * np.log10(np.sqrt(np.mean(tail ** 2)) + 1e-9):.1f} dBFS (BGM + burung masih bunyi) | durasi audio {len(m) / SR:.3f} dtk')
C = json.load(open(os.path.join(R, 'data/sfx_cues.json')))['cues']; bad = []
for q in C:
    if q['cls'] == 'amb': continue
    sr, x = wavfile.read(os.path.join(R, 'public/sfx', q['file'] + '.wav')); x = x / 32768; x = x.mean(1) if x.ndim > 1 else x; x = x[int(q['off'] * sr):]; x = x[:int(q['dur'] * sr)] if q['dur'] else x
    w = int(.02 * sr); e = np.convolve(x ** 2, np.ones(w) / w, 'same'); on, pk = np.argmax(e > e.max() * .25) / sr * 30, e.argmax() / sr * 30; ev = q['event'] - q['frame']
    if not (on - 3 <= ev <= pk + 3): bad.append((q['event'], q['file'], f'mulai {on - ev:+.0f} puncak {pk - ev:+.0f} f'))
print('SFX yang puncaknya jauh (> 3 frame) dari kejadian:', bad or '-')
cut = []
for l in open(os.path.join(R, 'preview/sfx_map.txt')):
    p = [s.strip() for s in l.split('|')]
    if len(p) >= 6 and p[0] in ('animasi 10%', 'transisi 10%', 'suasana'):
        sr, x = wavfile.read(os.path.join(R, 'public/sfx', p[1])); d = float(p[4][:-1])
        if d < 0.07: cut.append((p[2], p[1], d))
print('cue kepotong jadi < 0,07 dtk:', cut or '-')
ev = np.array(sorted(q['event'] for q in C)); gap = np.diff(np.concatenate([[0], ev, [3622]])); print(f'jeda terpanjang tanpa SFX {gap.max() / 30:.1f} dtk (frame {ev[gap[:-1].argmax() - 1]}) | rata-rata {len(ev) / 120.7:.1f} cue/dtk')
