"""Suara lengkap: dialog (bisikan keras shot 21-31) + ambience + SFX sintesis, tanpa musik → public/audio/mix.wav (−14 LUFS, puncak ≤ −1 dBTP).
Semua waktu dibaca dari src/data/timing.json; angka di sini = kejadian di src/shots/*. Tidak ada berkas suara dari luar."""
import json, os, sys, numpy as np, soundfile as sf, pyloudnorm as pyln
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, resample_poly, lfilter
from scipy.linalg import solve_toeplitz
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); SR = 48000
T = json.load(open('src/data/timing.json')); FPS = T['fps']; N = int(T['frames'] / FPS * SR); S = {s['n']: s for s in T['shots']}
t0 = lambda n: S[n]['from_'] / FPS
d = lambda n: S[n]['dur'] / FPS
w = lambda n, i: S[n]['words'][i][1] / FPS
rng = np.random.default_rng(7); db = lambda x: 10 ** (x / 20)
bp = lambda x, a, b, o=2: sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)
lp = lambda x, a, o=2: sosfilt(butter(o, a, 'low', fs=SR, output='sos'), x)
hpf = lambda x, a, o=2: sosfilt(butter(o, a, 'high', fs=SR, output='sos'), x)
tt = lambda L: np.arange(int(L * SR)) / SR
nz = lambda L: rng.standard_normal(int(L * SR))
def pink(n): x = np.fft.rfft(rng.standard_normal(n)); f = np.arange(len(x)); f[0] = 1; y = np.fft.irfft(x / np.sqrt(f), n); return y / y.std()
def env(L, a, r, c=4.0): t = tt(L); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t * c / max(r, 1e-3))
norm = lambda x, p=1.0: x / (np.abs(x).max() + 1e-9) * p
IR = {k: norm(bp(nz(L), 200, hi) * np.exp(-tt(L) * c)) for k, L, hi, c in [('kecil', .35, 7000, 16), ('lorong', .9, 5000, 7), ('beku', 2.4, 2600, 2.4)]}
def rev(x, k='kecil', m=.25): y = fftconvolve(x, IR[k])[:len(x) + SR // 2]; y = y / (np.abs(y).max() + 1e-9) * np.abs(x).max(); z = np.zeros(len(y)); z[:len(x)] = x * (1 - m * .4); return z + y * m
# ------------------------------------------------------------------ bunyi (mono, puncak ±1)
def drop(f=900, L=.32, up=1.5): t = tt(L); fr = f * (1 + (up - 1) * (1 - np.exp(-t * 60))); x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 26) * np.minimum(1, t / .002); x[:240] += nz(.005)[:240] * .25; return norm(rev(x, 'kecil', .3))
def bucket(f): t = tt(.7); x = np.sin(2 * np.pi * f * t * (1 + .12 * (1 - np.exp(-t * 40)))) * np.exp(-t * 11) + .45 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 17) + .25 * np.sin(2 * np.pi * f * .5 * t) * np.exp(-t * 9); x *= np.minimum(1, t / .002); y = np.zeros(len(t)); s = lp(nz(.12), 5000) * env(.12, .001, .09); y[:len(s)] = s * .22; return norm(rev(x + y, 'kecil', .35))
def tik(f=2600): t = tt(.07); return norm(np.sin(2 * np.pi * f * t) * np.exp(-t * 95) + .4 * np.sin(2 * np.pi * f * 1.52 * t) * np.exp(-t * 140))
def ding(): t = tt(1.1); x = sum(a * np.sin(2 * np.pi * f * np.maximum(0, t - o)) * np.exp(-np.maximum(0, t - o) * c) * (t >= o) for f, a, c, o in [(1318, 1, 5, 0), (2637, .25, 8, 0), (1760, .9, 4.5, .11), (3520, .2, 8, .11)]); return norm(rev(x, 'kecil', .25))
def thud(f=80, L=.3, n=.5, hi=1400): t = tt(L); x = np.sin(2 * np.pi * (f * t + f * .35 * (1 - np.exp(-t * 40)) / 40)) * np.exp(-t * 22) + n * lp(nz(L), hi) * np.exp(-t * 45); return norm(x * np.minimum(1, t / .002))
def wood(f=420, L=.22): t = tt(L); x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * c) for k, a, c in [(1, 1, 38), (2.32, .5, 60), (3.9, .3, 90)]) + .5 * bp(nz(L), 700, 5000) * np.exp(-t * 130); return norm(rev(x * np.minimum(1, t / .001), 'kecil', .2))
def cloth(L=.35, lo=500, hi=4500): t = tt(L); return norm(bp(nz(L), lo, hi) * np.sin(np.pi * np.clip(t / L, 0, 1)) ** 1.6 * (.75 + .25 * np.sin(t * 90)))
def sweep(L, f0, f1, q=.5):
    n = int(L * SR); x = rng.standard_normal(n + 4096); hop = 1024; o = np.zeros(n + 8192); win = np.hanning(2048)
    for i in range(0, n, hop):
        f = f0 * (f1 / f0) ** (i / n); X = np.fft.rfft(x[i:i + 2048] * win if len(x[i:i + 2048]) == 2048 else np.zeros(2048)); F = np.fft.rfftfreq(2048, 1 / SR); X *= np.exp(-(np.log2(np.maximum(F, 1) / f) / q) ** 2); o[i:i + 2048] += np.fft.irfft(X)
    return o[:n] / (np.abs(o[:n]).max() + 1e-9)
def air(L=.5, f0=400, f1=1600, pk=.5): t = np.linspace(0, 1, int(L * SR)); e = np.where(t < pk, (t / pk) ** 2, ((1 - t) / (1 - pk)) ** 1.5); return norm(sweep(L, f0, f1)[:len(t)] * e)
def step(soft=1.0): return norm(thud(95, .16, .5, 900) + .25 * np.pad(cloth(.09, 800, 5000), (0, int(.16 * SR) - int(.09 * SR))) * soft)
def click(f=1900): t = tt(.06); a = norm(bp(nz(.06), f * .6, f * 2.4) * np.exp(-t * 160)); b = np.zeros(int(.14 * SR)); b[:len(a)] += a; b[int(.055 * SR):int(.055 * SR) + len(a)] += a * .55; return norm(b)
def breath(L, inn=True): t = np.linspace(0, 1, int(L * SR)); e = np.sin(np.pi * t ** (.75 if inn else .5)) ** 1.4; x = bp(nz(L), 500 if inn else 300, 5200 if inn else 2600) + .5 * bp(nz(L), 1500, 2700); return norm(x[:len(t)] * e)
def creak(L=.8): t = tt(L); f = 210 + 90 * np.sin(2 * np.pi * .8 * t + .4) + 30 * np.sin(2 * np.pi * 5 * t); p = np.cumsum(f) / SR; x = np.sign(np.sin(2 * np.pi * p)) * (.5 + .5 * np.sin(2 * np.pi * 17 * t)); return norm(bp(x, 350, 2600) * np.sin(np.pi * t / L) ** .8)
def ceramic(f=2300): t = tt(.3); return norm(sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * c) for k, a, c in [(1, 1, 26), (1.47, .6, 30), (2.31, .45, 42), (3.2, .2, 60)]) * np.minimum(1, t / .0008))
def slide(L=.4): t = np.linspace(0, 1, int(L * SR)); return norm(bp(nz(L), 900, 4200)[:len(t)] * np.sin(np.pi * t) ** .8 * (.7 + .3 * np.sin(t * 160)))
def roller(L): t = tt(L); return norm(bp(nz(L), 250, 2600) * (.55 + .45 * np.abs(np.sin(2 * np.pi * 3.4 * t))) * np.minimum(1, np.minimum(t / .12, (L - t) / .15)) + .35 * lp(nz(L), 300))
def flow(L, rate=30, lo=500, hi=1700):
    n = int(L * SR); o = np.zeros(n + SR)
    for i in rng.uniform(0, L, rng.poisson(rate * L)):
        f = rng.uniform(lo, hi); q = tt(.09); b = np.sin(2 * np.pi * (f * q + f * 3.5 * q * q)) * np.exp(-q * 42) * np.minimum(1, q / .003) * rng.uniform(.2, 1); j = int(i * SR); o[j:j + len(b)] += b
    o = o[:n]; return norm(o + .16 * bp(rng.standard_normal(n), 700, 5000) * np.abs(o).max())
def gulp(): t = tt(.2); f = 210 - 90 * np.sin(np.pi * t / .2); return norm(lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .2) ** 1.5 + .2 * lp(nz(.2), 700), 900))
def whup(): L = .5; a = air(.36, 260, 2600, .93); b = thud(62, .3, .35, 700); o = np.zeros(int(.7 * SR)); o[:len(a)] += a * .8; i = int(.335 * SR); o[i:i + len(b)] += b; return norm(o)
def plaster(): t = tt(.16); return norm(bp(nz(.16), 1500, 7000) * np.exp(-t * 40) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 70 * t))))
def slap(): t = tt(.18); return norm(bp(nz(.18), 250, 3600) * np.exp(-t * 55) + .7 * np.sin(2 * np.pi * 150 * t) * np.exp(-t * 40))
def zipend(): L = .62; t = tt(L); r = np.sign(np.sin(2 * np.pi * np.cumsum(60 + 50 * t / L) / SR)); z = bp(nz(L) * (.4 + .6 * (r > 0)), 1800, 8000) * np.minimum(1, np.minimum(t / .05, (L - t) / .02)); o = np.zeros(int(.8 * SR)); o[:len(z)] = norm(z) * .55; k = click(2600); o[len(z):len(z) + len(k)] += k; return norm(o)
def glowup(): t = tt(1.6); x = sum(a * np.sin(2 * np.pi * f * t) for f, a in [(220, 1), (330, .6), (440, .5), (660, .25)]); return norm(rev(x * np.minimum(1, t / .35) * np.exp(-np.maximum(0, t - .35) * 2.6), 'lorong', .35))
# ------------------------------------------------------------------ dialog: bisikan keras shot 21-31
vo, sr = sf.read('public/vo/dialog.wav'); assert sr == SR; vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
def whisper(x):
    """ganti getaran pita suara dengan desis (LPC), sisakan sedikit suara asli supaya katanya tetap jelas"""
    y = resample_poly(x, 1, 2); sr2 = SR // 2; pre = lfilter([1, -.95], [1], y); L, H = 720, 180; win = np.hanning(L); o = np.zeros(len(y) + L); nn = np.random.default_rng(3).standard_normal(len(y) + L)
    for i in range(0, len(y) - L, H):
        s = pre[i:i + L] * win; r = np.correlate(s, s, 'full')[L - 1:L + 26]
        if r[0] < 1e-7: continue
        r[0] *= 1.0005; a = solve_toeplitz(r[:-1], r[1:]); g = np.sqrt(max(r[0] - a @ r[1:], 1e-12) / (win ** 2).sum()); e = nn[i:i + L] * g; o[i:i + L] += lfilter([1], np.r_[1, -a], e) * win
    o = o[:len(y)] / 1.5; o = lfilter([1], [1, -.72], o); o = resample_poly(o, 2, 1)[:len(x)]; o = np.pad(o, (0, len(x) - len(o))); o = hpf(o, 260)
    act = np.abs(x) > .02; k = np.sqrt((x[act] ** 2).mean() / ((o[act] ** 2).mean() + 1e-12)); return o * k * .92 + hpf(x, 330) * .30
WH = [(21, 25), (30, 31)]
for a, b in WH: i, j = int(t0(a) * SR), int((t0(b) + d(b)) * SR); seg = whisper(vo[i:j]); f = 200; seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f); vo[i:j] = seg
# kompresor lembut dialog supaya tiap kalimat sama jelasnya
e = np.sqrt(lfilter([1 - np.exp(-1 / (.018 * SR))], [1, -np.exp(-1 / (.018 * SR))], vo ** 2) + 1e-10); lv = 20 * np.log10(e); gr = -np.maximum(0, lv + 25) * .5; vo = vo * db(gr)
met = pyln.Meter(SR); vo *= db(-16.5 - met.integrated_loudness(vo))
if '--vo' in sys.argv: sf.write('/tmp/claude-0/s/082169760025/scratchpad/vo_olah.wav', vo, SR)
# ------------------------------------------------------------------ ambience
t = np.arange(N) / SR
def curve(*k): x = [p[0] for p in k]; y = [p[1] for p in k]; return np.interp(t, x, y)
gate = lambda a, b, r=.05: np.clip(np.minimum((t - a) / r + .5, (b - t) / r + .5), 0, 1)
def rain(seed, dens):
    r = np.random.default_rng(seed); x = np.fft.rfft(r.standard_normal(N)); f = np.fft.rfftfreq(N, 1 / SR); x *= 1 / np.sqrt(np.maximum(f, 40)) * np.exp(-(np.log2(np.maximum(f, 20) / 2600) / 2.3) ** 2); b = np.fft.irfft(x, N); b /= b.std(); o = np.zeros(N + SR)
    k = int(dens * N / SR); P = r.integers(0, N, k); A = r.exponential(.35, k); Q = r.integers(0, 24, k); bank = []
    for i in range(24): q = np.arange(int(.03 * SR)) / SR; ff = 700 + 160 * i; bank.append(np.sin(2 * np.pi * ff * q) * np.exp(-q * (170 + 12 * i)))
    for p, a, q in zip(P, A, Q): o[p:p + len(bank[q])] += bank[q] * a
    return b * .8 + o[:N] / (o.std() + 1e-9) * .55
RL, RR = rain(11, 260), rain(12, 260); hv = np.stack([lp(rain(13, 420), 3800), lp(rain(14, 420), 3800)], 1); base = np.stack([RL, RR], 1)
q34, q35 = t0(34), t0(35)
g = curve((0, 1), (t0(3) - .01, 1), (t0(3), 1.45), (t0(4) - .01, 1.45), (t0(4), 1), (t0(17) - .02, 1), (t0(17), 1.2), (t0(17) + .8, 1.9), (t0(18) - .01, 1.7), (t0(18), .85), (t0(26), .8), (t0(29), .85), (t0(30) - .01, 2.1), (t0(30), .85), (t0(32) + .6, .8), (q34 - .25, .6), (q34 + .12, 0), (q35 - .1, 0), (q35 + .7, .5), (t0(38), .34), (t0(39) + .1, .26), (t0(40) - .1, .1), (t0(40) + .25, 0), (N / SR, 0))
six = gate(t0(6), t0(7), .06); amb = base * (g * (1 - six))[:, None] + hv * (curve((t0(17), 0), (t0(17) + .8, .8), (t0(18) - .01, .8), (t0(18), 0)) + curve((t0(29), 0), (t0(30) - .01, .9), (t0(30), 0)))[:, None]
amb = amb / base.std() * db(-37)
mu = np.stack([fftconvolve(lp(base[:, c], 420, 3), IR['beku'])[:N] for c in (0, 1)], 1); amb += mu / mu.std() * db(-36.5) * six[:, None] # beku: diredam & bergaung
room = np.stack([lp(pink(N), 500), lp(pink(N), 500)], 1); amb += room * db(-55) * curve((0, 1), (q34, 1), (q34 + .1, .25), (q35, .25), (q35 + .2, 1), (t0(55) - .2, 1), (t0(55) + .5, .12), (t0(56) - .2, .12), (t0(56) + .4, 1), (N / SR, 1))[:, None]
fr = sum(a * np.sin(2 * np.pi * f * t) for f, a in [(50, 1), (100, .8), (150, .35), (250, .12)]) + .3 * lp(pink(N), 400); amb += (fr * db(-52) * curve((t0(40) - .1, 0), (t0(40) + .3, 1), (t0(55) - .1, 1), (t0(55) + .4, .1), (t0(56) - .2, .1), (t0(56) + .3, 1), (t0(60) - .01, 1), (t0(60), .35), (N / SR, .35)))[:, None] # kulkas
# dengung TV (mati seketika di shot 10), kulkas dapur samar, dengung rendah naik 26-31 berhenti di shot 32
tv_off = t0(10) + w(10, 3) - .02; hum = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(100, 1, 0), (200, .5, 1), (300, .22, 2)]) + .5 * bp(pink(N), 300, 1400)
amb += (hum * db(-45) * (t < tv_off) * (1 - .75 * six) * curve((0, .55), (t0(4) - .01, .55), (t0(4), 1.2), (t0(5) - .01, 1.2), (t0(5), .6), (t0(10) - .01, .8), (t0(10), 1.5), (N / SR, 1.5)))[:, None]
a32 = t0(32) + w(32, 1) + .18; F = curve((t0(26), 41), (t0(28), 50), (t0(30), 68), (a32, 74)); ph = 2 * np.pi * np.cumsum(F) / SR; low = np.sin(ph) + .55 * np.sin(2 * ph) + .3 * np.sin(3 * ph + .4) + .25 * bp(pink(N), 90, 260)
amb += (low * db(-32) * curve((t0(26) - .01, 0), (t0(26) + .5, .22), (t0(28), .55), (t0(30) - .05, 1.15), (t0(30) + .2, .65), (a32 - .01, .6), (a32, 0)) * (1 + .12 * np.sin(2 * np.pi * 5.2 * t)))[:, None]
wh = bp(rng.standard_normal(N), 160, 1100) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 6.3 * t))); amb += (wh / wh.std() * db(-47) * curve((t0(26) + .8, 0), (t0(26) + 1.6, .8), (t0(28), 1), (t0(29) + .8, 1.5), (t0(30) - .02, 1.6), (t0(30), 0)))[:, None] # roda koper samar
# ------------------------------------------------------------------ SFX: (detik, bunyi, dB puncak, pan)
Q = []; add = lambda at, x, v, p=0.0: Q.append((at, x, v, p))
def at(n, s, x, v, p=0.0): add(t0(n) + s, x, v, p)
at(2, .52, click(2400), -27); at(3, .57, thud(70, .4, .7, 900), -20, -.2); at(3, .12, cloth(.45), -31, -.2)
for k in range(3): at(5, .143 + k * .571, thud(130, .14, .9, 1800), -25, .35)
at(5, w(5, 4), thud(130, .14, .9, 1800), -25, .35)
add(t0(7) - .335, whup(), -13)
for k, v in enumerate([.36, .41, .47, .52, .6, .68]): at(7, v, drop(500 + 130 * (k * 5 % 6), .2, 1.2), -31 - k % 3, .2 + .08 * k)
n8 = 15; st8 = (d(8) - .42) / n8
for i in range(n8): at(8, .06 + i * st8, tik(1700 + 95 * i), -24, .35 - .03 * i)
at(8, .06 + n8 * st8, ding(), -18)
add(tv_off - .015, click(1700), -17, .15); x = tt(.25); add(tv_off, norm(np.sin(2 * np.pi * (900 * x - 1500 * x * x)) * np.exp(-x * 26)), -33)
for i in range(3): at(11, .12 + i * .3, step(), -27, .1 + .15 * i)
for i in range(4): at(12, .4 + i * .21, cloth(.16, 700, 5000), -36, -.15)
for i in range(4): at(15, .185 + i * .3696, wood(700, .1), -24, .3)
at(16, 1.18, gulp(), -23, .3); at(16, .55, cloth(.22), -34, -.2)
at(17, .1, flow(d(17) - .1, 14, 300, 900), -34)
at(18, .02, creak(.85), -28, -.3); at(18, .05, cloth(.3), -36, -.2)
at(20, 0, cloth(.32), -29, -.1); at(21, .25, cloth(.25), -36, .3); at(22, .02, cloth(.2), -30, .2); at(23, w(23, 2) - .12, cloth(.2), -33, .3)
at(24, .02, slide(.3), -33); at(25, w(25, 2) + .1, step(), -28, .35); at(25, w(25, 2) + .34, step(), -30, .4)
at(27, .12, zipend(), -21)
for i in range(13): at(28, .12 + i * .092, tik(1500 + 70 * i), -25, -.3 + .05 * i)
for i in range(8, 26): at(29, i * .045 - .35, tik(2000 + 60 * i), -26 + (i - 8) * .12, .2)
at(29, .5, air(1.2, 200, 1500, .9), -27); at(30, 0, cloth(.28), -30, -.2)
add(a32 - .008, wood(300, .26), -16, .15); at(32, a32 - t0(32) + .14, wood(520, .12), -26, .15)
at(33, .25, cloth(.8, 350, 3000), -29); at(33, w(33, 3) + .22, thud(75, .3, .5, 700), -23)
at(34, .06, breath(1.05, True), -29); at(34, 1.18, breath(.75, False), -31); at(34, 1.98, breath(.95, True), -28); at(34, 3.0, breath(.8, False), -31); at(34, 3.42, drop(760, .5, 1.45), -18)
at(36, .95, breath(.9, False), -37); at(37, .15, cloth(.5), -39, .2)
at(39, .1, creak(1.1), -31); at(39, d(39) - .37, thud(90, .22, .7, 1200), -23); at(39, d(39) - .33, click(1500), -27)
# dapur: tetes bocor (jarang, tidak menimpa awal kata), kuas, sendok beradu gelas
tm = t0(40) + .22; k = 0
while tm < t0(57) - .3:
    n = next(q['n'] for q in T['shots'] if q['from_'] / FPS <= tm < (q['from_'] + q['dur']) / FPS)
    if n not in (45, 46, 47, 50, 51, 55): add(tm, drop([820, 690, 910, 760][k % 4], .34, 1.45), -22.5 - (k % 3), [.35, .5, .25][k % 3])
    k += 1; tm += [1.12, 1.43, .97, 1.61, 1.24][k % 5]
at(40, .62, ceramic(2500), -29, -.1); at(40, .78, ceramic(2740), -31, -.1); at(40, 1.62, ceramic(2480), -33, .15)
for i in range(3): at(41, .06 + i * .25, step(), -28, -.2 + .15 * i)
at(41, w(41, 2) + .05, cloth(.45), -31, .1); at(42, .35, slide(.25), -36, .3)
at(43, 0, roller(d(43)), -24, .2); at(44, w(44, 2) - .1, flow(d(44) - w(44, 2) + .1, 34, 420, 1500), -25)
for i, f in enumerate([392, 494, 587]):
    b = w(45, [0, 4, 7][i])
    for h, v in ((0, -17), (.55, -20)): at(45, b + h, bucket(f), v, [-.45, 0, .45][i])
for i, h in enumerate([w(46, 1) + .12, w(46, 2) + .1, w(46, 3) + .05, w(46, 5) + .1]): at(46, h, drop(640 + 60 * i, .3, 1.35), -21); at(46, h + .02, plaster(), -25, .1); at(46, h + .42, thud(240, .09, .9, 3000), -31)
at(47, 0, flow(d(47) + .05, 60, 300, 1300), -19); at(47, 0, norm(lp(nz(d(47)), 900) * np.minimum(1, tt(d(47)) / .25)), -27)
at(49, 0, flow(d(49), 22, 420, 1500), -28)
a50 = w(50, 4) - .15; at(50, 0, norm(hum[:int(a50 * SR)] * np.minimum(1, tt(a50)[:int(a50 * SR)] / .05)), -36); at(50, a50 - .05, roller(1.15), -21, 0); at(50, a50 + .9, thud(90, .2, .6, 900), -28, .3)
at(51, .05, air(d(51) - .1, 300, 1100, .75), -29)
for i in range(9): at(51, i * .05 + .05, tik(1400 + 60 * i), -33, -.4 + .1 * i)
at(52, w(52, 3) - .1, cloth(.2), -34, -.2); at(53, 0, cloth(.3), -31)
for i, a in enumerate([.35, 1.0, 1.65, 2.3, 2.95]): at(53, a + .56, drop(420, .14, 1.05), -33, -.3)
at(54, .02, cloth(.35), -35); at(55, 2.35, drop(700, .5, 1.4), -34, .4); at(56, w(56, 3) - .1, air(.5, 500, 900, .5), -37)
at(57, w(57, 3) - .3, cloth(.4), -33, .3); at(57, w(57, 4), tik(2100), -25, .2)
at(58, w(58, 3) + .02, cloth(.16, 500, 4000), -29, .3); at(58, w(58, 3) + .1, slap(), -19); at(58, w(58, 4) + .05, tik(1700), -29)
at(59, w(59, 4) - .15, air(.28, 700, 2200, .8), -31); at(59, w(59, 4) + .06, click(2100), -21); at(59, w(59, 4) + .1, tik(1500), -26)
for i, tq in enumerate([.55, 2.2, 4.3, 6.9, 9.2, 13.4]): add(t0(60) + tq, drop([700, 820, 640][i % 3], .5, 1.4), -36, .5) # sisa tetes dari dapur, jauh
at(60, .45, cloth(.25), -36, .1); at(62, .1, cloth(.75, 350, 3600), -28, -.1); at(62, 1.02, thud(85, .22, .8, 900), -28, -.3)
at(63, .02, wood(340, .2), -24); at(63, .42, slide(.35), -33, .25); at(63, .76, ceramic(2350), -29, .25); at(63, 1.02, ceramic(2600), -32, -.25)
at(64, .1, air(2.2, 160, 620, .85), -31); at(64, w(64, 5) + .08, glowup(), -23)
fx = np.zeros((N + 3 * SR, 2))
for a, x, v, p in Q: i = max(0, int(a * SR)); th = (p + 1) * np.pi / 4; fx[i:i + len(x), 0] += x * db(v) * np.cos(th) * 1.414; fx[i:i + len(x), 1] += x * db(v) * np.sin(th) * 1.414
fx = fx[:N] * db(5)
# ------------------------------------------------------------------ mix: ambience & SFX menunduk di bawah dialog
ve = np.sqrt(np.convolve(vo ** 2, np.ones(2400) / 2400, 'same')); act = np.clip(ve / db(-34), 0, 1); k = np.exp(-1 / (.09 * SR)); act = np.maximum(act, lfilter([1 - k], [1, -k], act)); act = sosfiltfilt(butter(1, 6, 'low', fs=SR, output='sos'), act).clip(0, 1)
bus = amb * db(6) * (1 - .37 * act)[:, None] + fx * (1 - .30 * act)[:, None]
mix = vo[:, None] + bus; L0 = met.integrated_loudness(mix); mix *= db(-14.0 - L0)
def limit(x, ceil):
    u = resample_poly(x, 4, 1, axis=0); pk = np.abs(u).max(1).reshape(-1, 4).max(1)[:len(x)]; need = np.minimum(1, ceil / np.maximum(pk, 1e-9)); W = int(.004 * SR); from_ = np.lib.stride_tricks.sliding_window_view(np.pad(need, (W, W), constant_values=1), 2 * W + 1).min(1); r = np.exp(-1 / (.06 * SR)); o = np.empty_like(from_); c = 1.0
    for i, v in enumerate(from_): c = v if v < c else 1 - (1 - c) * r if (1 - (1 - c) * r) < v else v; o[i] = c
    h = np.hanning(2 * W // 2 + 1); h /= h.sum(); return x * np.convolve(o, h, 'same')[:, None]
for _ in range(3): mix = limit(mix, db(-1.6)); mix *= db(-14.0 - met.integrated_loudness(mix)) if _ < 2 else 1
fo = int(.35 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** .7
sf.write('public/audio/mix.wav', mix, SR, subtype='PCM_24'); np.save('/tmp/claude-0/s/082169760025/scratchpad/bus.npy', np.stack([vo, bus.mean(1)], 1).astype(np.float32))
pk = 20 * np.log10(np.abs(resample_poly(mix, 4, 1, axis=0)).max()); print(f'mix {len(mix)/SR:.2f} s  {met.integrated_loudness(mix):.1f} LUFS  puncak {pk:.1f} dBTP  {len(Q)} bunyi')
# laporan: selisih dialog vs lain-lain per shot
for s in T['shots']:
    i, j = int(s['from_'] / FPS * SR), int((s['from_'] + s['dur']) / FPS * SR); v = vo[i:j]; b = bus[i:j].mean(1); m = np.abs(v) > db(-34); r = lambda z: 20 * np.log10(np.sqrt((z ** 2).mean()) + 1e-9)
    if m.any(): D = r(v[m]) - r(b[m]); print(f"{s['n']}:{D:.0f}", end='! ' if D < 11 else ' ')
print()
