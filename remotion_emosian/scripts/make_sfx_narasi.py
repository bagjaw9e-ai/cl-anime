"""SFX v2 video "sebelum tidur" — disintesis ulang MENGIKUTI NARASI (permintaan user: boleh SFX panjang & suara laser/sci-fi,
batasan 'pendek <=0,6 dtk' dan 'tanpa laser' DINONAKTIFKAN). Prefix nx_, 1 file per kalimat/kejadian, durasi mengikuti beat.
Bahan: foley (noise berfilter, modal, napas) + sci-fi (laser sweep FM, riser, power-down, glitch, sparkle, sub boom, drone).
Output public/sfx/nx_<nama>.wav (48 kHz mono, -20 LUFS; level akhir & cap <=20% VO diatur mixer)."""
import os, sys
import numpy as np
from scipy.io import wavfile
import pyloudnorm as pyln
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_sfx_ob import SR, T, wn, Z, LP, HP, BP, pinkn, brownn, dec, adsr, put, modal, osc, lin, expo, verb, grains, creak, breath, A

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'sfx')
R = np.random.default_rng(8181)
S = {}
def sfx(fn): S['nx_' + fn.__name__] = fn; return fn
N = lambda d: int(SR * d)
def env(d, a=0.01, r=0.1): return adsr(N(d), a, r)
def tick(f, d=0.04, g=1.0, q=0.008): return modal([(f, 1.0, q), (f * 2.3, 0.35, q * 0.6)], d) * g
def phase(f):  # frekuensi (array) -> sinyal fase
    return np.cumsum(2 * np.pi * np.asarray(f) / SR)

# ---------- primitif sci-fi ----------
def laser(d, f0, f1, fm=0.0, fmr=1.5, shape='sin', curve='exp'):
    t = T(d); f = expo(f0, f1, d) if curve == 'exp' else lin(f0, f1, d)
    f = f[:len(t)]
    mod = 1 + fm * np.sin(phase(f * fmr))
    ph = phase(f * mod)
    x = np.sin(ph) if shape == 'sin' else 2 * ((ph / (2 * np.pi)) % 1) - 1
    return x * env(d, 0.005, d * 0.5)
def riser(d, f0=150, f1=1800, noise=0.5):
    t = T(d); u = t / d
    x = laser(d, f0, f1, 0.3, 0.5, 'saw') * 0.4 + HP(BP(pinkn(d), 300, 6000), 200) * noise * u ** 2
    return x * u ** 1.5 * np.exp(-np.clip(t - d + 0.05, 0, 1) / 0.02)
def power_down(d, f0=600, f1=40):
    x = laser(d, f0, f1, 0.15, 3, 'saw') * 0.6 + BP(pinkn(d), 100, 900) * 0.3
    return LP(x, 3000) * np.linspace(1, 0, N(d)) ** 0.7
def sparkle(d, n=14, lo=1800, hi=5200, seed=1):
    rr = np.random.default_rng(seed); y = Z(d)
    for i in range(n):
        f = rr.uniform(lo, hi); put(y, modal([(f, 0.5, 0.12), (f * 2.01, 0.15, 0.06)], 0.3), rr.uniform(0, d - 0.3), rr.uniform(0.3, 0.9))
    return verb(y, 0.35, 0.8)
def boom(d=1.6, f0=70, f1=32):
    t = T(d); x = osc(expo(f0, f1, d), d) * dec(N(d), 0.45) + LP(wn(d), 180) * dec(N(d), 0.12) * 0.8
    return verb(x, 0.25, 1.2, 1200)
def glitch(d, seed=3):
    rr = np.random.default_rng(seed); y = Z(d); s = 0.0
    while s < d - 0.05:
        L = rr.uniform(0.02, 0.08); f = rr.choice([220, 440, 880, 1320, 160])
        seg = (np.sign(np.sin(phase(np.full(N(L), f)))) * 0.4 + BP(wn(L), 800, 5000) * 0.6) * (rr.random() > 0.25)
        put(y, seg * env(L, 0.002, 0.005), s); s += L + rr.uniform(0, 0.04)
    return y
def drone(d, f=55, bright=900):
    t = T(d); x = osc(f, d, 'saw') * 0.4 + osc(f * 1.5, d) * 0.2 + osc(f * 0.5, d) * 0.4
    x = LP(x, bright) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.4 * t))
    return verb(x * env(d, d * 0.3, d * 0.3), 0.3, 1.5, 1500)
def heart(d, bpm0, bpm1, g=1.0):
    y = Z(d); s = 0.0
    while s < d - 0.3:
        bpm = bpm0 + (bpm1 - bpm0) * s / d
        for o, gg in ((0, 1.0), (0.11, 0.6)): put(y, A(osc(expo(150, 70, 0.11), 0.11) * dec(N(0.11), 0.035) * gg, LP(brownn(0.08), 380) * dec(N(0.08), 0.02) * gg * 0.6), s + o)
        s += 60 / bpm
    return LP(y, 700) * g

# ======================= HOOK =======================
@sfx
def jangan_tissue():     # "Jangan pernah onani": tisu ditarik lalu BERHENTI mendadak + bass "dung" peringatan
    y = Z(1.0); d = 0.4; t = T(d)
    put(y, BP(grains(d, 900, 1500, 5000, (0.001, 0.004), (0.05, 0.3)), 1200, 5000) * np.clip(t / 0.05, 0, 1) * (t < 0.34), 0)
    put(y, boom(0.9, 90, 45) * 0.7, 0.36); return y
@sfx
def bokep_buzz():        # "nonton bokep": getar HP teredam selimut 3x + dengung neon pink
    y = Z(0.95)
    for s in (0.0, 0.22, 0.44):
        d = 0.16; t = T(d); put(y, (osc(160, d, 'saw') * 0.5 + osc(320, d) * 0.2) * (0.7 + 0.3 * np.sin(2 * np.pi * 30 * t)) * env(d, 0.01, 0.03), s)
    put(y, LP(osc(120, 0.95, 'saw') * 0.15 + BP(pinkn(0.95), 300, 1500) * 0.1, 1500) * env(0.95, 0.2, 0.3), 0); return LP(y, 2200)
@sfx
def sebelum_tidur():     # "sebelum tidur": detak weker 23.58 + jarum loncat 00.00 + lonceng kecil bergetar
    y = Z(1.0)
    for s in (0.0, 0.18): put(y, A(tick(2400, 0.05, 0.8, 0.005), LP(wn(0.01), 4000) * 0.3), s)
    put(y, tick(2000, 0.06, 1.2, 0.006), 0.34)
    for i in range(6): put(y, modal([(1850 if i % 2 else 1700, 0.35, 0.1)], 0.12), 0.36 + i * 0.045, 0.6)
    return verb(y, 0.15, 0.5)
# ======================= ONE SHOT =======================
@sfx
def ngantuk_yawn():      # "ejakulasi ngasih efek ngantuk": nguap panjang + hembusan, ruang hangat
    d = 2.0; t = T(d); y = Z(d)
    f = 180 + 120 * np.sin(np.pi * np.clip(t / 1.3, 0, 1)); src = np.sin(phase(f)) * 0.3 + BP(pinkn(d), 300, 2500) * 0.4
    y += BP(src, 300, 1600) * np.clip(t / 0.3, 0, 1) * np.exp(-np.clip(t - 1.2, 0, 2) / 0.35) * 0.8
    put(y, breath(0.7, 200, 1500, 0.05, 0.5) * 0.5, 1.25); return verb(y, 0.2, 0.6)
@sfx
def fatal_loop():        # "berakibat fatal pada pola": putaran komidi makin cepat (ratchet + whirr) -> hantaman gelap
    d = 2.6; y = Z(d); s = 0.0; gap = 0.2
    while s < 1.9: put(y, tick(1500, 0.04, 0.5, 0.006), s); s += gap; gap = max(0.035, gap * 0.86)
    t = T(1.9); put(y, laser(1.9, 80, 420, 0.2, 2, 'saw') * (t / 1.9) ** 2 * 0.35, 0)
    put(y, boom(0.8, 75, 35) * 0.9, 1.85); return y
# ======================= FASE 1 =======================
@sfx
def fase_reveal():       # reveal fase: kota malam berdengung + riser lembut (transisi + teks fase)
    d = 1.6; t = T(d); y = (osc(55, d) * 0.3 + BP(pinkn(d), 120, 900) * 0.5) * env(d, 0.4, 0.6)
    return y + riser(d, 120, 900, 0.2) * 0.4
@sfx
def hormon_pour():       # "ngelepasin hormon prolaktin dan oksitosin": tetes kaca + cairan mengalir + kilau magis menyebar
    d = 2.2; y = Z(d)
    for s in (0.05, 0.55):
        dd = 0.07; put(y, osc(expo(700, 1600, dd), dd) * dec(N(dd), 0.02) * 0.7, s); put(y, modal([(2600, 0.25, 0.08)], 0.25), s + 0.015, 0.3)
    put(y, BP(grains(1.4, 90, 300, 1800, (0.005, 0.02), (0.1, 0.5)), 300, 2000) * env(1.4, 0.2, 0.5) * 0.6, 0.7)
    put(y, sparkle(1.4, 12, 2000, 4500, 4) * 0.5, 0.8); return y
@sfx
def mata_berat():        # "mata langsung berat": beban besi turun pelan berderit -> "dung" berat
    y = Z(1.3); put(y, creak(0.8, 260, 160, 1.0, 200, 2000) * 0.35, 0); put(y, laser(0.8, 500, 150, 0, 1, 'sin') * 0.2, 0)
    put(y, A(boom(0.6, 110, 60) * 0.8, modal([(330, 0.5, 0.08)], 0.3)), 0.78); return y
@sfx
def tubuh_rileks():      # "tubuh rileks": hembusan panjang + kasur mengempis empuk
    d = 1.4; y = Z(d); put(y, breath(1.1, 200, 1500, 0.1, 0.7) * 0.8, 0)
    put(y, LP(brownn(0.6), 220) * env(0.6, 0.05, 0.4), 0.3); put(y, creak(0.4, 300, 250, 0.8, 300, 1500) * 0.1, 0.4); return y
@sfx
def sinyal_palsu():      # "bukan sinyal istirahat alami": gelombang tenang (sinus) lalu patah -> glitch + buzzer tolak + cap
    d = 2.4; y = Z(d)
    put(y, osc(330, 0.9) * env(0.9, 0.2, 0.2) * 0.4, 0)
    put(y, glitch(0.9, 5) * 0.6, 0.9)
    bz = (np.sign(np.sin(phase(np.full(N(0.45), 110)))) * 0.4); put(y, LP(bz, 1500) * env(0.45, 0.01, 0.05), 1.55)
    put(y, A(LP(wn(0.08), 900) * dec(N(0.08), 0.015), modal([(140, 0.9, 0.06), (320, 0.4, 0.04)], 0.25)), 1.55, 0.9); return y
@sfx
def kelelahan_mendadak():  # "kelelahan mendadak": filamen "tik" putus + power-down sci-fi -> gelap
    y = Z(1.4); put(y, modal([(3100, 0.6, 0.03), (5200, 0.2, 0.015)], 0.12), 0); put(y, BP(wn(0.12), 1200, 3500) * dec(N(0.12), 0.03) * 0.3, 0.01)
    put(y, power_down(1.2, 700, 40) * 0.8, 0.05); return y
@sfx
def dopamin_banjir():    # "otak dibanjiri dopamin dalam jumlah besar secara instan": counter cepat + riser laser naik tegak + ledakan kilau
    d = 3.0; y = Z(d); s = 0.0; gap = 0.09
    while s < 2.0: put(y, tick(1300 + s * 300, 0.025, 0.45, 0.004), s); s += gap; gap = max(0.025, gap * 0.9)
    put(y, riser(2.1, 200, 2600, 0.5) * 0.8, 0); put(y, laser(0.4, 2600, 4000, 0.3, 4) * 0.4, 2.05)
    put(y, sparkle(0.9, 10, 2500, 6000, 7) * 0.6, 2.1); return y
@sfx
def deep_sleep_lock():   # "satu-satunya cara masuk mode deep sleep": tap layar 2x + bunyi terkunci digital (gembok)
    y = Z(1.6)
    for s in (0.0, 0.45): put(y, A(LP(wn(0.02), 1800) * dec(N(0.02), 0.004) * 0.8, modal([(900, 0.3, 0.01)], 0.05)), s)
    for s in (0.05, 0.5): put(y, laser(0.18, 700, 350, 0, 1, 'saw') * 0.35, s)
    put(y, A(tick(900, 0.08, 1.0, 0.01), modal([(450, 0.4, 0.05)], 0.2)), 1.0); return LP(y, 6000)
@sfx
def lonjakan_ngocok():   # "lonjakan dopamin tinggi dari nonton bokep dan ngocok": 3 klik panah + laser zap naik + toggle terbuka
    y = Z(3.0); sp = 0.735  # = jarak panah kartu CARA TIDUR menyala (22 frame)
    for i in range(3): put(y, tick(1900, 0.04, 0.6, 0.005), i * sp); put(y, laser(0.3, 400 + i * 300, 1500 + i * 600, 0.4, 3) * 0.35, i * sp + 0.02)
    put(y, laser(0.6, 300, 3200, 0.5, 2, 'saw') * 0.45, 3 * sp - 0.25); put(y, A(tick(1200, 0.06, 0.8, 0.008)), 3.1 * sp); return y
@sfx
def reseptor_lemah():    # "reseptor dopamin perlahan melemah": 4 sinyal antena "biip" melemah satu-satu + power-down
    y = Z(2.6)
    for i in range(4):
        g = 1 - i * 0.22; put(y, laser(0.35, 1400 - i * 150, 1300 - i * 200, 0.2, 6) * g * 0.5, i * 0.45)
        put(y, glitch(0.15, 10 + i) * 0.2 * (i / 3), i * 0.45 + 0.3)
    put(y, power_down(0.8, 500, 60) * 0.5, 1.8); return y
@sfx
def colokan_ketergantungan():  # "sistem saraf jadi ketergantungan": colokan masuk + listrik mengalir (zap charge) berdenyut
    y = Z(2.0); put(y, A(BP(wn(0.06), 800, 3000) * dec(N(0.06), 0.02) * 0.25, tick(1700, 0.05, 0.9, 0.006)), 0.0)
    put(y, laser(0.35, 200, 1600, 0.6, 5, 'saw') * 0.4, 0.08)
    d = 1.5; t = T(d); put(y, (osc(100, d, 'saw') * 0.25 + BP(wn(d), 2000, 5000) * 0.1) * (0.5 + 0.5 * np.sin(2 * np.pi * 3 * t)) * env(d, 0.1, 0.4), 0.45)
    return y
@sfx
def susah_tidur():       # "susah tidur nyenyak": selimut digulung-gulung + jam digital berdetak + domba "duk-boing"
    d = 3.0; y = Z(d)
    for s in (0.0, 1.2): put(y, BP(grains(0.6, 900, 400, 3000, (0.002, 0.01), (0.05, 0.3)), 400, 3000) * np.sin(np.linspace(0, np.pi, N(0.6))) ** 0.7, s)
    for i in range(12): put(y, tick(1800, 0.03, 0.25, 0.004), 0.1 + i * 0.24)
    put(y, modal([(260, 0.8, 0.04), (610, 0.3, 0.03)], 0.15), 0.98); tt = T(0.3)
    put(y, osc(220 * (1 + 0.25 * np.sin(2 * np.pi * 9 * tt) * np.exp(-tt / 0.12)), 0.3) * dec(N(0.3), 0.1) * 0.35, 1.0); return y
@sfx
def neuroplasticity():   # "dipulihkan lewat konsep neuroplasticity lewat link di bio": kilau hangat naik + chime harapan
    d = 3.2; y = Z(d); put(y, sparkle(2.4, 18, 1500, 4500, 9) * 0.6, 0.2)
    put(y, laser(2.0, 220, 660, 0.05, 0.5) * env(2.0, 0.8, 0.8) * 0.3, 0.0)
    for i, f in enumerate((660, 880, 1320)): put(y, modal([(f, 0.5, 0.6), (f * 2, 0.12, 0.3)], 1.0), 2.1 + i * 0.12, 0.7)
    return verb(y, 0.3, 1.2)
@sfx
def fase_kedua_tease():  # "wajib dengerin ... fase kedua": lampu redup + drone tegang naik (cliffhanger)
    d = 2.6; y = Z(d); put(y, power_down(0.6, 300, 80) * 0.4, 0)
    put(y, drone(2.4, 55, 700) * 0.8, 0.2); put(y, riser(1.4, 100, 700, 0.3) * 0.4, 1.2); return y
# ======================= FASE 2 =======================
@sfx
def amigdala_pola():     # "amigdala menganggap PMO sebagai pola": alarm otak berdenyut rendah + cap POLA
    d = 2.6; y = Z(d); t = T(2.0)
    put(y, LP(osc(90, 2.0, 'saw') * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 2.2 * t))), 900) * env(2.0, 0.1, 0.3) * 0.4, 0)
    put(y, A(LP(wn(0.08), 900) * dec(N(0.08), 0.015), modal([(140, 0.9, 0.06), (320, 0.4, 0.04)], 0.25)), 2.05); return y
@sfx
def jalan_pintas():      # "jalan pintas": kertas disobek + laser "zip" teleport lurus ke HP
    y = Z(1.4); d = 0.45; t = T(d)
    put(y, BP(grains(d, 1600, 900, 4500, (0.001, 0.004), (0.1, 0.6)), 900, 4500) * np.clip(t / 0.03, 0, 1) * np.exp(-t / 0.3), 0)
    put(y, laser(0.6, 300, 2400, 0.3, 3) * 0.5, 0.5); put(y, sparkle(0.5, 5, 2500, 5000, 11) * 0.4, 1.0); return y
@sfx
def sumbu_hpa():         # "mengaktifkan sumbu HPA": 3 stasiun menyala (relay listrik + bel stasiun) + sirkuit berdengung
    d = 2.4; y = Z(d)
    for i in range(3):
        put(y, A(tick(1000, 0.05, 0.6, 0.006), laser(0.2, 200, 800 + i * 200, 0.3, 4, 'saw') * 0.3), i * 0.45)
    put(y, modal([(784, 0.6, 0.3), (1568, 0.1, 0.15)], 0.3), 1.4); put(y, modal([(622, 0.6, 0.35)], 0.4), 1.62)
    put(y, LP(osc(110, 1.2, 'saw') * 0.15, 1200) * env(1.2, 0.3, 0.3), 1.0); return y
@sfx
def kereta_adrenalin():  # "jalur menghubungkan otak dengan kelenjar adrenalin": kereta melaju tadak-tadak + desis rem tiba
    d = 2.6; y = Z(d)
    for k in range(7):
        for o in (0.0, 0.07): put(y, A(modal([(600, 0.6, 0.02), (1300, 0.25, 0.012)], 0.06), LP(wn(0.02), 1500) * dec(N(0.02), 0.005) * 0.4), k * 0.3 + o, 0.8)
    put(y, BP(pinkn(2.2), 200, 900) * env(2.2, 0.3, 0.5) * 0.3, 0); put(y, BP(wn(0.5), 2500, 6000) * env(0.5, 0.05, 0.3) * 0.2, 2.05); return y
@sfx
def kortisol_alir():     # "kortisol dilepas ke aliran darah": tetes kental + aliran darah berdesir + desis panas
    d = 2.2; y = Z(d); put(y, osc(expo(320, 700, 0.12), 0.12) * dec(N(0.12), 0.035) * 0.8, 0)
    t = T(1.9); put(y, LP(brownn(1.9), 400) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.2 * t)) * env(1.9, 0.3, 0.4) * 0.9, 0.2)
    put(y, BP(pinkn(1.2), 1500, 4000) * env(1.2, 0.3, 0.3) * 0.15, 0.6); return y
@sfx
def waspada():           # "tubuh tetap waspada": kursi berderit + lampu nyala + stinger alert sci-fi
    y = Z(1.8); put(y, creak(0.32, 420, 360, 1.0, 300, 2500) * 0.5, 0)
    put(y, tick(1500, 0.05, 0.8, 0.006), 0.6); put(y, (osc(100, 0.35) * 0.4) * env(0.35, 0.12, 0.15), 0.62)
    put(y, laser(0.5, 900, 1800, 0.4, 8) * 0.35, 0.9); put(y, laser(0.5, 1200, 2400, 0.4, 8) * 0.25, 1.05); return y
@sfx
def jantung_cepat():     # "jantung berdetak lebih cepat": detak jantung makin cepat (72 -> 118)
    return heart(1.7, 90, 140)
@sfx
def pikiran_berputar():  # "pikiran terus berputar": kipas berputar + pusaran whirl naik-turun
    d = 1.3; t = T(d); y = BP(pinkn(d), 150, 900) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 3.5 * t))) * env(d, 0.15, 0.3) * 0.8
    return y + laser(d, 300, 600, 0.6, 0.3) * 0.15
@sfx
def otot_tegang():       # "otot sulit rileks": tali/otot menegang berderit + "krek" sendi
    y = Z(1.5); put(y, creak(1.0, 180, 240, 1.4, 150, 1800) * 0.5, 0)
    put(y, BP(grains(0.06, 300, 400, 2500, (0.0005, 0.002), (0.2, 0.8)), 400, 2500), 0.9); put(y, LP(wn(0.03), 700) * dec(N(0.03), 0.006) * 0.5, 0.95)
    return y
@sfx
def rasa_lega():         # "onani memberikan rasa lega": helaan napas lega panjang + pad hangat turun
    d = 2.2; y = Z(d); put(y, breath(1.4, 200, 1500, 0.08, 0.9) * 0.9, 0)
    put(y, LP(osc(220, 2.0) * 0.2 + osc(330, 2.0) * 0.12, 1200) * env(2.0, 0.6, 0.8), 0.1); return y
@sfx
def bukan_solusi():      # "bukan menyelesaikan stres": tepukan kertas tagihan + buzzer "salah" rendah
    y = Z(1.3); put(y, A(LP(wn(0.05), 1500) * dec(N(0.05), 0.012) * 0.8, BP(wn(0.12), 800, 3000) * dec(N(0.12), 0.03) * 0.25), 0)
    bz = np.sign(np.sin(phase(np.full(N(0.6), 98)))) * 0.4 + np.sign(np.sin(phase(np.full(N(0.6), 104)))) * 0.3
    put(y, LP(bz, 1400) * env(0.6, 0.01, 0.1), 0.35); return y
@sfx
def alihkan_fokus():     # "mengalihkan fokus": lampu sorot "klak" + sapuan sinar laser berpindah
    y = Z(1.6); put(y, modal([(820, 0.7, 0.05), (1900, 0.3, 0.03)], 0.2), 0)
    put(y, laser(1.0, 500, 1400, 0.2, 2) * 0.35 + BP(pinkn(1.0), 800, 4000) * env(1.0, 0.3, 0.4) * 0.2, 0.15); return y
@sfx
def redam_respons():     # "oksitosin meredam respons": headphone dipasang + dunia teredam (seperti masuk air)
    d = 2.4; y = Z(d); put(y, LP(brownn(0.12), 400) * dec(N(0.12), 0.03), 0.0)
    x = BP(pinkn(2.2), 150, 3000) * env(2.2, 0.02, 0.5); out = np.zeros_like(x); c = 0.0; a = np.exp(-2 * np.pi * expo(3000, 200, 2.2) / SR)
    for i in range(len(x)): c = a[i] * c + (1 - a[i]) * x[i]; out[i] = c
    put(y, out * 1.6, 0.1); return y
@sfx
def rasa_tenang():       # "menimbulkan rasa tenang": napas tenang + pad lembut
    d = 1.6; y = Z(d); put(y, breath(0.6, 300, 1400, 0.2, 0.2) * 0.4, 0); put(y, breath(0.7, 250, 1200, 0.1, 0.4) * 0.5, 0.65)
    put(y, LP(osc(262, d) * 0.15 + osc(392, d) * 0.1, 1000) * env(d, 0.5, 0.6), 0); return y
@sfx
def stres_sesaat():      # "hanya mengubah perasaan stres sesaat": timer berdetak cepat -> "ting" habis + headphone lepas
    d = 2.6; y = Z(d)
    for i in range(16): put(y, tick(2000, 0.025, 0.35, 0.004), i * 0.125)
    put(y, modal([(1480, 0.6, 0.25), (3100, 0.12, 0.1)], 0.6), 2.0); put(y, LP(brownn(0.15), 400) * dec(N(0.15), 0.03) * 0.5, 2.2); return y
@sfx
def pemicu_tetap():      # "pemicu yang membuat kortisol tinggi tetap ada": notifikasi berjatuhan bertumpuk makin banyak
    d = 2.4; y = Z(d); s = 0.0; k = 0
    while s < 2.1:
        f = [990, 1180, 1320, 1050, 1400][k % 5]; put(y, modal([(f, 0.6, 0.08), (f * 4, 0.1, 0.02)], 0.15), s, 0.8); s += max(0.07, 0.3 - k * 0.025); k += 1
    put(y, drone(2.2, 65, 500) * 0.25, 0); return y
@sfx
def tancap_pola():       # "menancapkan pola di otak": palu 2x dengan gema logam + dentuman sub
    y = Z(2.0)
    for s in (0.0, 0.95):
        put(y, A(LP(wn(0.04), 1500) * dec(N(0.04), 0.008), modal([(330, 0.8, 0.05), (780, 0.35, 0.03)], 0.15), modal([(2300, 0.25, 0.04)], 0.12)), s)
        put(y, boom(0.6, 80, 45) * 0.4, s)
    return verb(y, 0.2, 0.8)
@sfx
def ritual_malam():      # "lo harus buka bokep dan coli dulu": 3 centang pulpen + gembok "klik" terkunci (ritual)
    y = Z(2.0)
    for i in range(3):
        d = 0.28; t = T(d); put(y, BP(grains(d, 1400, 1500, 4500, (0.0008, 0.003), (0.1, 0.5)), 1500, 4500) * ((t < 0.07) * 0.6 + ((t > 0.1) & (t < 0.24))), i * 0.42)
    put(y, A(tick(900, 0.08, 1.0, 0.01), modal([(450, 0.4, 0.05)], 0.2)), 1.45); put(y, boom(0.5, 70, 40) * 0.4, 1.45); return y
# ======================= FASE 3 =======================
@sfx
def mengerikan():        # "fase terakhir, ini yang mengerikan": tetes hujan + drone horor rendah
    d = 3.0; y = drone(d, 46, 600) * 0.9
    for s, f in ((0.1, 1400), (0.7, 1150), (1.5, 1300), (2.3, 1200)):
        put(y, osc(expo(f, f * 1.8, 0.09), 0.09) * dec(N(0.09), 0.02) * 0.4, s)
    return y
@sfx
def gairah_turun():      # "gairah perlahan menurun": 3 tap layar + nada menurun power-down
    d = 3.9; y = Z(d); sp = 1.1  # = jarak kartu thumbnail 1x/2x/3x muncul (33 frame)
    for i in range(3): put(y, A(LP(wn(0.02), 1800) * dec(N(0.02), 0.004), modal([(900, 0.3, 0.01)], 0.05)), i * sp); put(y, laser(0.7, 900 - i * 220, 600 - i * 220, 0, 1) * (0.45 - i * 0.1), i * sp + 0.05)
    put(y, power_down(0.6, 400, 60) * 0.4, 3.25); return y
@sfx
def konten_barbar():     # "konten baru dan lebih barbar, gairah naik lagi": tap + laser power-up naik tajam + kilau
    y = Z(2.2); put(y, A(LP(wn(0.02), 1800) * dec(N(0.02), 0.004), modal([(900, 0.3, 0.01)], 0.05)), 0)
    put(y, laser(0.9, 200, 2400, 0.4, 3, 'saw') * 0.45, 0.1); put(y, laser(0.6, 800, 3200, 0.2, 6) * 0.3, 0.9)
    put(y, sparkle(0.9, 8, 2500, 6000, 13) * 0.5, 1.2); return y
@sfx
def terus_mencari():     # "dorongan dopamin kecil yang membuat otak terus mencari": ketikan cepat + blip reward kecil berulang
    d = 3.4; y = Z(d); s = 0.0
    while s < 3.1:
        for i in range(6): put(y, A(LP(wn(0.015), 2200) * dec(N(0.015), 0.003) * 0.6, modal([(1100 + R.random() * 300, 0.15, 0.006)], 0.03)), s + i * 0.06)
        put(y, laser(0.12, 1200, 2200, 0, 1) * 0.3, s + 0.42); s += 0.85
    return y
@sfx
def coolidge():          # "Coolidge effect": antrean autoplay tak berujung — stinger sci-fi + whoosh turun berulang
    d = 2.4; y = Z(d); put(y, laser(0.8, 2000, 400, 0.5, 2, 'saw') * 0.4, 0)
    for i in range(4): put(y, BP(pinkn(0.4), 300, 2000) * np.sin(np.linspace(0, np.pi, N(0.4))) * 0.4, 0.5 + i * 0.4)
    put(y, sparkle(1.0, 6, 1500, 3500, 21) * 0.3, 1.3); return y
@sfx
def terstimulasi():      # "otak tetap waspada dan terstimulasi": zoom ke mata (tekanan) + klik tab beruntun + dengung listrik
    d = 3.2; y = Z(d); put(y, LP(BP(brownn(0.5), 50, 500) * np.linspace(0, 1, N(0.5)) ** 1.5 * 1.2, 700), 0)
    for i in range(8): put(y, A(tick(2200, 0.03, 0.5, 0.004), LP(wn(0.01), 2500) * 0.2), 1.6 + i * 0.16)
    t = T(2.6); put(y, (osc(120, 2.6, 'saw') * 0.12) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t)) * env(2.6, 0.4, 0.5), 0.5); return y
@sfx
def cahaya_layar():      # "cahaya layar menunda rasa kantuk": dengung sinar biru (laser beam hum) mendorong bulan menjauh
    d = 2.6; t = T(d); y = (osc(240, d) * 0.3 + laser(d, 400, 900, 0.1, 0.2) * 0.25 + BP(pinkn(d), 500, 2500) * 0.15) * (0.8 + 0.2 * np.sin(2 * np.pi * 5 * t)) * env(d, 0.3, 0.6)
    return y
@sfx
def akhirnya_rileks():   # "rasa rileks akhirnya datang": hembusan panjang ketiduran + HP jatuh ke pangkuan + burung subuh samar
    d = 2.8; y = Z(d); put(y, LP(brownn(0.12), 300) * dec(N(0.12), 0.03), 0.03); put(y, BP(pinkn(0.25), 400, 2000) * dec(N(0.25), 0.07) * 0.3, 0.05)
    put(y, breath(1.3, 200, 1400, 0.1, 0.8) * 0.7, 0.35)
    for s in (1.8, 2.15): put(y, osc(expo(3200, 4200, 0.08), 0.08) * env(0.08, 0.01, 0.04) * 0.15, s)
    return y
@sfx
def tidur_terpotong():   # "waktu tidur terpotong": gunting "kres-kres" + glitch potong + jatuh
    y = Z(1.8)
    for s in (0.0, 0.4): put(y, BP(wn(0.12), 1500, 4500) * np.linspace(0.3, 1, N(0.12)) * 0.4, s); put(y, modal([(2600, 0.3, 0.03)], 0.08), s + 0.11)
    put(y, glitch(0.4, 31) * 0.5, 0.55); put(y, laser(0.7, 600, 120, 0, 1) * 0.3, 0.95); return y
@sfx
def pagi_zombie():       # "kurang tidur ... rentan stres keesokan harinya": alarm berdering panjang + gelas kopi + erangan lelah
    d = 3.0; y = Z(d)
    for i in range(30): put(y, modal([(1850 if i % 2 else 1720, 0.4, 0.12), (3900, 0.06, 0.04)], 0.15), i * 0.05, 0.8 * (1 - i / 40))
    put(y, A(modal([(1150, 0.5, 0.06), (2700, 0.18, 0.03)], 0.2), LP(wn(0.03), 1200) * dec(N(0.03), 0.006) * 0.5), 1.7)
    put(y, BP(breath(0.8, 150, 900, 0.1, 0.5), 150, 900) * 0.5, 2.0); return y
@sfx
def kebutuhan_naik():    # "kebutuhan untuk PMO jadi jauh lebih besar": bar naik (riser bertingkat) -> puncak tegang
    d = 3.2; y = Z(d); put(y, riser(1.2, 120, 500, 0.2) * 0.5, 0); put(y, riser(1.8, 150, 1500, 0.4) * 0.8, 1.2); return y
@sfx
def kebutuhan_primer():  # "menjadi pola dan kebutuhan primer": balok "tok" masuk dasar piramida + dentuman sinematik panjang
    d = 3.4; y = Z(d); put(y, BP(pinkn(0.15), 300, 1800) * np.linspace(0.2, 1, N(0.15)) * 0.25, 0)
    put(y, A(modal([(420, 0.9, 0.05), (1050, 0.3, 0.03)], 0.2), LP(wn(0.02), 1200) * dec(N(0.02), 0.004) * 0.5), 0.14)
    put(y, boom(2.6, 65, 28) * 1.0, 0.16); put(y, drone(2.8, 41, 400) * 0.4, 0.5); return y

if __name__ == '__main__':
    meter = pyln.Meter(SR, block_size=0.4)
    for name, fn in S.items():
        x = np.asarray(fn(), dtype=np.float64)
        fd = min(len(x) // 3, int(SR * 0.03)); x[-fd:] *= np.linspace(1, 0, fd)
        xx = np.concatenate([x, Z(0.5)])
        x *= 10 ** ((-20 - meter.integrated_loudness(xx)) / 20)
        pk = np.abs(x).max()
        if pk > 0.95: x *= 0.95 / pk
        wavfile.write(os.path.join(OUT, name + '.wav'), SR, (x * 32767).astype(np.int16))
        print(f'{name:28s} {len(x) / SR:.2f}s')
    print(len(S), 'SFX nx_ ->', OUT)
