"""Sintesis 8 SFX BARU video "kortisol & magnesium" (disetujui user: "lanjut, sintesis aja") -> public/sfx/*.wav (48 kHz mono).
Layering noise + tone + resonansi + envelope (numpy/scipy). Deskripsi tiap bunyi: preview/sfx_missing.txt."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/sfx')
rng = np.random.default_rng(1010)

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

# 1. toothbrush_scrub: bulu sikat bolak-balik ±7 Hz (noise 2-8 kHz) + busa basah (gelembung kecil)
d = 0.8; t = T(d)
stroke = 0.35 + 0.65 * np.abs(np.sin(2 * np.pi * 3.6 * t)) ** 1.5
x = lp(bp(noise(d), 2200, 8000), 6500) * stroke * 0.8 + bp(noise(d), 600, 1800) * stroke * 0.35
for i in range(26):
    f0 = 900 + rng.random() * 2200; place(x, modes(0.03, [f0], [0.006], [0.25]), rng.random() * 0.75)
x *= np.minimum(1, t / 0.04) * np.minimum(1, (d - t) / 0.12)
save('toothbrush_scrub', x)

# 2. balloon_inflate: udara masuk (noise naik) + karet meregang berdecit (nada naik bervibrato, putus-putus)
d = 1.2; t = T(d)
air = bp(noise(d), 250, 2400) * (0.25 + 0.5 * t / d) * (0.6 + 0.4 * np.sin(2 * np.pi * 2.2 * t) ** 2)
f = 260 + 340 * (t / d) ** 1.3 + 9 * np.sin(2 * np.pi * 11 * t)
ph = 2 * np.pi * np.cumsum(f) / SR
sq = (np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph) + 0.12 * np.sin(5 * ph))
gate = np.clip(np.sin(2 * np.pi * 1.7 * t + 0.6) * 2.5 - 0.4, 0, 1)
x = air * 0.5 + bp(sq, 200, 3000) * gate * 0.45
x *= np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)
save('balloon_inflate', reverb(x, 0.25, 0.12))

# 3. lever_pull: ratchet logam "krek-krek" makin rapat + hentakan "klonk" berat di bawah
x = np.zeros(int(0.95 * SR))
ats = [0.0, 0.1, 0.18, 0.25, 0.31, 0.36, 0.40]
for i, at in enumerate(ats):
    place(x, mix(tick(0.02, 2500, 0.8), modes(0.06, [2300 + i * 40, 3900, 5200], [0.012, 0.008, 0.006], [0.5, 0.3, 0.2])), at)
place(x, mix(lp(noise(0.12), 500) * env(0.12, 0.001, 0.03) * 1.2, modes(0.5, [118, 236, 410, 690], [0.12, 0.08, 0.05, 0.03], [1.0, 0.6, 0.4, 0.25])), 0.46)
place(x, tick(0.03, 1800, 0.5), 0.46)
save('lever_pull', reverb(x, 0.45, 0.22))

# 4. jar_roll: toples kaca menggelinding di marmer (gemuruh gelinding + resonansi kaca) + almond bergemeretak rapat di dalam
d = 0.85; t = T(d)
roll = lp(noise(d), 380) * (0.7 + 0.3 * np.sin(2 * np.pi * 5.5 * t)) * 1.4
glass = modes(d, [1250, 2950, 4400], [0.5, 0.35, 0.25], [0.05, 0.03, 0.02]) * (0.5 + 0.5 * np.sin(2 * np.pi * 5.5 * t))
x = roll + glass
for i in range(55):
    at = rng.random() * 0.78; f0 = 1500 + rng.random() * 2600
    place(x, mix(tick(0.012, 1200, 0.35), modes(0.025, [f0], [0.006], [0.18])), at)
x *= np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.15)
save('jar_roll', x)

# 5. peanut_pour: kacang kulit berjatuhan rapat ke mangkuk keramik (butir kering + denting keramik), rapat lalu jarang
d = 0.8; x = np.zeros(int(d * SR))
for i in range(140):
    u = rng.random(); at = 0.02 + (u ** 0.8) * 0.68
    g = 0.25 + rng.random() * 0.4
    place(x, mix(tick(0.01, 900, g), modes(0.04, [2400 + rng.random() * 300, 3700 + rng.random() * 300], [0.01, 0.007], [0.12 * g, 0.07 * g])), at)
x += lp(noise(d), 600) * 0.05 * np.sin(np.pi * T(d) / d)
save('peanut_pour', reverb(x, 0.2, 0.1))

# 6. car_horn_jam: 2-3 klakson bersahutan (nada ganda), teredam kaca taksi + hujan
x = np.zeros(int(1.0 * SR))
def horn(d, f1, f2):
    t = T(d); s = np.sign(np.sin(2 * np.pi * f1 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * f2 * t)) * 0.5
    return lp(s, 1300, 4) * np.minimum(1, t / 0.015) * np.minimum(1, (d - t) / 0.03)
place(x, horn(0.36, 415, 520), 0.0, 0.9)
place(x, horn(0.30, 350, 440), 0.22, 0.75)
place(x, horn(0.11, 470, 590), 0.58, 0.6); place(x, horn(0.14, 470, 590), 0.73, 0.6)
x += bp(noise(1.0), 1500, 6000) * 0.04 * np.minimum(1, (1.0 - T(1.0)) / 0.25)
save('car_horn_jam', reverb(x, 0.6, 0.3))

# 7. fence_rattle: kawat pagar bergetar & bergesek saat badan menyelinap (desir jaring + denting kawat + tumbukan tiang)
d = 1.0; t = T(d)
mesh = bp(noise(d), 1800, 7000) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 6 * t))) * np.sin(np.pi * t / d) * 0.45
x = mesh
for i in range(30):
    f0 = 2600 + rng.random() * 3800; place(x, mix(modes(0.08, [f0, f0 * 1.31], [0.02, 0.015], [0.22, 0.12]), tick(0.006, 3000, 0.3)), 0.05 + rng.random() * 0.85)
place(x, mix(modes(0.35, [190, 520, 1130], [0.08, 0.05, 0.03], [0.6, 0.35, 0.2]), lp(noise(0.05), 600) * env(0.05, 0.001, 0.015)), 0.32, 0.8)
save('fence_rattle', reverb(x, 0.35, 0.18))

# 8. run_steps_track: langkah lari ritmis di lintasan basah (thud sepatu + cipratan kecil) + napas teratur
d = 2.4; x = np.zeros(int(d * SR))
for i, at in enumerate(np.arange(0.02, d - 0.15, 0.34)):
    g = 0.95 if i % 2 else 0.8
    place(x, lp(noise(0.08), 280) * env(0.08, 0.002, 0.025) * 1.3 * g, at)
    place(x, bp(noise(0.07), 900, 4200) * env(0.07, 0.003, 0.02) * 0.45 * g, at + 0.012)
for at in np.arange(0.1, d - 0.4, 0.68):
    br = bp(noise(0.3), 500, 1600) * np.sin(np.pi * T(0.3) / 0.3) ** 2 * 0.12; place(x, br, at)
save('run_steps_track', reverb(x, 0.3, 0.12))
