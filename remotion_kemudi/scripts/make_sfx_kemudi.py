"""3 SFX baru (disetujui user) -> public/sfx: key_jingle, pan_swing, loading_spinner. 48 kHz mono 16-bit, puncak -3 dBFS. Semua disintesis, tanpa sampel luar."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(18)
n_ = lambda d: int(SR * d)
t = lambda d: np.arange(n_(d)) / SR
flt = lambda x, f, k, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
noise = lambda d: R.standard_normal(n_(d))
def put(y, x, at): i = int(at * SR); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] if m > 0 else 0
def room(y, wet, d, lp=5000):
    ir = R.standard_normal(n_(d)) * np.exp(-t(d) / (d / 5)); ir = flt(ir, lp, 'lowpass'); ir /= np.sqrt(np.sum(ir ** 2)); m = len(y) + len(ir)
    return y + wet * np.fft.irfft(np.fft.rfft(y, m) * np.fft.rfft(ir, m), m)[:len(y)]
def modal(modes, d, click=0.3, cf=(3000, 9000)):  # benda logam dipukul: jumlah mode teredam + ketukan pendek
    x = sum(a * np.exp(-t(d) / k) * np.sin(2 * np.pi * f * t(d) + R.uniform(0, 6)) for f, a, k in modes); c = flt(noise(0.008), cf, 'bandpass') * np.exp(-t(0.008) / 0.002); put(x, c / np.abs(c).max() * click, 0)
    k = n_(0.0006); x[:k] *= np.linspace(0, 1, k); return x
def key_jingle():  # 4 anak kunci kecil beradu selagi melayang, lalu gantungan nyangkut di paku ("ting" di 0,33 dtk) dan kunci berayun mereda
    d = 1.15; y = np.zeros(n_(d)); base = (3150, 3720, 4480, 5250)
    def key(i, g): f = base[i] * R.uniform(0.985, 1.015); return modal([(f, 1, 0.045), (f * 1.61, 0.55, 0.03), (f * 2.37, 0.3, 0.018), (f * 0.52, 0.22, 0.025)], 0.22, 0.35, (5000, 12000)) * g
    for at, g in ((0.02, .3), (0.075, .22), (0.12, .34), (0.19, .26), (0.235, .36), (0.285, .3)): put(y, key(R.integers(4), g), at + R.uniform(-.008, .008))
    put(y, modal([(1480, .9, 0.09), (2590, .7, 0.07), (4120, .45, 0.05)], 0.4, 0.6), 0.333)
    for i, at in enumerate((0.337, 0.352, 0.371, 0.394)): put(y, key(i, 0.8 - 0.08 * i), at)
    at, g, gap = 0.47, 0.5, 0.085
    while at < d - 0.15: put(y, key(R.integers(4), g), at); put(y, key(R.integers(4), g * 0.6), at + R.uniform(0.012, 0.03)); at += gap; gap *= 1.12; g *= 0.74
    return room(y, 0.16, 0.25, 7000)
def pan_swing():  # meja digebrak -> panci & spatula gantung bergoyang: denting tebal beradu, makin jarang dan pelan, kait besi mendecit halus
    d = 2.1; y = np.zeros(n_(d)); pans = []
    for f, k, g in ((392, .30, 1), (523, .26, .85), (688, .2, .7), (910, .16, .55), (1530, .09, .4)): pans.append([(f, .8, k), (f * 2.04, 1, k * .8), (f * 3.28, .75, k * .55), (f * 4.71, .4, k * .35), (f * 6.4, .2, k * .2)]); pans[-1] = [(a, b * g, c) for a, b, c in pans[-1]]
    T = 0.36  # periode ayunan: tiap setengah periode ada yang beradu
    for i in range(11):
        at = 0.02 + i * T / 2 + R.uniform(-.018, .018); g = np.exp(-i * T / 2 / 0.62)
        for q in range(2 if i < 6 else 1): p = pans[(i * 2 + q * 3 + int(i > 3)) % 5]; put(y, modal([(f * R.uniform(.995, 1.005), a, k) for f, a, k in p], 0.9, 0.22, (1800, 6000)) * g * (1 if q == 0 else .55), max(0, at + q * R.uniform(.02, .06)))
    ph = 2 * np.pi * np.cumsum(760 + 90 * np.sin(2 * np.pi * t(d) / T)) / SR; sq = np.tanh(np.sin(ph) * 2) * np.clip(np.sin(2 * np.pi * t(d) / T), 0, 1) ** 3 * np.exp(-t(d) / 0.8); y += flt(sq, (700, 3200), 'bandpass') * 0.07
    return room(y, 0.22, 0.35, 4200)
def loading_spinner():  # 10 titik berputar (1 titik per 3 frame) = tik lembut naik-turun berulang tanpa pernah selesai
    d = 1.35; y = np.zeros(n_(d)); T = 0.1; i = 0; at = 0.0; ty = 620 * 2 ** (np.array([0, 2, 4, 7, 9, 12, 9, 7, 4, 2]) / 12)
    while at < d - 0.1:
        f = ty[i % 10]; g = 0.75 if i % 10 else 1; x = np.sin(2 * np.pi * f * t(0.09)) * np.exp(-t(0.09) / 0.02) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t(0.09)) * np.exp(-t(0.09) / 0.008); c = flt(noise(0.006), (2500, 7000), 'bandpass') * np.exp(-t(0.006) / 0.0015); put(x, c / np.abs(c).max() * 0.3, 0); k = n_(0.001); x[:k] *= np.linspace(0, 1, k); put(y, x * g, at); i += 1; at += T
    w = flt(noise(d), (300, 1100), 'bandpass'); w *= (0.6 + 0.4 * np.sin(2 * np.pi * t(d) / 1.0)) / np.abs(w).max(); return room(y + w * 0.16, 0.1, 0.15)
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in (key_jingle, pan_swing, loading_spinner):
        y = f(); y = y - y.mean(); k = n_(0.06); y[-k:] *= np.linspace(1, 0, k); y *= 10 ** (-3 / 20) / np.abs(y).max(); wavfile.write(os.path.join(OUT, f.__name__ + '.wav'), SR, (y * 32767).astype(np.int16))
        e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); S = np.abs(np.fft.rfft(y)) ** 2; F = np.fft.rfftfreq(len(y), 1 / SR); c = np.cumsum(S) / S.sum()
        print(f"{f.__name__}: {len(y) / SR:.2f} dtk, puncak {e.argmax() / SR:.2f} dtk (f{e.argmax() / SR * 30:.0f}), energi 10-90% di {F[np.searchsorted(c, .1)]:.0f}-{F[np.searchsorted(c, .9)]:.0f} Hz, crest {20 * np.log10(np.abs(y).max() / np.sqrt(np.mean(y ** 2))):.1f} dB")
