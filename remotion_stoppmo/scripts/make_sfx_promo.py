"""3 SFX foley BARU video promo "Stop PMO" (bunyi yang belum ada di library, preview/sfx_missing.txt) — disintesis atas persetujuan user.
Pendek (<= 0,5 dtk), lembut, TANPA laser/zap. Output public/sfx/<nama>.wav (48 kHz mono, -20 LUFS; level akhir diatur mixer)."""
import os, sys
import numpy as np
from scipy.io import wavfile
import pyloudnorm as pyln
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_sfx_ob import SR, T, wn, Z, LP, HP, BP, pinkn, brownn, dec, adsr, put, modal, osc, lin, expo, verb, grains, A

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'sfx')
S = {}
def sfx(fn): S[fn.__name__] = fn; return fn
N = lambda d: int(SR * d)

@sfx
def plug_pull():        # charger dicabut: gesek logam pin keluar soket (naik) -> "plop" plastik lepas + kabel mengayun
    y = Z(0.42); d = 0.11; t = T(d)
    put(y, BP(wn(d), 1800, 5500) * np.linspace(0.2, 1, N(d)) * 0.35 * (1 + 0.3 * np.sin(2 * np.pi * 90 * t)), 0)
    put(y, A(modal([(900, 0.7, 0.03), (2100, 0.35, 0.015)], 0.1), LP(wn(0.025), 1800) * dec(N(0.025), 0.006) * 0.6), 0.1)
    put(y, BP(pinkn(0.22), 250, 1400) * adsr(N(0.22), 0.03, 0.15) * 0.18, 0.14)
    return LP(y, 6000)

@sfx
def face_splash():      # cipratan air ke muka: 2 tepukan telapak basah ("plash") + gemericik tetes jatuh ke wastafel
    y = Z(0.5)
    for s, g in ((0.0, 1.0), (0.11, 0.8)):
        put(y, A(LP(wn(0.03), 2500) * dec(N(0.03), 0.008) * 0.7, BP(grains(0.16, 900, 1500, 6000, (0.001, 0.004), (0.1, 0.6)), 1200, 6000) * dec(N(0.16), 0.05)) * g, s)
    for i in range(6):
        f = 900 + i * 170; put(y, osc(expo(f, f * 1.6, 0.05), 0.05) * dec(N(0.05), 0.012) * 0.25, 0.2 + i * 0.045)
    return LP(y, 6500)

@sfx
def stopwatch_click():  # tombol stopwatch logam ditekan: klik mekanik kering 2 tahap (tekan + per balik) + denting kecil bodi
    y = Z(0.3)
    put(y, A(modal([(3200, 0.6, 0.012), (5200, 0.25, 0.008)], 0.05), LP(wn(0.008), 4000) * 0.4), 0)
    put(y, modal([(2600, 0.35, 0.01)], 0.04), 0.045)
    put(y, modal([(1450, 0.15, 0.09)], 0.2), 0.01)
    return LP(y, 6500)

if __name__ == '__main__':
    meter = pyln.Meter(SR, block_size=0.1)
    for name, fn in S.items():
        x = np.asarray(fn(), dtype=np.float64)
        fd = int(SR * 0.008); x[-fd:] *= np.linspace(1, 0, fd)
        xx = np.concatenate([x, Z(0.5)])
        x *= 10 ** ((-20 - meter.integrated_loudness(xx)) / 20)
        pk = np.abs(x).max()
        if pk > 0.95: x *= 0.95 / pk
        wavfile.write(os.path.join(OUT, name + '.wav'), SR, (x * 32767).astype(np.int16))
        print(name, f'{len(x) / SR:.2f}s')
