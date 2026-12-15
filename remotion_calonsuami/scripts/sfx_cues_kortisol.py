"""Jadwal SFX video "kortisol & magnesium" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: VO 100%, BGM 1% + fade-in 1 dtk (mixer). SFX animasi (aksi karakter, ilustrasi, kartu, ambience tempat) = 20% VO,
transisi + gerak kamera + teks fase/poin penting = 15% VO. Limiter -1 dBFS. Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*).
File dari public/sfx; yang belum ada -> MISSING (pakai fallback sampai disintesis, HANYA setelah disetujui user).
Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 1976
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)
def KP(n, w):  # frame badge poin penting muncul (sama dengan src/subtitles.ts)
    b = BEATS[n - 1]
    kw = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w]', '', x['w']).lower() == w.lower()][0]
    return round(max(b['start'] + 0.03, kw['s'] - 0.05) * FPS)

MISSING = {
    'toothbrush_scrub': ('sikat gigi digosok cepat (bulu sikat + busa, ritmis 0,8 dtk)', 'sandpaper_rub'),
    'balloon_inflate': ('balon karet merah mengembang: karet meregang berdecit pelan + udara masuk', 'rubber_squeak'),
    'lever_pull': ('tuas arcade besar ditarik turun: ratchet logam "krek-krek" + hentakan "klonk" di bawah', 'rusty_gear'),
    'jar_roll': ('toples kaca berisi almond menggelinding di meja marmer: gelinding kaca + almond bergemeretak di dalam', 'dice_roll'),
    'peanut_pour': ('kacang kulit dituang dari kantong ke mangkuk keramik: butiran berjatuhan rapat', 'sand_flow'),
    'car_horn_jam': ('2-3 klakson mobil bersahutan di kemacetan, teredam kaca taksi + hujan', 'score_buzzer'),
    'fence_rattle': ('pagar kawat (chain-link) bergetar & bergesek saat badan menyelinap lewat celah', 'chain_rattle'),
    'run_steps_track': ('langkah lari ritmis di lintasan jogging basah (sepatu kets, napas teratur)', 'footsteps_walk'),
}
USE = set(sys.argv[1:])
C = []
def add(cls, frame, f, note, dur=None, g=0.0, rev=False, opt=False):
    miss = f in MISSING and f not in USE
    C.append({'frame': int(frame), 'cls': cls, 'file': MISSING[f][1] if miss else f, 'note': note, 'dur': dur, 'g': g, 'rev': rev, 'opt': opt,
              **({'missing': f} if miss else {})})
A = lambda *a, **k: add('anim', *a, **k)
T = lambda *a, **k: add('trans', *a, **k)
O = lambda *a, **k: add('trans', *a, opt=True, **k)  # kamera/pop opsional: dibuang bila sudah 3 SFX bunyi bareng

# ---------------- HOOK: quick cut wastafel → meja → kasur (awal ONE SHOT) ----------------
A(0, 'toothbrush_scrub', 'B1 sikat gigi cepat', 0.8, -4)
A(1, 'clock_fast', 'B1 montase siang-malam (hari berganti)', 0.85, -3)
T(B(2), 'tr_snap_zoom', 'B2 quick cut + snap push meja', 0.3, -2)
A(B(2, 3), 'cable_plug', 'B2 colok earphone diam-diam', 0.4, -2)
T(W(2, 'air') - 2, 'tr_whip', 'B2 whip ke tong kecil bawah meja', 0.4, -2)
A(W(2, 'air') + 2, 'paper_crumple', 'B2 tisu remas di tong', 0.6, -4)
T(W(2, 'onani') - 3, 'whoosh_fast', 'B2 whip balik ke wajah', 0.35, -3)
T(B(3, 1), 'tr_snap_zoom', 'B3 quick cut kasur malam (awal one shot)', 0.3, -2)
A(B(3, 3), 'nx_cahaya_layar', 'B3 layar laptop 18+ meredup', 1.6, -3)
# ---------------- ONE SHOT (B4): zoom lambat kontinu, ruangan ungu → merah ----------------
T(B(4), 'rumble_rise', 'B4 zoom lambat kontinu 1,18x → 2,5x', 1.6, -3)
A(B(4, 2), 'nx_otot_tegang', 'B4 pegang leher, tegang', 1.4, -2)
A(W(4, 'kortisol') - 6, 'balloon_inflate', 'B4 balon KORTISOL mengembang', 1.2)
# ---------------- FASE 1 arcade ----------------
T(B(5), 'tr_push', 'B5 zoom-through balon → arcade', 0.5)
T(B(5, 3), 'td_card_click', 'B5 teks FASE 1 slide masuk', 0.25, -3)
A(B(5, 6), 'neon_hum', 'B5 dengung neon arcade', 0.5, -8)
A(207, 'heavy_sack_thud', 'B5 jab kena bantalan mesin tinju', 0.6)
A(KP(5, 'tinggi'), 'td_counter_fast', 'B5 layar STRES naik 120 → 999', 0.7, -2)
O(W(5, 'tinggi') - 4, 'cam_whoosh', 'B5 push ke layar STRES', 0.5, -4)
A(229, 'striker_bell', 'B5 STRES mentok 999', 0.6, -4)
T(B(6), 'whoosh_trans', 'B6 pan kanan ke mesin capit', 0.4, -2)
A(B(6, 5), 'servo', 'B6 capit bergeser', 0.5, -3)
A(B(6, 14), 'string_drop', 'B6 capit turun', 0.5, -3)
O(W(6, 'dopamin') - 6, 'cam_whoosh', 'B6 push ke bola DOPAMIN', 0.5, -4)
A(W(6, 'dopamin'), 'imp_dopamine', 'B6 bola DOPAMIN berkilau', 1.0, -4)
A(B(6, 32), 'lock_click', 'B6 capit menjepit bola', 0.3, -2)
A(B(6, 37), 'gear_spin', 'B6 capit naik bawa bola', 0.7, -4)
A(B(7, 2), 'balloon_deflate', 'B7 bola hadiah kempes', 1.0, -2)
A(W(7, 'puas'), 'stamp_thud', 'B7 stempel PALSU', 0.6)
T(B(8) - 1, 'tr_whip', 'B8 whip kiri ke kabinet 18+', 0.4, -2)
A(B(8, 4), 'slot_coins', 'B8 koin terus dimasukkan', 1.6, -4)
T(W(8, 'PMO') - 6, 'whoosh_soft', 'B8 push ke kabinet', 0.5, -4)
T(B(9), 'cam_swell', 'B9 zoom-in ke lubang koin RESEPTOR', 0.7, -3)
A(B(9, 2), 'slot_coins', 'B9 koin masuk lubang', 0.9, -5)
A(W(9, 'rusak') - 2, 'gear_jam', 'B9 lubang RESEPTOR penyok', 0.8)
A(W(9, 'rusak') + 4, 'alert_glitch', 'B9 plat RUSAK berkedip', 0.6, -4)
T(B(10), 'whoosh_soft', 'B10 tarik mundur ke tuas KORTISOL', 0.5, -3)
O(W(10, 'kadar') - 4, 'cam_whoosh', 'B10 push ke pelat tuas', 0.5, -4)
A(W(10, 'diturunkan') - 6, 'lever_pull', 'B10 tuas ditarik turun', 0.9)
A(W(10, 'diturunkan') + 6, 'power_down', 'B10 lampu arcade padam', 1.2, -3)
# ---------------- FASE 2 dapur ----------------
T(B(11), 'light_sweep_air', 'B11 sapuan cahaya → dapur siang', 0.9)
T(B(11, 6), 'td_card_click', 'B11 teks FASE 2 slide masuk', 0.25, -3)
A(B(11, 3), 'pop_soft', 'B11 balon KORTISOL muncul', 0.3, -3)
O(W(11, 'kortisol') - 4, 'cam_whoosh', 'B11 push ke balon', 0.5, -4)
A(W(11, 'tubuh'), 'paper_slide', 'B11 kartu tabel periodik naik', 0.45, -2)
A(W(11, 'magnesium') - 2, 'shimmer_rise', 'B11 kilau sapuan kartu Mg', 1.0, -4)
A(B(12), 'tape_pull', 'B12 kartu tubuh ditempel selotip', 0.6, -2)
O(W(12, 'tidak') - 6, 'cam_whoosh', 'B12 push ke pabrik Mg', 0.5, -4)
A(W(12, 'tidak'), 'garage_roller', 'B12 pintu gulung pabrik Mg menutup', 0.7, -2)
A(W(12, 'magnesium') - 1, 'stamp_paper', 'B12 cap NGGAK PRODUKSI', 0.7)
A(B(13, 4), 'chest_hinge', 'B13 lemari dapur dibuka', 0.9, -3)
A(W(13, 'makanan') - 2, 'warm_swell', 'B13 isi lemari menyala', 1.0, -5)
T(W(13, 'makanan') - 4, 'whoosh_soft', 'B13 push ke lemari', 0.5, -4)
T(B(14), 'whoosh_fast', 'B14 snap pan ke toples', 0.3, -3)
A(B(14, 1), 'jar_roll', 'B14 toples almond menggelinding', 0.8)
A(W(14, 'almond') - 2, 'camera_shutter', 'B14 polaroid ALMOND difoto', 0.4, -2)
T(B(15), 'whoosh_fast', 'B15 snap pan ke kacang', 0.3, -4)
A(B(15, 1), 'peanut_pour', 'B15 kacang dituang', 0.7)
A(B(15, 2), 'camera_shutter', 'B15 polaroid KACANG difoto', 0.4, -3)
A(B(16, 2), 'camera_shutter', 'B16 polaroid COKELAT difoto', 0.4, -3)
A(B(16, 6), 'crack_soft', 'B16 cokelat dipatahkan', 0.5)
A(B(17, 2), 'water_flow', 'B17 bayam dicuci di keran', 0.8, -3)
A(B(17, 3), 'camera_shutter', 'B17 polaroid BAYAM difoto', 0.4, -3)
T(B(18), 'whoosh_soft', 'B18 geser ke makan almond', 0.5, -3)
A(B(18, 8), 'munch', 'B18 makan almond santai', 0.9, -3)
O(W(18, 'magnesium') - 6, 'cam_whoosh', 'B18 push', 0.5, -4)
A(W(18, 'menurunkan'), 'deflate', 'B18 balon KORTISOL mengempis', 1.2, -2)
A(W(18, 'menurunkan') + 8, 'nx_rasa_lega', 'B18 lega', 1.4, -6)
# ---------------- FASE 3 taksi ----------------
T(B(19), 'tr_dark_fade', 'B19 gelap → taksi malam hujan', 1.0)
T(B(19, 12), 'td_card_click', 'B19 teks FASE 3 slide masuk', 0.25, -3)
A(B(19, 22), 'rain_loop', 'B19 hujan di kaca taksi', 2.5, -9)
A(B(19, 10), 'tape_pull', 'B19 kartu otak ditempel', 0.6, -2)
A(W(19, 'bokep') + 5, 'sticker_slap', 'B19 stiker 18+ nempel di amigdala', 0.3)
O(W(19, 'menempel') - 6, 'cam_whoosh', 'B19 push ke stiker', 0.5, -4)
A(W(19, 'menempel') + 4, 'tape_pull', 'B19 stiker dikelupas', 0.5, -4)
A(W(19, 'menempel') + 27, 'sticker_slap', 'B19 stiker nempel lagi (gagal)', 0.3, -3)
O(W(19, 'amigdala') - 6, 'cam_swell', 'B19 push ke amigdala', 0.6, -4)
A(W(19, 'amigdala'), 'nx_amigdala_pola', 'B19 amigdala', 1.4, -5)
T(B(20), 'whoosh_soft', 'B20 tarik balik', 0.5, -4)
A(W(20, 'otak') + 4, 'swell_positive', 'B20 amigdala menyala senang', 1.4, -4)
T(B(21), 'whoosh_trans', 'B21 kartu keluar → jok belakang taksi', 0.4, -2)
A(B(21, 6), 'rain_loop', 'B21 hujan + macet', 2.6, -9)
A(W(21, 'stres') - 6, 'td_notif_pile', 'B21 notifikasi numpuk', 0.5, -2)
A(W(21, 'stres') - 2, 'car_horn_jam', 'B21 klakson macet', 0.9, -2)
A(W(21, 'kortisol') - 4, 'balloon_inflate', 'B21 balon KORTISOL mengembang lagi', 1.0, -2)
A(B(22, 2), 'phone_buzz_slide', 'B22 buka navigasi HP', 0.5, -4)
A(W(22, 'cara') - 4, 'swipe_fast', 'B22 kartu peta masuk', 0.5, -3)
A(W(22, 'cara') + 2, 'scan_sweep', 'B22 rute tercepat tergambar', 0.7, -4)
O(W(22, 'buka') - 6, 'cam_whoosh', 'B22 push ke tujuan (disensor)', 0.5, -4)
A(W(22, 'buka'), 'nx_bokep_buzz', 'B22 tujuan 18+ disensor', 0.8, -4)
T(W(22, 'onani') - 4, 'whoosh_soft', 'B22 tarik balik', 0.5, -4)
T(B(23), 'whoosh_soft', 'B23 kartu keluar + push ke kepala', 0.5, -3)
A(B(23, 4), 'gauge_rise', 'B23 tekanan kepala presto naik', 1.0, -2)
A(B(23, 20), 'rumble_rise', 'B23 kepala bergetar', 0.8, -6)
A(B(24, 1), 'steam_hiss', 'B24 PSST uap keluar', 1.0)
T(B(24, 2), 'whoosh_soft', 'B24 tarik mundur (lega)', 0.6, -4)
A(W(24, 'plong'), 'td_relief_exhale', 'B24 napas lega', 0.6, -2)
A(W(24, 'plong') - 6, 'imp_deflate', 'B24 balon kempes', 0.9, -5)
# ---------------- FASE 4 taman ----------------
T(B(25), 'whoosh_up', 'B25 slide naik → taman malam', 0.6)
T(B(25, 8), 'td_card_click', 'B25 teks FASE 4 slide masuk', 0.25, -3)
A(B(25, 12), 'crickets', 'B25 jangkrik taman malam', 1.6, -9)
O(W(25, 'otak') - 4, 'cam_whoosh', 'B25 push ke HP 18+ di tanah', 0.5, -4)
A(W(25, 'otak') - 2, 'phone_buzz_slide', 'B25 HP 18+ bergetar di tanah', 0.6, -3)
T(W(25, 'jalan') - 8, 'whoosh_soft', 'B25 tarik + tilt', 0.5, -4)
A(W(25, 'jalan') - 6, 'fence_rattle', 'B25 menyelinap lewat celah pagar', 1.0)
O(W(25, 'menghilangkan') - 6, 'cam_whoosh', 'B25 push ke karakter', 0.5, -4)
T(B(26), 'whoosh_soft', 'B26 ke bangku taman', 0.5, -3)
A(B(26, 4), 'tap_tap', 'B26 kaki goyang gelisah', 1.6, -4)
O(W(26, 'gelisah') - 6, 'cam_swell', 'B26 push ke wajah', 0.6, -4)
A(W(26, 'gelisah'), 'heartbeat', 'B26 deg-degan gelisah', 1.0, -5)
A(W(26, 'belum') - 2, 'clock_tick', 'B26 jam tangan 23.59', 1.0, -3)
T(B(27), 'tr_air_rise', 'B27 subuh: tarik lebar', 1.0, -3)
A(B(27, 1), 'footsteps_short', 'B27 berhenti jogging', 0.5, -3)
A(B(27, 17), 'dawn_birds', 'B27 burung subuh', 2.0, -8)
A(B(27, 5), 'td_lamp_on', 'B27 lampu taman menyala', 0.4, -3)
A(W(27, 'konsep') - 2, 'neon_on', 'B27 papan NEUROPLASTICITY menyala', 0.9, -2)
A(W(27, 'neuroplasticity'), 'nx_neuroplasticity', 'B27 neuroplasticity', 1.8, -5)
O(W(27, 'share') - 6, 'cam_whoosh', 'B27 tilt naik ke LINK DI BIO', 0.5, -4)
A(W(27, 'bio'), 'link_click', 'B27 pil LINK DI BIO', 0.2, -2)
A(B(28), 'warm_swell2', 'B28 matahari terbit', 1.0, -5)
A(B(28, 2), 'run_steps_track', 'B28 lari menembus matahari terbit', 2.4, -3)
A(W(28, 'lepas') - 2, 'whoosh_up', 'B28 balon KORTISOL dilepas terbang', 0.6, -3)
A(W(28, 'lepas') + 6, 'nx_akhirnya_rileks', 'B28 lepas', 1.6, -6)
T(W(28, 'pulihkan'), 'whoosh_soft', 'B28 tarik mundur lebar (penutup)', 0.6, -4)
A(W(28, 'otak') + 4, 'imp_end_hit', 'B28 penutup', 0.7, -6)

# ---------------- UI: poin penting POP (15%) — COUNT (B5) pakai bunyi counter di atas ----------------
for n, w in [(1, 'setiap'), (3, 'nonton'), (4, 'kortisol'), (7, 'puas'), (9, 'rusak'), (10, 'diturunkan'), (11, 'magnesium'), (18, 'menurunkan'),
             (19, 'menempel'), (24, 'agar'), (25, 'jalan'), (26, 'gelisah'), (27, 'bio'), (28, 'lepas')]:
    O(KP(n, w), 'pop_soft', f'B{n} POIN PENTING pop', 0.25, -5)

C.sort(key=lambda c: (c['frame'], c['opt']))
KEEP = []
for c in C:
    if c['opt'] and sum(1 for k in KEEP if k['frame'] <= c['frame'] < k['frame'] + (k['dur'] or 1) * FPS) >= 3: continue
    KEEP.append(c)
print('cue opsional dibuang (sudah 3 bunyi bareng):', len(C) - len(KEEP))
C = KEEP
json.dump({'cues': C, 'total_frames': TOTAL}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = sorted({c['missing'] for c in C if 'missing' in c})
lines = ['# SFX yang BELUM ADA di public/sfx (sementara pakai fallback di audio_check). Disintesis HANYA setelah disetujui user.',
         '# nama.wav | deskripsi bunyi | dipakai di | fallback sementara']
for m in miss:
    where = ', '.join(sorted({c['note'].split(' ')[0] for c in C if c.get('missing') == m}))
    lines.append(f'{m}.wav | {MISSING[m][0]} | {where} | {MISSING[m][1]}.wav')
done = [m for m in MISSING if m in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user):'] + [f'{m}.wav | {MISSING[m][0]}' for m in done]
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue |', len(miss), 'missing:', ', '.join(miss))
