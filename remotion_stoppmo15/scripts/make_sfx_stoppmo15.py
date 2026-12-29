"""4 SFX baru (disetujui user) -> public/sfx. 48 kHz mono 16-bit, puncak -3 dBFS. Semua disintesis dari nol, tanpa sampel luar.
cable_snap, phone_drop_floor, film_wobble, balloon_burst"""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(15)
n_ = lambda d: int(SR * d)
t = lambda d: np.arange(n_(d)) / SR
flt = lambda x, f, k, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
noise = lambda d: R.standard_normal(n_(d))
def put(y, x, at): i = max(0, int(at * SR)); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] if m > 0 else 0
def env(d, pts): return np.interp(t(d), [p[0] for p in pts], [p[1] for p in pts])
def sweep(d, pts): return np.sin(2 * np.pi * np.cumsum(env(d, pts)) / SR)
def room(y, wet, d, lp=5000):
    ir = R.standard_normal(n_(d)) * np.exp(-t(d) / (d / 5)); ir = flt(ir, lp, 'lowpass'); ir /= np.sqrt(np.sum(ir ** 2)); m = len(y) + len(ir)
    return y + wet * np.fft.irfft(np.fft.rfft(y, m) * np.fft.rfft(ir, m), m)[:len(y)]
def modal(modes, d, click=0.3, cf=(3000, 9000)):
    x = sum(a * np.exp(-t(d) / k) * np.sin(2 * np.pi * f * t(d) + R.uniform(0, 6)) for f, a, k in modes); c = flt(noise(0.008), cf, 'bandpass') * np.exp(-t(0.008) / 0.002); put(x, c / np.abs(c).max() * click, 0)
    k = n_(0.0006); x[:k] *= np.linspace(0, 1, k); return x

def cable_snap():  # kabel berlapis karet putus: "tas" kering, dentingan karet turun nada, lalu dua ujungnya melecut udara
    d = 0.45; y = np.zeros(n_(d)); cr = flt(noise(.05), (1400, 9500), 'bandpass') * np.exp(-t(.05) / .0055); put(y, cr / np.abs(cr).max() * 1.25, .001)
    put(y, modal([(690, 1, .014), (1180, .7, .010), (2150, .5, .007), (3400, .3, .004)], .12, .8, (2000, 8000)), .001)
    tw = sweep(.2, [(0, 420), (.05, 250), (.2, 150)]); put(y, np.tanh(tw * 1.8) * np.exp(-t(.2) / .035) * .55, .004)
    for at, w, g, f in ((.055, .10, .42, 2300), (.135, .12, .26, 1700)):
        x = flt(noise(w), (f * .55, f * 1.9), 'bandpass'); put(y, x / np.abs(x).max() * np.sin(np.pi * t(w) / w) ** 2 * g, at)
    put(y, modal([(1600, .5, .006), (2700, .3, .004)], .05, .5) * .22, .205)
    return np.tanh(room(y, .1, .15, 6000) * 1.2)
def phone_drop_floor():  # HP jatuh rata di keramik: "tak" keras kaca + badan logam, pantul 2x makin cepat, lalu gemerutuk diam
    d = 0.7; y = np.zeros(n_(d))
    def hit(g, q=1.0): return (modal([(530 * q, .8, .020), (1240 * q, 1, .016), (2380 * q, .7, .011), (3950 * q, .45, .007), (6100 * q, .22, .004)], .2, 1.2, (2500, 11000)) + sweep(.2, [(0, 210), (.03, 105), (.2, 80)]) * np.exp(-t(.2) / .02) * .42 + flt(noise(.2), (900, 5200), 'bandpass') * np.exp(-t(.2) / .009) * .9) * g
    put(y, hit(1), .001); put(y, hit(.34, 1.07), .118); put(y, hit(.17, 1.12), .192)
    for i, at in enumerate((.238, .268, .291, .309, .323)): put(y, hit(.085 * .78 ** i, 1.18), at)
    return np.tanh(room(y, .2, .28, 6500) * 1.3)
def film_wobble():  # lembar film rontgen lentur digoyang: "wob-wob" petir mini, plastik tipis melenting dengan nada naik-turun
    d = 0.75; y = np.zeros(n_(d)); w = 2 * np.pi * np.cumsum(env(d, [(0, 9.5), (.35, 7.5), (d, 6)])) / SR; a = env(d, [(0, 0), (.015, 1), (.2, .85), (.45, .45), (d, 0)])
    bend = .5 - .5 * np.cos(w); f = 135 + 150 * bend
    for k, g in ((1, 1), (2.03, .6), (3.4, .36), (5.1, .2)): y += np.sin(2 * np.pi * np.cumsum(f * k) / SR + k) * g * (.3 + .7 * bend ** 1.5)
    sh = flt(noise(d), (700, 4200), 'bandpass'); y += sh / np.abs(sh).max() * (np.abs(np.sin(w)) ** 3) * 1.1
    for i, at in enumerate((.008, .058, .113, .172, .235, .305)): put(y, flt(noise(.03), (1500, 7000), 'bandpass') * np.exp(-t(.03) / .004) * .55 * .82 ** i, at)
    return room(y * a, .1, .16, 5000)
def balloon_burst():  # letusan balon: hentakan tekanan lebar "dor" sangat pendek, badan rendah, gema ruangan, serpihan karet jatuh
    d = 0.8; y = np.zeros(n_(d)); b = noise(.12) * np.exp(-t(.12) / .009); b[:n_(.0004)] *= np.linspace(0, 1, n_(.0004)); put(y, b / np.abs(b).max() * 1.6, .001)
    put(y, sweep(.16, [(0, 330), (.02, 170), (.16, 75)]) * np.exp(-t(.16) / .026) * .8, .001); mid = flt(noise(.15), (500, 3200), 'bandpass') * np.exp(-t(.15) / .024); put(y, mid / np.abs(mid).max() * 1.7, .002)
    y = np.tanh(y * 1.8); y = room(y, .42, .5, 4200)
    for at, g in ((.16, .16), (.23, .11), (.31, .08), (.37, .05)): put(y, flt(noise(.05), (500, 2600), 'bandpass') * np.exp(-t(.05) / .008) * g, at)
    return y

for f in (cable_snap, phone_drop_floor, film_wobble, balloon_burst):
    x = f(); x = flt(x, 45, 'highpass'); k = n_(.02); x[-k:] *= np.linspace(1, 0, k); x *= 10 ** (-3 / 20) / np.abs(x).max(); wavfile.write(os.path.join(OUT, f.__name__ + '.wav'), SR, np.round(x * 32767).astype(np.int16))
    e = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, 'same')); S = np.abs(np.fft.rfft(x)) ** 2; fr = np.fft.rfftfreq(len(x), 1 / SR); c = np.cumsum(S) / S.sum()
    print(f"{f.__name__:18s} {len(x) / SR:.2f}s puncak {e.argmax() / SR * 1000:.0f} ms | energi 10/50/90%: {fr[np.searchsorted(c, .1)]:.0f}/{fr[np.searchsorted(c, .5)]:.0f}/{fr[np.searchsorted(c, .9)]:.0f} Hz | -20 dB di {(len(e) - np.argmax(e[::-1] > e.max() * .1)) / SR * 1000:.0f} ms")
