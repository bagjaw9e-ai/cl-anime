"""Jadwal SFX video "sejak remaja" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: VO 100% dari frame 0 (tidak diubah), BGM 2% VO utuh + fade-in 1 dtk, SFX animasi = 15% volume VO, transisi + camera movement = 20% VO.
Ambience tempat outdoor (angin gang, jangkrik lapangan, dengung kanopi pom, air sungai) = 'amb' (10% VO, tidak dihitung batas barengan).
Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*). File dari public/sfx; bunyi yang belum ada -> MISSING (pakai pengganti dari
library sampai disintesis, HANYA setelah disetujui user). Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 3290
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)

MISSING = {
    'iron_gate_creak': ('pagar besi sekolah didorong: engsel berkarat berderit panjang + jeruji bergetar (±1 dtk)', 'door_creak'),
    'extinguisher_spray': ('semprotan APAR: "fsssh" CO2 bertekanan tebal, mulai keras lalu mengecil (±1,6 dtk)', 'steam_hiss'),
    'fuel_nozzle_lift': ('nozzle bensin dicabut dari dudukan: klik logam + tuas + selang bergesek (±0,6 dtk)', 'rusty_clank'),
    'fuel_pump_tick': ('angka liter dispenser berputar: tik-tik mekanis cepat + dengung pompa pelan (±1,6 dtk, bisa diulang)', 'td_counter_fast'),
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

IN_END = B(2); OUT_END = B(3)
# ================= ONE SHOT ZOOM IN (B1) — tikungan gang =================
for fr in [0, 60, 130, 200]: M(fr, 'wind_soft', 'B1-B2 angin gang malam', 1.6, -2)
M(10, 'lamp_buzz', 'B1 dengung satu lampu gang', 1.4, -4)
T(2, 'zoom_swell_long', 'B1 slow zoom in KONSTAN 1x → 2,5x ke otak', 4.6, -5)
A(6, 'paper_slide', 'B1 foto lama diangkat', 0.5, -6)
for i, (fr, u) in enumerate([(42, 16), (88, 17)]): A(fr, 'td_card_click', f'B1 LED UMUR naik ke {u}', 0.2, -4)
for i, fr in enumerate([28, 58, 92, 122]): A(fr, 'crack_creep' if i % 2 == 0 else 'crack_soft', f'B1 otak retak halus ({i + 1})', 0.8, -5 + i)
A(W(1, 'onani') - 4, 'paper_flap', 'B1 foto turun, menatap otak', 0.4, -8)
# ================= ONE SHOT ZOOM OUT (B2, kontinu tanpa transisi) =================
T(IN_END, 'zoom_swell_long', 'B2 slow zoom out 2,5x → 1x', 4.4, -5, rev=True)
A(IN_END + 12, 'dark_hum', 'B2 menoleh ke cermin cembung', 1.4, -8)
A(W(2, 'cermin') - 2, 'glass_clink', 'B2 pantulan di cermin rapi, otaknya utuh', 0.5, -8)
for i, fr in enumerate(range(W(2, 'kelihatan'), W(2, 'kemudian'), 6)): A(fr, 'td_card_click', f'B2 LED TAHUN 2015 → 2025 ({i + 1})', 0.14, -6)
T(OUT_END - 9, 't30_light', 'B2→B3 match cut lampu gang → lampu sorot lapangan', 1.2, -3)
# ================= JEBAKAN 1: lapangan sekolah =================
for fr in [B(3, 10), B(4, 30), B(6, 0), B(7, 10), B(10, 0), B(11, 0), B(12, 0), B(13, 20)]: M(fr, 'crickets', 'B3-B13 jangkrik lapangan malam', 1.8, -4)
A(B(3, 2), 'iron_gate_creak', 'B3 pagar sekolah didorong terbuka', 1.0, -1)
A(B(3), 'spot_thunk', 'B3 lampu sorot menyala "klak"', 0.5, -2)
T(B(3, 6), 'cam_air', 'B3 dolly in', 0.7, -6)
T(B(4, -4), 'whoosh_soft', 'B4 geser ke tengah lapangan', 0.6, -4)
for i in range(2): A(B(4, -6 + i * 7), 'far_switches', f'B4 lampu sorot lain menyala ({i + 1})', 0.5, -8)
T(B(4, 12), 'td_punch_in', 'B4 zoom ke otak', 0.26, -3)
A(W(4, 'cortex') - 2, 'td_soft_ting', 'B4 bagian depan otak menyala "PFC"', 0.8, -1)
A(B(5), 'shimmer_rise', 'B5 tiga ikon melayang keluar dari otak', 0.9, -6)
T(W(5, 'keputusan') - 6, 'whoosh_up', 'B5 tilt mengikuti ikon', 0.7, -6)
for w, n in [('diri', 'REM (kontrol diri)'), ('panjang', 'PETA jalan panjang'), ('fokus', 'TARGET (fokus)')]: A(W(5, w) - (2 if w != 'fokus' else -2), 'pop_soft', f'B5 tangkap ikon {n}', 0.4, -1)
T(B(6, -4), 'whoosh_soft', 'B6 geser ke area proyek', 0.6, -4)
for i, fr in enumerate([B(6, 6), W(6, 'tahap') - 2, W(6, 'renovasi') - 4]): A(fr, 'td_hammer_nail', f'B6 perancah mini dipaku di otak ({i + 1})', 0.4, -4 - i)
A(W(6, 'renovasi') + 6, 'td_cup_set', 'B6 kerucut kecil ditaruh "tek"', 0.5, -1)
T(W(6, 'renovasi') - 6, 'cam_swell', 'B6 push-in otak + perancah', 1.0, -6)
T(B(7), 'whoosh_soft', 'B7 tilt turun ke HP', 0.6, -5)
A(B(7, -2), 'phone_slide_table', 'B7 HP "18+" meluncur di lapangan basah', 1.0, -1)
A(W(7, 'masuk') - 2, 'phone_pickup', 'B7 HP dipungut', 0.5, -2)
A(W(7, 'masuk') + 10, 'td_screen_glow', 'B7 cahaya pink HP di wajah', 0.6, -3)
T(W(7, 'masuk') + 4, 'td_punch_in', 'B7 zoom ke HP + wajah', 0.26, -3)
SPRAY = W(8, 'dibanjiri') - 6
T(B(8, -6), 'whoosh_soft', 'B8 geser ke hydrant', 0.6, -4)
A(B(8, 8), 'knob_turn', 'B8 keran hydrant terbuka', 0.5, -1)
A(SPRAY, 'water_rush', 'B8 selang menyemprot dopamin buatan', 2.0, 0)
T(SPRAY - 2, 'cam_swell', 'B8 zoom, kontras naik', 1.0, -4)
A(W(8, 'dopamin'), 'nx_dopamin_banjir', 'B8 banjir pink "dopamin buatan"', 1.1, -5)
A(B(9), 'watering_spray', 'B9 semprotan melewati garis NORMAL', 1.5, -3)
T(B(9, 14), 'whoosh_up', 'B9 tilt naik ke puncak semprotan', 0.8, -4)
for i, fr in enumerate([W(9, 'atas') - 4, W(9, 'normal')]): A(fr, 'monitor_beep', f'B9 tongkat ukur bip ({i + 1})', 0.3, -5)
T(B(10, -5), 'whoosh_soft', 'B10 geser, warna kembali tenang', 0.6, -4)
A(B(10, 4), 'book_open', 'B10 buku dibuka', 0.6, -3)
T(W(10, 'butuh'), 'cam_swell', 'B10 push ke buku yang memudar', 1.0, -6)
A(W(10, 'proses'), 'nx_ngantuk_yawn', 'B10 menguap bosan', 1.4, -5)
A(W(10, 'baca'), 'paper_page_turn', 'B10 halaman dibalik malas', 0.7, -2)
T(B(11, -4), 'whoosh_soft', 'B11 pan ke tribun', 0.5, -4)
A(B(11), 'muffled_talk', 'B11 suara telepon teredam', 1.0, -2)
T(B(12), 'td_punch_in', 'B12 zoom kecil ke wajah (saturasi turun)', 0.26, -4)
A(B(12, 2), 'chew', 'B12 mengunyah permen karet yang hambar', 0.9, -2)
A(W(12, 'hambar'), 'deflate', 'B12 permen karet jadi abu-abu', 0.6, -9)
LOCK = W(13, 'mengunci')
T(W(13, 'jebakan') - 6, 'cam_swell', 'B13 push ke jam tangan', 1.0, -4)
for fr in [B(13, 4), W(13, 'jebakan'), LOCK + 12]: A(fr, 'clock_tick', 'B13 jam tangan berdetak', 1.0, -4)
A(LOCK, 'padlock_drop', 'B13 gembok mengunci "klik"', 0.6, 0)
T(B(14, -26), 'tr_push', 'B13 dorong ke muka jam', 0.7, -3)
T(B(14, -8), 't30_neon_swap', 'B13→B14 match cut muka jam → papan LED pom bensin', 1.0, -3)
# ================= JEBAKAN 2: pom bensin 24 jam =================
OFF0 = W(27, 'satu') - 2
for fr in range(B(14, 6), B(27, 10), 95): M(fr, 'neon_hum', 'B14-B27 dengung lampu kanopi pom bensin', 3.2, -3)
M(B(17, 10), 'car_pass', 'B17 mobil lewat jauh', 1.8, -5); M(B(21, 10), 'car_wet', 'B21 mobil lewat di jalan basah', 1.8, -5)
T(B(14, 2), 'cam_air', 'B14 pull-out ke kanopi terang', 0.8, -4, rev=True)
A(B(14, 4), 'footsteps_short', 'B14 berjalan masuk', 0.9, -2)
A(B(15, -2), 'map_unfold', 'B15 peta "SIRKUIT LIMBIK" dibentang', 0.9, 0)
T(W(15, 'pergeseran') - 4, 'cam_swell', 'B15 zoom ke peta', 1.0, -5)
for i, fr in enumerate([W(15, 'peta') + 4, W(15, 'nikmat') - 8, W(15, 'nikmat') + 8, W(15, 'limbik') - 4]): A(fr, 'td_pen_tick', f'B15 pin bergeser "tik" ({i + 1})', 0.2, -1)
T(B(16, -4), 'whoosh_soft', 'B16 tilt ke kaki', 0.6, -4)
A(B(16), 'level_rise', 'B16 lampu lantai "JALUR CEPAT" menyala', 0.7, -5)
A(B(16, 4), 'run_steps_track', 'B16 kaki jalan sendiri', 1.7, -2)
A(W(16, 'pintas'), 'swipe_fast', 'B16 jalan pintas melesat', 0.4, -6)
T(B(17, -2), 'cam_swell', 'B17 push-in stres', 0.9, -6)
A(W(17, 'stres') - 4, 'sigh', 'B17 helaan napas bersandar di dispenser', 1.0, -1)
FIRE0 = W(18, 'rasa') - 8; GRAB = W(18, 'harus') - 4; SP = W(18, 'dipadamkan') - 2
T(B(18), 'whoosh_soft', 'B18 kembali lebar', 0.6, -6, rev=True)
A(FIRE0, 'gas_stove_whoomp', 'B18 api kecil "NGGAK NYAMAN" menyala', 0.7, -2)
A(FIRE0 + 12, 'fire_crackle', 'B18 api berderak', 1.2, -4)
A(GRAB, 'metal_ding', 'B18 APAR "18+" disambar dari tiang', 0.5, -5)
T(SP - 4, 'td_punch_in', 'B18 zoom ke api (kontras naik)', 0.26, -3)
A(SP, 'extinguisher_spray', 'B18 APAR disemprotkan', 1.6, 0)
A(W(18, 'instan') - 4, 'fizzle', 'B18 api mengecil', 0.8, -5)
T(B(19, -6), 'cam_air', 'B19 pull-out kecil', 0.7, -5, rev=True)
A(B(19, -4), 'paper_rustle', 'B19 tumpukan TUGAS & TAGIHAN masih ada', 0.8, 0)
T(B(20, -4), 'whoosh_soft', 'B20 ke dispenser', 0.6, -4)
A(B(20, 2), 'fuel_nozzle_lift', 'B20 mulai isi terus', 0.5, -4)
for i, fr in enumerate([B(20, 6), B(20, 48)]): A(fr, 'fuel_pump_tick', f'B20 angka liter berputar cepat ({i + 1})', 1.4, -2 - i)
T(W(20, 'dorongan') - 4, 'cam_swell', 'B20 zoom ke angka liter', 1.0, -5)
A(W(20, 'makin') - 6, 'water_pour', 'B20 jeriken terus terisi', 1.0, -7)
T(B(21, -6), 'whoosh_soft', 'B21 ke papan LED harga', 0.6, -4)
T(W(21, 'ambang') + 2, 'whoosh_up', 'B21 tilt naik papan harga', 0.8, -4)
A(W(21, 'ambang') - 2, 'gauge_rise', 'B21 angka AMBANG BATAS naik', 1.1, -1)
A(W(21, 'naik'), 'td_alarm_short', 'B21 "naik"', 0.5, -5)
T(B(22, -5), 'whoosh_soft', 'B22 pan sepanjang dispenser', 0.7, -4)
for w, n in [('nuntut', 'BIASA'), ('variasi', 'EXTRA'), ('bokep', 'ULTRA')]: A(W(22, w), 'holo_blip', f'B22 tangan lewat nozzle {n}', 0.35, -4)
T(W(22, 'makin') - 2, 'td_punch_in', 'B22 zoom ke MAX', 0.26, -3)
A(W(22, 'ekstrem'), 'fuel_nozzle_lift', 'B22 nozzle MAX dicabut', 0.6, 1)
T(B(23, -2), 'whoosh_soft', 'B23 zoom kecil ke bubble', 0.5, -7)
A(B(23), 'td_relief_exhale', 'B23 hembusan lega kecil', 0.8, -3)
A(W(23, 'lega') - 2, 'balloon_deflate', 'B23 bubble "LEGA" tetap kecil', 0.6, -9)
T(B(24, -5), 'cam_air', 'B24 kembali lebar', 0.7, -5, rev=True)
A(B(24), 'warm_swell', 'B24 kanopi berubah amber hangat', 1.8, -2)
T(W(24, 'punya') - 8, 'cam_swell', 'B24 push-in ke otak', 1.0, -6)
A(W(24, 'punya') - 4, 'nx_neuroplasticity', 'B24 kabel cahaya tumbuh dari otak', 1.6, -2)
A(W(24, 'neuroplasticity') + 4, 'chime_soft', 'B24 denting hangat', 1.0, -3)
T(W(25, 'pulih') - 8, 'td_punch_in', 'B25 zoom ke plester', 0.26, -4)
A(W(25, 'pulih') - 4, 'tape_pull', 'B25 plester ditarik', 0.5, -3)
A(W(25, 'kerusakan') - 8, 'sticker_slap', 'B25 plester ditempel', 0.4, -2)
A(W(25, 'kerusakan') + 6, 'crystal_mend', 'B25 retakan menutup', 1.0, -4)
SIGN = W(26, 'link') - 8
T(B(26, -4), 'cam_air', 'B26 pull-out', 0.7, -5, rev=True)
T(SIGN - 2, 'whoosh_up', 'B26 tilt naik ke papan kanopi', 0.7, -5)
A(SIGN, 'neon_on', 'B26 neon "PMO SAVIOR · LINK DI BIO" menyala', 1.2, 0)
A(W(26, 'bio') - 2, 'td_screen_tap', 'B26 klik "bio"', 0.2, -1)
T(B(27, 2), 'zoom_swell_long', 'B27 pull-out, kontras naik', 2.2, -7, rev=True)
for i in range(5): A(OFF0 + i * 15, 'switch_off', f'B27 lampu kanopi padam satu per satu ({i + 1})', 0.35, -1 - (i % 2))
A(OFF0 + 74, 'neon_off', 'B27 papan nama padam', 0.6, -2)
A(OFF0 + 8, 'low_rumble', 'B27 dengung rendah', 2.2, -7)
T(B(28, -14), 'tr_dark_fade', 'B27→B28 fade lewat gelap', 1.1, -1)
# ================= JEBAKAN 3: jembatan sungai kota =================
for fr in range(B(28, 6), 3230, 66): M(fr, 'waves_soft', 'B28-B42 air sungai kota', 2.4, -3)
for fr in [B(28, 20), B(29, 0), B(31, 0), B(34, 0), B(37, 0), B(40, 0), B(42, 10)]: M(fr, 'wind_soft', 'B28-B42 angin sungai', 1.6, -3)
T(B(28, 4), 'cam_air', 'B28 reveal jembatan', 1.0, -4, rev=True)
T(W(28, 'kepala') - 8, 'cam_swell', 'B28 zoom ke kepala', 1.0, -5)
A(W(28, 'kepala') - 6, 'imp_drain', 'B28 "kok kepala gue berat banget" dengung berat', 1.6, -2)
A(W(28, 'banget'), 'heavy_sack_thud', 'B28 kepala oleng berat', 0.5, -6)
A(B(29, 2), 'steam_hiss', 'B29 kabut naik mendesis', 1.6, -4)
T(W(29, 'fog') - 4, 'zoom_swell_long', 'B29 dolly ke dalam kabut', 1.3, -5)
T(B(30, -3), 'whoosh_soft', 'B30 kabut tersibak', 0.5, -6)
for i, fr in enumerate(range(B(30, 1), B(31, -8), 17)): A(fr, 'elec_flicker', f'B30 tersetrum percikan ({i + 1})', 0.35, -2 - (i % 2))
T(W(30, 'berlebih') - 4, 'td_punch_in', 'B30 punch-in kecil', 0.26, -3)
T(W(31, 'prefrontal') - 8, 'cam_swell', 'B31 zoom ke otak bersinyal lambat', 1.0, -5)
for i, fr in enumerate([B(31, 4), W(31, 'prefrontal') - 2, W(31, 'dan') + 6]): A(fr, 'monitor_beep', f'B31 titik sinyal makin jarang ({i + 1})', 0.3, -4 - i)
A(W(31, 'melambat') - 2, 'nx_reseptor_lemah', 'B31 sinyal melambat', 1.0, -4)
T(B(32, -4), 'whoosh_soft', 'B32 pull-out ke layar melayang', 0.6, -4)
A(B(32, -2), 'alert_glitch', 'B32 layar "RAM 99%" muncul', 0.6, -3)
for i, fr in enumerate(range(B(32, 12), B(33, -8), 19)): A(fr, 'blip_nope', f'B32 klik X meleset ({i + 1})', 0.25, -5)
T(W(32, 'penuh') - 6, 'cam_swell', 'B32 push ke layar', 0.9, -6)
T(B(33, -5), 'whoosh_soft', 'B33 ke bangku jembatan', 0.6, -4)
A(W(33, 'duduk') - 4, 'td_chair_creak', 'B33 duduk di bangku kayu', 0.8, -4)
A(W(33, 'laptop') - 2, 'td_cup_set', 'B33 laptop dibuka', 0.4, -3)
A(W(33, 'buat'), 'keyboard_fast', 'B33 mulai ngetik revisi', 1.0, -7)
T(W(33, 'laptop') - 8, 'cam_swell', 'B33 push ke laptop', 1.0, -7)
A(B(34, -2), 'paper_slide', 'B34 satu lembar modul diangkat', 0.6, 0)
T(B(34, -4), 'whoosh_up', 'B34 tilt ke lembar modul', 0.6, -5)
for i, fr in enumerate([W(35, 'baru') + 2, W(35, 'tiga') + 1, W(35, 'baris') + 2]): A(fr, 'highlighter_swipe', f'B35 baris disorot ({i + 1})', 0.4, -1)
A(W(35, 'mata') - 5, 'paper_flap', 'B35 lembar modul lepas dari tangan', 0.4, -4)
T(W(35, 'mata') - 2, 'td_push_eye', 'B35 extreme push-in ke mata (lalu hening)', 0.8, -2)
T(B(36, -4), 'cam_air', 'B36 mundur ke HP', 0.6, -5, rev=True)
A(B(36), 'td_notif_soft', 'B36 chat dari "Teman"', 0.7, 0)
A(W(36, '5') - 8, 'monitor_beep', 'B36 LED "5:00" menyala', 0.3, -4)
T(B(37, -2), 'whoosh_soft', 'B37 pull-out kecil', 0.5, -6, rev=True)
A(W(37, 'lupa'), 'bubble_pop', 'B37 bubble ingatan kosong "pop"', 0.4, -1)
A(W(37, 'inti'), 'scratch_hmm', 'B37 garuk kepala', 1.0, -5)
T(W(38, 'simpel') - 4, 'cam_swell', 'B38 zoom ke layar', 0.9, -6)
A(B(38, 4), 'td_phone_typing', 'B38 ngetik kalimat', 1.0, -2)
for i, fr in enumerate([W(38, 'aja'), W(38, 'diulang'), W(38, 'berkali-kali')]): A(fr, 'keyboard_fast', f'B38 backspace dihantam berulang ({i + 1})', 0.6, -2)
T(B(39, -2), 'whoosh_soft', 'B39 tenang lagi', 0.5, -7, rev=True)
for i, fr in enumerate([B(39, 6), W(39, 'IQ'), W(39, 'permanen')]): A(fr, 'monitor_beep', f'B39 meter "IQ" stabil ({i + 1})', 0.3, -4)
A(W(39, 'turun') + 4, 'td_relief_exhale', 'B39 lega', 0.9, -6)
T(B(40, -5), 'whoosh_soft', 'B40 berdiri lagi, geser jembatan', 0.6, -4)
T(W(40, 'transmisi') - 6, 'cam_swell', 'B40 zoom ke kabel saraf (kontras naik)', 1.0, -5)
for i, fr in enumerate([W(40, 'sinyal'), W(40, 'transmisi') + 4, W(40, 'sarafnya') + 4, W(40, 'seret') - 2]): A(fr, 'nx_sinyal_palsu' if i == 0 else 'digital_signal', f'B40 denyut tersendat di kabel kusut ({i + 1})', 0.35, -5 - i % 2)
A(W(40, 'lagi'), 'rubber_squeak', 'B40 kabel ditarik diluruskan', 0.5, -8)
A(B(41), 'yawn', 'B41 menguap panjang', 1.4, -3)
T(W(41, 'stimulasi') - 6, 'whoosh_soft', 'B41 tilt ke saku', 0.6, -5)
A(W(41, 'stimulasi'), 'td_phone_buzz', 'B41 HP di saku bergetar menyala pink', 0.7, -1)
T(B(42, 12), 'zoom_swell_long', 'B42 slow pull-out ke jembatan luas', 1.6, -7, rev=True)
A(B(42, 2), 'td_whoosh_new', 'B42 gelembung pikiran "18+" muncul', 0.6, -7)
A(B(42, 6), 'footsteps_walk', 'B42 langkah pelan', 1.6, -5)
A(W(42, 'coli'), 'dark_hum', 'B42 dengung gelembung, ditahan sampai BGM habis', 1.3, -6)

C.sort(key=lambda c: c['frame'])
for c in C:
    assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
    assert 0 <= c['frame'] < TOTAL, c
json.dump({'cues': C}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = [(k, v) for k, v in MISSING.items() if k not in USE]
lines = ['# SFX yang BELUM ada filenya di public/sfx (video sejak remaja). Sementara diganti bunyi terdekat dari library;',
         '# disintesis HANYA setelah disetujui. Format: nama | deskripsi | dipakai di | pengganti sementara', '']
for k, (desc, fb) in miss:
    used = [c for c in C if c.get('missing') == k]
    lines.append(f"{k} | {desc} | {', '.join(c['note'].split(' ')[0] + ' f' + str(c['frame']) for c in used)} | {fb}.wav")
done = [k for k in MISSING if k in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user, scripts/make_sfx_remaja.py) -> public/sfx/<nama>.wav:'] + [f'# {k} | {MISSING[k][0]}' for k in done]
if not miss: lines.insert(3, '(tidak ada lagi yang missing)')
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue;', len(miss), 'missing')
