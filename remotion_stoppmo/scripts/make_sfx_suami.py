"""5 SFX foley BARU video "suami pengecut" (bunyi yang belum ada di library, lihat preview/sfx_missing.txt) — disintesis atas
persetujuan user. Foley natural: noise berfilter + envelope, modal synthesis (plastik/keramik), formant (isak/kokok), granular (air).
TANPA laser/zap/sci-fi. Output public/sfx/<nama>.wav (48 kHz mono, -20 LUFS; level akhir diatur mixer)."""
import os, sys
import numpy as np
from scipy.io import wavfile
import pyloudnorm as pyln
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_sfx_ob import SR, T, wn, Z, LP, HP, BP, pinkn, brownn, dec, adsr, put, modal, osc, lin, expo, verb, grains, breath, formant_hum, A

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'sfx')
R = np.random.default_rng(6060)
S = {}
def sfx(fn): S[fn.__name__] = fn; return fn

@sfx
def bath_fan_hum():       # kipas exhaust: motor kecil 100/200 Hz + harmonik bilah (~ 28 Hz x bilah) + desir udara, naik pelan saat nyala
    d = 3.2; t = T(d); n = len(t)
    spin = np.clip(t / 0.5, 0, 1)
    motor = (osc(100, d) * 0.5 + osc(200, d) * 0.25 + osc(300, d) * 0.08) * (0.85 + 0.15 * np.sin(2 * np.pi * 1.3 * t))
    blade = BP(wn(d), 160, 420) * (0.6 + 0.4 * np.sin(2 * np.pi * 37 * t * spin)) * 0.5
    air = BP(pinkn(d), 300, 2600) * 0.35
    y = (motor * 0.35 + blade + air) * (0.3 + 0.7 * spin) * adsr(n, 0.25, 0.4)
    return verb(y, 0.15, 0.35)

@sfx
def soft_sob():           # isakan pelan teredam bantal: tarikan napas tersendat (3x) + gumam tangis rendah, low-pass (teredam kain)
    y = Z(2.4); s = 0.05
    for i in range(3):
        for k in range(3):  # napas tersendat "hhk-hhk-hhk"
            put(y, breath(0.07, 500, 2600, 0.01, 0.04) * 0.6, s + k * 0.09)
        put(y, formant_hum(0.42, R.uniform(240, 280), ((480, 1.0), (1100, 0.35), (2500, 0.08))) * np.linspace(1, 0.6, int(SR * 0.42)), s + 0.3, 0.7)
        put(y, breath(0.35, 300, 1600, 0.05, 0.25) * 0.4, s + 0.72)
        s += 0.78
    return LP(y, 1400, 4)

@sfx
def rooster_far():        # ayam berkokok jauh: 4 suku "ku-ku-ruu-yuuk" (formant serak bernada naik-turun) + gema luar ruang, low-pass jarak
    y = Z(1.8); s = 0.05
    for L, f0a, f0b, g in ((0.12, 520, 600, 0.6), (0.12, 600, 640, 0.7), (0.4, 700, 760, 1.0), (0.45, 740, 520, 0.85)):
        t = T(L); f = np.linspace(f0a, f0b, len(t))
        src = osc(f, L, 'saw') * 0.6 + BP(wn(L), 800, 3000) * 0.25
        x = BP(src, 600, 1800) + BP(src, 2000, 3200) * 0.4
        put(y, x * adsr(len(t), 0.02, min(0.12, L * 0.4)) * (1 + 0.15 * np.sin(2 * np.pi * 28 * t)), s, g); s += L + 0.02
    y = LP(y, 2600, 2)
    return verb(y, 0.45, 1.1, 3000) * 0.8

@sfx
def toilet_flush():       # flush: tuas plastik klik -> air menggelontor (noise lebar turun) -> pusaran berdeguk (granular) -> tangki isi ulang mendesis
    y = Z(2.6)
    put(y, modal([(1800, 0.6, 0.015), (3200, 0.3, 0.01)], 0.08), 0, 0.8)
    d = 1.2; t = T(d)
    rush = BP(wn(d), 250, 5000) * np.concatenate([np.linspace(0, 1, int(SR * 0.08)), np.ones(len(t) - int(SR * 0.08))]) * np.exp(-t / 0.9)
    put(y, rush * 0.9, 0.08)
    put(y, grains(1.2, 60, 200, 1400, (0.006, 0.02), (0.1, 0.5)) * np.linspace(1, 0.3, int(SR * 1.2)), 0.35, 0.8)  # deguk pusaran
    gl = Z(0.9)
    for i in range(5): put(gl, osc(expo(320 - i * 30, 160, 0.12), 0.12) * dec(int(SR * 0.12), 0.04), 0.1 + i * 0.15, 0.5)
    put(y, gl, 0.9)
    put(y, BP(wn(1.0), 2500, 6000) * adsr(int(SR * 1.0), 0.2, 0.4) * 0.05, 1.5)  # tangki isi ulang (pelan)
    return verb(y, 0.2, 0.5)

@sfx
def bin_lid_close():      # tutup tong sampah plastik: ayunan udara kecil -> "dug" plastik berongga + getar tutup 2x
    y = Z(0.8)
    put(y, BP(wn(0.12), 300, 1500) * lin(0, 1, 0.12) ** 2 * 0.25, 0)
    hit = A(LP(wn(0.2), 500) * dec(int(SR * 0.2), 0.03), modal([(180, 1.0, 0.06), (410, 0.5, 0.04), (950, 0.25, 0.025)], 0.3))
    put(y, hit, 0.12)
    put(y, modal([(200, 0.4, 0.04), (460, 0.2, 0.03)], 0.2), 0.24, 0.5)
    put(y, modal([(210, 0.2, 0.03)], 0.15), 0.31, 0.3)
    return verb(y, 0.12, 0.3)

if __name__ == '__main__':
    meter = pyln.Meter(SR, block_size=0.1)
    for name, fn in S.items():
        x = np.asarray(fn(), dtype=np.float64)
        fd = int(SR * 0.008); x[-fd:] *= np.linspace(1, 0, fd)
        xx = np.concatenate([x, Z(0.5)]) if len(x) < SR // 2 else x
        x *= 10 ** ((-20 - meter.integrated_loudness(xx)) / 20)
        pk = np.abs(x).max()
        if pk > 0.95: x *= 0.95 / pk
        wavfile.write(os.path.join(OUT, name + '.wav'), SR, (x * 32767).astype(np.int16))
    print(len(S), 'SFX baru ->', OUT, ':', ', '.join(S))
