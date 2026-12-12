"""Jadwal SFX video "onani malam 3D" -> data/sfx_cues.json + preview/sfx_missing.txt (+ salin file terpakai ke public/sfx).
Brief: VO 100%, BGM 1% + fade-in 1 dtk (mixer). SFX animasi/ilustrasi/gerak karakter = 20% VO; transisi + gerak kamera + teks fase = 15% VO.
SFX bebas, TEMPO CEPAT (snappy, attack cepat). Limiter master -1 dBFS. Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*).
Sumber file: public/sfx proyek ini; bila belum ada, disalin dari library SFX proyek lain di repo (bunyi saja, bukan aset visual).
Bunyi yang belum ada di library mana pun -> MISSING (pakai fallback sampai disintesis, HANYA setelah disetujui user).
Argumen: nama MISSING yang SUDAH disintesis -> dipakai langsung."""
import glob, json, os, re, shutil, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = os.path.dirname(ROOT)
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 3303
jr = lambda x: int(x * FPS + 0.5)  # Math.round (JS) untuk nilai positif
def B(n, off=0): return jr(BEATS[n - 1]['start']) + off
def E(n): return jr(BEATS[n]['start']) if n < len(BEATS) else TOTAL
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return jr(hits[nth]['s'])

MISSING = {
    'tiptoe_cartoon': ('langkah jinjit kartun cepat: 6-8 "tik-tik" pizzicato kecil naik-turun (±0,9 dtk)', 'footsteps_short'),
    'mousetrap_snap': ('perangkap tikus menutup: hentakan per logam "THWACK" keras + dengung per bergetar singkat (±0,5 dtk)', 'rope_snap'),
    'windup_slowdown': ('kunci putar mainan: ratchet "krrk-krrk" yang makin lambat lalu berhenti (±1,6 dtk)', 'reel'),
    'boing_down': ('boing kartun nada TURUN (lemas kehabisan tenaga, ±0,7 dtk)', 'balloon_deflate'),
    'zap_beam': ('sinar biru "zzap" pendek dari HP: sapuan nada tinggi + dengung listrik (±0,6 dtk)', 'imp_neon'),
    'lalala_denial': ('"la-la-la" kartun pendek tanpa kata: 3-4 nada riang bersuara vokal "la" ala kazoo (±1,1 dtk)', 'hmm_cartoon'),
}
USE = set(sys.argv[1:])
C = []
def add(cls, frame, f, note, dur=None, g=0.0, rev=False):
    miss = f in MISSING and f not in USE
    C.append({'frame': int(frame), 'cls': cls, 'file': MISSING[f][1] if miss else f, 'note': note, 'dur': dur, 'g': g, 'rev': rev,
              **({'missing': f} if miss else {})})
A = lambda *a, **k: add('anim', *a, **k)
T = lambda *a, **k: add('trans', *a, **k)
PUNCH = lambda fr, note: T(fr, 'td_punch_in', note + ' (snap punch-in kamera)', 0.26, -3)
MEDAL = lambda fr, n: T(fr + 2, 'td_card_click', f'teks FASE {n} (medali flip)', 0.2, -2)

# ---------------- HOOK (B1-3): quick cut kamar mandi → lorong → kamar ----------------
T(0, 'tr_snap_zoom', 'B1 snap dolly-in ke cermin', 0.35, -2)
A(1, 'alert_glitch', 'B1 glitch pembuka', 0.35, -4)
A(6, 'boing', 'B1 jari goyang "no-no"', 0.5, -5)
T(B(2) - 2, 'tr_whip', 'B2 quick cut + whip ikut karakter', 0.4, -2)
A(B(2) + 2, 'tiptoe_cartoon', 'B2 langkah jinjit bawa HP + tisu', 1.1, -2)
T(B(3) - 1, 't30_snap', 'B3 quick cut + snap push ke kasur', 0.3, -2)
A(B(3) + 4, 'light_switch', 'B3 klik saklar lampu kamar mati', 0.35)
A(B(3) + 9, 'phone_hum', 'B3 dengung HP di kasur', 0.9, -6)
# ---------------- ONE SHOT (B4): dolly pelan kontinu ----------------
F0, KES = B(4), W(4, 'kesalahan')
A(F0 + 13, 'phone_slide_table', 'B4 gelas susu digeser', 0.45, -2)
A(F0 + 29, 'book_close', 'B4 buku jatuh dari kasur', 0.5, -3)
A(W(4, 'biar'), 'pop_soft', 'B4 papan ALASAN: BIAR NGANTUK muncul', 0.3)
A(KES, 'stamp_thud', 'B4 stempel merah besar', 0.7, 2)
A(KES + 2, 'alert_glitch', 'B4 glitch setelah stempel', 0.4, -5)
T(B(5) - 7, 'whoosh_trans', 'B5 fly-through kamar → ruang tengah', 0.4)
# ---------------- FASE 1 ruang tengah (B5-12) ----------------
MEDAL(B(5), 1)
for i, fr in enumerate([W(5, 'buat') + 4, W(5, 'buat') + 12, W(5, 'ngatasin') + 2]):
    A(fr, 'td_clock_jump', f'B5 jam dinding loncat ({["01.30", "02.00", "02.30"][i]})', 0.42, -3)
SNAP = W(6, 'jebakannya')
A(B(6) - 2, 'pop_out', 'B6 perangkap tikus muncul', 0.18, -2)
A(SNAP - 2, 'mousetrap_snap', 'B6 perangkap SNAP!', 0.6, 1)
A(SNAP + 3, 'boing', 'B6 karakter kaget', 0.6, -4)
c0, c1 = B(7) + 6, E(7) - 4
ck = lambda k: c0 + round(k * (c1 - c0))
A(ck(0.0), 'jar_roll', 'B7 bola menggelinding', 0.7, -2)
A(ck(0.3), 'td_block_tok', 'B7 bola nabrak tuas "tok"', 0.4)
A(ck(0.42), 'spoon_clink', 'B7 sendok terangkat "tik"', 0.45, -2)
A(ck(0.62), 'metal_ding', 'B7 lonceng dipukul "klang"', 1.0, -1)
A(B(8) - 2, 'pop_soft', 'B8 papan timeline muncul', 0.3, -2)
A(B(8) + 8, 'fizzle', 'B8 percikan di awal bar', 0.7, -2)
A(W(9, 'bikin') - 4, 'cloth_tear', 'B9 bantal sobek', 0.8)
PUNCH(W(9, 'rusak') - 4, 'B9')
A(W(9, 'rusak') - 3, 'boing', 'B9 per kasur mencuat', 0.6, -2)
A(B(10) + 2, 'warm_swell', 'B10 uap hangat (rileks)', 1.2, -8)
A(B(10) + 8, 'td_relief_exhale', 'B10 ngulet + helaan napas lega', 0.6, -1)
CUT = W(11, 'otak') - 6
A(CUT + 3, 'td_scissors_cut', 'B11 penyusup potong kabel lampu', 0.35)
A(CUT + 6, 'bulb_flicker', 'B11 lampu berdiri kedap-kedip', 0.9, -3)
A(B(12) + 6, 'pop_soft', 'B12 otak muncul di atas karakter', 0.3, -2)
for n in range(1, 5):
    fr = B(12) + 21 * n
    if fr < E(12) - 10:
        A(fr, 'screen_scroll', f'B12 scroll jempol #{n}', 0.3, -6)
        A(fr + 2, 'ting_short', f'B12 area reward otak nyala #{n}', 0.3, -4)
T(B(13) - 7, 'tr_air_fall', 'B13 keluar naik → top-down turun ke kamar kos', 1.1, -1)
# ---------------- FASE 2 kamar kos (B13-20) ----------------
MEDAL(B(13), 2)
A(W(13, 'bokep'), 'td_notif_soft', 'B13 notif HP 18+', 0.35, -2)
PUNCH(W(14, 'dopamin') - 4, 'B14')
A(B(14) + 2, 'pop_out', 'B14 setang motor muncul', 0.18, -2)
A(W(14, 'ngegas') - 3, 'engine_roar', 'B14 gas motor digeber + asap DOPAMIN', 1.2, 2)
# drum jantung: pukulan = 2,5 · Σ bpm/1800 (sama dengan src/scenes/fase2.tsx), bpm tampilan 72 → 120
def ease_io(x):
    x = min(1, max(0, x)); return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2
b15, nk = B(15), W(15, 'naik') + 8
bpm = lambda f: 72 + 48 * ease_io((f - b15) / max(1, nk - b15))
acc, last, hits = 0.0, -1, []
for f in range(b15, E(15) - 3):
    if int(acc) != last: hits.append(f); last = int(acc)
    acc += 2.5 * bpm(f) / 1800   # DRUM_X = 2.5 (src/scenes/fase2.tsx)
for i, fr in enumerate(hits):
    A(fr, 'soft_hit', f'B15 drum jantung dipukul #{i + 1}', 0.2, -3 + min(3, i * 0.6))
A(W(16, 'aktif') - 2, 'switches_snap', 'B16 saklar SIMPATIK "klak" ON', 0.45, 1)
A(W(16, 'aktif') + 1, 'neon_on', 'B16 semua lampu kos nyala', 0.6, -3)
A(B(17) + 2, 'siren_soft', 'B17 sirene kuning di kepala', (E(17) - B(17) - 4) / FPS, -1)
PUNCH(W(17, 'mode') - 3, 'B17')
A(B(18) + 1, 'pop_soft', 'B18 papan suhu tubuh muncul', 0.3, -2)
A(B(18) + 10, 'steam_hiss', 'B18 desis pendinginan lalu berhenti', (W(18, 'suhu') + 2 - B(18) - 10) / FPS, -3)
for i, fr in enumerate(range(W(19, 'melatonin') + 8, W(20, 'light') + 2, 16)):
    A(fr, 'td_liquid_drip', f'B19 tetes melatonin #{i + 1}', 0.35, -3)
A(W(20, 'blue') - 2, 'zap_beam', 'B20 sinar biru dari HP nembak keran', 0.6, 1)
A(W(20, 'light') + 4, 'gear_jam', 'B20 keran macet tertutup', 0.7, -2)
T(B(21) - 7, 'whoosh_trans', 'B21 fly-through kos → sleep lab', 0.4)
# ---------------- FASE 3 sleep lab (B21-28) ----------------
MEDAL(B(21), 3)
CRASH = W(21, 'crot')
A(CRASH, 'body_flop_bed', 'B21 badan ambruk ke kasur pasien', 0.8)
A(CRASH + 4, 'piece_fall', 'B21 HP jatuh tertelungkup', 0.32)
for w in ('prolaktin', 'oksitosin'):
    A(W(22, w), 'arcade_button', f'B22 tombol {w.upper()} ketekan', 0.3, -1)
    A(W(22, w) + 3, 'td_soft_ting', f'B22 bip indikator {w}', 0.5, -5)
A(B(23) + 2, 'windup_slowdown', 'B23 kunci putar melambat', (W(23, 'mendadak') + 6 - B(23) - 2) / FPS, -1)
PUNCH(W(23, 'teler') - 3, 'B23')
A(W(23, 'mendadak') + 4, 'boing_down', 'B23 lemas kayak mainan habis tenaga', 0.7)
A(B(24) + 2, 'holo_blip', 'B24 kasur hologram muncul berdengung', 0.9, -4)
A(W(24, 'ilusi'), 'alert_glitch', 'B24 tangan tembus → glitch hologram', 0.5, -1)
A(W(25, 'natural') + 2, 'blip_nope', 'B25 monitor NATURAL disilang (bip error)', 0.6)
for i in range(5):
    A(W(26, 'berkualitas') - 4 + round(3.5 * i), 'ting_short', f'B26 bintang emas #{i + 1}', 0.3, -4 + i * 0.5)
A(B(27) + 4, 'run_steps_track', 'B27 otak lari maraton', min(2.2, (E(27) - B(27) - 8) / FPS), -3)
A(B(27) + 12, 'heavy_breath', 'B27 ngos-ngosan', 0.9, -5)
A(B(28) - 2, 'pop_out', 'B28 roda jam matahari-bulan muncul', 0.18, -2)
A(B(28) + 6, 'compass_spin', 'B28 roda muter kacau', 0.9, -2)
A(W(28, 'sirkadiannya') - 2, 'wheel_squeak', 'B28 roda berdecit maju-mundur', 0.7, -4)
T(B(29) - 7, 'tr_air_fall', 'B29 keluar naik → top-down turun ke kantor', 1.1, -1)
# ---------------- FASE 4 kantor pagi (B29-33) ----------------
MEDAL(B(29), 4)
A(B(29) + 8, 'door_open', 'B29 pintu kantor', 0.6, -6)
A(B(29) + 18, 'footsteps_walk', 'B29 langkah nyeret kaki', 1.3, -7)
RONTOK = W(30, 'rontok')
A(B(30) + 6, 'td_joint_crack', 'B30 sendi "krek" saat melangkah', 0.25, -3)
PUNCH(RONTOK - 4, 'B30')
A(RONTOK - 1, 'td_joint_crack', 'B30 siku "KREK" + retak', 0.25, 1)
A(RONTOK + 15, 'td_soft_ting', 'B30 baut jatuh ke lantai "ting"', 0.5)
A(RONTOK + 24, 'ting_short', 'B30 baut memantul', 0.3, -6)
A(B(31) + 4, 'glass_fog', 'B31 kabut tebal di atas kepala', 1.1, -3)
A(B(31) + 10, 'scan_sweep', 'B31 monitor loading muter', 0.7, -6)
PUNCH(W(31, 'brain') - 3, 'B31')
A(W(32, 'capek') - 4, 'sandpaper_rub', 'B32 badan merosot di dinding kubikel', 0.9, -3)
UDAH = W(33, 'udah')
A(B(33) + 4, 'pop_soft', 'B33 HP aplikasi tidur muncul', 0.3, -2)
PUNCH(UDAH - 4, 'B33')
A(UDAH, 'td_counter_fast', 'B33 skor kualitas menghitung turun', 0.6, -2)
A(UDAH + 17, 'td_counter_fast', 'B33 skor terus turun ke 23', 0.5, -3)
A(E(33) - 10, 'blip_nope', 'B33 skor 23 (bip)', 0.6, -2)
T(B(34) - 7, 'whoosh_trans', 'B34 fly-through kantor → dapur malam', 0.4)
# ---------------- FASE 5 dapur malam (B34-38) ----------------
MEDAL(B(34), 5)
A(B(34) + 18, 'lalala_denial', 'B34 nutup kuping "la-la-la"', 1.1, -1)
PUNCH(W(34, 'denial') - 4, 'B34')
A(B(35) + 4, 'pop_out', 'B35 amigdala almond muncul', 0.18)
A(B(36) + 6, 'pop_soft', 'B36 HP MODE TIDUR muncul', 0.3, -2)
A(B(36) + 14, 'screen_tap', 'B36 jempol tap shortcut', 0.12, -1)
PUNCH(W(36, 'pola') - 4, 'B36')
for i, w in enumerate(('sebagai', 'pola', 'jalan')):
    A(W(36, w), 'check_tick', f'B36 otomasi langkah {i + 1} jalan', 0.35, -2)
A(B(37) + 8, 'bubble_pop', 'B37 gelembung pikiran muncul', 0.3, -2)
k0 = None
for f in range(B(37) + 12, E(37) - 3):
    n = int(f / FPS * 2.2) % 3
    if k0 is not None and n != k0: A(f, 'pop_out', f'B37 layar 18+ di gelembung "pop" ({n + 1})', 0.18, -3)
    k0 = n
PUNCH(W(37, 'kepikiran') - 4, 'B37')
A(B(38) + 6, 'td_phone_buzz', 'B38 HP 18+ di lantai bergetar', 0.5, -4)
PUNCH(W(38, 'susah') - 3, 'B38')
for w, off in (('merem', 2), ('bacol', -2), ('onani', 2)):
    A(W(38, w) + off, 'boing', f'B38 kelopak mata mental kebuka ({w})', 0.55, -2)
A(W(38, 'crot') - 2, 'td_phone_buzz', 'B38 HP bergetar lagi', 0.5, -5)
T(B(39) - 7, 'tr_air_rise', 'B39 fly-up dapur → atap gedung', 0.8, -1)
# ---------------- FASE 6 rooftop fajar (B39-42) ----------------
MEDAL(B(39), 6)
T(B(39) + 6, 'sparkle', 'B39 ledakan sparkle fajar', 1.0, -2)
A(B(39) + 30, 'td_relief_exhale', 'B39 peregangan menyambut matahari', 0.6, -3)
LINK, RESET = W(39, 'link'), W(40, 'reset')
PUNCH(LINK - 7, 'B39')
A(LINK - 6, 'pop_soft', 'B39 chip LINK DI BIO muncul', 0.3)
A(LINK - 3, 'twinkle_stars', 'B39 chip berkilau', 1.0, -4)
A(RESET - 16, 'pop_out', 'B40 tombol RESET muncul', 0.18, -1)
A(RESET + 4, 'arcade_button', 'B40 tombol RESET ditekan', 0.4, 2)
T(RESET + 6, 'imp_flash', 'B40 glitch emas', 0.9, -3)
A(RESET + 7, 'shimmer_rise', 'B40 gelombang emas power-up', 1.4, -1)
A(W(40, 'kerusakan'), 'td_bar_rise', 'B40 panel progres RESET terisi', 0.5, -2)
A(W(40, 'pmo') + 2, 'td_soft_ting', 'B40 progres penuh', 0.5, -3)
A(B(41) + 1, 'waves_soft', 'B41 ombak kecil (kursi pantai)', 1.3, -6)
A(W(41, 'terlena'), 'yawn', 'B41 otak nguap terlena', 0.9, -2)
CROSS_A, CROSS_B = W(42, 'kegiatan') + 8, W(42, 'wajib') + 8
PUNCH(CROSS_A - 8, 'B42')
A(CROSS_A + 1, 'pen_scribble', 'B42 spidol mulai nyoret', 0.5, -1)
A(CROSS_A + 9, 'highlighter_swipe', 'B42 coretan "23.00 – WAJIB"', 0.4)
A(CROSS_B + 2, 'sparkle', 'B42 sparkle penutup', 1.4, -2)
T(CROSS_B + 6, 'whoosh_soft', 'B42 crane-up aerial', 0.6, -2)

C.sort(key=lambda c: c['frame'])
assert all(0 <= c['frame'] < TOTAL for c in C)
json.dump({'cues': C, 'total': TOTAL}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1, ensure_ascii=False)

# ---- salin file terpakai dari library repo (proyek terbaru dulu) ----
order = ['remotion_kortisol', 'remotion_30hariv3', 'remotion_stoppmo', 'remotion_emosian', 'remotion_tidur', 'remotion_suami', 'remotion_nikah',
         'remotion_umur25', 'remotion_3fase', 'remotion_promo', 'remotion_30hari', 'remotion_kejantanan', 'remotion']
os.makedirs(os.path.join(ROOT, 'public/sfx'), exist_ok=True)
src = {}
for name in sorted({c['file'] for c in C}):
    dst = os.path.join(ROOT, 'public/sfx', name + '.wav')
    if os.path.exists(dst): src[name] = 'public/sfx'; continue
    for p in order:
        s = os.path.join(REPO, p, 'public/sfx', name + '.wav')
        if os.path.exists(s): shutil.copy2(s, dst); src[name] = p; break
    else: raise SystemExit(f'file {name}.wav tidak ada di library mana pun')
miss = sorted({c['missing'] for c in C if c.get('missing')})
lines = ['# SFX yang BELUM ADA filenya (tidak ada di public/sfx maupun library SFX proyek lain di repo) -> perlu disintesis SETELAH disetujui',
         '# nama | dipakai di | deskripsi bunyi | fallback sementara (sudah ada)']
for m in miss:
    used = ', '.join(f"{c['note'].split(' ')[0]} f{c['frame']}" for c in C if c.get('missing') == m)
    lines.append(f'{m}.wav | {used} | {MISSING[m][0]} | {MISSING[m][1]}.wav')
done = sorted(m for m in MISSING if m in USE)
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user) -> scripts/make_sfx_malam.py -> public/sfx:'] + [f'{m}.wav | {MISSING[m][0]}' for m in done]
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
# file di public/sfx yang tidak dipakai cue mana pun (mis. fallback lama) dibuang
for p_ in glob.glob(os.path.join(ROOT, 'public/sfx/*.wav')):
    if os.path.basename(p_)[:-4] not in src: os.remove(p_)
print(f'{len(C)} cue, {len(src)} file unik ({sum(1 for v in src.values() if v != "public/sfx")} baru disalin), MISSING: {miss}')
