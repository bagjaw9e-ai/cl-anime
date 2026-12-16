"""Jadwal SFX video "seribu adegan" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: VO 100%, TANPA BGM. SFX animasi/ilustrasi/gerakan karakter = 20% volume VO, transisi + camera movement = 15%.
Ambience tempat outdoor malam (hujan, jangkrik, kipas exhaust) = 'amb' (10% VO, tidak dihitung batas 3 barengan).
Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*). File dari public/sfx; bunyi yang belum ada -> MISSING (pakai pengganti dari
library sampai disintesis, HANYA setelah disetujui user). Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 2819
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)

MISSING = {
    'dog_bark_far': ('gonggongan anjing jauh di kompleks malam (2-3 gonggong, teredam jarak + gema jalan, ±1,6 dtk)', 'night_owl'),
    'stream_intro': ('intro aplikasi streaming GENERIK tanpa merek: dentum lembut + swell pendek nada naik (±1 dtk)', 'td_screen_glow'),
    'auto_door_slide': ('pintu kaca otomatis apotek bergeser terbuka: dengung motor + desis rel + bump halus (±1,2 dtk)', 'servo'),
}
USE = set(sys.argv[1:])
C = []
def add(cls, frame, f, note, dur=None, g=0.0, rev=False):
    miss = f in MISSING and f not in USE
    C.append({'frame': int(frame), 'cls': cls, 'file': MISSING[f][1] if miss else f, 'note': note, 'dur': dur, 'g': g, 'rev': rev,
              **({'missing': f} if miss else {})})
A = lambda *a, **k: add('anim', *a, **k)
T = lambda *a, **k: add('trans', *a, **k)
M = lambda *a, **k: add('amb', *a, **k)

# ================= ONE SHOT ZOOM IN (B1) =================
M(0, 'rain_loop', 'B1-B2 gerimis di trotoar & aspal basah (ambience one shot)', 8.9)
T(4, 'zoom_swell_long', 'B1 slow zoom in konstan 1x → 2,5x', 4.0, -3)
A(2, 'heels_steps', 'B1 langkah sepatu hak orang lewat (di luar frame) menjauh', 1.65, -2)
for i, fr in enumerate(range(W(1, 'lu') - 4, W(1, 'sini') + 6, 20)):
    A(fr, 'pop_soft', f'B1 layar 18+ "pop" bertumpuk ({i + 1})', 0.3, -2 - (i % 2) * 2)
A(W(1, 'udah') - 2, 'td_counter_fast', 'B1 counter LED ngitung cepat', 0.6, -3)
A(W(1, 'adegan') + 8, 'ac_beep', 'B1 bip counter berhenti di 1000', 0.3, -2)
A(W(1, 'ada') - 4, 'tap_tap', 'B1 ngetuk pelipis "ada di sini"', 0.8, -4)
# ================= ONE SHOT ZOOM OUT (B2, continuous) =================
T(B(2), 'zoom_swell_long', 'B2 slow zoom out konstan 2,5x → 1x', 4.0, -4, rev=True)
A(B(2, 4), 'sparkle', 'B2 layar pecah jadi debu cahaya', 1.0, -2)
A(B(2, 10), 'sand_flow', 'B2 debu cahaya berdesir naik', 1.9, -4)
A(B(2, 72), 'wind_soft', 'B2 angin malam di halte kosong', 1.3, -2)
A(W(2, 'nyata'), 'car_wet', 'B2 mobil lewat jauh di jalan basah', 2.2, -6)
T(B(3, -18), 'tr_push', 'B2 dorong pelan ke lampu jalan', 0.5, -2)
T(B(3, -10), 't30_light', 'B2→B3 match cut cahaya lampu halte → reklame', 1.2, -2)
# ================= FASE 1: parkir + reklame =================
A(B(3), 'neon_on', 'B3 reklame digital menyala', 1.0, -2)
A(B(3, 18), 'neon_hum', 'B3 reklame berdengung', 1.0, -6)
A(B(4), 'remote_click', 'B4 klik remote', 0.3, 0)
A(B(4, 4), 'stream_intro', 'B4 intro aplikasi streaming generik', 1.0, -2)
T(B(4, 1), 'cam_swell', 'B4 zoom ke reklame', 0.9, -4)
T(B(5, 2), 'cam_swell', 'B5 push-in ke scan otak', 0.9, -4)
A(B(5, 10), 'dark_hum', 'B5 dengung rendah', 1.8, -4)
A(W(5, 'kerusakan'), 'imp_glass_crack', 'B5 scan otak retak', 1.2, -2)
T(B(6), 'whoosh_soft', 'B6 kamera balik ke karakter', 0.6, -4)
A(W(6, 'nonton') - 4, 'neon_switch_click', 'B6 reklame ganti layar 18+ (blur)', 0.4, -4)
T(W(6, 'tiga') - 8, 'cam_swell', 'B6 zoom ke kalender LED', 0.9, -5)
for w in ['tiga', 'kali', 'seminggu']:
    A(W(6, w), 'ac_beep', f'B6 kotak hari LED nyala ("{w}")', 0.28, -2)
T(B(7, 2), 'td_punch_in', 'B7 punch-in kecil (kontras naik)', 0.26, -2)
for w in ['lima', 'kali']:
    A(W(7, w), 'ac_beep', f'B7 bip LED tambahan ("{w}")', 0.28, -1)
T(B(8), 'whoosh_soft', 'B8 tilt ke counter tahun', 0.6, -5)
A(B(8, 6), 'footsteps_walk', 'B8 langkah pelan di aspal parkir', 2.0, -3)
A(W(8, 'kurun') - 4, 'clock_tick', 'B8 counter tahun berdetak 0 → 20', 2.3, -3)
A(B(8, 66), 'footsteps_walk', 'B8 langkah lanjut', 1.4, -5)
A(B(9, 2), 'paper_rustle', 'B9 dua lembar scan diangkat', 0.6, -2)
T(W(9, 'otak') - 8, 'paper_scan_whoosh', 'B9 zoom ke dua scan (warna ke merah)', 0.8, -4)
A(W(9, 'rusaknya'), 'paper_rustle', 'B9 kertas scan dibandingkan', 0.6, -5)
A(W(9, 'kokain'), 'bass_hit', 'B9 dentum rendah "kokain"', 1.6, -1)
T(B(10, -14), 'tr_dark_fade', 'B9→B10 fade lewat gelap', 1.0, -1)
# ================= FASE 2: JPO =================
M(B(10), 'rain_platform', 'B10-B14 ambience JPO (hujan tipis di atap)', 6.0, -6)
A(B(10, 6), 'car_pass', 'B10 kendaraan lewat di bawah JPO', 1.6, -4)
T(B(10, 6), 'whoosh_up', 'B10 tilt naik reveal JPO', 0.8, -5)
for i, d in enumerate([4, 13, 26, 32]):
    A(B(10, d), 'td_notif_pile', f'B10 notif komentar beruntun ({i + 1})', 0.5, -3 - i)
A(B(10, 20), 'td_phone_typing', 'B10 ngetik komentar marah', 0.58, -4)
A(B(10, 50), 'td_phone_typing', 'B10 ngetik lagi', 0.58, -5)
T(B(11, -2), 'cam_swell', 'B11 zoom ke bubble besar', 0.9, -4)
A(B(11), 'bubble_pop', 'B11 bubble besar scan otak "pop"', 0.8, -1)
A(W(11, 'kerusakan') - 4, 'crack_soft', 'B11 scan di bubble retak', 0.6, -2)
A(W(12, 'ah'), 'hand_swat', 'B12 tepisan tangan "ah enggak"', 0.4, -1)
for i, (w, n) in enumerate([('enggak', 0), ('apa-apa', 0), ('gua', 1), ('apa-apa', 1)]):
    A(W(12, w, n), 'pop_soft', f'B12 bubble "nggak apa apa" pop ({i + 1})', 0.3, -2)
    A(W(12, w, n) + 6, 'stamp_thud', f'B12 cap jempol ({i + 1})', 0.5, -4)
A(W(12, 'gua', 1) - 2, 'hand_swat', 'B12 tepisan tangan lagi', 0.4, -3)
T(B(12, 10), 'cam_air', 'B12 push ke karakter', 0.8, -5)
A(B(13, 4), 'neon_click', 'B13 meteran DOPAMIN menyala', 0.4, -4)
T(W(13, 'efek') - 6, 'cam_swell', 'B13 zoom ke meteran (kontras naik)', 0.9, -4)
A(W(13, 'dopamin') - 4, 'gauge_rise', 'B13 jarum DOPAMIN melonjak tinggi', 1.0, 0)
A(W(13, 'adiksi'), 'gauge_click', 'B13 jarum mentok lagi', 0.5, -2)
A(B(14, -4), 'neon_on', 'B14 layar besar JPO menyala', 1.0, -6)
A(B(14, 8), 'wind_soft', 'B14 angin JPO', 1.3, -2)
for i, fr in enumerate([W(14, 'lu'), W(14, 'bahwa'), W(14, 'kerusakan')]):
    A(fr, 'alert_glitch', f'B14 "TIDAK ADA KERUSAKAN" ke-glitch ({i + 1})', 0.5 + i * 0.15, -6 + i * 2)
T(B(15, -18), 'tr_push', 'B14 dorong ke layar JPO', 0.5, -2)
T(B(15, -10), 't30_light', 'B14→B15 match cut layar JPO → jendela rumah', 1.2, -3)
# ================= FASE 3: kompleks perumahan =================
for fr in [B(15, 2), B(15, 56), B(16, 0), B(17, 20), B(19, 60), B(23, 10), B(24, 0)]:
    M(fr, 'crickets', 'B15-B24 jangkrik malam kompleks', 1.8, -2)
A(B(15, 40), 'dog_bark_far', 'B15 anjing menggonggong jauh', 1.6, -8)
T(B(15, 22), 'cam_air', 'B15 dolly maju pelan', 0.9, -6)
A(W(16, 'berapa') - 2, 'far_switches', 'B16 lampu jendela mati satu per satu (saklar berurutan)', 2.4, -1)
A(B(16, 20), 'td_counter_fast', 'B16 bip counter RUMAH naik', 0.6, -4)
A(W(16, 'hancur') + 8, 'ac_beep', 'B16 bip counter', 0.28, -4)
T(B(16, 12), 'whoosh_soft', 'B16 pan horizontal nyusurin rumah', 0.7, -4)
for i, d in enumerate([0, 10, 22]):
    A(B(17, 2 + d + 17), 'crack_soft', f'B17 hati bercahaya retak ({i + 1})', 0.6, -2 - i)
    A(B(17, 2 + d + 56), 'soft_hit', f'B17 hati jatuh ke aspal ({i + 1})', 0.4, -8 - i)
T(B(17, 22), 'whoosh_soft', 'B17 tilt turun ngikutin hati', 0.7, -5)
A(B(18), 'muffled_talk', 'B18 suara teredam dari jendela (orangnya tak terlihat)', 1.4, -3)
A(B(18, 22), 'soft_sob', 'B18 isakan jauh', 2.0, -6)
A(B(18, 12), 'td_phone_buzz', 'B18 HP 18+ bergetar di teras', 0.5, -3)
T(W(18, 'porno') - 6, 'cam_swell', 'B18 zoom ke HP + rack focus', 0.9, -4)
A(W(18, 'porno'), 'phone_buzz_slide', 'B18 getar HP makin jelas', 0.7, -2)
A(B(19, 2), 'rusty_clank', 'B19 sepeda kecil terguling di halaman', 1.3, -3)
A(B(19, 18), 'muffled_shout', 'B19 teriakan teredam ke arah pintu', 1.8, -3)
A(W(19, 'galak'), 'muffled_shout', 'B19 teriakan lagi "galak"', 1.4, -1)
T(B(19, 18), 'cam_swell', 'B19 push-in ke karakter teriak', 0.9, -5)
A(W(20, 'ngamuk-ngamuk') - 8, 'whoosh_throw', 'B20 ayunan kaki menendang', 0.4, -4)
A(W(20, 'ngamuk-ngamuk') - 2, 'wheel_squeak', 'B20 logam sepeda kegeser menjauh', 1.0, -1)
A(W(20, 'ngamuk-ngamuk'), 'rusty_clank', 'B20 sepeda membentur paving', 0.8, -3)
A(W(20, 'ngamuk-ngamuk') + 8, 'heavy_breath', 'B20 napas berat', 1.6, -4)
A(B(21, 4), 'door_lock_click', 'B21 kunci pintu kamar mandi', 0.6, -1)
M(B(21, 8), 'bath_fan_hum', 'B21-B22 kipas exhaust kamar mandi', 3.55, 2)
M(B(22, 30), 'bath_fan_hum', 'B22 kipas exhaust masih jalan', 3.55, 1)
T(B(21, 14), 'whoosh_soft', 'B21 tilt ke jendela kamar mandi', 0.7, -4)
T(B(22), 'cam_swell', 'B22 zoom ke jam LED teras (kontras naik)', 0.9, -4)
for i, fr in enumerate(range(B(22, 10), W(22, 'wah') - 6, 14)):
    A(fr, 'td_clock_jump', f'B22 jam LED loncat (time-lapse) ({i + 1})', 0.42, -4 - (i % 2))
T(W(22, 'lama') - 4, 'td_punch_in', 'B22 punch-in "lama banget"', 0.26, -3)
A(B(23, 12), 'awkward_tick', 'B23 kursor laptop berkedip', 2.4, -5)
A(W(23, 'kerja'), 'sigh', 'B23 helaan napas', 1.0, -1)
T(B(23, 16), 'cam_air', 'B23 pull-out pelan', 0.9, -6, rev=True)
A(B(24, 2), 'power_down', 'B24 semua lampu rumah padam', 1.4, -3)
A(B(24, 6), 'lamp_buzz', 'B24 dengung lampu jalan', 1.0, -2)
T(B(25, -12), 't30_light', 'B24→B25 match cut lampu jalan → papan salib apotek', 1.2, -3)
# ================= FASE 4: apotek 24 jam =================
A(B(25, 2), 'neon_buzz_soft', 'B25 neon salib apotek berdengung', 4.0, -4)
A(B(25, 8), 'puddle_taps', 'B25 langkah di genangan masuk frame', 1.4, -2)
A(B(25, 46), 'puddle_taps', 'B25 langkah di genangan', 1.2, -5)
T(B(26), 'cam_swell', 'B26 zoom ke counter 20 TAHUN', 0.9, -4)
A(B(26, 6), 'ac_beep', 'B26 bip LED counter', 0.28, -2)
A(B(27, 4), 'paper_rustle', 'B27 kertas resep di tangan', 0.6, -3)
T(B(27, 16), 'zoom_swell_long', 'B27 slow push-in ke wajah (kontras naik)', 4.0, -6)
A(W(27, 'disfungsi') - 4, 'paper_flap', 'B27 kertas resep diangkat dua tangan', 0.4, -3)
A(W(27, 'nyata') - 6, 'auto_door_slide', 'B27 pintu kaca otomatis kebuka', 1.2, -2)
A(W(27, 'nyata') + 2, 'chime_soft', 'B27 bel pintu apotek', 1.6, -3)

C.sort(key=lambda c: c['frame'])
for c in C:
    assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
    assert 0 <= c['frame'] < TOTAL, c
json.dump({'cues': C}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = [(k, v) for k, v in MISSING.items() if k not in USE]
lines = ['# SFX yang BELUM ada filenya di public/sfx (video seribu adegan). Sementara diganti bunyi terdekat dari library;',
         '# disintesis HANYA setelah disetujui. Format: nama | deskripsi | dipakai di | pengganti sementara', '']
for k, (desc, fb) in miss:
    used = [c for c in C if c.get('missing') == k]
    lines.append(f"{k} | {desc} | {', '.join(c['note'].split(' ')[0] + ' f' + str(c['frame']) for c in used)} | {fb}.wav")
done = [k for k in MISSING if k in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user, scripts/make_sfx_seribu.py) -> public/sfx/<nama>.wav:'] + [f'# {k} | {MISSING[k][0]}' for k in done]
if not miss: lines.insert(3, '(tidak ada lagi yang missing)')
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue;', len(miss), 'missing')
