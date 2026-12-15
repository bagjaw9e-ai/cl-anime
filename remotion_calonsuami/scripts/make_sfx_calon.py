"""Sintesis 8 SFX BARU video "calon suami pecandu PMO" (disetujui user: "oke sintesis semua 8 SFX terus re-mix") -> public/sfx/*.wav (48 kHz mono).
Layering noise + tone + resonansi + envelope (numpy/scipy). Deskripsi tiap bunyi: preview/sfx_missing.txt."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/sfx')
rng = np.random.default_rng(2026)

def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def env(d, a, dec, sus=0.0):
    t = T(d); return np.minimum(1, t / max(a, 1e-4)) * (sus + (1 - sus) * np.exp(-np.maximum(0, t - a) / dec))
def place(buf, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g
def modes(d, freqs, decs, amps):
    t = T(d); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / dc) for f, dc, a in zip(freqs, decs, amps))
def reverb(x, rt=0.5, mix=0.25, pre=0.012):
    ir = noise(rt * 1.5) * np.exp(-T(rt * 1.5) / (rt / 6.9)); ir = lp(ir, 5000)
    ir = np.concatenate([np.zeros(int(pre * SR)), ir]); y = np.convolve(x, ir)[:len(x) + int(rt * SR)]
    y = y / (np.abs(y).max() + 1e-9) * np.abs(x).max()
    return np.concatenate([x, np.zeros(len(y) - len(x))]) * (1 - mix) + y * mix
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.89
    fo = int(0.01 * SR); x[-fo:] *= np.linspace(1, 0, fo)
    wavfile.write(os.path.join(OUT, name + '.wav'), SR, (x * 32767).astype(np.int16)); print(name, f'{len(x) / SR:.2f}s')
def tick(d, lo, g=1.0): return hp(noise(d), lo) * env(d, 0.0003, d / 5) * g
def mix(*xs):
    n = max(len(x) for x in xs); y = np.zeros(n)
    for x in xs: y[:len(x)] += x
    return y


def tone(d, f0, f1=None, vib=0.0, vr=6.0, harm=(1.0,), shape=None):
    """nada glide f0 -> f1 (log), vibrato, harmonik"""
    t = T(d); f1 = f1 or f0
    f = f0 * (f1 / f0) ** (t / d) * (1 + vib * np.sin(2 * np.pi * vr * t))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(a * np.sin((k + 1) * ph) for k, a in enumerate(harm))
    return y if shape is None else y * shape
def vowel(x, f1, f2, f3=2600):
    """formant kasar (vokal) via 3 bandpass"""
    return bp(x, f1 * 0.8, f1 * 1.25) * 1.0 + bp(x, f2 * 0.85, f2 * 1.15) * 0.6 + bp(x, f3 * 0.9, f3 * 1.1) * 0.25
def voice(d, f0, f1, vow=(700, 1200), vib=0.02, bright=8):
    """suara kartun bernada: pulse kaya harmonik + formant"""
    harm = tuple(1 / (k + 1) ** 0.9 for k in range(bright))
    return vowel(tone(d, f0, f1, vib=vib, vr=5.5, harm=harm), *vow)

# 1. zoom_swell_long: pad gelap 2 nada (A1+E2) + udara (noise bandpass naik) + shimmer tipis, crescendo 4 dtk
d = 4.0; t = T(d)
cres = (t / d) ** 1.8
pad = tone(d, 55, 58, harm=(1, .5, .3)) * 0.6 + tone(d, 82.4, 87, harm=(1, .4)) * 0.4
air = np.zeros_like(t)
for k, (lo, hi) in enumerate([(200, 600), (600, 1600), (1600, 4000)]):
    air += bp(noise(d), lo, hi) * (t / d) ** (1 + k) * (0.5 - 0.12 * k)
shim = tone(d, 880, 1320, vib=0.004, harm=(1, .3)) * (t / d) ** 3 * 0.08
x = (pad * 0.9 + air * 0.9 + shim) * cres
x *= np.minimum(1, (d - t) / 0.05)
save('zoom_swell_long', reverb(x, 0.8, 0.25))

# 2. giggle_couple: 2 tawa kecil kartun bernada (suara rendah "heh-heh" + suara tinggi "hi-hi"), saling sahut
d = 1.1; x = np.zeros(int(d * SR))
for i, at in enumerate([0.0, 0.16, 0.32, 0.5]):
    n = 0.11; f = 190 - i * 8
    place(x, voice(n, f * 1.06, f, vow=(520, 1500), vib=0.03, bright=10) * env(n, 0.008, 0.05), at, 0.9)
for i, at in enumerate([0.08, 0.24, 0.4, 0.58, 0.76]):
    n = 0.1; f = 360 - i * 12
    place(x, voice(n, f * 1.08, f, vow=(400, 2300), vib=0.03, bright=8) * env(n, 0.006, 0.045), at, 0.75)
breath = bp(noise(d), 1200, 5000) * env(d, 0.02, 0.4) * 0.05
save('giggle_couple', reverb(x + breath, 0.35, 0.2))

# 3. tiptoe_steps: 5 ketukan jinjit pelan (ujung kaki di kayu: tok kecil teredam) + derit lantai tipis di ketukan 3
d = 1.7; x = np.zeros(int(d * SR))
for i, at in enumerate([0.05, 0.38, 0.7, 1.0, 1.32]):
    knock = modes(0.12, [180 + 20 * (i % 2), 420, 960], [0.03, 0.018, 0.008], [1, .45, .2]) + lp(noise(0.12), 2500) * env(0.12, 0.001, 0.012) * 0.6
    place(x, knock * (0.75 + 0.25 * rng.random()), at)
cr = tone(0.32, 520, 610, vib=0.05, vr=34, harm=(1, .5, .25)) * env(0.32, 0.05, 0.12) * 0.12
place(x, bp(cr, 300, 2500), 0.74)
save('tiptoe_steps', reverb(x, 0.25, 0.15))

# 4. lalala_cartoon: "la-la-la" 3 nada naik-turun (suara kecil tinggi), tiap suku kata ada konsonan "l" (formant meluncur)
d = 1.25; x = np.zeros(int(d * SR))
for i, (f, at) in enumerate([(523, 0.0), (659, 0.32), (587, 0.64)]):
    n = 0.34 if i < 2 else 0.55
    sh = env(n, 0.03, 0.25, 0.5) * np.minimum(1, (n - T(n)) / 0.05)
    syl = voice(n, f, f * 0.99, vow=(780, 1250), vib=0.025, bright=9) * sh
    syl[:int(0.04 * SR)] *= np.linspace(0.3, 1, int(0.04 * SR))   # onset "l" lembut
    place(x, syl, at)
save('lalala_cartoon', reverb(x, 0.3, 0.18))

# 5. drool_wow: "wooow" nada naik (formant o → a), lalu slurp kecil (noise sedot + gelembung)
d = 1.0; t = T(0.7)
w = tone(0.7, 220, 420, vib=0.03, vr=6, harm=tuple(1 / (k + 1) for k in range(10)))
k = t / 0.7
w = bp(w, 300, 900) * (1 - k * 0.4) + bp(w, 900, 1500) * k * 0.7 + bp(w, 2200, 3000) * 0.15
w *= env(0.7, 0.06, 0.6, 0.6) * np.minimum(1, (0.7 - t) / 0.08)
x = np.zeros(int(d * SR)); place(x, w, 0)
sl = bp(noise(0.28), 900, 3500) * env(0.28, 0.05, 0.08) * 0.35 * np.linspace(1, 0.4, int(0.28 * SR))
place(x, sl, 0.66)
for i in range(4): place(x, modes(0.04, [700 + 300 * i], [0.008], [0.3]), 0.7 + 0.05 * i)
save('drool_wow', reverb(x, 0.25, 0.15))

# 6. headphone_leak: musik pop tipis bocor (kick+snare+hat+bass+lead pendek 120 BPM), disaring high-pass + lo-fi "kaleng"
d = 2.5; x = np.zeros(int(d * SR)); bt = 0.5
for b in range(5):
    at = b * bt
    place(x, modes(0.12, [70], [0.05], [1]) * 0.9, at)                                 # kick
    place(x, bp(noise(0.12), 1500, 6000) * env(0.12, 0.001, 0.04) * 0.6, at + bt / 2)   # snare
    for h in range(4): place(x, tick(0.03, 7000, 0.25), at + h * bt / 4)                # hat
    place(x, tone(bt * 0.45, [110, 147, 131, 98, 110][b], harm=(1, .5, .3)) * env(bt * 0.45, 0.005, 0.12), at)  # bass
    for m, f in enumerate([660, 784, 880, 784][b % 4:] + [660, 784, 880, 784][:b % 4]):
        place(x, tone(bt / 4, f, harm=(1, .6, .4, .2)) * env(bt / 4, 0.004, 0.05) * 0.35, at + m * bt / 4)
x = hp(lp(x, 4200, 4), 900, 4)                                                          # suara kecil keluar dari speaker headphone
x = np.tanh(x * 2.5) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.7 * T(d)))
x *= np.minimum(1, T(d) / 0.15) * np.minimum(1, (d - T(d)) / 0.4)
save('headphone_leak', x)

# 7. keyboard_fast: ketikan laptop rapat (klik plastik scissor-switch, interval acak 55-95 ms, spasi lebih berat)
d = 1.25; x = np.zeros(int(d * SR)); at = 0.0; n = 0
while at < d - 0.06:
    heavy = n % 7 == 6
    clk = mix(tick(0.025, 2500 if not heavy else 900, 1.0), modes(0.04, [1800 + 600 * rng.random(), 3400], [0.006, 0.004], [0.5, 0.25]))
    if heavy: clk = mix(clk, modes(0.06, [260], [0.02], [0.6]))
    place(x, clk * (0.6 + 0.4 * rng.random()), at)
    at += 0.055 + 0.04 * rng.random(); n += 1
save('keyboard_fast', reverb(x, 0.15, 0.1))

# 8. tiny_stomps: 4 hentakan kaki kecil kartun cepat (thump pendek bernada + pitch turun + debu tipis), makin keras
d = 1.0; x = np.zeros(int(d * SR))
for i, at in enumerate([0.0, 0.2, 0.4, 0.58]):
    n = 0.16; t = T(n)
    th = np.sin(2 * np.pi * np.cumsum(260 * (0.55 + 0.45 * np.exp(-t / 0.03))) / SR) * env(n, 0.002, 0.05)
    th = th + lp(noise(n), 1800) * env(n, 0.001, 0.015) * 0.5 + bp(noise(n), 3000, 7000) * env(n, 0.01, 0.04) * 0.08
    place(x, th * (0.7 + 0.1 * i), at)
save('tiny_stomps', reverb(x, 0.2, 0.12))
