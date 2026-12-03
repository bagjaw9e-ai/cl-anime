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
# g = offset dB per cue (negatif = lebih pelan; ambience/latar dibuat jauh lebih pelan supaya tidak heboh)
def A(frame, f, note, dur=None, g=0.0): C.append({'frame': int(frame), 'cls': 'anim', 'file': f, 'note': note, 'dur': dur, 'g': g})
def T(frame, f, note, dur=None, g=0.0): C.append({'frame': int(frame), 'cls': 'trans', 'file': f, 'note': note, 'dur': dur, 'g': g})

# REVISI (user: "sfx kurang sesuai, pakai yang sesuai narasi tapi tidak terlalu heboh"):
# - SFX transisi HANYA saat ganti tempat (hard cut hook, dissolve one shot, fade gelap, whip) — tidak ada whoosh di tiap zoom/tilt.
# - bunyi kartun/UI dibuang (balon kempis, bubble pop, split-flap, ting berulang, gauge klik); diganti foley natural yang literal
#   dengan kata yang diucapkan (HP, pintu, kunci, kasur, nguap, isak, kloset, spidol, sendok, saklar, burung pagi).
# - ambience (kipas, jam, angin, TV, burung) -5..-8 dB di bawah level dasar.
# ---------------- HOOK (quick cut) ----------------
A(0, 'phone_notification_soft', 'B1 "Bokep" notifikasi HP 18+', None, -2)
A(20, 'screen_tap', 'B1 jempol tap layar HP', None, -3)
T(bf(2), 'whoosh_soft', 'B2 cut ke kompleks (pull-out)', None, -3)
A(bf(2, 4), 'far_switches', 'B2 "ribuan suami" jendela-jendela nyala berurutan', 1.3, -3)
A(bf(2, 8), 'clock_tick', 'B2 counter berdetak 1 -> 1.000+', 0.9, -6)
T(bf(3, -4), 'tr_whip', 'B3 whip pan ke lorong', None, -3)
A(bf(3, 2), 'door_creak', 'B3 "pengecut" pintu berderit pelan (suami ngintip)', 1.2, -2)
T(bf(4), 'whoosh_trans', 'B4 cut + snap push ke cermin', None, -4)
A(bf(4, 4), 'tape_pull', 'B4 name tag KEPALA KELUARGA dikelupas', 0.5, -5)
A(bf(4, 28), 'piece_fall', 'B4 "harga diri" name tag jatuh ke wastafel')
# ---------------- ONE SHOT ----------------
T(bf(5, -4), 'tr_dissolve', 'B5 masuk one shot (dissolve)', None, -3)
A(bf(5, 1), 'footsteps_short', 'B5 langkah pelan masuk kamar mandi', None, -3)
A(bf(5, 4), 'bath_fan_hum', 'B5 kipas angin kamar mandi berdengung (latar)', 3.0, -8)
A(wf(5, 'ngunci'), 'key_lock', 'B5 "ngunci pintu" kunci diputar klek')
# ---------------- BAGIAN 1 ----------------
T(bf(6), 'whoosh_soft', 'B6 pull-out dari pintu ke kamar tidur', None, -4)
A(wf(6, 'ngeles', -3), 'bed_sit', 'B6 kasur berderit (suami balik badan)', None, -2)
A(wf(6, 'ngeles'), 'yawn', 'B6 "ngeles capek" nguap dibuat-buat', None, -1)
A(wf(7, 'budak'), 'chain_rattle', 'B7 "budak" rantai mengikat kepala (pelan)', 1.0, -5)
A(bf(8, 6), 'soft_sob', 'B8 "nangis" isakan pelan peluk bantal', 2.2, -3)
A(bf(8, 12), 'clock_fast', 'B8 jam dinding dipercepat 23.00 -> 05.00 (latar)', 2.4, -6)
A(bf(9, -24), 'rooster_far', 'B8 "sampai pagi" ayam berkokok jauh', 1.6, -6)
T(bf(9), 'tr_whip', 'B9 whip ke kiri (kamar mandi)', None, -3)
A(wf(9, 'dibuang'), 'toilet_flush', 'B9 "dibuang di kloset" flush + air berputar', 2.0, -1)
A(wf(10, 'kepuasan'), 'lock_click', 'B10 "kepuasan ilusi" HP dikunci klik -> hening', None, -1)
# ---------------- BAGIAN 2 ----------------
T(bf(11, -8), 'tr_dark_fade', 'B11 fade lewat gelap -> klinik', None, -2)
A(bf(11, 6), 'chair_scrape', 'B11 kursi pasien bergeser', None, -4)
A(bf(11, 30), 'marker_down', 'B11 dokter menulis di papan', None, -4)
A(wf(11, 'porn-induced', -2), 'marker_circle', 'B11 spidol melingkari kotak diagnosis', None, -2)
A(wf(12, 'merusak', -4), 'hum_down', 'B12 "merusak saraf" sinyal saraf meredup', None, -3)
A(bf(13, 2), 'clock_tick', 'B13 counter jam nonton berdetak', 1.2, -5)
A(wf(14, 'visual'), 'ting_short', 'B14 visual cortex nyala (ting lembut)', None, -5)
A(wf(14, 'striatum'), 'ting_short', 'B14 striatum nyala (ting lembut)', None, -6)
A(bf(15, 10), 'level_rise', 'B15 meter reaksi LAYAR melonjak', None, -3)
A(bf(16, 4), 'door_open', 'B16 pintu kamar kebuka pelan (istri berdandan)', None, -4)
A(wf(17, 'memicu'), 'bar_rise', 'B17 bar DOPAMIN naik dikit', None, -4)
A(wf(17, 'dopamin', 8), 'hum_down', 'B17 bar DOPAMIN turun lagi', None, -4)
A(bf(18, 6), 'paper_slide', 'B18 kartu BARU dibagi', None, -4)
A(bf(18, 12), 'marker_down', 'B18 spidol ngegaris grafik naik-turun', 1.2, -5)
A(wf(19, 'loyo'), 'sigh', 'B19 "loyo" helaan napas berat', None, -2)
A(wf(20, 'beringas'), 'heavy_breath', 'B20 "beringas" napas cepat', 1.2, -4)
A(wf(20, 'beringas', 6), 'tap_tap', 'B20 tap layar berulang', 0.8, -6)
# ---------------- BAGIAN 3 ----------------
T(bf(21, -6), 'tr_whip', 'B21 whip -> ruang makan', None, -3)
A(wf(21, 'menyusut', -16), 'hum_down', 'B21 "menyusut" PFC meredup', None, -4)
A(bf(22, 8), 'spoon_clink', 'B22 sendok-garpu makan malam (latar)', None, -5)
A(wf(22, 'musnah', -2), 'piece_fall', 'B22 "musnah" label KEPALA KELUARGA jatuh', None, -2)
A(bf(23, 4), 'blanket_rustle', 'B23 kain bergesek (istri memeluk)', None, -4)
A(bf(23, 10), 'wilt', 'B23 "mati rasa" bar OKSITOSIN turun', None, -4)
A(bf(24, 2), 'wind_soft', 'B24 "dingin" angin dingin pelan', 1.3, -5)
A(bf(25, 1), 'muffled_shout', 'B25 "ngamuk" teriakan teredam (tanpa kata)', None, -3)
A(bf(25, 3), 'spoon_clink', 'B25 sendok jatuh ke piring', None, -2)
A(bf(26, 2), 'clock_tick', 'B26 jam dinding (latar sepi)', 1.0, -5)
A(bf(26, 4), 'muffled_talk', 'B26 TV samar', 1.0, -7)
# ---------------- CTA ----------------
T(bf(27, -9), 'tr_dark_fade', 'B27 fade lewat gelap -> rumah subuh', None, -2)
A(bf(27, 6), 'door_open', 'B27 pintu depan dibuka', None, -4)
A(bf(27, 10), 'footsteps_walk', 'B27 langkah keluar rumah', 1.4, -4)
A(bf(27, 64), 'whoosh_throw', 'B27 HP dilempar', None, -5)
A(bf(27, 82), 'soft_hit', 'B27 "kebiasaan sampah" HP jatuh ke tong sampah', None, -2)
A(bf(27, 88), 'bin_lid_close', 'B27 tutup tong ditutup', None, -2)
A(bf(28, 6), 'light_switch', 'B28 saklar lampu jendela nyala', None, -5)
A(bf(28, 38), 'light_switch', 'B28 saklar lampu jendela nyala lagi', None, -6)
A(wf(28, 'lewat', 14), 'link_click', 'B28 "link di bio" klik link', None, -2)
A(bf(29, 8), 'birds_morning', 'B29 burung pagi (latar)', 3.0, -6)
A(bf(29, 40), 'warm_swell', 'B29 "nyambung ulang saraf" saraf nyambung emas (lembut)', None, -5)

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
