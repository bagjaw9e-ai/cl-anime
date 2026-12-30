"""1 SFX baru (disetujui user) -> public/sfx/whisper_sayang.wav. 48 kHz mono 16-bit, puncak -3 dBFS. Disintesis dari nol (derau napas lewat formant), tanpa sampel luar.
Bisikan "sayang kamu": s-a | y-a-ng | k-a | m-u, tanpa pita suara sama sekali."""
import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter, sosfilt
SR = 48000; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public/sfx'); R = np.random.default_rng(20); D = 0.98; N = int(D * SR); T = np.arange(N) / SR
flt = lambda x, f, k, o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
env = lambda *p: np.interp(T, [q[0] for q in p], [q[1] for q in p])
def reso(x, f, bw):  # satu formant (resonator 2 kutub), frekuensi berubah per 5 ms, penguatan puncak dinormalkan
    y = np.zeros(len(x)); z = np.zeros(2); r = np.exp(-np.pi * bw / SR); b = 240
    for i in range(0, len(x), b): w = 2 * np.pi * f[i] / SR; a1 = -2 * r * np.cos(w); y[i:i + b], z = lfilter([(1 - r) * np.sqrt(1 - 2 * r * np.cos(2 * w) + r * r)], [1, a1, r * r], x[i:i + b], zi=z)
    return y
br = flt(R.standard_normal(N), (180, 9000), 'bandpass', 1)
# waktu:      s 0-.10 | a .10-.21 | y .21-.27 | a .27-.40 | ng .40-.49 | k .52 | a .53-.64 | m .64-.70 | u .70-.92
F1 = env((0, 700), (.11, 820), (.19, 780), (.24, 330), (.31, 800), (.39, 720), (.44, 300), (.52, 620), (.56, 830), (.62, 700), (.67, 280), (.74, 370), (D, 350))
F2 = env((0, 1500), (.12, 1350), (.18, 1500), (.24, 2250), (.31, 1450), (.39, 1300), (.45, 1100), (.52, 1750), (.57, 1350), (.63, 1150), (.68, 950), (.76, 780), (D, 760))
F3 = env((0, 2600), (.24, 2950), (.32, 2600), (.45, 2500), (.52, 2450), (.68, 2300), (D, 2350))
V = env((0, 0), (.085, 0), (.125, .9), (.19, .8), (.24, .45), (.30, 1), (.37, .9), (.43, .22), (.485, .08), (.50, 0), (.522, 0), (.545, .95), (.61, .8), (.655, .16), (.695, .18), (.735, .75), (.80, .6), (.93, 0), (D, 0))
vow = (reso(br, F1, 130) * 1.0 + reso(br, F2, 170) * .85 + reso(br, F3, 260) * .5 + flt(br, 4200, 'highpass') * .05) * V
s = flt(R.standard_normal(N), (4600, 9500), 'bandpass') * env((0, 0), (.03, .8), (.075, 1), (.105, .25), (.125, 0), (D, 0)); k = flt(R.standard_normal(N), (1300, 3200), 'bandpass') * env((0, 0), (.519, 0), (.522, 1), (.535, .35), (.56, 0), (D, 0))
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-6] ** 2)); y = vow / rms(vow) + s / rms(s) * .42 + k / rms(k) * .5
ir = R.standard_normal(int(.12 * SR)) * np.exp(-np.arange(int(.12 * SR)) / SR / .022); ir = flt(ir, 4000, 'lowpass'); ir /= np.sqrt((ir ** 2).sum()); y = y + .1 * np.convolve(y, ir)[:N]; y = np.tanh(y / 3.2) ; y[-960:] *= np.linspace(1, 0, 960); y *= 10 ** (-3 / 20) / np.abs(y).max()
os.makedirs(OUT, exist_ok=True); wavfile.write(f'{OUT}/whisper_sayang.wav', SR, (y * 32767).astype(np.int16))
if __name__ == '__main__':  # ukur: 4 suku kata terpisah, puncak formant tiap vokal, energi nada dasar (harus nggak ada pita suara)
    e = np.sqrt(np.convolve(y ** 2, np.ones(1440) / 1440, 'same'))[::240]; pk = [i * .005 for i in range(8, len(e) - 8) if e[i] == e[i - 8:i + 9].max() and e[i] > .2 * e.max()]
    print('puncak suku kata (dtk):', [round(p, 2) for p in pk], '| rms', round(20 * np.log10(np.sqrt(np.mean(y ** 2))), 1), 'dBFS')
    for nm, a, b, ref in (('a1', .12, .19, (820, 1400)), ('a2', .29, .37, (800, 1450)), ('a3', .55, .62, (820, 1350)), ('u', .74, .86, (370, 780))):
        q = y[int(a * SR):int(b * SR)]; S = np.abs(np.fft.rfft(q * np.hanning(len(q)), 8192)) ** 2; S = np.convolve(S, np.ones(21) / 21, 'same'); f = np.fft.rfftfreq(8192, 1 / SR); c = (S[(f > 150) & (f < 3500)] * f[(f > 150) & (f < 3500)]).sum() / S[(f > 150) & (f < 3500)].sum(); print(nm, 'puncak', round(f[S.argmax()]), 'Hz, pusat', round(c), 'Hz, target formant', ref)
    q = y[int(.28 * SR):int(.38 * SR)]; ac = np.correlate(q, q, 'full')[len(q) - 1:]; print('periodik 80-300 Hz (0 = bisik murni):', round(float(ac[160:600].max() / ac[0]), 2))
