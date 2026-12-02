"""SEMUA SFX video "sebelum tidur" disintesis ulang agar pas dengan scene (permintaan user). Prefix td_, 1 file per kejadian.
Foley natural (noise berfilter + envelope, modal synthesis kayu/logam/kaca/plastik, granular kertas/kain, napas berformant).
Semua PENDEK (<= 0,6 dtk), lembut (tanpa frekuensi tinggi tajam: low-pass per bunyi), TANPA laser/zap/sci-fi.
Output public/sfx/td_<nama>.wav (48 kHz mono, -20 LUFS; level akhir diatur mixer)."""
import os, sys
import numpy as np
from scipy.io import wavfile
import pyloudnorm as pyln
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_sfx_ob import SR, T, wn, Z, LP, HP, BP, pinkn, brownn, dec, adsr, put, modal, osc, lin, expo, verb, grains, creak, breath, A

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'public', 'sfx')
R = np.random.default_rng(7070)
S = {}
def sfx(fn): S['td_' + fn.__name__] = fn; return fn
N = lambda d: int(SR * d)
def env(d, a=0.01, r=0.1): return adsr(N(d), a, r)
def swish(d, lo, hi, a=0.3, shape=1.0):  # sapuan udara (filter naik/turun dengan envelope)
    x = BP(pinkn(d), lo, hi) * np.sin(np.linspace(0, np.pi, N(d))) ** shape
    return x * a
def tick(f, d=0.04, g=1.0, q=0.008): return modal([(f, 1.0, q), (f * 2.3, 0.35, q * 0.6)], d) * g

# ======================= TRANSISI / KAMERA (15%) =======================
@sfx
def snap_hand():      # snap zoom ke tangan: hembusan udara pendek naik cepat lalu berhenti
    d = 0.32; t = T(d); x = BP(pinkn(d), 300, 2600) * np.clip(t / 0.22, 0, 1) ** 2 * np.exp(-np.clip(t - 0.22, 0, 1) / 0.03)
    return LP(x, 3500)
@sfx
def whip_bed():       # whip ke kasur: sapuan kain-udara lebar kiri->kanan
    return LP(swish(0.42, 250, 2200, 1.0, 1.5) + swish(0.42, 120, 600, 0.5, 2), 3200)
@sfx
def snap_clock():     # snap push ke jam: udara lebih rendah + tumbukan lembut di akhir
    x = Z(0.34); put(x, swish(0.26, 180, 1400, 1.0, 1.2), 0); put(x, LP(wn(0.06), 300) * dec(N(0.06), 0.015) * 0.6, 0.24)
    return x
@sfx
def room_enter():     # masuk one shot: ruang kamar sunyi mengembang (room tone naik)
    d = 0.55; return LP(BP(brownn(d), 60, 700) * env(d, 0.25, 0.2) * 0.9, 900)
@sfx
def city_hum():       # dengung lampu kota jauh + lalu-lintas samar
    d = 0.6; t = T(d)
    x = (osc(55, d) * 0.3 + osc(110, d) * 0.15) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.7 * t)) + BP(pinkn(d), 120, 900) * 0.5
    return LP(x * env(d, 0.18, 0.25), 1200)
@sfx
def lamp_dim():       # lampu amber meredup: klik saklar putar pelan + dengung filamen turun
    x = Z(0.55); put(x, tick(900, 0.05, 0.5, 0.006), 0)
    d = 0.5; put(x, osc(expo(120, 60, d), d) * dec(N(d), 0.18) * 0.5 + BP(pinkn(d), 200, 900) * dec(N(d), 0.12) * 0.3, 0.04)
    return LP(x, 2000)
@sfx
def whip_study():     # whip ke ruang kerja: sapuan udara + desir kertas tipis
    return LP(swish(0.45, 300, 2600, 1.0, 1.4) + BP(grains(0.45, 120, 2000, 4000, (0.002, 0.006), (0.05, 0.2)), 1500, 4000) * np.sin(np.linspace(0, np.pi, N(0.45))) * 0.3, 3600)
@sfx
def rain_reveal():    # reveal balkon: 3 tetes sisa hujan di lantai basah + desir air
    x = Z(0.6)
    for s, f in ((0.0, 1400), (0.18, 1150), (0.38, 1300)):
        d = 0.09; put(x, osc(expo(f, f * 1.8, d), d) * dec(N(d), 0.02) * 0.5 + LP(wn(d), 2000) * dec(N(d), 0.01) * 0.3, s)
    put(x, BP(pinkn(0.6), 400, 2000) * env(0.6, 0.1, 0.3) * 0.15, 0)
    return LP(x, 3800)
@sfx
def punch_in():       # punch-in kecil: tiupan pendek
    return LP(swish(0.26, 200, 1600, 1.0, 0.8), 2600)
@sfx
def push_eye():       # extreme zoom ke mata: dorongan udara rendah yang menekan
    d = 0.45; t = T(d); return LP(BP(brownn(d), 50, 500) * (t / d) ** 1.5 * np.exp(-np.clip(t - 0.38, 0, 1) / 0.03) * 1.2, 700)
@sfx
def whip_morning():   # whip ke pagi: sapuan udara terang
    return LP(swish(0.42, 400, 3000, 1.0, 1.4), 4000)

# ======================= ANIMASI / ILUSTRASI / GERAK (20%) =======================
@sfx
def tissue_pull():    # tisu ditarik dari kotak: gesek kertas lembut + gesek karton, BERHENTI mendadak
    d = 0.36; t = T(d)
    x = BP(grains(d, 900, 1500, 5000, (0.001, 0.004), (0.05, 0.3)), 1200, 5000) * np.clip(t / 0.05, 0, 1) * (t < 0.3) + BP(pinkn(d), 300, 1500) * dec(N(d), 0.08) * 0.3
    return LP(x, 5000)
@sfx
def phone_buzz():     # getar HP di balik selimut: 2 dengung 160 Hz teredam kain
    x = Z(0.5)
    for s in (0.0, 0.24):
        d = 0.17; t = T(d); put(x, (osc(160, d, 'saw') * 0.5 + osc(320, d) * 0.2) * (0.7 + 0.3 * np.sin(2 * np.pi * 30 * t)) * env(d, 0.01, 0.03), s)
    return LP(x, 900)
@sfx
def clock_tick():     # detak jam weker mekanik (logam kecil)
    x = Z(0.15); put(x, A(tick(2400, 0.05, 0.8, 0.005), LP(wn(0.01), 4000) * 0.3), 0); return LP(x, 5000)
@sfx
def clock_jump():     # jarum loncat 00.00: detak lebih keras + dengung lonceng tipis tertahan
    x = Z(0.42); put(x, tick(2100, 0.05, 1.0, 0.006), 0)
    put(x, modal([(1250, 0.25, 0.25), (2900, 0.08, 0.12)], 0.4), 0.02, 0.6); return LP(x, 4500)
@sfx
def sigh_drowsy():    # helaan napas ngantuk: hembusan panjang turun
    d = 0.58; return LP(breath(d, 250, 1800, 0.06, 0.35) * np.linspace(1, 0.4, N(d)) * 0.9, 2200)
@sfx
def carousel_slow():  # putaran komidi putar: ratchet kayu pelan 4 klik + derit poros
    x = Z(0.6)
    for i in range(4): put(x, tick(1500 - i * 40, 0.04, 0.5, 0.006), i * 0.14)
    put(x, creak(0.55, 180, 210, 0.6, 200, 1500) * 0.15, 0.02); return LP(x, 3500)
@sfx
def carousel_fast():  # makin cepat: ratchet rapat 9 klik
    x = Z(0.6)
    for i in range(9): put(x, tick(1600 + (i % 2) * 120, 0.03, 0.45, 0.005), i * 0.062)
    return LP(x, 3800)
@sfx
def glass_drip():     # tetesan cairan dari pipet kaca: "plik" (gelembung naik) + denting kaca kecil
    x = Z(0.32); d = 0.07
    put(x, osc(expo(700, 1600, d), d) * dec(N(d), 0.02) * 0.7, 0)
    put(x, modal([(2600, 0.25, 0.08), (4100, 0.08, 0.05)], 0.25), 0.015, 0.35); return LP(x, 4800)
@sfx
def eyelid_cloth():   # kelopak berat: desir kain lembut (selimut tertarik pelan)
    d = 0.45; return LP(BP(grains(d, 500, 600, 3000, (0.002, 0.008), (0.05, 0.25)), 500, 3000) * env(d, 0.12, 0.2) + BP(pinkn(d), 200, 900) * env(d, 0.1, 0.2) * 0.3, 3000)
@sfx
def mattress_sink():  # badan tenggelam ke kasur: "bfff" bantalan + per kasur berderit halus
    x = Z(0.58); d = 0.45
    put(x, LP(brownn(d), 220) * env(d, 0.05, 0.3) * 1.0, 0)
    put(x, creak(0.3, 300, 260, 0.8, 300, 1600) * 0.12, 0.12)
    put(x, BP(pinkn(0.4), 300, 1500) * env(0.4, 0.05, 0.25) * 0.25, 0.02); return LP(x, 2000)
@sfx
def stamp_paksa():    # cap karet "jedug" di kartu kertas di atas meja
    x = Z(0.35); put(x, A(LP(wn(0.08), 900) * dec(N(0.08), 0.015), modal([(140, 0.9, 0.06), (320, 0.4, 0.04)], 0.25)), 0)
    put(x, BP(wn(0.05), 1500, 4000) * dec(N(0.05), 0.01) * 0.2, 0.0); return LP(x, 3000)
@sfx
def bulb_tik():       # filamen bohlam putus: "tik" kaca tipis + desis singkat filamen padam (tanpa zap)
    x = Z(0.32); put(x, modal([(3100, 0.6, 0.03), (5200, 0.2, 0.015)], 0.12), 0)
    put(x, BP(wn(0.12), 1200, 3500) * dec(N(0.12), 0.03) * 0.25, 0.01)
    put(x, LP(wn(0.05), 600) * dec(N(0.05), 0.01) * 0.3, 0.0); return LP(x, 5200)
@sfx
def counter_fast():   # counter mekanik (tally) berdetak cepat, makin rapat
    x = Z(0.6); s = 0.0; gap = 0.07
    while s < 0.56: put(x, A(tick(1300, 0.025, 0.45, 0.004), LP(wn(0.008), 2500) * 0.1), s); s += gap; gap = max(0.03, gap * 0.88)
    return LP(x, 3600)
@sfx
def screen_tap():     # ketuk jari di kaca layar HP (lembut, berdaging)
    x = Z(0.1); put(x, A(LP(wn(0.02), 1800) * dec(N(0.02), 0.004) * 0.8, modal([(900, 0.3, 0.01)], 0.05)), 0); return LP(x, 3000)
@sfx
def card_click():     # panah kartu menyala: klik plastik kecil lembut
    x = Z(0.14); put(x, tick(1900, 0.04, 0.6, 0.005), 0); return LP(x, 3800)
@sfx
def signal_fade():    # sinyal reseptor melemah: dengung rendah bergetar yang menurun & putus-putus
    d = 0.6; t = T(d); gate = (np.sin(2 * np.pi * expo(9, 3, d) * t) > -0.2).astype(float)
    x = (osc(expo(220, 120, d), d) * 0.5 + osc(expo(440, 240, d), d) * 0.15) * gate * np.linspace(1, 0.1, N(d))
    return LP(LP(x, 1200) * env(d, 0.02, 0.15), 1200)
@sfx
def plug_click():     # charger dicolok ke port: gesek + "klik" plastik mantap
    x = Z(0.3); put(x, BP(wn(0.06), 800, 3000) * dec(N(0.06), 0.02) * 0.25, 0); put(x, A(tick(1700, 0.05, 0.9, 0.006), LP(wn(0.02), 1200) * 0.3), 0.05)
    return LP(x, 4000)
@sfx
def blanket_toss():   # guling-guling: selimut tersibak besar
    d = 0.5; return LP(BP(grains(d, 900, 400, 3000, (0.002, 0.01), (0.05, 0.3)), 400, 3000) * np.sin(np.linspace(0, np.pi, N(d))) ** 0.7 + LP(brownn(d), 300) * env(d, 0.1, 0.2) * 0.4, 3200)
@sfx
def sheep_bump():     # domba nabrak pagar: "duk" kayu pagar + "boing" karet kecil (lembut)
    x = Z(0.42); put(x, modal([(260, 0.8, 0.04), (610, 0.3, 0.03)], 0.15), 0)
    d = 0.3; t = T(d); put(x, osc(220 * (1 + 0.25 * np.sin(2 * np.pi * 9 * t) * np.exp(-t / 0.12)), d) * dec(N(d), 0.1) * 0.35, 0.03); return LP(x, 2500)
@sfx
def soft_ting():      # tombol link di bio menyala: denting lembut hangat 2 nada (kayu-logam)
    x = Z(0.6); put(x, modal([(880, 0.5, 0.35), (1760, 0.12, 0.2)], 0.55), 0); put(x, modal([(1320, 0.35, 0.3)], 0.5), 0.09)
    return LP(x, 3600)
@sfx
def paper_tear():     # dinding kertas labirin disobek
    d = 0.45; t = T(d); x = BP(grains(d, 1600, 900, 4500, (0.001, 0.004), (0.1, 0.6)), 900, 4500) * np.clip(t / 0.03, 0, 1) * np.exp(-t / 0.3)
    return LP(x + BP(pinkn(d), 300, 1200) * dec(N(d), 0.1) * 0.2, 4500)
@sfx
def station_chime():  # bel stasiun "ting-tong" 2 nada lembut
    x = Z(0.6); put(x, modal([(784, 0.6, 0.3), (1568, 0.1, 0.15)], 0.3), 0); put(x, modal([(622, 0.6, 0.35), (1244, 0.1, 0.18)], 0.36), 0.22)
    return LP(x, 3000)
@sfx
def train_wheels():   # roda kereta kecil di rel: tadak-tadak 2x
    x = Z(0.6)
    for s in (0.0, 0.07, 0.3, 0.37): put(x, A(modal([(600, 0.6, 0.02), (1300, 0.25, 0.012)], 0.06), LP(wn(0.02), 1500) * dec(N(0.02), 0.005) * 0.4), s)
    put(x, BP(pinkn(0.6), 200, 900) * env(0.6, 0.1, 0.2) * 0.2, 0); return LP(x, 3000)
@sfx
def liquid_drip():    # tetes kortisol ke aliran darah: "plup" cairan kental
    x = Z(0.35); d = 0.12; put(x, osc(expo(320, 700, d), d) * dec(N(d), 0.035) * 0.8, 0)
    put(x, BP(wn(0.15), 300, 1500) * dec(N(0.15), 0.04) * 0.15, 0.02); return LP(x, 2200)
@sfx
def chair_creak():    # kursi kerja berderit pendek saat duduk tegak
    x = Z(0.45); put(x, creak(0.32, 420, 360, 1.0, 300, 2500) * 0.5, 0); put(x, LP(wn(0.05), 400) * dec(N(0.05), 0.012) * 0.4, 0.0)
    return LP(x, 2800)
@sfx
def heartbeat2():     # detak jantung 2x (lub-dub) cepat — badan 90-180 Hz supaya terdengar di speaker HP
    x = Z(0.6)
    for s0 in (0.0, 0.3):
        for o, g in ((0, 1.0), (0.11, 0.65)):
            put(x, A(osc(expo(150, 75, 0.1), 0.1) * dec(N(0.1), 0.035) * g, LP(brownn(0.08), 380) * dec(N(0.08), 0.02) * g * 0.6), s0 + o)
    return LP(x, 650)
@sfx
def lamp_on():        # lampu meja dinyalakan: klik saklar + filamen menghangat (dengung naik singkat)
    x = Z(0.45); put(x, tick(1500, 0.05, 0.8, 0.006), 0)
    d = 0.35; put(x, (osc(100, d) * 0.4 + BP(pinkn(d), 200, 900) * 0.3) * env(d, 0.12, 0.15), 0.04); return LP(x, 2600)
@sfx
def headphone_on():   # headphone dipasang: bantalan busa menutup telinga "fff-thup" + klik ikat kepala
    x = Z(0.4); put(x, BP(pinkn(0.18), 300, 1800) * np.linspace(0.2, 1, N(0.18)) * 0.3, 0)
    put(x, LP(brownn(0.12), 400) * dec(N(0.12), 0.03) * 1.0, 0.17); put(x, tick(1300, 0.04, 0.3, 0.005), 0.2); return LP(x, 2400)
@sfx
def fan_spin():       # kipas langit-langit: desir bilah berirama (wush-wush)
    d = 0.6; t = T(d); return LP(BP(pinkn(d), 150, 900) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 3.5 * t))) * env(d, 0.12, 0.2) * 0.9, 1100)
@sfx
def joint_crack():    # "krek" sendi bahu pelan
    x = Z(0.25); put(x, BP(grains(0.06, 300, 400, 2500, (0.0005, 0.002), (0.2, 0.8)), 400, 2500), 0)
    put(x, LP(wn(0.03), 700) * dec(N(0.03), 0.006) * 0.5, 0.05); return LP(x, 2600)
@sfx
def relief_exhale():  # helaan napas lega di sofa: hembusan dalam yang melonggar
    d = 0.6; return LP(breath(d, 200, 1500, 0.04, 0.4) * np.linspace(1, 0.5, N(d)) * 1.0 + LP(brownn(d), 200) * env(d, 0.05, 0.3) * 0.2, 1800)
@sfx
def paper_pat():      # tumpukan tagihan ditepuk telapak
    x = Z(0.3); put(x, A(LP(wn(0.05), 1500) * dec(N(0.05), 0.012) * 0.8, BP(wn(0.12), 800, 3000) * dec(N(0.12), 0.03) * 0.25), 0); return LP(x, 3200)
@sfx
def spot_clack():     # lampu sorot diputar: engsel logam "klak"
    x = Z(0.35); put(x, modal([(820, 0.7, 0.05), (1900, 0.3, 0.03)], 0.2), 0); put(x, creak(0.12, 600, 520, 0.6, 400, 2000) * 0.15, 0.02)
    return LP(x, 3200)
@sfx
def muffle():         # suara ruangan teredam headphone: desis ruang yang menutup (low-pass turun cepat)
    d = 0.6; x = BP(pinkn(d), 200, 3000) * env(d, 0.02, 0.2); out = np.zeros_like(x); c = 0.0
    a = np.exp(-2 * np.pi * expo(3000, 250, d) / SR)
    for i in range(len(x)): c = a[i] * c + (1 - a[i]) * x[i]; out[i] = c
    return LP(out * 1.6, 2000)
@sfx
def calm_breath():    # napas tenang pelan (tarik - hembus)
    x = Z(0.6); put(x, breath(0.28, 300, 1400, 0.1, 0.1) * 0.5, 0); put(x, breath(0.3, 250, 1200, 0.05, 0.2) * 0.6, 0.3); return LP(x, 1600)
@sfx
def timer_ting():     # timer dapur "ting" kecil (lonceng mini)
    x = Z(0.4); put(x, modal([(1480, 0.6, 0.25), (3100, 0.12, 0.1)], 0.38), 0); return LP(x, 3600)
@sfx
def notif_pile():     # notifikasi bertumpuk: 3 ketukan marimba kecil cepat (kayu, bukan beep)
    x = Z(0.5)
    for i, f in enumerate((990, 1180, 1320)): put(x, modal([(f, 0.6, 0.08), (f * 4, 0.1, 0.02)], 0.15), i * 0.11)
    return LP(x, 3800)
@sfx
def notif_soft():     # notifikasi tunggal lembut (2 ketukan marimba)
    x = Z(0.35)
    for i, f in enumerate((1050, 1400)): put(x, modal([(f, 0.6, 0.08), (f * 4, 0.08, 0.02)], 0.15), i * 0.09)
    return LP(x, 3800)
@sfx
def hammer_nail():    # palu memukul paku ke papan kayu: "tok" kayu + denting logam pendek
    x = Z(0.3); put(x, A(LP(wn(0.04), 1500) * dec(N(0.04), 0.008), modal([(330, 0.8, 0.05), (780, 0.35, 0.03)], 0.15), modal([(2300, 0.25, 0.04)], 0.12)), 0)
    return LP(x, 4200)
@sfx
def pen_tick():       # centang pulpen di kertas: goresan singkat "srt-srek"
    d = 0.28; t = T(d); x = BP(grains(d, 1400, 1500, 4500, (0.0008, 0.003), (0.1, 0.5)), 1500, 4500) * ((t < 0.07) * 0.6 + ((t > 0.1) & (t < 0.24)) * 1.0)
    return LP(x, 4600)
@sfx
def phone_typing():   # ketikan cepat jempol di layar HP: 8 ketukan halus tak rata
    x = Z(0.58); s = 0.0
    for i in range(8): put(x, A(LP(wn(0.015), 2200) * dec(N(0.015), 0.003) * (0.5 + 0.3 * R.random()), modal([(1100 + R.random() * 300, 0.15, 0.006)], 0.03)), s); s += 0.055 + R.random() * 0.03
    return LP(x, 3600)
@sfx
def tab_click():      # klik tab browser (trackpad halus)
    x = Z(0.15); put(x, A(tick(2200, 0.03, 0.5, 0.004), LP(wn(0.01), 2500) * 0.2), 0); return LP(x, 4000)
@sfx
def screen_glow():    # dengung layar HP halus (cahaya biru) — rendah & lembut
    d = 0.6; t = T(d); return LP((osc(240, d) * 0.3 + BP(pinkn(d), 400, 1600) * 0.4) * (0.85 + 0.15 * np.sin(2 * np.pi * 4 * t)) * env(d, 0.15, 0.25), 1700)
@sfx
def phone_fabric():   # HP jatuh ke pangkuan (kain celana): "bluk" empuk + gesek kain
    x = Z(0.4); put(x, LP(brownn(0.12), 300) * dec(N(0.12), 0.03) * 1.0, 0); put(x, BP(pinkn(0.25), 400, 2000) * dec(N(0.25), 0.07) * 0.3, 0.02)
    return LP(x, 2200)
@sfx
def scissors_cut():   # gunting memotong kartu: "kres" logam gesek + potongan kertas
    x = Z(0.35); put(x, BP(wn(0.12), 1500, 4500) * np.linspace(0.3, 1, N(0.12)) * 0.4, 0); put(x, modal([(2600, 0.3, 0.03)], 0.08), 0.11)
    put(x, LP(wn(0.03), 1500) * dec(N(0.03), 0.006) * 0.4, 0.12); return LP(x, 4800)
@sfx
def alarm_short():    # alarm weker berdering pendek (palu lonceng bolak-balik), low-pass supaya tidak nyaring
    x = Z(0.6)
    for i in range(10): put(x, modal([(1850 if i % 2 else 1720, 0.4, 0.12), (3900, 0.06, 0.04)], 0.15), i * 0.05)
    return LP(x * np.linspace(1, 0.7, N(0.6)), 3200)
@sfx
def cup_set():        # gelas kopi keramik diletakkan di meja
    x = Z(0.35); put(x, A(modal([(1150, 0.5, 0.06), (2700, 0.18, 0.03)], 0.2), LP(wn(0.03), 1200) * dec(N(0.03), 0.006) * 0.5), 0); return LP(x, 3800)
@sfx
def bar_rise():       # bar naik: gesek lembut naik (seperti tirai/slider kayu ditarik ke atas)
    d = 0.5; t = T(d); x = BP(pinkn(d), 300, 1800) * (t / d) * env(d, 0.02, 0.08)
    x += osc(expo(180, 360, d), d) * 0.12 * (t / d) * env(d, 0.02, 0.08)
    return LP(x, 2200)
@sfx
def block_tok():      # balok kayu (HP) menyelip ke dasar piramida: gesek + "tok" kayu mantap
    x = Z(0.4); put(x, BP(pinkn(0.15), 300, 1800) * np.linspace(0.2, 1, N(0.15)) * 0.25, 0)
    put(x, A(modal([(420, 0.9, 0.05), (1050, 0.3, 0.03)], 0.2), LP(wn(0.02), 1200) * dec(N(0.02), 0.004) * 0.5), 0.14); return LP(x, 3400)
@sfx
def whoosh_new():     # konten baru masuk: tiupan pendek ringan
    return LP(swish(0.32, 300, 2000, 1.0, 1.0), 3000)

if __name__ == '__main__':
    meter = pyln.Meter(SR, block_size=0.1)
    for name, fn in S.items():
        x = np.asarray(fn(), dtype=np.float64)[:N(0.6)]
        fd = min(len(x) // 3, int(SR * 0.012)); x[-fd:] *= np.linspace(1, 0, fd)
        xx = np.concatenate([x, Z(0.5)])
        x *= 10 ** ((-20 - meter.integrated_loudness(xx)) / 20)
        pk = np.abs(x).max()
        if pk > 0.95: x *= 0.95 / pk
        wavfile.write(os.path.join(OUT, name + '.wav'), SR, (x * 32767).astype(np.int16))
    print(len(S), 'SFX td_ ->', OUT)
