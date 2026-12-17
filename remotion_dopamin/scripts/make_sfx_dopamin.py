"""3 SFX sintesis BARU video "diguyur dopamin" (disetujui user) -> public/sfx/<nama>.wav (48 kHz mono).
coffee_sip: seruput kopi panas dari gelas kaca (sruput udara+cairan berdesis, tegukan, gelas diletakkan pelan di meja kayu).
cotton_candy_spin: mesin gulali berputar (dengung motor kecil + putaran drum + desis gula halus di mangkuk logam, bisa diulang).
sponge_squelch: spons basah kepenuhan menyerap/diremas (squish basah berat + gelembung + 2 tetes)."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(14)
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

# ---------- 1. seruput kopi ----------
d = 1.05; t = t_(d); sip = np.zeros_like(t)
n = rng.standard_normal(len(t))
air = bp(n, 1800, 6500) * np.clip((t - 0.04) / 0.05, 0, 1) * np.exp(-np.clip(t - 0.12, 0, None) * 9) * (t < 0.42)
mod = 0.6 + 0.4 * np.sin(2 * np.pi * 34 * t) * np.sin(2 * np.pi * 7 * t)      # desis cairan bergetar
sip += air * mod * 0.9
for at, f0 in [(0.09, 700), (0.15, 980), (0.22, 820), (0.3, 1100)]:          # gelembung cairan masuk mulut
    b = drop(f0, 0.06); i = int(at * SR); sip[i:i + len(b)] += b * 0.25
gulp_t = np.clip(t - 0.52, 0, None)                                           # tegukan (low thump + glotal)
gulp = np.sin(2 * np.pi * (140 - 60 * np.clip(gulp_t / 0.12, 0, 1)) * gulp_t) * np.exp(-gulp_t * 22) * (t > 0.52)
sip += lp(gulp, 600) * 0.9 + bp(n, 300, 900) * np.exp(-gulp_t * 30) * (t > 0.52) * 0.25
set_t = np.clip(t - 0.86, 0, None)                                            # gelas kaca diletakkan di meja kayu
knock = (lp(n, 1400) * 0.6 + np.sin(2 * np.pi * 210 * set_t)) * np.exp(-set_t * 60) * (t > 0.86)
ring = sum(np.sin(2 * np.pi * f * set_t) / (k + 1) for k, f in enumerate([2650, 4120, 5730])) * np.exp(-set_t * 18) * (t > 0.86) * 0.12
sip += knock * 0.5 + ring
save('coffee_sip', room(sip))

# ---------- 2. mesin gulali berputar ----------
d = 1.9; t = t_(d); n = rng.standard_normal(len(t))
env = np.clip(t / 0.12, 0, 1) * np.clip((d - t) / 0.2, 0, 1)
rpm = 1 + 0.03 * np.sin(2 * np.pi * 0.9 * t)
ph = 2 * np.pi * np.cumsum(118 * rpm) / SR
motor = sum(np.sin(k * ph) * a for k, a in [(1, 1), (2, 0.5), (3, 0.3), (5, 0.12)])            # dengung motor kecil
whirl = bp(n, 900, 3200) * (0.6 + 0.4 * np.sin(np.cumsum(2 * np.pi * 19 * rpm) / SR)) * 0.5   # drum berputar (wush berulang)
sugar = hp(n, 5000) * (0.5 + 0.5 * np.abs(np.sin(np.cumsum(2 * np.pi * 9.5 * rpm) / SR))) * 0.18  # desis gula halus
bowl = sum(np.sin(2 * np.pi * f * t + k) for k, f in enumerate([1310, 1960])) * 0.03            # resonansi mangkuk logam
cc = (lp(motor, 900) * 0.45 + whirl + sugar + bowl) * env
save('cotton_candy_spin', room(cc, 0.4, 9, 0.25))

# ---------- 3. spons basah kepenuhan ----------
d = 0.95; t = t_(d); n = rng.standard_normal(len(t))
sq_env = np.clip(t / 0.03, 0, 1) * np.exp(-np.clip(t - 0.05, 0, None) * 6) * (t < 0.6)
crackle = np.zeros_like(t)                                         # pori-pori meletup basah
for i in range(70):
    at = rng.uniform(0.0, 0.5); b = drop(rng.uniform(250, 900), rng.uniform(0.02, 0.05)); k = int(at * SR)
    crackle[k:k + len(b)] += b * rng.uniform(0.2, 0.6)
squish = bp(n, 180, 1400) * sq_env * (0.7 + 0.3 * np.sin(2 * np.pi * 23 * t))
body = lp(n, 220) * sq_env * 1.4                                   # massa berat
sp = squish * 0.8 + crackle * 0.5 * sq_env + body
for at, f0 in [(0.66, 1150), (0.82, 950)]:                         # 2 tetes jatuh
    b = drop(f0, 0.08); k = int(at * SR); sp[k:k + len(b)] += b * 0.35
save('sponge_squelch', room(sp, 0.3, 14, 0.15))
