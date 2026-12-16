"""3 SFX sintesis BARU video "seribu adegan" (disetujui user) -> public/sfx/<nama>.wav (48 kHz mono).
dog_bark_far: gonggongan anjing jauh (3 gonggong, teredam jarak + gema jalan kompleks).
stream_intro: intro aplikasi streaming GENERIK tanpa merek (dentum lembut tunggal + swell udara naik + kilau tipis) — bukan pola "ta-dum" merek mana pun.
auto_door_slide: pintu kaca otomatis bergeser terbuka (dengung motor + desis rel + bump halus di ujung)."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve

SR = 48000
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(13)
t_ = lambda d: np.arange(int(d * SR)) / SR
bp = lambda x, lo, hi, o=4: sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
lp = lambda x, f, o=4: sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
hp = lambda x, f, o=4: sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.8
    f = int(0.01 * SR); x[-f:] *= np.linspace(1, 0, f)
    wavfile.write(os.path.join(ROOT, 'public/sfx', name + '.wav'), SR, (x * 32767).astype(np.int16)); print(name, f'{len(x) / SR:.2f}s')
def reverb(x, dur=0.9, decay=5.0, mix=0.45):
    ir = rng.standard_normal(int(dur * SR)) * np.exp(-decay * t_(dur)); ir = lp(ir, 3000); ir /= np.abs(ir).sum() ** 0.5 * 6
    w = fftconvolve(x, ir)[:len(x)]
    return x * (1 - mix) + w * mix / (np.abs(w).max() + 1e-9) * np.abs(x).max()

# ---------- 1. anjing menggonggong jauh ----------
def bark(d=0.16, f0=430):
    t = t_(d)
    f = f0 * (1 + 0.35 * np.sin(np.pi * np.clip(t / d, 0, 1)) - 0.25 * t / d)   # nada naik lalu turun ("wuf")
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = sum(np.sin(k * ph) / k ** 0.8 for k in range(1, 9))
    noise = rng.standard_normal(len(t)) * 0.5
    env = np.clip(t / 0.008, 0, 1) * np.exp(-t / (d * 0.45))
    x = (tone * 0.8 + noise) * env
    return bp(x, 500, 1700, 2) + 0.3 * bp(x, 1800, 3200, 2)
dog = np.zeros(int(1.8 * SR))
for at, f0, d in [(0.05, 440, 0.16), (0.34, 470, 0.14), (0.95, 420, 0.18)]:
    b = bark(d, f0); i = int(at * SR); dog[i:i + len(b)] += b
dog = lp(dog, 2400)                     # jarak: frekuensi tinggi hilang
dog = reverb(dog, 1.1, 4.0, 0.55)       # gema jalan kompleks
dog += lp(rng.standard_normal(len(dog)), 400) * 0.004  # udara malam
save('dog_bark_far', dog)

# ---------- 2. intro aplikasi streaming generik ----------
d = 1.1; t = t_(d)
thump = np.sin(2 * np.pi * (52 + 30 * np.exp(-t * 25)) * t) * np.exp(-t * 7) * np.clip(t / 0.004, 0, 1)
sw = np.zeros_like(t)
for k, base in enumerate([220.0, 277.2, 329.6, 440.0]):        # akor A mayor lembut, naik pelan
    f = base * (1 + 0.06 * (t / d) ** 1.5)
    ph = 2 * np.pi * np.cumsum(f) / SR
    sw += (np.sin(ph) + 0.35 * np.sin(2 * ph + k)) / (k + 1.5)
air = hp(rng.standard_normal(len(t)), 3000) * 0.06
swell = (sw + air) * np.clip(t / 0.75, 0, 1) ** 2 * np.exp(-np.clip(t - 0.8, 0, 1) * 9)
sh = np.zeros_like(t)
for i, fr in enumerate([1760, 2217, 2637]):
    tt = np.clip(t - 0.72 - i * 0.04, 0, None)
    sh += np.sin(2 * np.pi * fr * tt) * np.exp(-tt * 9) * (t > 0.72 + i * 0.04) * 0.25
intro = thump * 1.0 + lp(swell, 5000) * 0.55 + sh
save('stream_intro', reverb(intro, 0.7, 6, 0.3))

# ---------- 3. pintu kaca otomatis bergeser ----------
d = 1.25; t = t_(d)
run = np.clip(t / 0.1, 0, 1) * np.clip((1.02 - t) / 0.12, 0, 1)
fm = 118 + 22 * np.clip(t / 0.4, 0, 1)                             # motor naik putaran
ph = 2 * np.pi * np.cumsum(fm) / SR
motor = sum(np.sin(k * ph) * 0.6 ** k for k in range(1, 7)) * (1 + 0.15 * np.sin(2 * np.pi * 31 * t))
rail = bp(rng.standard_normal(len(t)), 1800, 6000) * (0.6 + 0.4 * np.sin(np.pi * np.clip(t / 1.0, 0, 1)))
roll = bp(rng.standard_normal(len(t)), 200, 700) * 0.5
door = (motor * 0.35 + rail * 0.5 + roll) * run
tb = np.clip(t - 1.02, 0, None)
bump = np.sin(2 * np.pi * 85 * tb) * np.exp(-tb * 30) * (t >= 1.02) * 0.9 + bp(rng.standard_normal(len(t)), 300, 2500) * np.exp(-tb * 60) * (t >= 1.02) * 0.4
save('auto_door_slide', reverb(door + bump, 0.4, 9, 0.2))
