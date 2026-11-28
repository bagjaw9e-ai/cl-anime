"""Jadwal SFX video "suami pengecut" -> data/sfx_cues.json + preview/sfx_missing.txt.
Frame diambil dari timeline beat/kata, SAMA dengan animasi di src/scenes/* (bf/wordF/WF). Jenis:
  anim  = animasi/ilustrasi/gerakan karakter              -> 20% volume VO
  trans = transisi + camera movement (+ kartu judul)      -> 15% volume VO
File dari public/sfx (library foley natural). Bunyi yang belum ada filenya ditandai MISSING (+ fallback terdekat dari library).
DILARANG laser/zap/sci-fi."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
FPS = 30
norm = lambda s: ''.join(ch for ch in s.lower() if ch.isalnum() or ch == '-')
def bf(b, off=0): return round(B[b - 1]['start'] * FPS) + off
def wf(b, w, off=0, nth=0):
    hits = [x for x in W[B[b - 1]['w0']:B[b - 1]['w1']] if norm(x['w']) == norm(w)]
    return round(hits[nth]['s'] * FPS) + off

# bunyi yang BELUM ADA filenya di public/sfx: nama -> (deskripsi, fallback dari library)
MISSING = {
    'bath_fan_hum': ('kipas exhaust kamar mandi berdengung (motor kecil + desir udara, loop pelan)', 'room_hum'),
    'soft_sob': ('isakan tangis pelan perempuan, teredam bantal (tanpa kata)', 'sigh'),
    'rooster_far': ('ayam berkokok dari kejauhan (subuh, ada gema)', 'birds_morning'),
    'toilet_flush': ('kloset duduk di-flush: tuas klik + air menggelontor + pusaran + isi ulang tangki', 'water_rush'),
    'bin_lid_close': ('tutup tong sampah plastik dibanting tertutup (dug plastik)', 'book_close'),
}
USE = set(sys.argv[1:]) if len(sys.argv) > 1 else set()   # nama MISSING yang SUDAH tersedia (disintesis / dikirim user)
C = []
def A(frame, f, note, dur=None): C.append({'frame': int(frame), 'cls': 'anim', 'file': f, 'note': note, 'dur': dur})
def T(frame, f, note, dur=None): C.append({'frame': int(frame), 'cls': 'trans', 'file': f, 'note': note, 'dur': dur})

# ---------------- HOOK (quick cut) ----------------
A(0, 'phone_notification_soft', 'B1 notifikasi HP 18+')
T(1, 'tr_snap_zoom', 'B1 snap zoom ke HP')
A(20, 'screen_tap', 'B1 tap layar HP')
T(bf(2), 'cam_whoosh', 'B2 hard cut + pull-out cepat kompleks')
A(bf(2, 3), 'city_switches', 'B2 jendela-jendela nyala berurutan', 1.3)
A(bf(2, 6), 'splitflap', 'B2 counter berdetak 1 -> 1.000+', 1.1)
T(bf(3, -4), 'tr_whip', 'B3 whip pan ke lorong')
A(bf(3, 2), 'door_creak', 'B3 pintu berderit pelan (suami ngintip)')
T(bf(4), 'tr_snap_zoom', 'B4 snap push ke cermin')
A(bf(4, 2), 'tape_pull', 'B4 name tag dikelupas (stiker)')
A(bf(4, 28), 'piece_fall', 'B4 name tag jatuh ke wastafel')
# ---------------- ONE SHOT ----------------
T(bf(5, -4), 'tr_dissolve', 'B5 masuk one shot (dissolve)')
T(bf(5, 2), 'cam_swell', 'B5 slow zoom konstan (kamera)', 3.4)
A(bf(5, 1), 'footsteps_short', 'B5 langkah pelan masuk kamar mandi')
A(bf(5, 4), 'bath_fan_hum', 'B5 kipas angin kamar mandi berdengung', 3.0)
A(wf(5, 'ngunci'), 'key_lock', 'B5 kunci diputar "klek"')
# ---------------- BAGIAN 1 ----------------
T(bf(6), 'cam_whoosh', 'B6 pull-out dari pintu')
T(bf(6, 16), 'cam_air', 'B6 zoom ke kasur (tone geser)')
A(wf(6, 'ngeles', -3), 'bed_sit', 'B6 kasur berderit (suami balik badan)')
A(wf(6, 'ngeles'), 'yawn', 'B6 nguap dibuat-buat')
T(bf(7), 'whoosh_up', 'B7 tilt naik ke thought bubble')
A(bf(7, 4), 'bubble_pop', 'B7 thought bubble muncul')
A(wf(7, 'budak'), 'chain_rattle', 'B7 rantai berderak mengikat kepala', 1.4)
T(bf(8), 'cam_air', 'B8 zoom ke istri (tone biru subuh)')
A(bf(8, 6), 'soft_sob', 'B8 isakan pelan (peluk bantal)', 2.2)
A(bf(8, 12), 'clock_fast', 'B8 jam dinding dipercepat 23.00 -> 05.00', 2.6)
A(bf(9, -24), 'rooster_far', 'B8 ayam berkokok jauh (subuh)', 1.6)
T(bf(9), 'tr_whip', 'B9 whip ke kiri (kamar mandi)')
T(bf(9, 14), 'cam_air', 'B9 zoom ke kloset')
A(wf(9, 'dibuang'), 'toilet_flush', 'B9 kloset di-flush + air berputar', 2.0)
T(bf(10), 'tr_push', 'B10 push ke layar HP')
A(wf(10, 'kepuasan'), 'lock_click', 'B10 HP dikunci "klik" -> hening')
# ---------------- BAGIAN 2 ----------------
T(bf(11, -8), 'tr_dark_fade', 'B11 fade lewat gelap -> klinik')
A(bf(11, 6), 'chair_scrape', 'B11 kursi pasien bergeser')
A(bf(11, 30), 'pen_scribble', 'B11 dokter menulis di papan', 1.2)
T(wf(11, 'porn-induced', -14), 'cam_air', 'B11 zoom ke papan diagnosis')
A(wf(11, 'porn-induced', -2), 'marker_circle', 'B11 spidol melingkari kotak diagnosis', 1.2)
T(bf(12), 'whoosh_soft', 'B12 tilt turun ngikutin jalur saraf')
A(wf(12, 'merusak', -4), 'bulb_flicker', 'B12 listrik kecil putus-putus (sinyal saraf)', 1.3)
T(bf(13), 'cam_air', 'B13 zoom ke counter')
for i, o in enumerate([2, 12, 22, 32]): A(bf(13, o), 'gauge_click', f'B13 counter berdetak ({[2, 5, 14, 30][i]})')
T(bf(14), 'cam_air', 'B14 zoom ke otak')
A(wf(14, 'visual'), 'ting_short', 'B14 "ting" visual cortex nyala')
A(wf(14, 'striatum'), 'ting_short', 'B14 "ting" striatum nyala')
T(bf(15), 'whoosh_soft', 'B15 tilt panel atas -> bawah')
A(bf(15, 10), 'gauge_rise', 'B15 meter reaksi LAYAR melonjak')
A(bf(16, -20), 'knob_click', 'B15 meter DUNIA NYATA diam')
T(bf(16), 'cam_air', 'B16 zoom ke istri di ambang pintu')
A(bf(16, 4), 'door_open', 'B16 pintu kamar kebuka pelan')
T(bf(17), 'whoosh_soft', 'B17 kamera ke suami + bar dopamin')
A(wf(17, 'memicu'), 'bar_rise', 'B17 bar DOPAMIN naik dikit')
A(wf(17, 'dopamin', 8), 'balloon_deflate', 'B17 bar turun "deflate"')
T(bf(18), 'whoosh_soft', 'B18 pan horizontal grafik')
A(bf(18, 6), 'paper_flip_fast', 'B18 kartu-kartu dibagi satu-satu', 1.4)
A(bf(18, 10), 'pencil_scratch', 'B18 spidol ngegaris naik-turun', 1.6)
T(bf(19), 'whoosh_soft', 'B19 tilt ke panel RANJANG')
A(wf(19, 'loyo'), 'sigh', 'B19 helaan napas berat')
A(wf(19, 'loyo', 8), 'bed_sit', 'B19 kasur berderit pelan')
T(bf(20), 'tr_push', 'B20 tilt ke panel LAYAR + push')
A(wf(20, 'beringas'), 'heavy_breath', 'B20 napas cepat', 1.4)
A(wf(20, 'beringas', 6), 'tap_tap', 'B20 tap layar berulang', 1.4)
# ---------------- BAGIAN 3 ----------------
T(bf(21, -6), 'tr_whip', 'B21 whip -> ruang makan')
T(bf(21, 4), 'cam_air', 'B21 zoom ke otak (tone geser)')
A(wf(21, 'menyusut', -16), 'deflate', 'B21 PFC kempis pelan')
T(bf(22), 'cam_whoosh', 'B22 pull-out ke meja makan')
A(bf(22, 8), 'spoon_clink', 'B22 sendok-garpu dentingan (makan malam)')
A(wf(22, 'musnah', -2), 'piece_fall', 'B22 label KEPALA KELUARGA jatuh')
T(bf(23), 'cam_air', 'B23 zoom ke bar oksitosin')
A(bf(23, 4), 'blanket_rustle', 'B23 kain bergesek (istri memeluk)')
A(bf(23, 10), 'bar_fall', 'B23 bar OKSITOSIN turun ke 0')
T(bf(24), 'whoosh_soft', 'B24 pan dingin -> hangat')
A(bf(24, 2), 'wind_soft', 'B24 angin dingin pelan', 1.5)
A(bf(25, 1), 'muffled_shout', 'B25 teriakan teredam (tanpa kata)')
A(bf(25, 3), 'spoon_clink', 'B25 sendok jatuh ke piring')
T(bf(26), 'cam_air', 'B26 zoom ke sofa')
A(bf(26, 2), 'clock_tick', 'B26 jam dinding berdetak', 1.0)
A(bf(26, 4), 'muffled_talk', 'B26 TV samar', 1.0)
# ---------------- CTA ----------------
T(bf(27, -9), 'tr_dark_fade', 'B27 fade lewat gelap -> rumah subuh')
A(bf(27, 6), 'door_open', 'B27 pintu depan dibuka')
A(bf(27, 10), 'footsteps_walk', 'B27 langkah keluar rumah', 1.4)
T(bf(27, 26), 'cam_air', 'B27 zoom ke suami + tong sampah')
A(bf(27, 58), 'chest_hinge', 'B27 tutup tong dibuka')
A(bf(27, 64), 'whoosh_throw', 'B27 HP dilempar')
A(bf(27, 82), 'drip_bin', 'B27 HP jatuh ke tong sampah')
A(bf(27, 88), 'bin_lid_close', 'B27 tutup tong ditutup')
T(bf(28), 'cam_whoosh', 'B28 pull-back rumah')
for i, o in enumerate([6, 22, 38, 54]): A(bf(28, o), 'light_switch', f'B28 saklar lampu jendela {i + 1} nyala')
T(wf(28, 'pmo', -18), 'whoosh_up', 'B28 tilt naik ke kartu PMO SAVIOR')
A(wf(28, 'lewat', 14), 'link_click', 'B28 klik link')
T(bf(29), 'cam_air', 'B29 zoom ke jendela (suami & istri)')
A(bf(29, 8), 'birds_morning', 'B29 burung pagi', 3.0)
T(bf(29, 40), 'cam_swell', 'B29 pull-out pelan ke wide', 2.0)
for i, o in enumerate([42, 60, 78]): A(bf(29, o), 'crystal_ting', f'B29 ting lembut saraf nyambung {i + 1}')

lib = {f[:-4] for f in os.listdir(os.path.join(ROOT, 'public/sfx')) if f.endswith('.wav')}
miss = []
for c in C:
    if c['file'] in MISSING and c['file'] not in USE and c['file'] not in lib:
        miss.append(c); c['missing'] = c['file']; c['file'] = MISSING[c['file']][1]
    assert c['file'] in lib, c['file']
C.sort(key=lambda c: c['frame'])
json.dump({'cues': C}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), ensure_ascii=False, indent=0)
lines = ['# SFX yang BELUM ADA filenya di public/sfx (video suami pengecut). Format: nama | deskripsi bunyi | dipakai di | fallback sementara']
for k, (d, fb) in MISSING.items():
    used = [f"{c['note'].split(' ')[0]} f{c['frame']}" for c in C if c.get('missing') == k]
    if used or k not in USE and k not in lib:
        lines.append(f"{k}.wav | {d} | {', '.join(used) or '-'} | {fb}.wav")
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue;', len(miss), 'cue pakai fallback (MISSING)'); print('\n'.join(lines))
