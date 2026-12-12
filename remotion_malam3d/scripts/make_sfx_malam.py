"""Sintesis 6 SFX baru video "onani malam 3D" (disetujui user) -> public/sfx/*.wav (48 kHz, 16-bit, mono, puncak -1 dBFS).
tiptoe_cartoon, mousetrap_snap, windup_slowdown, boing_down, zap_beam, lalala_denial. Semua snappy (attack cepat), gaya kartun."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, lfilter

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(11)
t_ = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def place(buf, x, at):
    i = int(at * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n]
def save(name, x):
    x = x - np.mean(x)
    fo = int(0.01 * SR); x[-fo:] *= np.linspace(1, 0, fo)          # ekor bersih
    x = x / (np.abs(x).max() + 1e-12) * 10 ** (-1 / 20)
    assert np.isfinite(x).all()
    wavfile.write(os.path.join(ROOT, 'public/sfx', name + '.wav'), SR, (x * 32767).astype(np.int16))
    print(f'{name:16s} {len(x) / SR:.2f}s')

# 1) langkah jinjit kartun: pluck pizzicato (Karplus-Strong) naik-turun + klik ujung kaki
def pluck(f0, d=0.16, bright=0.5):
    n = int(d * SR); p = int(SR / f0)
    buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = 0.996 * (bright * buf[i % p] + (1 - bright) * buf[(i + 1) % p])
    return out * np.exp(-t_(d) * 18)
def tiptoe():
    x = np.zeros(int(1.0 * SR))
    notes = [784, 659, 880, 698, 932, 740, 988]          # zig-zag naik ala jinjit
    for k, f0 in enumerate(notes):
        at = 0.02 + k * 0.125
        place(x, pluck(f0) * (0.8 + 0.2 * (k % 2)), at)
        click = hp(rng.normal(0, 1, int(0.006 * SR)), 3000) * np.exp(-t_(0.006) * 600) * 0.35
        place(x, click, at)
    return lp(x, 5200)

# 2) perangkap tikus: klik keras + resonansi logam inharmonik + ketukan kayu + per "twang" bergetar
def mousetrap():
    d = 0.6; t = t_(d); x = np.zeros(len(t))
    x += bp(rng.normal(0, 1, len(t)), 1800, 7000) * np.exp(-t * 260) * 0.7    # klik/hentakan
    for r, a in ((1.0, 1.0), (2.76, 0.55), (5.4, 0.25)):                      # batang logam
        x += a * np.sin(2 * np.pi * 620 * r * t) * np.exp(-t * (38 + 12 * r)) * 0.55
    x += np.sin(2 * np.pi * 150 * t * (1 - 0.3 * t)) * np.exp(-t * 30) * 1.2  # papan kayu "thok"
    tw = np.sin(2 * np.pi * (230 * t + 3 * np.sin(2 * np.pi * 22 * t) / (2 * np.pi * 22) * 22)) # per bergetar
    x += tw * (0.5 + 0.5 * np.sin(2 * np.pi * 22 * t)) * np.exp(-t * 7) * 0.35 * (t > 0.01)
    return x

# 3) kunci putar mainan melambat: klik ratchet makin jarang + dengung mekanik yang turun lalu berhenti
def windup():
    d = 1.7; x = np.zeros(int(d * SR)); at, gap = 0.0, 0.035
    while at < 1.45:
        n = int(0.02 * SR); tt = t_(0.02)
        c = bp(rng.normal(0, 1, n), 1200, 5000) * np.exp(-tt * 380) + 0.6 * np.sin(2 * np.pi * 2300 * tt) * np.exp(-tt * 260)
        place(x, c * (1 - 0.45 * at / 1.45), at)
        at += gap; gap *= 1.11
    t = t_(1.5); f = 170 * np.exp(-t * 1.1)
    whir = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 2.2) * 0.12
    place(x, lp(whir, 1200), 0.0)
    return x

# 4) boing turun: nada meluncur 620 → 150 Hz dengan wobble per yang mereda
def boing_down():
    d = 0.75; t = t_(d)
    f = 150 + 470 * np.exp(-t * 4.2)
    f = f * (1 + 0.09 * np.sin(2 * np.pi * 15 * t) * np.exp(-t * 3))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.35 * np.sin(2 * ph + 0.3) + 0.12 * np.sin(3 * ph)
    env = (1 - np.exp(-t * 400)) * np.exp(-t * 3.2)
    return x * env

# 5) zap sinar: sapuan nada tinggi turun (FM) + dengung listrik + desis
def zap():
    d = 0.62; t = t_(d)
    f = 900 + 2600 * np.exp(-t * 9)
    car = np.sin(2 * np.pi * np.cumsum(f) / SR + 2.2 * np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR))
    buzz = np.sign(np.sin(2 * np.pi * 110 * t)) * 0.25 + bp(rng.normal(0, 1, len(t)), 3000, 9000) * 0.2
    env = (1 - np.exp(-t * 900)) * np.exp(-t * 4.5)
    return lp(car * 0.8 + buzz * (1 + np.sin(2 * np.pi * 37 * t)) * 0.5, 12000) * env

# 6) "la-la-la" kartun: sintesis formant (pulsa glotal → resonator F1/F2/F3), "l" → "a" per suku kata, nada riang
def resonate(src, F, BW, blk=240):
    out = np.zeros(len(src)); zi = [np.zeros(2) for _ in range(3)]
    for s in range(0, len(src), blk):
        seg = src[s:s + blk]; y = np.zeros(len(seg))
        for k in range(3):
            f0, bw = F[k][min(s, len(F[k]) - 1)], BW[k]
            r = np.exp(-np.pi * bw / SR); th = 2 * np.pi * f0 / SR
            a = [1, -2 * r * np.cos(th), r * r]; b = [1 - r]
            yk, zi[k] = lfilter(b, a, seg, zi=zi[k]); y += yk * (1.0, 0.7, 0.35)[k]
        out[s:s + blk] = y
    return out
def lalala():
    notes = [(392, 0.2), (523, 0.2), (440, 0.2), (587, 0.42)]
    N = int(sum(d for _, d in notes) * SR + 0.08 * SR)
    f0 = np.zeros(N); amp = np.zeros(N); F1 = np.zeros(N); F2 = np.zeros(N); F3 = np.full(N, 2600.0)
    at = 0
    for hz, d in notes:
        n = int(d * SR); tt = np.arange(n) / SR
        f0[at:at + n] = hz * (1 + 0.012 * np.sin(2 * np.pi * 6 * tt))
        k = np.clip(tt / 0.05, 0, 1)                                  # "l" (F1 rendah) → "a" (F1 tinggi) dalam 50 ms
        F1[at:at + n] = 330 + (760 - 330) * k; F2[at:at + n] = 1050 + (1250 - 1050) * k
        amp[at:at + n] = np.minimum(1, tt / 0.012) * np.minimum(1, (d - tt) / 0.04) * (0.55 + 0.45 * k)
        at += n
    f0[at:] = f0[at - 1]; F1[at:] = F1[at - 1]; F2[at:] = F2[at - 1]
    ph = np.cumsum(f0) / SR % 1
    glot = (ph < 0.6) * np.sin(np.pi * ph / 0.6) ** 2 - 0.6 * (ph >= 0.6) * (ph - 0.6) / 0.4  # pulsa glotal sederhana
    src = np.diff(glot, prepend=0) * amp + 0.015 * rng.normal(0, 1, N) * amp           # turunan = sumber suara + desah tipis
    v = resonate(src, (F1, F2, F3), (90, 110, 160))
    buzz = np.tanh(v / (np.abs(v).max() + 1e-9) * 2.5)                                # sedikit "kazoo"
    return lp(0.7 * v / (np.abs(v).max() + 1e-9) + 0.3 * buzz, 7000)

os.makedirs(os.path.join(ROOT, 'public/sfx'), exist_ok=True)
for name, fn in (('tiptoe_cartoon', tiptoe), ('mousetrap_snap', mousetrap), ('windup_slowdown', windup), ('boing_down', boing_down),
                 ('zap_beam', zap), ('lalala_denial', lalala)):
    save(name, fn())
