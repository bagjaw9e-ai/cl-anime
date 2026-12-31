"""Susun dialog dari public/vo/L*.flac + raw.json: rapatkan jeda, potong per shot → public/vo/dialog.wav, src/data/timing.json, public/env.json (amplop mulut per frame).
Panjang shot = frasa + jeda. Waktu kata dari WordBoundary TTS (dikoreksi ke awal bunyi), bukan tebakan. TEMPO = percepatan rata tanpa ubah nada."""
import json, os, re, subprocess, sys, numpy as np, soundfile as sf
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); SR, FPS = 48000, 30
TEMPO = float(os.environ.get('TEMPO', '1.0'))
RAW = json.load(open('public/vo/raw.json'))
src = open('src/data/script.ts').read()
SH = [(int(n), float(d), l or None, w or None, (t or '')) for n, d, l, w, t in re.findall(r"S\((\d+), ([\d.]+)(?:, '(L\d+)', '(\w+)', '((?:[^'\\]|\\.)*)')?", src)]
assert [s[0] for s in SH] == list(range(1, 65)), len(SH)
PRE = {37: 0.62, 61: 0.35, 35: 0.3, 64: 0.25, 6: 0.3, 17: 0.25, 26: 0.3, 40: 0.35, 52: 0.15}      # diam sebelum bicara (detik)
POST = {10: 0.35, 11: 0.2, 31: 0.3, 32: 0.35, 33: 0.3, 34: 0.75, 36: 0.35, 38: 0.55, 47: 0.3, 51: 0.35, 56: 0.45, 59: 0.4, 61: 0.3, 62: 0.15, 63: 0.4, 64: 1.0, 21: 0.15}
MID = {34: 0.85, 55: 0.8, 45: 0.42, 6: 0.3, 62: 0.35, 35: 0.32, 60: 0.35, 50: 0.3}              # jeda antar kalimat di dalam satu shot
MUTE = {39: 1.8}
def load(l):
    x, sr = sf.read(f'public/vo/{l}.flac'); assert sr == SR
    wb = RAW[l]['wb']
    if TEMPO != 1:
        p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'public/vo/{l}.flac', '-af', f'atempo={TEMPO}', '-f', 'f32le', '-'], capture_output=True, check=True); x = np.frombuffer(p.stdout, np.float32).astype(float); wb = [[w, a / TEMPO, d / TEMPO] for w, a, d in wb]
    return x, wb
def env(x, hop=240): n = len(x) // hop; return np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12)
words_all, shots, chunks = [], [], []; cur = 0.0; cache = {}; used = {}
for n, d0, line, who, text in SH:
    t0 = cur
    if not line: cur += MUTE[n]; shots.append(dict(n=n, t0=t0, t1=cur, words=[])); continue
    if line not in cache:
        x, wb = load(line); e = env(x); th = np.percentile(e, 98) * 10 ** (-34 / 20); cache[line] = (x, wb, e > th); used[line] = 0
    x, wb, act = cache[line]; hp = SR // 240
    tk = text.replace('...', ' ').split(); i0 = used[line]; ws = wb[i0:i0 + len(tk)]; used[line] += len(tk); assert len(ws) == len(tk), (n, tk, ws)
    raw_tk = text.split(); raw_tk = [w for w in re.sub(r'^\.\.\.', '…', text).replace('…', '...').split()]
    if len(raw_tk) != len(tk): raw_tk = tk
    # pecah frasa pada jeda > 0.1 s
    ph = [[0]]
    for i in range(1, len(ws)): (ph.append([i]) if ws[i][1] - (ws[i - 1][1] + ws[i - 1][2]) > 0.10 or re.search(r'[.!?,]$', tk[i - 1]) else ph[-1].append(i))
    cur += PRE.get(n, 0.07); W = []
    lim = lambda t: int(max(0, min(len(act) - 1, t * hp)))
    for k, p in enumerate(ph):
        a, b = ws[p[0]][1], ws[p[-1]][1] + ws[p[-1]][2]
        prev_end = (wb[i0 + p[0] - 1][1] + wb[i0 + p[0] - 1][2]) if i0 + p[0] > 0 else 0.0; nxt = wb[i0 + p[-1] + 1][1] if i0 + p[-1] + 1 < len(wb) else len(x) / SR
        # awal bunyi sebenarnya
        ia = lim(a); lo = lim(max(prev_end - 0.02, a - 0.12))
        while ia > lo and act[ia - 1]: ia -= 1
        if not act[ia]:
            while ia < lim(a + 0.18) and not act[ia]: ia += 1
        ib = lim(b); hi = lim(min(nxt - 0.015, b + 0.45)) if nxt - b > 0.02 else ib
        while ib < hi and act[min(ib + 1, len(act) - 1)]: ib += 1
        while ib > lim(b - 0.35) and not act[ib]: ib -= 1
        A = max(0, ia / hp - 0.02); B = min(len(x) / SR, max(ib / hp + 0.045, A + 0.1))
        chunks.append((cur, x[int(A * SR):int(B * SR)], who))
        for i in p: s = cur + max(0, ws[i][1] - A); W.append([raw_tk[i], s, cur + min(B - A, ws[i][1] + ws[i][2] - A)])
        W[-len(p)][1] = cur + 0.02
        cur += B - A
        if k < len(ph) - 1: cur += MID.get(n, 0.17) if re.search(r'[.!?]$', tk[p[-1]]) else 0.07
    cur += POST.get(n, 0.09 if re.search(r'[.!?]$', text) else 0.05)
    shots.append(dict(n=n, t0=t0, t1=cur, words=W, who=who))
# kunci ke frame
f = 0
for s in shots: s['f0'] = round(s['t0'] * FPS); s['f1'] = round(s['t1'] * FPS)
N = shots[-1]['f1']; out = np.zeros(int(N / FPS * SR) + SR // 10); stem = {}
for t, c, who in chunks:
    c = c.copy(); k = 240; c[:k] *= np.linspace(0, 1, k); c[-k:] *= np.linspace(1, 0, k); i = int(t * SR); stem.setdefault(who, np.zeros_like(out))[i:i + len(c)] += c
def lufs(x):
    import pyloudnorm; return pyloudnorm.Meter(SR).integrated_loudness(x)
E = {}
for who, x in stem.items():
    x *= 10 ** ((-20 - lufs(x)) / 20); out += x; h = SR // FPS; e = np.sqrt((x[:N * h].reshape(N, h) ** 2).mean(1)); r = np.percentile(e[e > 1e-3], 90); e = np.clip((e / r - 0.10) / 0.9, 0, 1) ** 0.75
    E[who] = [round(float(v), 2) for v in e]
sf.write('public/vo/dialog.wav', out[:int(N / FPS * SR)], SR, subtype='PCM_24')
json.dump(dict(fps=FPS, frames=N, tempo=TEMPO, shots=[dict(n=s['n'], from_=s['f0'], dur=s['f1'] - s['f0'], words=[[w, round(a * FPS - s['f0'], 2), round(b * FPS - s['f0'], 2)] for w, a, b in s['words']]) for s in shots]), open('src/data/timing.json', 'w'), ensure_ascii=False)
json.dump(E, open('src/data/mouth.json', 'w'))
tot = sum(s[1] for s in SH); print(f'total {N / FPS:.1f} dtk ({N} frame) · patokan brief {tot:.1f}')
print('shot yang jauh dari patokan (>35%):', [(s['n'], round((s['f1'] - s['f0']) / FPS, 1), b[1]) for s, b in zip(shots, SH) if abs((s['f1'] - s['f0']) / FPS / b[1] - 1) > .35])
