"""Sintesis 11 SFX BARU video "suami emosian" (disetujui user) -> public/sfx/*.wav (48 kHz mono).
Layering noise + tone + resonansi + envelope (numpy/scipy). Lihat preview/sfx_missing.txt untuk deskripsi."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public/sfx')
rng = np.random.default_rng(42)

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

# 1. pintu mobil dibanting: hentakan logam tebal + getar kaca + gema carport basah
d = 1.3; x = np.zeros(int(d * SR))
place(x, lp(noise(0.08), 900, 4) * env(0.08, 0.001, 0.02) * 1.2, 0)
place(x, modes(0.9, [62, 98, 143, 210], [0.18, 0.12, 0.09, 0.06], [1, 0.7, 0.4, 0.25]), 0)
place(x, bp(noise(0.5), 2500, 7000) * env(0.5, 0.001, 0.07) * 0.25, 0.01)              # kaca bergetar
place(x, modes(0.4, [1900, 2650, 3400], [0.05, 0.04, 0.03], [0.2, 0.15, 0.1]), 0.005)
place(x, lp(noise(0.05), 2500) * env(0.05, 0.001, 0.01) * 0.4, 0.06)                     # kunci pintu "klik"
save('car_door_slam', reverb(x, 0.9, 0.3))

# 2. amplas digosok bolak-balik 3x
d = 1.6; x = np.zeros(int(d * SR))
for i in range(3):
    L = 0.42; n = bp(noise(L), 1500, 9000, 2) * np.sin(np.pi * T(L) / L) ** 0.8
    n *= 1 + 0.5 * np.sign(np.sin(2 * np.pi * 37 * T(L))) * rng.random(len(n)) ** 3        # butiran kasar
    place(x, n * (0.8 + 0.2 * (i % 2)), 0.05 + i * 0.5)
save('sandpaper_rub', x)

# 3. buzzer papan skor + klik angka
d = 1.0; x = np.zeros(int(d * SR)); t = T(0.7)
saw = sum(np.sin(2 * np.pi * 220 * k * t) / k for k in range(1, 18)) + 0.6 * sum(np.sin(2 * np.pi * 277 * k * t) / k for k in range(1, 12))
buzz = np.tanh(2.5 * saw) * env(0.7, 0.005, 9, 1) * np.minimum(1, (0.7 - t) / 0.04)
place(x, bp(buzz, 150, 4000) * 0.8, 0.1)
place(x, hp(noise(0.03), 2000) * env(0.03, 0.0005, 0.006) * 0.8, 0)
save('score_buzzer', x)

# 4. kompor gas: klik pemantik 2x, api menyembur "whoomp" + desis gas
d = 1.5; x = np.zeros(int(d * SR))
for at in (0.0, 0.16):
    place(x, hp(noise(0.012), 3000) * env(0.012, 0.0003, 0.002) * 0.9, at)
    place(x, modes(0.05, [4200, 6100], [0.01, 0.008], [0.3, 0.2]), at)
whp = np.zeros(int(1.2 * SR)); seg = int(0.02 * SR); nn = noise(1.2)
for i in range(0, len(whp), seg):                                                          # low-pass menurun (whoomp)
    fc = 250 + 1800 * np.exp(-(i / SR) / 0.12)
    whp[i:i + seg] = lp(nn[max(0, i - seg * 4):i + seg], fc)[-len(whp[i:i + seg]):]
whp *= env(1.2, 0.03, 0.35, 0.25)
place(x, whp * 1.4, 0.24)
place(x, modes(0.6, [55, 80], [0.15, 0.1], [0.8, 0.5]) * 0.6, 0.24)
place(x, bp(noise(1.0), 3000, 8000) * env(1.0, 0.05, 2, 0.6) * 0.12, 0.3)                   # desis gas + kretek api
for i in range(9): place(x, hp(noise(0.006), 2500) * 0.25 * rng.random(), 0.35 + rng.random() * 1.0)
save('gas_stove_whoomp', x)

# 5. tombol kalkulator 6x + bip kecil
d = 1.0; x = np.zeros(int(d * SR))
for i in range(6):
    at = i * 0.12 + rng.random() * 0.02
    place(x, bp(noise(0.03), 1200, 6000) * env(0.03, 0.0005, 0.005), at)
    place(x, modes(0.04, [1800 + rng.random() * 300, 3100], [0.008, 0.006], [0.4, 0.2]), at)
place(x, np.sin(2 * np.pi * 2700 * T(0.09)) * env(0.09, 0.002, 1, 1) * 0.35, 0.78)
save('calculator_keys', x)

# 6. kursi plastik dibanting ke lantai keramik: hantaman berongga + memantul 2x
d = 1.2; x = np.zeros(int(d * SR))
def plast(g):
    y = modes(0.3, [180, 310, 520, 860], [0.06, 0.05, 0.035, 0.025], [0.8, 0.6, 0.45, 0.3])
    place(y, bp(noise(0.12), 300, 3500) * env(0.12, 0.0008, 0.03), 0)
    return y * g
place(x, plast(1.0), 0); place(x, lp(noise(0.06), 400) * env(0.06, 0.001, 0.015) * 1.2, 0)
place(x, plast(0.5), 0.22); place(x, plast(0.25), 0.36)
place(x, hp(noise(0.4), 1500) * env(0.4, 0.002, 0.08) * 0.12, 0.38)                          # kaki tergeser
save('plastic_chair_clatter', reverb(x, 0.5, 0.2))

# 7. barang jatuh ke laci mesin vending: dug berongga logam + dentang kecil
d = 0.9; x = np.zeros(int(d * SR))
place(x, modes(0.5, [120, 190, 330, 470], [0.09, 0.07, 0.05, 0.04], [1, 0.6, 0.35, 0.2]), 0)
place(x, lp(noise(0.05), 1200) * env(0.05, 0.001, 0.012), 0)
place(x, modes(0.4, [2300, 3150], [0.08, 0.06], [0.25, 0.15]), 0.01)
place(x, modes(0.3, [140, 220], [0.06, 0.05], [0.35, 0.2]), 0.13)
save('vending_drop', reverb(x, 0.35, 0.25))

# 8. bip remote AC 4x (tiap suhu turun)
d = 1.2; x = np.zeros(int(d * SR))
for i in range(4):
    place(x, np.sin(2 * np.pi * (2900 - i * 60) * T(0.07)) * env(0.07, 0.002, 1, 1) * np.minimum(1, (0.07 - T(0.07)) / 0.01), i * 0.27)
    place(x, hp(noise(0.01), 3000) * env(0.01, 0.0003, 0.002) * 0.3, i * 0.27 - 0.01 if i else 0)
save('ac_beep', x)

# 9. topeng plastik dipasang: "klak" plastik + gesekan tali karet
d = 0.7; x = np.zeros(int(d * SR))
place(x, bp(noise(0.25), 800, 5000) * np.sin(np.pi * T(0.25) / 0.25) * 0.25, 0)                 # gesek
place(x, bp(noise(0.05), 600, 4500) * env(0.05, 0.0005, 0.01), 0.24); place(x, modes(0.12, [650, 1150, 1900], [0.03, 0.02, 0.015], [0.6, 0.4, 0.25]), 0.24)
t = T(0.2); place(x, np.sin(2 * np.pi * (180 + 160 * t / 0.2) * t) * env(0.2, 0.005, 0.05) * 0.3, 0.3)  # tali karet "twang"
save('mask_on', x)

# 10. joystick direbut paksa: klak-klak plastik keras + per
d = 0.9; x = np.zeros(int(d * SR))
for i, at in enumerate([0.0, 0.09, 0.2]):
    place(x, bp(noise(0.03), 900, 6000) * env(0.03, 0.0005, 0.006) * (1 - i * 0.15), at)
    place(x, modes(0.06, [1300 + i * 200, 2400], [0.012, 0.01], [0.5, 0.3]) * (1 - i * 0.15), at)
t = T(0.45); spring = np.sin(2 * np.pi * (420 + 40 * np.sin(2 * np.pi * 18 * t)) * t) * np.exp(-t / 0.12) * 0.35
place(x, spring, 0.22)
save('joystick_shove', x)

# 11. laptop dibanting tutup: hentakan plastik-logam datar + getar meja
d = 0.9; x = np.zeros(int(d * SR))
place(x, lp(noise(0.06), 3000) * env(0.06, 0.0005, 0.012) * 1.2, 0)
place(x, modes(0.5, [95, 160, 640, 1250], [0.12, 0.08, 0.03, 0.02], [0.9, 0.6, 0.3, 0.2]), 0)
place(x, bp(noise(0.03), 200, 800) * env(0.03, 0.001, 0.01) * 0.6, -0.0 + 0.015)                # udara tertekan
save('laptop_slam', reverb(x, 0.3, 0.15))
