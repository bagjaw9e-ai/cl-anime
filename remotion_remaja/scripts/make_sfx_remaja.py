"""4 SFX sintesis BARU video "sejak remaja" (disetujui user) -> public/sfx/<nama>.wav (48 kHz mono).
iron_gate_creak: pagar besi sekolah didorong (engsel berkarat berderit stick-slip + jeruji bergetar).
extinguisher_spray: semprotan APAR CO2 bertekanan (hentakan awal, "fsssh" tebal, mengecil).
fuel_nozzle_lift: nozzle bensin dicabut dari dudukan (klik logam, tuas, selang bergesek).
fuel_pump_tick: angka liter dispenser berputar (tik mekanis cepat + dengung pompa pelan)."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(15)
t_ = lambda d: np.arange(int(d * SR)) / SR
bp = lambda x, lo, hi, o=4: sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
lp = lambda x, f, o=4: sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f, o=4: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.8
    f = int(0.01 * SR); x[-f:] *= np.linspace(1, 0, f)
    wavfile.write(os.path.join(ROOT, 'public/sfx', name + '.wav'), SR, (x * 32767).astype(np.int16)); print(name, f'{len(x) / SR:.2f}s')
def room(x, dur=0.35, decay=12.0, mix=0.2):
    ir = rng.standard_normal(int(dur * SR)) * np.exp(-decay * t_(dur)); ir = lp(ir, 4000)
    w = fftconvolve(x, ir)[:len(x)]
    return x * (1 - mix) + w * mix / (np.abs(w).max() + 1e-9) * np.abs(x).max()
def drop(f0=900, d=0.09):  # tetes / gelembung: sinus dengan pitch naik cepat
    t = t_(d); f = f0 * (1 + 1.6 * (t / d))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45) * np.clip(t / 0.002, 0, 1)


def ping(freqs, d, dec_):  # dentang logam inharmonik
    t = t_(d); return sum(np.sin(2 * np.pi * f * t + k) / (k + 1) for k, f in enumerate(freqs)) * np.exp(-t * dec_)
def put(x, at, y, g=1.0):
    i = int(at * SR); y = y[:len(x) - i]; x[i:i + len(y)] += y * g

# ---------- 1. pagar besi berderit ----------
d = 1.15; t = t_(d); n = rng.standard_normal(len(t))
f = 380 + 170 * np.sin(np.pi * np.clip(t / 0.9, 0, 1)) + 26 * np.sin(2 * np.pi * 5.3 * t) + 12 * lp(rng.standard_normal(len(t)), 20) * 20   # nada derit naik-turun
ph = 2 * np.pi * np.cumsum(f) / SR
rate = 34 + 26 * np.clip(t / 0.8, 0, 1); slip = np.mod(np.cumsum(rate) / SR, 1)                    # stick-slip: tersendat berulang
creak = sum(np.sin(k * ph) * a_ for k, a_ in [(1, 1), (2, 0.7), (3, 0.55), (5, 0.3), (7, 0.16)]) * np.exp(-slip * 3.2)
env = np.clip(t / 0.05, 0, 1) * np.clip((0.95 - t) / 0.25, 0, 1)
g = creak * env * (0.65 + 0.35 * np.sin(2 * np.pi * 2.4 * t + 1)) + bp(n, 700, 2600) * env * np.exp(-slip * 4) * 0.35
put(g, 0.0, ping([210, 530, 890, 1430], 0.35, 16), 0.5)                                             # telapak mendorong jeruji
for i in range(9): put(g, 0.1 + i * 0.09, ping([rng.uniform(900, 1500), rng.uniform(2100, 3100)], 0.12, 40), 0.12)
put(g, 0.92, ping([160, 410, 760, 1240, 1980], 0.22, 14), 0.6)                                      # mentok
save('iron_gate_creak', room(g, 0.5, 8, 0.28))

# ---------- 2. semprotan APAR ----------
d = 1.7; t = t_(d); n = rng.standard_normal(len(t))
env = np.clip(t / 0.02, 0, 1) * (0.72 + 0.6 * np.exp(-t * 9)) * np.clip((d - t) / 0.55, 0, 1) ** 1.4
flut = 1 + 0.16 * lp(rng.standard_normal(len(t)), 14) * 25
ex = (bp(n, 900, 5200) * 0.9 + hp(n, 5200) * 0.28 + bp(n, 160, 620) * 0.75) * env * np.clip(flut, 0.5, 1.6)
put(ex, 0.0, ping([320, 760, 1710], 0.12, 45), 0.35)                                                 # tuas ditekan
save('extinguisher_spray', room(ex, 0.4, 10, 0.18))

# ---------- 3. nozzle dicabut ----------
d = 0.65; t = t_(d); n = rng.standard_normal(len(t)); z = np.zeros_like(t)
click = lambda dd, lo, hi, dc: bp(rng.standard_normal(int(dd * SR)), lo, hi) * np.exp(-t_(dd) * dc)
put(z, 0.02, click(0.05, 1500, 6000, 110), 1.6); put(z, 0.02, ping([640, 1490, 2870], 0.2, 26), 0.5)  # klik lepas dari dudukan
z += bp(n, 1200, 3800) * np.exp(-((t - 0.15) / 0.06) ** 2) * 0.4                                     # logam bergesek keluar
put(z, 0.25, click(0.04, 900, 4200, 120), 1.2); put(z, 0.25, ping([430, 1120, 2050], 0.18, 30), 0.4)  # tuas
z += bp(n, 220, 900) * np.exp(-((t - 0.42) / 0.09) ** 2) * 0.6                                       # selang karet bergeser
save('fuel_nozzle_lift', room(z, 0.3, 14, 0.16))

# ---------- 4. angka liter berputar ----------
d = 1.7; t = t_(d); n = rng.standard_normal(len(t)); env = np.clip(t / 0.05, 0, 1) * np.clip((d - t) / 0.12, 0, 1)
ph = 2 * np.pi * np.cumsum(96 * (1 + 0.012 * np.sin(2 * np.pi * 1.3 * t))) / SR
p = lp(sum(np.sin(k * ph) / k for k in (1, 2, 3, 4)), 500) * 0.16 * env + bp(n, 260, 900) * 0.05 * env
for i, at in enumerate(np.arange(0.02, d - 0.08, 1 / 15)):
    g_ = (1.0 if i % 5 == 0 else 0.62) * rng.uniform(0.85, 1.1)
    put(p, at + rng.uniform(-0.003, 0.003), click(0.03, 1700, 5200, 190), g_); put(p, at, ping([1180 if i % 5 else 860, 2420], 0.05, 90), 0.4 * g_)
save('fuel_pump_tick', room(p, 0.25, 16, 0.12))
