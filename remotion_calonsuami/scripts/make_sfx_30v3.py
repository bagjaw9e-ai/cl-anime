"""Sintesis 15 SFX BARU video "30 hari v3" (disetujui user: "opsi 1") — semua pendek, attack cepat (tempo cepat) -> public/sfx/*.wav (48 kHz mono).
Layering noise + tone + resonansi + envelope (numpy/scipy). Lihat preview/sfx_missing.txt untuk deskripsi."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/sfx')
rng = np.random.default_rng(303)

def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def env(d, a, dec, sus=0.0):
    t = T(d); e = np.minimum(1, t / max(a, 1e-4)) * (sus + (1 - sus) * np.exp(-np.maximum(0, t - a) / dec)); return e
def place(buf, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(buf) - i); buf[i:i + n] += x[:n] * g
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
def P(*xs):
    n = max(len(a) for a in xs); y = np.zeros(n)
    for a in xs: y[:len(a)] += a
    return y
def clack(d=0.03, lo=1500, g=1.0): return hp(noise(d), lo) * env(d, 0.0004, d / 5) * g

# 1. box_in_bin: swish udara pendek + "dug" karton ringan memantul 1x
x = np.zeros(int(0.55 * SR))
sw = bp(noise(0.18), 600, 5000) * np.sin(np.pi * T(0.18) / 0.18) ** 2; place(x, sw * 0.6, 0)
for at, g in [(0.17, 1.0), (0.31, 0.4)]:
    place(x, P(lp(noise(0.06), 700) * env(0.06, 0.001, 0.015), modes(0.12, [180, 260, 390], [0.03, 0.02, 0.015], [0.8, 0.5, 0.3])) * g, at)
save('box_in_bin', reverb(x, 0.3, 0.15))

# 2. digital_shatter: glitch bitcrush 80 ms + serpihan kaca kecil berdenting cepat
x = np.zeros(int(0.5 * SR)); t = T(0.08)
gl = np.sign(np.sin(2 * np.pi * (900 + 3000 * rng.random()) * t)) * (rng.random(len(t)) > 0.3)
gl = np.round(gl * np.sin(2 * np.pi * 37 * t) * 6) / 6; place(x, gl * 0.5 * env(0.08, 0.001, 0.05), 0)
place(x, hp(noise(0.12), 3000) * env(0.12, 0.0005, 0.03) * 0.9, 0.04)
for i in range(9):
    f0 = 3000 + rng.random() * 4500; place(x, modes(0.12, [f0, f0 * 1.47], [0.03, 0.02], [0.35, 0.2]), 0.05 + rng.random() * 0.3)
save('digital_shatter', x)

# 3. knee_scrape: 4 gesekan kain-keramik rapat
x = np.zeros(int(0.55 * SR))
for i in range(4):
    L = 0.09; n = bp(noise(L), 700, 5000) * np.sin(np.pi * T(L) / L) * (0.9 if i % 2 else 0.7)
    place(x, n, 0.02 + i * 0.12); place(x, lp(noise(0.025), 400) * env(0.025, 0.001, 0.008) * 0.6, 0.02 + i * 0.12)
save('knee_scrape', x)

# 4. wardrobe_rattle: pintu kayu berderak cepat + engsel + dengung getar HP di dalam
d = 1.4; x = np.zeros(int(d * SR)); t = T(d)
for i in range(16):
    at = i * 0.08 + rng.random() * 0.02
    place(x, P(lp(noise(0.03), 1800) * env(0.03, 0.0005, 0.006) * (0.6 + 0.4 * rng.random()), modes(0.06, [210, 340], [0.02, 0.015], [0.4, 0.25])), at)
hum = np.sign(np.sin(2 * np.pi * 150 * t)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 2.5 * t)))
place(x, lp(hum, 900) * 0.18 * env(d, 0.02, 9, 1), 0)
save('wardrobe_rattle', x * np.minimum(1, (d - t) / 0.15))

# 5. label_print: motor kecil "zzzt" 0,3 dtk + klik pisau potong pita
x = np.zeros(int(0.45 * SR)); t = T(0.3)
mot = np.sign(np.sin(2 * np.pi * 95 * t)) * 0.5 + 0.5 * np.sin(2 * np.pi * 1900 * t)
mot = bp(mot + 0.4 * noise(0.3), 300, 5000) * np.minimum(1, t / 0.01) * np.minimum(1, (0.3 - t) / 0.02)
place(x, mot * 0.45, 0); place(x, P(clack(0.02, 2500, 1.0), modes(0.05, [2800, 4100], [0.012, 0.01], [0.4, 0.2])), 0.32)
save('label_print', x)

# 6. highlighter_swipe: gesekan spidol basah 1 sapuan
L = 0.32; t = T(L); n = bp(noise(L), 1200, 7000) * np.sin(np.pi * t / L) ** 0.6 * (1 + 0.3 * np.sin(2 * np.pi * 60 * t))
x = np.zeros(int(0.4 * SR)); place(x, n, 0.01); place(x, lp(noise(0.02), 2000) * env(0.02, 0.0005, 0.005) * 0.5, 0.33)
save('highlighter_swipe', x)

# 7. rim_clang: ring basket "klang" bergetar + jaring tersibak
x = np.zeros(int(0.9 * SR))
place(x, clack(0.02, 800, 1.2), 0)
place(x, modes(0.8, [420, 1130, 1890, 2770], [0.25, 0.15, 0.1, 0.06], [0.9, 0.6, 0.35, 0.2]) * (1 + 0.25 * np.sin(2 * np.pi * 9 * T(0.8))), 0)
place(x, bp(noise(0.25), 2000, 8000) * np.sin(np.pi * T(0.25) / 0.25) * 0.35, 0.05)
save('rim_clang', reverb(x, 0.6, 0.2))

# 8. receipt_print: dengung motor cepat bergerigi + sobek kertas di akhir
d = 0.95; x = np.zeros(int(d * SR)); t = T(0.7)
mot = sum(np.sin(2 * np.pi * 330 * k * t) / k for k in range(1, 8)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 48 * t)))
place(x, bp(mot, 250, 6000) * 0.4 * np.minimum(1, t / 0.01) * np.minimum(1, (0.7 - t) / 0.03), 0)
place(x, hp(noise(0.7), 4000) * 0.08, 0)
tear = bp(noise(0.14), 1500, 9000) * (rng.random(int(0.14 * SR)) > 0.6) * np.exp(-T(0.14) / 0.06); place(x, tear * 0.9, 0.74)
save('receipt_print', x)

# 9. watering_spray: gemericik air memercik ke daun & tanah
d = 1.1; x = np.zeros(int(d * SR)); t = T(d)
place(x, bp(noise(d), 1500, 9000) * 0.25 * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.2), 0)
for i in range(70):
    f0 = 1200 + rng.random() * 3500; at = rng.random() * (d - 0.1)
    place(x, np.sin(2 * np.pi * f0 * T(0.02) * (1 + 3 * T(0.02))) * np.exp(-T(0.02) / 0.004) * 0.25, at)
save('watering_spray', x)

# 10. arcade_button: "klok" plastik tebal + per mantul
x = np.zeros(int(0.4 * SR))
place(x, P(lp(noise(0.03), 2500) * env(0.03, 0.0005, 0.008) * 1.0, modes(0.1, [520, 830, 1460], [0.025, 0.02, 0.012], [0.9, 0.5, 0.3])), 0)
place(x, modes(0.18, [2300], [0.05], [0.12]) * np.sin(2 * np.pi * 30 * T(0.18)), 0.01)
place(x, P(lp(noise(0.02), 2000) * env(0.02, 0.0005, 0.006) * 0.6, modes(0.06, [600, 980], [0.015, 0.01], [0.5, 0.3])), 0.13)
save('arcade_button', x)

# 11. sticker_slap: "plak" kertas ringan + gesek jari
x = np.zeros(int(0.3 * SR))
place(x, bp(noise(0.04), 400, 6000) * env(0.04, 0.0005, 0.01) * 1.0, 0)
place(x, lp(noise(0.03), 600) * env(0.03, 0.0005, 0.01) * 0.6, 0)
place(x, bp(noise(0.1), 2000, 7000) * np.sin(np.pi * T(0.1) / 0.1) * 0.2, 0.06)
save('sticker_slap', x)

# 12. dog_sit: napas "huff" + pantat menyentuh lantai empuk
x = np.zeros(int(0.55 * SR)); t = T(0.25)
huff = bp(noise(0.25), 300, 2500) * np.sin(np.pi * t / 0.25) ** 0.5 * np.exp(-t / 0.15)
place(x, huff * 0.7, 0); place(x, P(lp(noise(0.09), 300) * env(0.09, 0.003, 0.03) * 1.0, modes(0.15, [75, 120], [0.05, 0.03], [0.6, 0.3])), 0.22)
save('dog_sit', x)

# 13. sand_steps: langkah kaki telanjang di pasir basah "sruk" berirama
d = 2.4; x = np.zeros(int(d * SR))
for i in range(7):
    L = 0.14; n = bp(noise(L), 300, 4000) * np.sin(np.pi * T(L) / L) ** 1.5 * (0.8 + 0.2 * (i % 2))
    n = n + lp(noise(L), 250) * np.exp(-T(L) / 0.03) * 0.6
    place(x, n, 0.05 + i * 0.33)
save('sand_steps', x)

# 14. waves_soft: ombak tenang pecah lalu mundur (desis buih)
d = 2.2; x = np.zeros(int(d * SR)); t = T(d)
sw = np.where(t < 0.5, (t / 0.5) ** 2, np.exp(-(t - 0.5) / 0.6))
place(x, lp(noise(d), 1200) * sw * 0.7 + bp(noise(d), 2500, 9000) * sw * np.minimum(1, np.maximum(0, t - 0.4) / 0.2) * 0.35, 0)
save('waves_soft', x)

# 15. paddle_splash: cipratan dayung kiri-kanan bergantian
d = 1.3; x = np.zeros(int(d * SR))
for i in range(3):
    s = P(bp(noise(0.18), 500, 7000) * env(0.18, 0.003, 0.05), lp(noise(0.06), 400) * env(0.06, 0.002, 0.02) * 0.6)
    for j in range(12): place(s, np.sin(2 * np.pi * (1500 + rng.random() * 2500) * T(0.015)) * np.exp(-T(0.015) / 0.004) * 0.2, 0.03 + rng.random() * 0.12)
    place(x, s * (1 if i % 2 == 0 else 0.8), 0.02 + i * 0.42)
save('paddle_splash', x)
