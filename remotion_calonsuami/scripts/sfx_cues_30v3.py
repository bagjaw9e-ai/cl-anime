"""Jadwal SFX video "30 hari v3" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: SFX bebas & sesuai narasi tapi TEMPO CEPAT (snappy, attack cepat, pendek); HOOK paling rapat. anim (animasi/ilustrasi/gerak karakter)
= 20% VO | trans (transisi + kamera + tracker card kiri bawah + cetak label poin penting) = 15% VO. BGM 1% utuh + fade-in 1 dtk (mixer).
Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*). File dari public/sfx; yang belum ada -> MISSING (pakai fallback sampai disintesis).
Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, math
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 3037
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if ''.join(ch for ch in x['w'] if ch.isalnum() or ch == '-').lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)
def sm(x): c = max(0, min(1, x)); return c * c * (3 - 2 * c)
def first(cond, a, b):
    for f in range(a, b):
        if cond(f): return f
    return None

MISSING = {
    'box_in_bin': ('kotak tisu karton masuk tong plastik: "swish" udara pendek + "dug" karton ringan memantul 1x', 'soft_hit'),
    'digital_shatter': ('ikon aplikasi pecah digital: glitch bitcrush 80 ms + serpihan kaca kecil berdenting cepat', 'imp_glass_crack'),
    'knee_scrape': ('lutut & telapak merangkak cepat di lantai keramik: 4 gesekan kain-keramik rapat', 'floor_creak'),
    'wardrobe_rattle': ('lemari kayu bergetar: pintu kayu berderak-derak cepat + engsel bergoyang + dengung getar HP di dalam', 'rusty_clank'),
    'label_print': ('printer label: motor kecil "zzzt" 0,3 dtk + klik pisau potong pita', 'click_sharp'),
    'highlighter_swipe': ('stabilo digores cepat di kertas/layar: gesekan spidol basah 1 sapuan', 'pencil_scratch'),
    'rim_clang': ('ring basket dihantam dunk: "klang" logam bergetar + jaring tersibak', 'metal_ding'),
    'receipt_print': ('printer struk thermal: dengung motor cepat bergerigi + sobek kertas di akhir', 'cashier_beep'),
    'watering_spray': ('air dari gembor/watering can memercik ke daun & tanah (gemericik halus)', 'water_pour'),
    'arcade_button': ('tombol arcade besar ditekan: "klok" plastik tebal + per mantul', 'click_sharp'),
    'sticker_slap': ('stiker vinyl ditepuk ke kertas: "plak" kertas ringan + gesek jari', 'paper_flap'),
    'dog_sit': ('anjing besar duduk patuh: hembusan napas "huff" + pantat menyentuh lantai empuk', 'soft_hit'),
    'sand_steps': ('langkah telanjang kaki di pasir basah: "sruk" basah lembut berirama', 'leaf_steps'),
    'waves_soft': ('ombak pagi tenang pecah di pantai lalu mundur (desis buih)', 'water_rush'),
    'paddle_splash': ('dayung kayak menyentuh air kiri-kanan: cipratan pendek bergantian', 'face_splash'),
}
USE = set(sys.argv[1:])
C = []
def add(cls, frame, f, note, dur=None, g=0.0, rev=False):
    miss = f in MISSING and f not in USE
    C.append({'frame': int(frame), 'cls': cls, 'file': MISSING[f][1] if miss else f, 'note': note, 'dur': dur, 'g': g, 'rev': rev,
              **({'missing': f} if miss else {})})
A = lambda *a, **k: add('anim', *a, **k)
T = lambda *a, **k: add('trans', *a, **k)

# ---------------- HOOK (quick cut 4 panggung) — paling rapat ----------------
T(0, 'tr_snap_zoom', 'B1 snap zoom ke toples otak', 0.35)
A(3, 'glass_clink', 'B1 dahi/jari mengetuk toples kaca', 0.3)
A(W(1, 'otak'), 'glass_clink', 'B1 ketukan kedua (otak)', 0.3, -2)
T(B(2), 'whoosh_fast', 'B2 quick cut + snap', 0.3, -2)
A(B(2, 17), 'whoosh_throw', 'B2 kotak tisu dilempar ala basket', 0.35)
T(B(2, 20), 'tr_whip', 'B2 kamera whip ikut lemparan', 0.3, -3)
A(B(2, 28), 'box_in_bin', 'B2 kotak masuk tong (swish + karton)', 0.5)
T(B(3), 'tr_snap_zoom', 'B3 quick cut snap push', 0.3, -2)
A(B(3, 14), 'screen_tap', 'B3 tap "Hapus"', 0.2)
A(B(3, 16), 'digital_shatter', 'B3 ikon 18+ pecah digital', 0.45)
T(B(4), 'tr_snap_zoom', 'B4 quick cut snap zoom', 0.3, -2)
A(B(4, 2), 'marker_down', 'B4 spidol menulis 0/30', 0.5)
A(W(4, '30'), 'bass_hit', 'B4 impact "30" + shake', 0.5, -2)
# ---------------- HARI 1-3 kamar kos ----------------
T(B(5), 'tr_push', 'B5 zoom tembus whiteboard -> kamar kos', 0.5)
A(B(5, 2), 'td_fan_spin', 'B5 kipas berputar', 1.2, -5)
A(B(5, 12), 'td_blanket_toss', 'B5 selimut ditendang', 0.5)
A(B(6, 1), 'tape_pull', 'B6 kartu CEK TUBUH ditempel', 0.35, -2)
for i, o in enumerate([4, 8, 13]):
    A(B(6, o), 'check_tick', f'B6 centang ✗ #{i + 1}', 0.2, -1)
A(B(6, 29), 'stamp_thud', 'B6 stempel AMAN', 0.4)
A(B(7, 6), 'footsteps_short', 'B7 langkah cepat ikut jejak aus', 1.2)
A(B(8, 1), 'td_fan_spin', 'B8 dengung kipas (bosen)', 0.7, -4)
A(B(9), 'light_switch', 'B9 saklar: semua padam kecuali bohlam', 0.25)
A(B(10, 1), 'knee_scrape', 'B10 merangkak cepat ke HP', 0.5)
A(B(11, 2), 'td_phone_buzz', 'B11 HP 18+ bergetar (kaget)', 0.35)
A(B(11, 6) + round(0.45 * (W(11, 'dan') - B(11, 6))), 'whoosh_throw', 'B11 HP dijejalkan ke lemari', 0.3, -2)
A(W(11, 'dan'), 'door_slam', 'B11 pintu lemari dibanting', 0.5)
A(B(12, 2), 'wardrobe_rattle', 'B12 lemari bergetar (HP di dalam)', 1.4)
A(B(12, 20), 'heavy_breath', 'B12 napas cepat, keringat dingin', 1.0, -3)
# ---------------- HARI 7 lapangan basket ----------------
T(B(13), 'tr_whip', 'B13 whip ke lapangan basket', 0.35)
S7 = B(13)
for i in range(7):
    f = first(lambda f: sm((f - S7 - 2) / 28) * 7 - i > 0, S7, S7 + 40)
    A(f, 'td_spot_clack', f'B13 lampu sorot klak #{i + 1}', 0.22, -2 + (i % 2) * -1)
for i, f in enumerate([B(13, 7), B(13, 21)]):
    A(f, 'ball_bounce', f'B13 bola dipantul #{i + 1}', 0.25, -3)
A(B(14, 2), 'paper_slide', 'B14 tablet slide masuk', 0.3, -3)
A(B(14, 14), 'highlighter_swipe', 'B14 stabilo kalimat Zhejiang', 0.45)
A(B(15, 26), 'whoosh_up', 'B15 lompat dunk', 0.3, -2)
A(B(15, 33), 'rim_clang', 'B15 ring menyala + klang', 0.5)
A(B(15, 52), 'ball_bounce', 'B15 bola jatuh', 0.25, -3)
A(W(16, '145'), 'td_counter_fast', 'B16 angka 100 -> 145 cepat', 1.0)
A(W(16, '145') + 31, 'score_buzzer', 'B16 buzzer pendek', 0.4, -3)
A(B(17, 2), 'footsteps_short', 'B17 sepatu mendarat santai', 0.3)
A(B(17, 5), 'td_counter_fast', 'B17 angka turun ke 100', 0.7, -2, True)
# ---------------- MINGGU 2 laundry koin ----------------
T(B(18), 'tr_dark_fade', 'B18 gelap -> laundry menyala', 0.6)
A(B(18, 8), 'washer_spin', 'B18 mesin cuci berputar', 1.6, -4)
A(B(19, 2), 'td_chair_creak', 'B19 kursi plastik berderit (lesu)', 0.5)
A(B(20, 3), 'bar_fall', 'B20 LED libido turun (bip turun)', 0.7)
A(B(21, 2), 'water_slosh', 'B21 air berputar di jendela mesin', 0.7, -2)
A(B(22, 2), 'receipt_print', 'B22 printer struk cepat', 0.9)
A(B(23, 1), 'tape_pull', 'B23 kartu amigdala ditempel', 0.35, -2)
A(B(23, 10), 'pop_soft', 'B23 label AMIGDALA pop', 0.2, -2)
A(B(24, 4), 'monitor_beep', 'B24 bip program RESET DOPAMIN', 0.3)
A(B(24, 14), 'washer_spin', 'B24 putaran mulai', 1.0, -4)
A(B(25, 2), 'footsteps_pacing', 'B25 mondar-mandir cepat', 1.6, -1)
A(B(25, 30), 'watch_flutter', 'B25 cek jam tangan', 0.3, -3)
A(B(26, 3), 'paper_slide', 'B26 kartu slide masuk', 0.3, -3)
A(B(26, 8), 'party_popper', 'B26 konfeti DOPAMIN meledak', 0.6)
A(B(27, 4), 'water_bubbles', 'B27 bilas: air + gelembung', 1.4, -2)
A(W(27, 'didetoks'), 'sparkle', 'B27 ikon 18+ memudar bersih', 0.6, -3)
# ---------------- CTA spotlight ----------------
T(B(28), 'tr_dark_fade', 'B28 gelap -> panggung CTA', 0.5)
A(B(28, 4), 'imp_spotlight', 'B28 spotlight menyala', 0.6)
A(B(28, 18), 'chime_soft', 'B28 chip LINK DI BIO muncul', 0.6, -2)
S29, E29 = B(29, 6), B(30) - 10
for i in range(12):
    if i % 2: continue
    f = first(lambda f: (f - S29) / (E29 - S29) * 12 > i + 0.5, S29, E29 + 1)
    A(f, 'td_plug_click', f'B29 kabel dicolok ulang #{i // 2 + 1}', 0.2, -2)
# ---------------- MINGGU 3-4 rooftop ----------------
T(B(30), 't30_light', 'B30 sapuan cahaya pagi', 0.6)
A(B(30, 6), 'birds_morning', 'B30 burung pagi', 1.6, -5)
A(B(30, 14), 'watering_spray', 'B30 siram tanaman', 1.0)
A(B(31, 2), 'phone_notification_soft', 'B31 notifikasi masuk', 0.4)
A(B(31, 40), 'td_cup_set', 'B31 HP ditelungkupkan, pot ditaruh', 0.3)
A(W(32, 'otak'), 'whoosh_fast', 'B32 ancang-ancang tekan', 0.2, -4)
A(W(32, 'otak') + round(0.5 * (W(32, 'memilih') - W(32, 'otak'))), 'arcade_button', 'B32 tombol LARI PAGI ditekan', 0.35)
for i in range(4):
    A(B(33, 2 + round(i * 0.153 * (B(34) - B(33)))), 'sticker_slap', f'B33 stiker ditempel #{i + 1}', 0.2, -1)
for i, o in enumerate([4, 12, 20, 28]):
    A(B(34, o), 'td_block_tok', f'B34 balok kayu tok #{i + 1}', 0.2, -2)
A(B(35, 14), 'chest_hinge', 'B35 pintu kandang berayun', 0.7)
A(B(35, 42), 'footsteps_short', 'B35 melangkah keluar', 0.5)
A(B(36, 2), 'whistle', 'B36 siulan perintah', 0.3, -2)
A(B(36, 14), 'dog_sit', 'B36 anjing merah duduk', 0.4)
A(B(37, 6), 'rope_rewind', 'B37 tali katrol ditarik', 1.2, -2)
A(W(37, 'pfc') + 10, 'cape_flutter', 'B37 bendera PFC berkibar di puncak', 0.8, -3)
# ---------------- 66 HARI pantai -> kamar kos pagi ----------------
T(B(38), 'tr_push', 'B38 zoom-through ke pantai', 0.5)
A(B(38, 4), 'waves_soft', 'B38 ombak tenang', 2.0, -4)
A(B(38, 8), 'sand_steps', 'B38 langkah di pasir basah', 2.4)
A(B(39, 30), 'whoosh_fast', 'B39 lari melewati bendera 30', 0.3)
A(B(40, 6), 'paddle_splash', 'B40 dayung kayak', 1.2)
T(B(41), 'tr_dissolve', 'B41 match cut laut -> jendela pagi', 0.6)
A(B(41, 8), 'birds_morning', 'B41 kicau pagi kamar kos', 1.4, -6)
A(B(41, 14), 'blanket_rustle', 'B41 seprai ditarik tenang', 0.7)
A(W(41, 'hal') - 20, 'camera_shutter', 'B41 kartu NORMAL difoto (flash)', 0.3)
A(B(42, 4), 'water_pour', 'B42 gelas terisi pelan', 1.6, -3)
A(B(42, 70), 'td_glass_drip', 'B42 meluap alami', 0.6, -2)
A(B(43, 1), 'tape_pull', 'B43 kartu ditempel', 0.35, -2)
A(W(43, 'paksaan') + 3, 'td_stamp_paksa', 'B43 stempel PAKSAAN', 0.5)
T(W(43, 'paksaan') + 30, 'whoosh_soft', 'B43 pull-out kamar rapi (penutup)', 0.6)

# ---------------- UI: tracker card flip (kiri bawah) + cetak label poin penting (15%) ----------------
for n in [5, 13, 18, 28, 30, 38]:
    T(B(n, 4), 'td_card_click', f'TRACKER card flip fase (beat {n})', 0.25, -3)
KP = [(1, 'terjadi'), (4, '30'), (5, 'paling'), (7, 'hafal'), (12, 'withdrawal'), (14, 'zhejiang'), (16, '145'), (22, 'flatline'), (24, 'dopamin'),
      (27, 'didetoks'), (28, 'link'), (32, 'melatih'), (34, 'lebih'), (35, 'dikendalikan'), (37, 'pfc'), (38, '66'), (41, 'normal')]
for n, w in KP:
    T(W(n, w), 'label_print', f'LABEL poin penting dicetak (beat {n})', 0.4, -2)

C.sort(key=lambda c: c['frame'])
json.dump({'cues': C, 'total_frames': TOTAL}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = sorted({c['missing'] for c in C if 'missing' in c})
lines = ['# SFX yang BELUM ADA di public/sfx (sementara pakai fallback). Disintesis HANYA setelah disetujui user.',
         '# nama.wav | deskripsi bunyi | dipakai di | fallback sementara']
for m in miss:
    where = ', '.join(sorted({c['note'].split(' ')[0] for c in C if c.get('missing') == m}))
    lines.append(f'{m}.wav | {MISSING[m][0]} | {where} | {MISSING[m][1]}.wav')
done = [m for m in MISSING if m in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user):'] + [f'{m}.wav | {MISSING[m][0]}' for m in done]
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue |', len(miss), 'missing:', ', '.join(miss))
