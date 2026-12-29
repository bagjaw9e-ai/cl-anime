"""Mix VO + SFX -> public/mix_final.wav + preview/sfx_map.txt (video "Stop PMO 30 hari v4"). TANPA BGM.
VO 100% mulai frame 0, tidak diubah (hanya puncaknya kena limiter master -1 dBFS). SFX entrance + aksi = 20% volume VO (-14 dB), SFX transisi = 15% (-16,5 dB); tiap kelas dibatasi per jendela 0,4 dtk
ke angka itu, total SFX ≤ 20%. Maks 3 bunyi barengan (suasana dihitung 1, tidak dihentikan). Limiter master true-peak -1 dBFS dicek SETELAH encode AAC. VO stereo dirata-rata (JANGAN -ac 1: +3 dB)."""
import json, os, re, subprocess, tempfile
from collections import Counter
import numpy as np, pyloudnorm as pyln
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d
from scipy.signal import resample_poly
SR, FPS, TOTAL = 48000, 30, 2162; N = TOTAL * SR // FPS
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P = lambda *a: os.path.join(ROOT, *a)
A20, A15 = 20 * np.log10(.20), 20 * np.log10(.15); REL = {'ent': A20, 'aksi': A20, 'trans': A15, 'amb': A20}; BUS = {'ent': 0, 'aksi': 0, 'amb': 0, 'trans': 1}; CAPS = [A20, A15]
db = lambda x: 20 * np.log10(max(x, 1e-9)); rng = np.random.default_rng(19)
def dec(p, ch): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float).reshape(-1, ch)
fit = lambda x: np.concatenate([x[:N], np.zeros((max(0, N - len(x)), 2))])
vo2 = dec(P('public/voiceover.m4a'), 2); V = fit(vo2); v = V.mean(1); meter, sm = pyln.Meter(SR, block_size=0.4), pyln.Meter(SR, block_size=0.1); VO_L, VO_M = meter.integrated_loudness(vo2), meter.integrated_loudness(vo2.mean(1))
def kw(x):
    x = x.copy()
    for f in meter._filters.values(): x = f.apply_filter(x)
    return x
cues = json.load(open(P('data/sfx_cues.json')))['cues']; cnt = Counter(c['file'] for c in cues); seen = Counter(); lib = {n: dec(P('public/sfx', n + '.wav'), 2).mean(1) for n in cnt}; items = []
def loop(x, n):
    k = min(int(0.25 * SR), len(x) // 3); y = x.copy()
    while len(y) < n: q = np.linspace(0, 1, k); y = np.concatenate([y[:-k], y[-k:] * np.sqrt(1 - q) + x[:k] * np.sqrt(q), x[k:]])
    return y[:n]
for c in cues:
    x = lib[c['file']]; x = x[::-1] if c['rev'] else x; x = x[int(c['off'] * SR):]; x = loop(x, int(c['dur'] * SR)) if c['cls'] == 'amb' else x[:int(c['dur'] * SR)] if c['dur'] else x
    nz = np.where(np.abs(x) > 1e-4)[0]; x = x[:nz[-1] + 1] if len(nz) else x; k = seen[c['file']]; seen[c['file']] += 1
    if k and c['cls'] != 'amb': x = resample_poly(x, int(round(100 / (1 + (0.03 + 0.05 * rng.random()) * (1 if k % 2 else -1)))), 100)  # variasi nada ±3-8%
    items.append({**c, 'x': x, 'a': c['frame'] / FPS, 'b': c['frame'] / FPS + len(x) / SR})
items.sort(key=lambda i: i['a']); PRIO = {'aksi': 2, 'trans': 1, 'ent': 0, 'amb': 9}
for i, it in enumerate(items): it['i'] = i
for i, it in enumerate(items):  # maks 3 barengan: yang prioritasnya rendah / paling lama berbunyi dihentikan
    while True:
        on = [o for o in items if o is not it and o['a'] <= it['a'] + 1e-4 and o['b'] > it['a'] + 1e-4 and (o['cls'] == 'amb' or o['i'] < i)]; act = [o for o in on if o['cls'] != 'amb']
        if len(act) + (it['cls'] == 'amb' or len(on) > len(act)) < 3 or not act: break
        min(act, key=lambda o: (PRIO[o['cls']], o['a']))['b'] = it['a']
bus = [np.zeros(N), np.zeros(N)]
for it in items:
    x = it['x'][:int((it['b'] - it['a']) * SR)].copy()
    if len(x) < 480: continue
    L = sm.integrated_loudness(np.concatenate([x, np.zeros(max(0, SR // 2 - len(x)))])); x *= 10 ** ((VO_M + REL[it['cls']] + it['g'] - L) / 20) if np.isfinite(L) else 0
    fi, fo = (int(it['fade'] / FPS * SR),) * 2 if it.get('fade') and it['cls'] == 'amb' else (min(int(SR * 0.004), len(x) // 4), min(int(3 / FPS * SR), len(x) // 3)); x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo)
    i0 = int(it['a'] * SR); m = min(len(x), N - i0); bus[BUS[it['cls']]][i0:i0 + m] += x[:m]
VR = np.sqrt(np.mean(kw(vo2.mean(1)) ** 2)); H, WN = int(0.05 * SR), int(0.4 * SR); cen = np.arange(0, N, H)
def win(x): c = np.concatenate([[0], np.cumsum(kw(x) ** 2)]); a, b = np.maximum(0, cen - WN // 2), np.minimum(N, cen + WN // 2); return np.sqrt((c[b] - c[a]) / (b - a))
def cap(x, lim, ref):
    g = np.minimum(1, VR * 10 ** ((lim - 0.15) / 20) / np.maximum(win(ref), 1e-9)); g = np.minimum.reduce([np.roll(g, s) for s in range(-4, 5)]); return x * np.interp(np.arange(N), cen, g)
for _ in range(4):
    bus = [cap(b, c, b) for b, c in zip(bus, CAPS)]; tot = bus[0] + bus[1]; bus = [cap(b, CAPS[0], tot) for b in bus]
sfx = bus[0] + bus[1]; sw = win(sfx); w1 = win(bus[1])
raw = V + sfx[:, None]; up = lambda x: np.abs(resample_poly(x, 4, 1, axis=0)).max(1).reshape(-1, 4).max(1)[:N]; pk = up(raw); ceil = 10 ** (-1.2 / 20)
for _ in range(5):
    need = minimum_filter1d(np.minimum(1, ceil / np.maximum(pk, 1e-9)), size=2 * int(0.004 * SR) + 1); gl = np.empty(N); cur, rc = 1.0, np.exp(-1 / (0.06 * SR))
    for i, q in enumerate(need.tolist()): cur = q if q < cur else q + (cur - q) * rc; gl[i] = cur
    mix = raw * gl[:, None]; wavfile.write(P('public/mix_final.wav'), SR, np.round(mix * 32767).astype(np.int16)); tmp = os.path.join(tempfile.gettempdir(), f'mixchk_{os.getpid()}.m4a')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', P('public/mix_final.wav'), '-c:a', 'aac', '-b:a', '320k', tmp], check=True)
    er = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', tmp, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; TP = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', er)[-1]); os.remove(tmp)
    if TP <= -1.0: break
    ceil *= 10 ** ((-1.05 - TP) / 20)
wavfile.write(P('data/_sfx_bus.wav'), SR, np.round(sfx * 32767).astype(np.int16))
lim = gl[np.abs(v) > 0.02]; mxs = max(sum(i['a'] <= t < i['b'] - 1e-6 for i in items if i['cls'] != 'amb') + any(i['a'] <= t < i['b'] for i in items if i['cls'] == 'amb') for t in np.arange(0, N / SR, 0.01)); w = int(sw.argmax())
quiet = [(i['n'], i['event'], i['file']) for i in items if i['cls'] != 'amb' and db(max(sw[k] for k in range(int(i['event'] * 20 / FPS), min(len(cen), int(i['event'] * 20 / FPS) + 4))) / VR) < -32]
head = [f'# SFX MAP video Stop PMO 30 hari v4 | VO {VO_L:.1f} LUFS (100%, mulai frame 0) | TANPA BGM | durasi {N / SR:.2f} dtk = {TOTAL} frame',
        f'# master {meter.integrated_loudness(mix):.1f} LUFS, true-peak {TP:.1f} dBFS setelah AAC (batas -1) | limiter: median {db(np.median(lim)):.2f} dB, terdalam {db(lim.min()):.2f} dB, aktif > 0,5 dB di {100 * np.mean(lim < 10 ** (-0.5 / 20)):.1f}% waktu bicara',
        f'# terukur per jendela 0,4 dtk: SFX terkeras {100 * sw.max() / VR:.1f}% VO di {cen[w] / SR:.1f} dtk (batas 20%), transisi terkeras {100 * w1.max() / VR:.1f}% (batas 15%) | maks barengan {mxs} | {len(items)} cue, {len(cnt)} file',
        '# kolom: jenis | file | frame kejadian (detik) | penyesuaian dari level dasar jenisnya | panjang bunyi | keterangan', '# jenis: entrance/aksi = 20% volume VO, transisi = 15%, suasana = kelas aksi yang sengaja lebih pelan', '']
out = head[:]; SH = json.load(open(P('data/shots.json')))
for s in SH:
    out += ['', f"SHOT {s['n']} (frame {s['start']}-{s['end'] - 1}): {s['text']}"]
    for it in sorted((i for i in items if i['n'] == s['n']), key=lambda i: i['event']):
        out.append(f"  {dict(ent='entrance 20%', aksi='aksi 20%', trans='transisi 15%', amb='suasana')[it['cls']]:12s} | {it['file'] + '.wav':22s} | frame {it['event']:4d} ({it['event'] / 30:5.2f}s) | {it['g']:+.1f} dB | {it['b'] - it['a']:.2f}s | {it['note']}" + (f"  [BELUM ADA: {it['missing']}, ini pengganti sementara]" if it.get('missing') else ''))
open(P('preview/sfx_map.txt'), 'w').write(re.sub(r'([Bb])okep', r'\1ok*p', '\n'.join(out)) + '\n')
print('\n'.join(head[:3])); print('cue sangat pelan (< 2,5% VO):', quiet); print('cue berhenti sebelum 0,07 dtk / sebelum kejadian:', [(i['n'], i['event'], i['file']) for i in items if i['b'] - i['a'] < 0.07 or i['b'] < i['event'] / FPS + 0.05])
