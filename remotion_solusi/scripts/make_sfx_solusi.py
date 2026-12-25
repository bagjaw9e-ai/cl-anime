"""4 SFX baru (disetujui user) -> public/sfx: wedding_ambience, sofa_sink, thunder_far, bandage_unwrap. 48 kHz mono 16-bit, puncak -3 dBFS. Semua disintesis, tanpa sampel luar."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(17)
n_ = lambda d: int(SR * d)
t = lambda d: np.arange(n_(d)) / SR
flt = lambda x, f, k, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
noise = lambda d: R.standard_normal(n_(d))
def put(y, x, at): i = int(at * SR); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] if m > 0 else 0
def smooth(d, hz, lo=0.0, hi=1.0):  # kurva acak halus
    k = max(4, int(d * hz) + 3); return np.interp(np.linspace(0, k - 1, n_(d)), np.arange(k), R.uniform(lo, hi, k))
def room(y, wet, d, lp=4000):
    ir = R.standard_normal(n_(d)) * np.exp(-t(d) / (d / 5)); ir = flt(ir, lp, 'lowpass'); ir /= np.sqrt(np.sum(ir ** 2)); m = len(y) + len(ir)
    return y + wet * np.fft.irfft(np.fft.rfft(y, m) * np.fft.rfft(ir, m), m)[:len(y)]
VOW = [(730, 1090, 2440), (530, 1840, 2480), (270, 2290, 3010), (570, 840, 2410), (300, 870, 2240), (490, 1350, 1690)]
def syllable(f0, d):  # suku kata tanpa arti: harmonik dibentuk formant vokal acak
    a, b = VOW[R.integers(6)], VOW[R.integers(6)]; x = np.zeros(n_(d)); tt = t(d); u = tt / d; ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.05 * np.sin(np.pi * u + R.uniform(0, 3)))) / SR
    for h in range(1, int(3200 / f0)):
        f = h * f0; g = sum(w * ((1 - u) / (1 + ((f - p) / 110) ** 2) + u / (1 + ((f - q) / 110) ** 2)) for p, q, w in zip(a, b, (1, 0.6, 0.25))); x += g * np.sin(h * ph)
    if R.random() < 0.4: k = n_(0.035); x[:k] += flt(R.standard_normal(k), (2000, 5500), 'bandpass') * np.hanning(k) * 0.8
    return x * np.sin(np.pi * u) ** 0.7
def wedding_ambience(d=14.8):  # gumam tamu jauh di taman + denting gelas; tanpa musik, tanpa kata yang bisa dikenali
    y = np.zeros(n_(d))
    for _ in range(13):
        f0, at, g = R.choice([R.uniform(95, 140), R.uniform(175, 235)]), R.uniform(-1, 1.5), R.uniform(0.35, 1)
        while at < d - 0.3:
            for _ in range(R.integers(4, 12)):
                q = R.uniform(0.1, 0.22)
                if 0 <= at < d - q: put(y, syllable(f0 * R.uniform(0.88, 1.16), q) * g * R.uniform(0.6, 1), at)
                at += q * R.uniform(0.85, 1.15)
            at += R.uniform(0.4, 1.8)
    y = flt(flt(y, 1900, 'lowpass'), 180, 'highpass'); y = room(y * 0.35, 1.5, 0.9, 2600); y /= np.sqrt(np.mean(y ** 2)); air = flt(noise(d), (250, 900), 'bandpass'); y += air / np.sqrt(np.mean(air ** 2)) * 0.22 * smooth(d, 0.5, 0.6, 1)
    for at in (2.4, 6.1, 6.32, 10.7, 13.0):  # gelas
        f = R.uniform(2300, 3300); x = sum(a * np.exp(-t(0.6) / k) * np.sin(2 * np.pi * f * m * t(0.6)) for m, a, k in ((1, 1, 0.16), (2.32, 0.4, 0.08), (3.9, 0.15, 0.04))); put(y, room(x, 0.7, 0.5) * R.uniform(0.5, 0.9), at)
    k = n_(0.5); y[:k] *= np.linspace(0.2, 1, k); return y
def sofa_sink():  # kain bergesek sebentar, lalu busa mengempis pelan + "bluk" empuk
    d = 0.8; y = np.zeros(n_(d)); put(y, flt(noise(0.2), (900, 4200), 'bandpass') * np.hanning(n_(0.2)) * 0.55, 0)
    th = np.sin(2 * np.pi * np.cumsum(np.linspace(150, 62, n_(0.22))) / SR) * np.exp(-t(0.22) / 0.055); put(y, th * 1.0, 0.07)
    e = np.minimum(1, t(0.68) / 0.05) * np.exp(-t(0.68) / 0.17); put(y, flt(noise(0.68), (260, 1300), 'bandpass') * e * 1.5, 0.08); put(y, flt(noise(0.5), (1500, 5000), 'bandpass') * np.exp(-t(0.5) / 0.12) * smooth(0.5, 30, 0.2, 1) * 0.28, 0.12)
    return room(y, 0.12, 0.15)
def thunder_far():  # gemuruh rendah bergulung, tanpa ledakan
    d = 2.6; e = np.zeros(n_(d))
    for at, w, a in ((0.45, 0.32, 1), (0.95, 0.4, 0.75), (1.45, 0.45, 0.5), (1.95, 0.5, 0.25)): e += a * np.exp(-((t(d) - at) / w) ** 2)
    lo, mi = flt(noise(d), (45, 190), 'bandpass'), flt(noise(d), (160, 620), 'bandpass'); y = (lo / lo.std() + 0.55 * mi / mi.std() * smooth(d, 14, 0.25, 1)) * e * smooth(d, 9, 0.55, 1); return room(y, 0.6, 1.0, 900)
def bandage_unwrap():  # kain kasa ditarik memutar: gesekan berirama + ujung mengibas
    d = 0.95; u = t(d) / d; rot = 0.35 + 0.65 * np.clip(np.sin(2 * np.pi * (4.2 * u + 3.2 * u ** 2)), 0, 1) ** 0.8; e = np.sin(np.pi * np.clip(u * 1.05, 0, 1)) ** 0.6; y = flt(noise(d), (1300, 5200), 'bandpass') * rot * e * (0.7 + 0.3 * smooth(d, 90)) + flt(noise(d), (350, 1100), 'bandpass') * rot * e * 0.45
    fl = flt(noise(0.09), (400, 2600), 'bandpass') * np.exp(-t(0.09) / 0.02); put(y, fl * 1.2, 0.5); put(y, fl * 0.9, 0.7); return room(y, 0.1, 0.12)
if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in (wedding_ambience, sofa_sink, thunder_far, bandage_unwrap):
        y = f(); y = y - y.mean(); k = n_(0.05 if len(y) < SR * 5 else 0.6); y[-k:] *= np.linspace(1, 0, k); y *= 10 ** (-3 / 20) / np.abs(y).max(); wavfile.write(os.path.join(OUT, f.__name__ + '.wav'), SR, (y * 32767).astype(np.int16))
        e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, 'same')); S = np.abs(np.fft.rfft(y)) ** 2; F = np.fft.rfftfreq(len(y), 1 / SR); c = np.cumsum(S) / S.sum()
        print(f"{f.__name__}: {len(y) / SR:.2f} dtk, puncak {e.argmax() / SR:.2f} dtk, energi 10-90% di {F[np.searchsorted(c, .1)]:.0f}-{F[np.searchsorted(c, .9)]:.0f} Hz, crest {20 * np.log10(np.abs(y).max() / np.sqrt(np.mean(y ** 2))):.1f} dB")
