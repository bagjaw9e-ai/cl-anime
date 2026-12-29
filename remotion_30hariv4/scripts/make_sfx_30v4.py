"""7 SFX baru (disetujui user) -> public/sfx. 48 kHz mono 16-bit, puncak -3 dBFS. Semua disintesis dari nol, tanpa sampel luar.
helmet_slam, shoelace_pull, eraser_wipe, rope_strain, ahem, resto_ambience, crowd_cheer_small"""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, lfilter
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(19)
n_ = lambda d: int(SR * d)
t = lambda d: np.arange(n_(d)) / SR
flt = lambda x, f, k, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
noise = lambda d: R.standard_normal(n_(d))
def put(y, x, at): i = max(0, int(at * SR)); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] if m > 0 else 0
def env(d, pts): return np.interp(t(d), [p[0] for p in pts], [p[1] for p in pts])
def room(y, wet, d, lp=5000):
    ir = R.standard_normal(n_(d)) * np.exp(-t(d) / (d / 5)); ir = flt(ir, lp, 'lowpass'); ir /= np.sqrt(np.sum(ir ** 2)); m = len(y) + len(ir)
    return y + wet * np.fft.irfft(np.fft.rfft(y, m) * np.fft.rfft(ir, m), m)[:len(y)]
def modal(modes, d, click=0.3, cf=(3000, 9000)):
    x = sum(a * np.exp(-t(d) / k) * np.sin(2 * np.pi * f * t(d) + R.uniform(0, 6)) for f, a, k in modes); c = flt(noise(0.008), cf, 'bandpass') * np.exp(-t(0.008) / 0.002); put(x, c / np.abs(c).max() * click, 0)
    k = n_(0.0006); x[:k] *= np.linspace(0, 1, k); return x
def reso(x, f, bw):  # satu formant (resonator 2 kutub), f boleh berubah per blok 5 ms
    f = np.broadcast_to(np.asarray(f, float), (len(x),)); y = np.zeros(len(x)); z = np.zeros(2); r = np.exp(-np.pi * bw / SR); b = 240
    for i in range(0, len(x), b): a1 = -2 * r * np.cos(2 * np.pi * f[i] / SR); y[i:i + b], z = lfilter([1 + a1 + r * r], [1, a1, r * r], x[i:i + b], zi=z)
    return y
def glottis(f0, jit=0.01, breath=0.03):  # sumber suara pita suara: pulsa mirip gergaji dilunakkan + napas
    n = len(f0); j = flt(R.standard_normal(n), 30, 'lowpass'); j = j / (np.abs(j).max() + 1e-9) * jit; ph = np.cumsum(f0 * (1 + j)) / SR % 1; g = np.where(ph < 0.46, np.sin(np.pi / 2 * ph / 0.46) ** 2, np.where(ph < 0.6, np.cos(np.pi / 2 * (ph - 0.46) / 0.14) ** 1, 0)); d = flt(np.diff(g, prepend=0), 5500, 'lowpass', 1); d = d - 0.75 * np.concatenate([[0], d[:-1]]); d /= np.percentile(np.abs(d), 99.8); d = np.clip(d, -1.2, 1.2); return d + breath * R.standard_normal(n) * (0.4 + g)
def voice(src, F, bws=(80, 100, 140, 200), gs=(1, .7, .35, .18)): return sum(g * reso(src, f, bw) / (1 + 0 * bw) for f, bw, g in zip(F, bws, gs))

def helmet_slam():  # batok plastik tebal nabrak jok busa: "plak" + badan kosong helm + busa kempes, lalu pantulan kecil + kaca visor bergetar
    d = 0.75; y = np.zeros(n_(d))
    def hit(g): 
        shell = modal([(410, 1, .040), (655, .8, .032), (1010, .6, .022), (1630, .45, .014), (2480, .3, .009)], 0.3, 1.1, (1200, 6500))
        body = np.sin(2 * np.pi * np.cumsum(70 + 85 * np.exp(-t(.3) / .02)) / SR) * np.exp(-t(.3) / .055) * 1.5; pad = flt(noise(.3), (180, 1100), 'bandpass') * np.exp(-t(.3) / .04) * 1.2; return (shell + body + pad) * g
    put(y, hit(1), 0.002); put(y, hit(.22), 0.135); put(y, hit(.08), 0.205)
    for i, at in enumerate((.02, .038, .055, .075, .15, .168, .19)): put(y, modal([(2950, .5, .012), (4300, .35, .008)], .06, .5, (3500, 9000)) * .16 * .8 ** i, at)
    return np.tanh(room(y, .16, .22, 3800) * 1.3)
def shoelace_pull():  # tali kain ditarik lewat lubang sepatu: gesekan "srrrt" naik nadanya, tali kejepret kenceng di ujung
    d = 0.42; e = env(d, [(0, 0), (.02, .55), (.14, .85), (.21, 1), (.235, .12), (.3, 0), (d, 0)]); x = noise(d); y = np.zeros(n_(d)); f = env(d, [(0, 1500), (.21, 4200), (d, 4200)])
    y += (reso(x, f, 1100) * 1.0 + reso(x, f * 1.9, 1800) * .5); y /= np.abs(y).max(); rib = np.clip(np.sin(2 * np.pi * np.cumsum(env(d, [(0, 60), (.21, 150), (d, 150)])) / SR), 0, 1) ** .6; y *= e * (.45 + .55 * rib)
    put(y, modal([(230, .8, .016), (540, .5, .011), (1250, .3, .007)], .12, .9, (1500, 6000)) * .34, .212); put(y, flt(noise(.05), (2500, 8000), 'bandpass') * np.exp(-t(.05) / .012) * .2, .216)
    return room(y, .08, .12, 6000)
def eraser_wipe():  # penghapus karet digosok 3x bolak-balik di kertas: gesekan kering + decit karet tipis
    d = 0.6; y = np.zeros(n_(d)); at = 0.01
    for i, (w, g, f0) in enumerate(((.15, .8, 1900), (.13, 1, 2300), (.17, .9, 1750))):
        x = noise(w); s = np.sin(np.pi * np.clip(t(w) / w, 0, 1)) ** .7; b = flt(x, (650, 4200), 'bandpass'); b /= np.abs(b).max(); grain = .6 + .4 * np.sign(flt(noise(w), 220, 'lowpass')); f = f0 * (1 + .25 * np.sin(np.pi * t(w) / w)); sq = np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(f * (1 + .02 * flt(noise(w), 90, 'lowpass'))) / SR)) * s ** 3
        put(y, (b * grain * s + sq * .07 + flt(x, (120, 420), 'bandpass') * s * .9) * g, at); at += w + .02
    return room(y, .07, .12, 5000)
def rope_strain():  # tali tambang ditegangkan: serat berderit (stick-slip makin rapat), dengung tegang naik, beberapa serat "tik" putus
    d = 1.15; y = np.zeros(n_(d)); at = 0.0; e = env(d, [(0, .15), (.3, .7), (.55, 1), (.85, .75), (d, 0)])
    rate = lambda s: np.interp(s, [0, .5, .8, d], [32, 95, 70, 38])
    while at < d - .06:
        f = np.interp(at, [0, .5, d], [310, 620, 420]) * R.uniform(.93, 1.07); g = np.interp(at, [0, .3, .55, .85, d], [.25, .7, 1, .75, 0]) * R.uniform(.55, 1)
        put(y, modal([(f, 1, .011), (f * 1.72, .8, .008), (f * 2.9, .55, .005), (f * 4.6, .3, .003)], .06, .35, (1200, 5000)) * g, at); at += R.uniform(.7, 1.3) / rate(at)
    fib = flt(noise(d), (900, 3400), 'bandpass'); y += fib / np.abs(fib).max() * e * .35; ten = np.sin(2 * np.pi * np.cumsum(env(d, [(0, 88), (.55, 128), (d, 105)])) / SR); y += np.tanh(ten * 2) * e * .22
    for at in (.33, .52, .61, .83): put(y, flt(noise(.03), (2200, 9000), 'bandpass') * np.exp(-t(.03) / .003) * .35, at)
    return room(y, .1, .2, 4200)
def ahem():  # deheman pede: "e-" pendek serak, jeda hembus "h", "-hem" lebih panjang turun lalu bibir nutup "m"
    d = 0.62; f0 = env(d, [(0, 128), (.10, 118), (.20, 150), (.30, 142), (.52, 104), (d, 98)]); src = glottis(f0, .035, .05); rasp = 1 + .55 * np.sin(2 * np.pi * np.cumsum(f0 / 2) / SR) * env(d, [(0, 1), (.12, .7), (.2, .5), (.34, .1), (d, 0)])
    av = env(d, [(0, 0), (.012, .75), (.07, .8), (.105, 0), (.185, 0), (.205, .9), (.30, 1), (.36, .75), (.5, .45), (.58, 0), (d, 0)])
    F1 = env(d, [(0, 520), (.1, 540), (.2, 560), (.32, 540), (.36, 280), (d, 260)]); F2 = env(d, [(0, 1380), (.1, 1420), (.2, 1700), (.32, 1650), (.36, 1080), (d, 1000)]); F3 = env(d, [(0, 2450), (.32, 2550), (.36, 2200), (d, 2150)])
    y = voice(src * rasp * av, (F1, F2, F3, np.full(n_(d), 3400)), (90, 110, 160, 240), (1, env(d, [(0, .75), (.33, .75), (.37, .22), (d, .2)]), env(d, [(0, .4), (.33, .4), (.37, .08), (d, .06)]), env(d, [(0, .18), (.33, .18), (.37, .02), (d, 0)]))); y /= np.abs(y).max()
    h = noise(d); h = sum(g * reso(h, f, 260) for f, g in ((640, .6), (1650, 1), (2600, .7))); h = h / np.abs(h).max() * env(d, [(0, 0), (.09, .02), (.125, .3), (.18, .34), (.215, .06), (.25, 0), (d, 0)]); return room(flt(y, 170, 'highpass') + h * .8, .13, .22, 4500)
def babble(d, k, f_lo, f_hi, seed_gap=.09):  # satu orang ngobrol jauh: suku kata acak dengan formant vokal, tidak membentuk kata
    V = ((720, 1250), (480, 1850), (330, 2150), (500, 950), (360, 800), (580, 1500)); y = np.zeros(n_(d)); at = R.uniform(0, .3); f = R.uniform(f_lo, f_hi)
    while at < d - .1:
        w = R.uniform(.09, .2); a, b = V[R.integers(6)], V[R.integers(6)]; p = np.linspace(0, 1, n_(w)); s = glottis(f * (1 + R.uniform(-.12, .15) - .08 * p), .02, .06) * np.sin(np.pi * p) ** .7
        put(y, voice(s, (a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, np.full(n_(w), 2550.)), (90, 120, 180), (1, .5, .2)) * R.uniform(.5, 1), at); at += w * R.uniform(.8, 1.1) + (R.uniform(.25, .7) if R.random() < .16 else R.uniform(0, .04))
    return y / (np.sqrt(np.mean(y ** 2)) + 1e-9)
def resto_ambience():  # gumam banyak meja + denting piring/sendok jarang + dengung ruangan, semua jauh dan lembut
    d = 2.6; y = np.zeros(n_(d))
    for i in range(14): y += babble(d, i, *((95, 135) if i % 2 else (175, 235))) * R.uniform(.35, 1)
    y = flt(flt(y, 1900, 'lowpass'), 140, 'highpass'); y /= np.sqrt(np.mean(y ** 2)); a = flt(noise(d), (120, 700), 'bandpass'); y += .35 * a / np.sqrt(np.mean(a ** 2))
    for at, f, g in ((.35, 2350, .9), (.41, 3120, .5), (1.12, 2780, 1), (1.38, 3650, .55), (1.44, 2350, .4), (2.05, 2960, .8)): put(y, modal([(f, 1, .05), (f * 1.53, .6, .035), (f * 2.27, .35, .02)], .3, .5, (4000, 10000)) * g * 1.6, at)
    y = room(y, .5, .6, 3000); k = n_(.15); y[:k] *= np.linspace(0, 1, k); return y
def crowd_cheer_small():  # ±12 orang bersorak "wuuu / yeee" + tepuk tangan kecil, meledak cepat lalu mereda
    d = 1.35; y = np.zeros(n_(d)); VO = (((330, 330), (820, 780)), ((420, 560), (2050, 1750)), ((620, 760), (1500, 1250)))
    for i in range(13):
        w = R.uniform(.65, 1.1); at = R.uniform(0, .1); p = np.linspace(0, 1, n_(w)); lo = R.uniform(170, 260) if i % 2 else R.uniform(290, 420); f0 = lo * np.interp(p, [0, .22, .5, 1], [.78, 1.28, 1.2, .85]) * (1 + .012 * np.sin(2 * np.pi * R.uniform(5, 6.5) * p * w)); (a, b), (c, e) = VO[R.integers(3)]
        s = voice(glottis(f0, .02, .1), (a + (b - a) * p, c + (e - c) * p, np.full(n_(w), 2700.)), (100, 140, 220), (1, .7, .3)); s *= np.interp(p, [0, .08, .45, 1], [0, 1, .75, 0]); put(y, s / np.sqrt(np.mean(s ** 2)) * R.uniform(.5, 1), at)
    y /= np.sqrt(np.mean(y ** 2)); cl = np.zeros(n_(d))
    for i in range(9):
        at = R.uniform(.02, .2); gp = R.uniform(.16, .23); f = R.uniform(900, 1700); g = R.uniform(.5, 1)
        while at < d - .1: c = flt(noise(.03), (f, f * 2.6), 'bandpass') * np.exp(-t(.03) / .006); put(cl, c / np.abs(c).max() * g * np.interp(at, [0, .5, d], [1, .9, .1]), at); at += gp * R.uniform(.92, 1.08)
    y = room(y * .5 + cl * 1.5, .3, .45, 4500); return flt(y, 160, 'highpass') * env(d, [(0, .4), (.06, 1), (.7, .8), (d, 0)])
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in (helmet_slam, shoelace_pull, eraser_wipe, rope_strain, ahem, resto_ambience, crowd_cheer_small):
        y = f(); y = y - y.mean(); k = n_(0.05); y[-k:] *= np.linspace(1, 0, k); y *= 10 ** (-3 / 20) / np.abs(y).max(); wavfile.write(os.path.join(OUT, f.__name__ + '.wav'), SR, (y * 32767).astype(np.int16))
        e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); S = np.abs(np.fft.rfft(y)) ** 2; F = np.fft.rfftfreq(len(y), 1 / SR); c = np.cumsum(S) / S.sum()
        print(f"{f.__name__:18s} {len(y) / SR:.2f} dtk, puncak {e.argmax() / SR:.2f} (f{e.argmax() / SR * 30:.0f}), energi 10-90% di {F[np.searchsorted(c, .1)]:.0f}-{F[np.searchsorted(c, .9)]:.0f} Hz, crest {20 * np.log10(np.abs(y).max() / np.sqrt(np.mean(y ** 2))):.1f} dB | " + ' '.join(str(int(9.99 * v / e.max())) for v in e[::1600]))
