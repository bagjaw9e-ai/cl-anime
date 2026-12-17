"""Jadwal SFX video "diguyur dopamin" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: VO 100% dari frame 0 (tidak diubah), BGM 2% VO utuh + fade-in 1 dtk, SFX animasi = 15% volume VO, transisi + camera movement = 20% VO.
Ambience tempat outdoor malam (gerimis warung, jangkrik, ombak danau, dengung lampu jalan, angin taman) = 'amb' (10% VO, tidak dihitung batas barengan).
Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*). File dari public/sfx; bunyi yang belum ada -> MISSING (pakai pengganti dari
library sampai disintesis, HANYA setelah disetujui user). Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 2027
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)

MISSING = {
    'coffee_sip': ('seruput kopi panas dari gelas kaca: sruput pendek + tegukan + gelas diletakkan pelan (±1 dtk)', 'suction'),
    'cotton_candy_spin': ('mesin gulali berputar: dengung motor kecil + desis gula berputar di mangkuk logam (±1,8 dtk, bisa diulang)', 'washer_spin'),
    'sponge_squelch': ('spons basah kepenuhan diremas/menyerap cairan: bunyi "squish" basah berat + tetes (±0,9 dtk)', 'water_slosh'),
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

IN_END = W(1, 'melakukan', 1); OUT_END = B(2); PHONE_F = W(1, 'banyak') + 14; QM_F = W(1, 'apa') - 4
# ================= ONE SHOT ZOOM IN (B1A) — warung kopi tenda =================
M(0, 'rain_loop', 'B1 gerimis tipis di terpal & aspal basah warung', 7.0, -4)
A(18, 'car_wet', 'B1 mobil lewat jauh di jalan basah belakang tenda', 2.2, -8)
T(2, 'zoom_swell_long', 'B1 slow zoom in KONSTAN 1,1x → 2,5x ke HP', 4.3, -5)
A(8, 'coffee_sip', 'B1 seruput kopi di warung', 1.0, -2)
A(8, 'neon_click', 'B1 LED "JAM NONTON" menyala', 0.4, -6)
A(PHONE_F - 2, 'td_cup_set', 'B1 gelas diletakkan di meja', 0.5, -3)
A(PHONE_F + 2, 'td_phone_fabric', 'B1 HP dikeluarkan dari saku, dipegang rendah di bawah meja', 0.6, -3)
A(PHONE_F + 8, 'td_screen_glow', 'B1 layar HP menyala pink 18+', 0.6, -2)
for i, fr in enumerate([40, PHONE_F + 20, W(1, 'pornografi') - 2]):
    A(fr, 'td_counter_fast', f'B1 LED JAM NONTON naik terus ({i + 1})', 0.6, -6 - i)
# ================= ONE SHOT ZOOM OUT (B1B, kontinu tanpa transisi) =================
T(IN_END, 'zoom_swell_long', 'B1 slow zoom out 2,5x → 1x', 2.0, -6, rev=True)
A(IN_END + 2, 'td_signal_fade', 'B1 layar HP padam jadi hitam memantulkan wajah', 0.6, -2)
A(IN_END + 8, 'td_lamp_dim', 'B1 lampu warung turun setengah', 0.55, -2)
A(IN_END + 12, 'soft_hit', 'B1 kotak tisu muncul di meja', 0.4, -8)
A(QM_F, 'imp_neon', 'B1 tanda tanya neon menyala "apa yang terjadi"', 1.3, -3)
A(QM_F + 10, 'neon_buzz_soft', 'B1 tabung neon tanda tanya berdengung pelan', 1.2, -10)
T(OUT_END - 19, 'tr_push', 'B1 dorong ke bohlam warung', 0.5, -2)
T(OUT_END - 10, 't30_light', 'B1→B2 match cut bohlam warung → bohlam pasar malam', 1.2, -3)
# ================= FASE 1: pasar malam sepi =================
for fr in [B(2, 6), B(2, 60), B(4, 0), B(4, 54), B(4, 108), B(4, 162), B(5, 0)]:
    M(fr, 'crickets', 'B2-B5 jangkrik di pasar malam yang sudah sepi', 1.8, -4)
T(B(2, 2), 'cam_air', 'B2 pull-out dari bohlam + tilt turun', 0.8, -4, rev=True)
for i, fr in enumerate(range(W(2, 'ketika') - 2, W(2, 'enak') + 14, 7)):
    A(fr, 'td_bulb_tik', f'B2 bohlam warna-warni menyala satu per satu ({i + 1})', 0.32, -4 - (i % 3))
T(W(2, 'timbul') - 4, 'whoosh_up', 'B2 tilt naik ke untai bohlam', 0.8, -5)
A(W(2, 'timbul') - 4, 'cotton_candy_spin', 'B2 mesin gulali berputar', 1.8, -4)
A(W(2, 'enak') + 6, 'cotton_candy_spin', 'B2 mesin gulali masih berputar', 1.0, -8)
T(B(3, -2), 'td_punch_in', 'B3 zoom kecil ke wajah "hmm"', 0.26, -2)
A(B(3), 'bulb_flicker', 'B3 bohlam terakhir berkedip', 0.6, -3)
T(B(4, 6), 'whoosh_soft', 'B4 kamera kembali lebar', 0.6, -6, rev=True)
T(W(4, 'kecanduan') - 4, 'cam_swell', 'B4 tilt ke ember DOPAMIN', 1.0, -4)
A(W(4, 'kecanduan') - 4, 'whoosh_throw', 'B4 ember turun dari atas', 0.4, -4)
A(W(4, 'kecanduan') + 8, 'rusty_clank', 'B4 gagang ember seng berderit', 0.7, -6)
A(W(4, 'diguyur'), 'nx_hormon_pour', 'B4 ember miring mengguyur cairan pink', 2.2, -1)
A(W(4, 'diguyur') + 4, 'bubble_pop', 'B4 otak spons muncul di atas kepala', 0.5, -5)
A(W(4, 'diguyur') + 14, 'sponge_squelch', 'B4 otak spons menyerap dopamin', 0.9, -3)
T(W(4, 'diguyur') + 26, 'cam_swell', 'B4 tilt turun ke otak (tone pink)', 1.0, -5)
for i, fr in enumerate([W(4, 'diguyur') + 40, W(4, 'itu') + 2, W(4, 'namanya', 1), W(4, 'hormon') + 8]):
    A(fr, 'td_liquid_drip', f'B4 otak basah menetes ({i + 1})', 0.35, -5 - (i % 2) * 2)
T(W(4, 'dopamin') - 6, 'td_punch_in', 'B4 dorong ke label DOPAMIN', 0.26, -3)
A(W(4, 'dopamin'), 'imp_dopamine', 'B4 "dopamin" label ember berkilau', 1.0, -6)
A(W(4, 'cinta'), 'heartbeat', 'B4 ikon hati berdenyut "hormon cinta"', 1.0, -6)
T(B(5, -4), 'cam_air', 'B5 pull-out lebar (kontras naik)', 0.9, -4, rev=True)
A(B(5), 'water_slosh', 'B5 genangan pink menyebar di lantai', 0.9, -4)
A(W(5, 'dopamin') - 8, 'neon_click', 'B5 LED DOPAMIN menyala', 0.4, -4)
A(W(5, 'dopamin') - 4, 'gauge_rise', 'B5 angka DOPAMIN naik cepat', 1.0, -3)
A(W(5, 'banyak') + 6, 'td_alarm_short', 'B5 LED mentok MAX berkedip', 0.6, -4)
A(W(5, 'banyak') + 16, 'td_alarm_short', 'B5 MAX berkedip lagi', 0.6, -7)
T(B(6, -14), 'tr_dark_fade', 'B5→B6 fade lewat gelap', 1.0, -1)
# ================= FASE 2: dermaga danau =================
for fr in [B(6, 4), B(6, 70), B(8, 0), B(9, 10), B(9, 80), B(9, 150), B(10, 0)]:
    M(fr, 'waves_soft', 'B6-B10 riak air danau menepuk tiang dermaga', 2.2, -2)
M(B(6, 30), 'crickets', 'B6 jangkrik pinggir danau', 1.8, -8)
M(B(9, 40), 'crickets', 'B9 jangkrik pinggir danau', 1.8, -8)
T(B(6, 4), 'cam_air', 'B6 dorong pelan ke karakter lemas', 1.0, -6)
A(B(6, 6), 'td_chair_creak', 'B6 bangku kayu dermaga berderit (duduk lemas)', 0.8, -3)
A(W(6, 'onani') - 4, 'hum_down', 'B6 lampu dermaga meredup ke setengah', 1.6, -4)
T(B(7, -2), 'td_punch_in', 'B7 geser kecil ke riak', 0.26, -3)
A(B(7, -2), 'water_bubbles', 'B7 riak kecil di air', 0.8, -6)
T(B(8), 'whoosh_soft', 'B8 tilt pelan', 0.6, -6)
A(B(8, 4), 'nx_ngantuk_yawn', 'B8 menguap + peregangan', 1.6, -6)
A(B(8, 12), 'td_lamp_dim', 'B8 lampu makin redup', 0.55, -4)
A(B(8, 18), 'wind_soft', 'B8 kabut tipis turun di atas air', 1.3, -2)
T(W(9, 'otak') - 2, 'cam_swell', 'B9 push-in biru gelap ke otak', 1.0, -4)
A(W(9, 'otak'), 'heavy_sack_thud', 'B9 otak spons berat turun', 0.5, -8)
A(W(9, 'kepenuhan'), 'sponge_squelch', 'B9 otak kepenuhan memeras', 0.9, -2)
A(W(9, 'kepenuhan') + 14, 'imp_drain', 'B9 otak melorot berat', 1.2, -6)
for i, fr in enumerate([W(9, 'otak') + 16, W(9, 'kepenuhan') + 30, W(9, 'lemes') + 6, W(9, 'berpikir') + 4]):
    A(fr, 'td_liquid_drip', f'B9 tetesan dari otak ({i + 1})', 0.35, -5 - (i % 2) * 2)
A(W(9, 'lemes') - 4, 'td_bulb_tik', 'B9 untai lampu sambungan pikiran menyala', 0.32, -6)
T(W(9, 'sambungan') - 6, 'td_punch_in', 'B9 dorong ke untai lampu', 0.26, -3)
A(W(9, 'sambungan'), 'thread_snap', 'B9 untai lampu putus di tengah', 0.6, -1)
A(W(9, 'sambungan') + 8, 'neon_off', 'B9 lampu sambungan padam merambat', 0.9, -3)
T(B(10), 'cam_air', 'B10 kembali lebar', 0.8, -5, rev=True)
A(B(10, -2), 'neon_click', 'B10 LED "?" menyala', 0.4, -4)
for i, fr in enumerate([B(10, 6), B(10, 18)]):
    A(fr, 'blip_nope', f'B10 LED kosong berkedip "?" ({i + 1})', 0.6, -4 - i * 2)
T(B(11, -14), 'tr_push', 'B10 dorong ke lampu dermaga', 0.5, -2)
T(B(11, -10), 't30_light', 'B10→B11 match cut lampu dermaga → lampu jalan', 1.2, -3)
# ================= FASE 3: jalan buntu =================
for fr in [B(11, 4), B(11, 50), B(13, 0), B(13, 60), B(14, 0), B(14, 60)]:
    M(fr, 'lamp_buzz', 'B11-B15 dengung lampu jalan berkedip', 1.4, -2)
M(B(11, 20), 'wind_soft', 'B11 angin di ujung jalan', 1.3, -2)
M(B(13, 30), 'wind_soft', 'B13 angin di ujung jalan', 1.3, -4)
T(B(11, 2), 'cam_air', 'B11 tilt turun + pull-out dari lampu', 0.8, -4, rev=True)
A(B(11, 12), 'map_unfold', 'B11 peta kertas kosong dibuka', 0.9, -3)
A(W(11, 'rencana') - 6, 'compass_spin', 'B11 panah "MASA DEPAN" berputar tanpa arah', 1.3, -3)
A(W(11, 'masa'), 'compass_spin', 'B11 panah masih berputar', 1.0, -7)
T(W(11, 'rencana') - 4, 'whoosh_up', 'B11 tilt naik ke papan MASA DEPAN', 0.8, -5)
A(B(12, 1), 'bulb_flicker', 'B12 lampu jalan berkedip sekali "oke"', 0.6, -2)
T(B(12, -2), 'whoosh_soft', 'B12 kembali ke wajah', 0.6, -6)
T(B(13), 'whoosh_soft', 'B13 pan ke deretan gawang (kontras turun)', 0.6, -4)
A(B(13, -2), 'rusty_clank', 'B13 gawang lari berdiri di aspal', 0.8, -8)
A(W(13, 'tantangan-tantangan') - 2, 'footsteps_short', 'B13 balik badan malas', 0.8, -3)
A(W(13, 'tantangan-tantangan') + 14, 'sigh', 'B13 helaan napas malas', 1.0, -6)
A(B(14, 2), 'scratch_hmm', 'B14 garuk kepala pelan', 1.3, -4)
A(W(14, 'generasi-generasi') - 4, 'holo_blip', 'B14 ikon loading bohlam muncul', 0.8, -4)
A(W(14, 'sekarang'), 'awkward_tick', 'B14 loading berdetak tak pernah selesai', 2.4, -4)
T(W(14, 'lemot') - 8, 'cam_swell', 'B14 push-in ke loading', 1.0, -4)
A(W(14, 'lemot'), 'suction', 'B14 siput merayap di trotoar', 0.9, -10)
A(W(14, 'berpikirnya') - 4, 'td_signal_fade', 'B14 sinyal HP lemot', 0.6, -4)
A(W(14, 'jelek'), 'awkward_tick', 'B14 loading masih berdetak', 1.6, -7)
for i, fr in enumerate([B(15, 2), B(15, 10)]):
    A(fr, 'td_bulb_tik', f'B15 loading masih berputar ({i + 1})', 0.32, -6)
T(B(16, -12), 'tr_dark_fade', 'B15→B16 fade lewat gelap', 1.0, -1)
# ================= FASE 4: taman bermain kosong =================
for fr in [B(16, 10), B(16, 120), B(17, 10), B(18, 0), B(19, 40), B(19, 120)]:
    M(fr, 'wind_soft', 'B16-B19 angin malam di taman kosong', 1.3, 0)
M(B(16, 60), 'night_owl', 'B16 burung hantu jauh', 2.9, -8)
M(B(19, 80), 'crickets', 'B19 jangkrik taman', 1.8, -6)
T(B(16, 8), 'cam_air', 'B16 reveal taman + dorong pelan ke HP', 1.0, -5)
for i, fr in enumerate([B(16, 14), W(16, 'bagaimana') + 4, W(16, 'gambar-gambar')]):
    A(fr, 'screen_scroll', f'B16 scroll HP ({i + 1})', 0.6, -6)
T(W(16, 'bagaimana', 2) - 4, 'cam_swell', 'B16 zoom ke folder (magenta)', 1.0, -4)
for lb in ['korea', 'jepang', 'amerika']:
    A(W(16, lb) - 4, 'holo_blip', f'B16 folder {lb.upper()} muncul', 0.6, -3)
    A(W(16, lb), 'td_card_click', f'B16 folder {lb.upper()} terkunci sensor', 0.14, -6)
T(W(16, 'gitu') - 2, 'whoosh_soft', 'B16 kembali lebar', 0.6, -6, rev=True)
T(B(17, 6), 'zoom_swell_long', 'B17 push-in ke wajah (kontras naik)', 1.6, -6)
A(W(17, 'matanya') - 6, 'td_push_eye', 'B17 close-up ekstrem mata kosong', 0.8, -3)
A(W(17, 'menerawang'), 'warm_swell', 'B17 lampu taman terpantul di pupil', 2.0, -8)
T(B(18, -4), 'whoosh_soft', 'B18 pull-out kecil', 0.6, -4, rev=True)
A(B(18), 'seesaw_creak', 'B18 ayunan kosong berderit ditiup angin', 1.75, -2)
A(B(19, -2), 'td_chair_creak', 'B19 duduk di ayunan', 0.8, -4)
for i, fr in enumerate([B(19, 30), B(19, 100), B(19, 160)]):
    A(fr, 'seesaw_creak', f'B19 ayunan berayun pelan ({i + 1})', 1.75, -6 - i * 2)
T(W(19, 'karena'), 'zoom_swell_long', 'B19 pull-out pelan ke lebar', 4.0, -8, rev=True)
for i, fr in enumerate([W(19, 'terdiguyur') + 4, W(19, 'oleh') + 6, W(19, 'dopamin') - 4]):
    A(fr, 'td_liquid_drip', f'B19 sisa tetesan pink jatuh dari rambut ({i + 1})', 0.35, -5 - i)

C.sort(key=lambda c: c['frame'])
for c in C:
    assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
    assert 0 <= c['frame'] < TOTAL, c
json.dump({'cues': C}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = [(k, v) for k, v in MISSING.items() if k not in USE]
lines = ['# SFX yang BELUM ada filenya di public/sfx (video diguyur dopamin). Sementara diganti bunyi terdekat dari library;',
         '# disintesis HANYA setelah disetujui. Format: nama | deskripsi | dipakai di | pengganti sementara', '']
for k, (desc, fb) in miss:
    used = [c for c in C if c.get('missing') == k]
    lines.append(f"{k} | {desc} | {', '.join(c['note'].split(' ')[0] + ' f' + str(c['frame']) for c in used)} | {fb}.wav")
done = [k for k in MISSING if k in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user, scripts/make_sfx_dopamin.py) -> public/sfx/<nama>.wav:'] + [f'# {k} | {MISSING[k][0]}' for k in done]
if not miss: lines.insert(3, '(tidak ada lagi yang missing)')
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue;', len(miss), 'missing')
