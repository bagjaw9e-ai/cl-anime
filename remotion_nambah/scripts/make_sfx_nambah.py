"""2 SFX baru (disetujui user) -> public/sfx: phone_unlock (buka kunci HP), round_bell (bel ronde tinju). 48 kHz mono 16-bit, puncak -3 dBFS."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(16)
t = lambda d: np.arange(int(SR * d)) / SR
flt = lambda x, f, k: sosfilt(butter(2, f, k, fs=SR, output='sos'), x)
def put(y, x, at): i = int(at * SR); m = min(len(x), len(y) - i); y[i:i + m] += x[:m]
def modal(parts, d): return sum(a * np.exp(-t(d) / tau) * np.sin(2 * np.pi * f * t(d) + i) for i, (f, a, tau) in enumerate(parts))
def click(d, lo, hi, a): return flt(R.standard_normal(int(SR * d)), (lo, hi), 'bandpass') * np.exp(-t(d) / (d / 5)) * a
def room(y, wet, d):  # ruang pendek: pantulan acak meluruh
    ir = R.standard_normal(int(SR * d)) * np.exp(-t(d) / (d / 5)); ir = flt(ir, 5000, 'lowpass'); ir /= np.sqrt(np.sum(ir ** 2)); n = len(y) + len(ir)
    return y + wet * np.fft.irfft(np.fft.rfft(y, n) * np.fft.rfft(ir, n), n)[:len(y)]
def phone_unlock():  # klik tombol samping + dua nada kaca pendek naik (kuint)
    y = np.zeros(int(SR * 0.42)); put(y, click(0.02, 1800, 7000, 0.9), 0); put(y, modal([(420, 0.35, 0.012)], 0.06), 0.001)
    for at, f, a in ((0.055, 1046.5, 0.55), (0.135, 1568.0, 0.7)):
        x = modal([(f, 1, 0.07), (f * 2, 0.22, 0.035), (f * 3.01, 0.08, 0.02)], 0.28); x[:int(SR * 0.004)] *= np.linspace(0, 1, int(SR * 0.004)); put(y, x * a, at)
    return room(y, 0.12, 0.12)
def round_bell():  # palu kecil memukul gong kuningan: serangan tajam, nada dasar ±880 Hz + parsial tak harmonis yang berdenyut, luruh ±0,9 dtk
    y = np.zeros(int(SR * 1.0)); put(y, click(0.012, 2500, 9000, 0.7), 0)
    put(y, modal([(878, 1.0, 0.34), (884, 0.55, 0.32), (1766, 0.6, 0.24), (2415, 0.5, 0.17), (2428, 0.3, 0.16), (3390, 0.3, 0.1), (4720, 0.18, 0.06), (6100, 0.1, 0.035)], 1.0), 0.0005)
    return room(y, 0.18, 0.35)
for f in (phone_unlock, round_bell):
    y = f(); y -= y.mean(); k = int(SR * 0.03); y[-k:] *= np.linspace(1, 0, k); y *= 10 ** (-3 / 20) / np.abs(y).max(); wavfile.write(os.path.join(OUT, f.__name__ + '.wav'), SR, (y * 32767).astype(np.int16))
    e = np.sqrt(np.convolve(y ** 2, np.ones(480) / 480, 'same')); S = np.abs(np.fft.rfft(y)) ** 2; F = np.fft.rfftfreq(len(y), 1 / SR); top = F[np.argsort(S)[-400:]]
    print(f"{f.__name__}: {len(y) / SR:.2f} dtk, puncak {e.argmax() / SR:.3f} dtk, -20 dB di {(len(e) - np.argmax(e[::-1] > e.max() * .1)) / SR:.2f} dtk, nada kuat {sorted(set((np.round(top / 20) * 20).astype(int)))[:8]} Hz")
