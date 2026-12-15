"""Jadwal SFX video "calon suami pecandu PMO" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: VO 100%, BGM 1% + fade-in 1 dtk (mixer). SFX animasi/ilustrasi/gerakan karakter (+ ambience tempat) = 20% VO,
transisi + camera movement + teks fase (+ pop poin penting) = 15% VO. Limiter -1 dBFS. Frame = frame KEJADIAN animasi (rumus sama dengan src/scenes/*).
File dari public/sfx; yang belum ada -> MISSING (pakai fallback sampai disintesis, HANYA setelah disetujui user).
Argumen: nama MISSING yang SUDAH tersedia -> dipakai langsung."""
import json, os, sys, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
BEATS = json.load(open(os.path.join(ROOT, 'data/beats.json')))
WORDS = json.load(open(os.path.join(ROOT, 'data/words.json')))
TOTAL = 3675
def B(n, off=0): return round(BEATS[n - 1]['start'] * FPS) + off
def W(n, w, nth=0):
    b = BEATS[n - 1]
    hits = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w-]', '', x['w']).lower() == w.lower()]
    return round(hits[nth]['s'] * FPS)
def KP(n, w):  # frame badge poin penting muncul (sama dengan src/subtitles.ts)
    b = BEATS[n - 1]
    kw = [x for x in WORDS[b['w0']:b['w1']] if re.sub(r'[^\w]', '', x['w']).lower() == re.sub(r'[^\w]', '', w).lower()][0]
    return round(max(b['start'] + 0.03, kw['s'] - 0.05) * FPS)

MISSING = {
    'zoom_swell_long': ('swell sinematik panjang 4 dtk naik pelan (pad gelap + udara), untuk ONE SHOT zoom in konstan; dibalik (rev) untuk zoom out', 'rumble_rise'),
    'giggle_couple': ('tawa kecil pasangan bahagia (2 suara ketawa pelan, hangat, 1 dtk) — kartun lembut, bukan laugh track', 'balloon_laugh'),
    'tiptoe_steps': ('langkah jinjit ngendap-ngendap di lantai kayu (4-5 ketukan pelan + derit tipis)', 'footsteps_short'),
    'lalala_cartoon': ('senandung kartun "la-la-la" tutup kuping (melodi 3 nada, suara kecil bernada tinggi, ±1,2 dtk)', 'hmm_cartoon'),
    'drool_wow': ('"woow" kartun ngiler + slurp kecil (nada naik, 0,9 dtk)', 'swell_positive'),
    'headphone_leak': ('musik bocor dari headphone (beat pop tipis tersaring, high-pass, ±2,5 dtk)', 'td_headphone_on'),
    'keyboard_fast': ('ketikan keyboard laptop cepat (klik-klik rapat ±1,2 dtk)', 'td_phone_typing'),
    'tiny_stomps': ('hentakan kaki kecil ngamuk (4 hentakan kartun ringan cepat)', 'confident_stomp'),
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

# ---------------- ONE SHOT ZOOM IN (B1): lamaran sore, zoom konstan ke saku ----------------
A(0, 'muffled_talk', 'B1 suasana lamaran (obrolan keluarga pelan)', 1.4, -8)
T(4, 'zoom_swell_long', 'B1 slow zoom in konstan 1x → ±8x', 4.0, -3)
A(30, 'td_phone_fabric', 'B1 HP getar di saku (pelan)', 0.4, -6)
A(W(1, 'PMO'), 'td_phone_buzz', 'B1 getar HP makin jelas', 0.5, -4)
A(W(1, 'calon') - 6, 'phone_buzz_slide', 'B1 getar HP paling jelas (close-up saku)', 0.7, -2)
# ---------------- ONE SHOT ZOOM OUT (B2): kamar pasangan malam (continuous) ----------------
T(B(2), 'zoom_swell_long', 'B2 slow zoom out konstan ±4,5x → 1x', 4.0, -4, rev=True)
A(B(2, 30), 'crickets', 'B2 jangkrik malam kamar', 1.8, -9)
A(W(2, 'adiksi') - 4, 'pop_out', 'B2 karakter otak muncul meluk HP', 0.4, -4)
A(W(2, 'menempel') - 2, 'sticker_slap', 'B2 tangan amigdala lengket ke HP "plek"', 0.3, -2)
A(W(2, 'menempel') + 6, 'suction', 'B2 ditarik tapi lengket', 0.9, -5)
A(W(2, 'rusaknya'), 'crack_soft', 'B2 retak tipis di otak', 0.6, -4)
# ---------------- FASE 1 kamar panggung ----------------
T(B(3), 'tr_dissolve', 'B3 blur dissolve → reveal panggung', 0.8, -2)
T(B(3, 4), 'td_card_click', 'B3 teks FASE 1 slide masuk', 0.15, -3)
A(B(3, 6), 'giggle_couple', 'B3 pasangan ketawa kecil di tepi kasur', 1.0, -4)
A(B(3, 12), 'td_lamp_on', 'B3 lampu hangat', 0.4, -5)
A(B(3, 14), 'paper_flap', 'B3 label BULAN 1 muncul', 0.4, -6)
A(B(4, 10), 'whoosh_up', 'B4 karakter otak nongol dari balik kepala', 0.6, -4)
O(W(4, 'dopamin') - 10, 'cam_whoosh', 'B4 zoom ke karakter otak', 0.6, -5)
A(W(4, 'dopamin') - 8, 'imp_dopamine', 'B4 HP nyemburin bola DOPAMIN', 2.0, -3)
A(W(4, 'fantasi'), 'munch', 'B4 kunyah lahap kartun', 0.9, -2)
A(W(4, 'tinggi'), 'chew', 'B4 pipi penuh', 0.9, -4)
A(W(4, 'fatal') - 10, 'paper_flap', 'B4 label BULAN 6 muncul', 0.4, -6)
A(B(5, 6), 'cup_tray', 'B5 istri lewat bawa nampan teh', 1.1, -5)
A(W(5, 'memandang'), 'dark_hum', 'B5 dengung rendah tatapan dingin', 1.9, -6)
A(W(5, 'objek') - 6, 'paper_rustle', 'B5 label OBJEK turun', 0.5, -4)
A(W(5, 'pemuas') + 6, 'blip_nope', 'B5 label ditolak silang tangan', 0.6, -4)
A(W(5, 'insan') + 4, 'crack_soft', 'B5 jadi hati retak di dada istri', 0.6, -2)
A(B(6, 4), 'phone_ping', 'B6 suami nunjuk layar HP 18+', 0.5, -6)
A(W(6, 'gaya'), 'light_switch', 'B6 istri nyalain saklar lampu', 0.6, -2)
A(W(6, 'gaya') + 4, 'seesaw_creak', 'B6 lampu gantung bergoyang', 1.4, -8)
A(W(6, 'sesuai'), 'cloth_drop', 'B6 ambil bantal', 0.7, -4)
A(W(6, 'sesuai') + 10, 'footsteps_walk', 'B6 langkah tegas keluar kamar', 2.0, -4)
A(W(6, 'pasangan'), 'door_close_soft', 'B6 pintu ditutup pelan', 1.3, -4)
A(B(7, 2), 'td_mattress_sink', 'B7 kasur berderit', 0.6, -3)
A(B(7, 6), 'td_blanket_toss', 'B7 nendang selimut', 0.5, -2)
A(W(7, 'iyakan'), 'mascot_hmph', 'B7 dengusan kesal', 0.4, -3)
A(W(7, 'bakal'), 'td_mattress_sink', 'B7 guling membelakangi', 0.6, -5)
A(B(8, 6), 'balloon_inflate', 'B8 gelembung khayalan mengembang', 1.5, -3)
A(W(8, 'lampiaskan') - 4, 'tiptoe_steps', 'B8 langkah jinjit ke kamar mandi', 1.6, -3)
A(W(8, 'cari') - 10, 'door_creak', 'B8 pintu kamar mandi dibuka', 0.8, -5)
A(W(8, 'rutinitas') - 6, 'neon_click', 'B8 papan RUTINITAS LAMA berkedip', 0.4, -4)
A(W(8, 'balik') + 6, 'door_lock_click', 'B8 klik pintu ketutup', 0.6, -2)
# ---------------- FASE 2 ruang makan + dapur ----------------
T(B(9), 'tr_whip', 'B9 whip slide → ruang makan', 0.4, -1)
T(B(9, 4), 'td_card_click', 'B9 teks FASE 2 slide masuk', 0.15, -3)
A(B(9, 8), 'room_hum', 'B9 dengung dapur malam', 2.0, -9)
O(W(9, 'empatinya') - 10, 'cam_whoosh', 'B9 zoom ke lampu EMPATI', 0.6, -5)
A(W(9, 'empatinya'), 'bulb_flicker', 'B9 lampu EMPATI kedip-kedip', 0.8, -4)
A(W(9, 'mati'), 'neon_off', 'B9 lampu EMPATI padam', 0.9, -2)
A(W(9, 'sifat') - 6, 'imp_glass_crack', 'B9 cermin dapur: bayangan galak', 0.8, -6)
A(W(9, 'sadari'), 'hmm_cartoon', 'B9 "huh?" kartun, kaget ngeliat cermin', 0.6, -2)
A(B(10, 4), 'td_cup_set', 'B10 istri naro piring pelan', 0.3, -4)
A(B(10, 12), 'desk_slam', 'B10 gebrakan meja', 0.9, 0)
A(B(10, 15), 'spoon_clink', 'B10 sendok loncat berdenting', 1.1, -3)
A(B(10, 18), 'chair_scrape', 'B10 istri kaget mundur dari kursi', 0.8, -5)
A(W(10, 'marah'), 'heavy_breath', 'B10 melotot, napas kasar', 1.2, -6)
A(B(11, 8), 'pop_out', 'B11 karakter otak denial muncul', 0.4, -4)
A(W(11, 'denial') - 6, 'lalala_cartoon', 'B11 tutup kuping "la-la-la"', 1.2, -3)
O(W(11, 'PFC') - 10, 'cam_whoosh', 'B11 zoom ke PFC retak', 0.6, -5)
A(W(11, 'PFC') - 2, 'crack_creep', 'B11 retakan PFC', 1.4, -3)
A(B(12, 4), 'pop_out', 'B12 otak tengah merah muncul', 0.4, -4)
A(W(12, 'memperkuat'), 'dumbbell_set_down', 'B12 barbel 18+ diangkat', 0.9, -3)
A(W(12, 'tengah'), 'grow_soft', 'B12 otot membesar', 1.4, -2)
A(W(12, 'primitif'), 'boing', 'B12 otot "boing" makin gede', 0.8, -4)
A(W(12, 'fokus'), 'workout_breath', 'B12 otak tengah ngos-ngosan angkat barbel', 1.6, -7)
A(B(13, 10), 'puck_slide', 'B13 piring BIASA digeser', 0.9, -4)
A(W(13, 'biasa'), 'mascot_hmph', 'B13 "bleh" bosan, piring ditolak', 0.4, -2)
A(W(13, 'puas'), 'puck_slide', 'B13 piring disingkirkan', 0.9, -6)
A(W(13, 'baru') - 4, 'kettle_lid_pop', 'B13 tudung saji BARU & LEBIH BARBAR', 0.7, -4)
A(W(13, 'barbar') - 2, 'drool_wow', 'B13 "wow" ngiler mata hati', 0.9, -2)
O(B(14), 'cam_air', 'B14 kamera ke istri di dapur', 0.8, -6)
A(B(14, 6), 'td_liquid_drip', 'B14 tetesan keran pojok kamar mandi', 0.3, -3)
A(B(14, 30), 'td_liquid_drip', 'B14 tetesan keran', 0.3, -4)
O(W(14, 'main') - 6, 'cam_whoosh', 'B14 pull-out panggung terbagi', 0.6, -5)
A(W(14, 'dibandingkan'), 'td_liquid_drip', 'B14 tetesan keran (hening)', 0.3, -3)
A(W(14, 'istri'), 'sigh', 'B14 istri sedih', 1.0, -7)
T(B(15), 'light_sweep_air', 'B15 light sweep cahaya kuning hangat', 0.9, -2)
A(B(15, 12), 'tape_pull', 'B15 perban dibuka pelan', 0.7, -3)
A(W(15, 'dipulihkan'), 'crystal_mend', 'B15 retakan nyambung lagi', 2.0, -4)
A(W(15, 'link') - 6, 'chime_soft', 'B15 chip PMO SAVIOR · LINK DI BIO menyala', 2.2, -3)
A(W(15, 'tapi'), 'td_lamp_dim', 'B15 lampu meredup', 0.6, -3)
A(W(15, 'tapi') + 10, 'pop_soft', 'B15 jam dinding muncul', 0.3, -4)
A(W(15, 'tapi') + 16, 'clock_tick', 'B15 detik jam + tanda seru', 2.3, -4)
# ---------------- FASE 3 teras senja ----------------
T(B(16), 'light_sweep_air', 'B16 light sweep → teras senja', 0.9, -2)
T(B(16, 4), 'td_card_click', 'B16 teks FASE 3 slide masuk', 0.15, -3)
A(B(16, 2), 'rain_loop', 'B16 sisa hujan netes di teras', 3.0, -10)
for n in range(2):
    A(B(16, 14 + 22 + n * 44), 'ball_bounce', f'B16 bubble chat mantul dari kepala suami ({n + 1})', 0.6, -3)
A(B(17, 4), 'headphone_leak', 'B17 musik bocor dari headphone', 2.5, -4)
A(W(17, 'istri'), 'glass_clink', 'B17 cangkir teh istri', 0.5, -7)
O(W(18, 'masuk') - 12, 'cam_whoosh', 'B18 zoom ke kepala suami', 0.6, -5)
A(W(18, 'masuk'), 'suck_swoosh', 'B18 ikon rencana masuk telinga kiri', 0.8, -3)
A(W(18, 'keluar'), 'whoosh_throw', 'B18 keluar telinga kanan', 0.5, -3)
A(W(18, 'kanan') + 6, 'piece_fall', 'B18 ikon jatuh ke lantai teras', 0.3, -2)
A(W(18, 'kanan') + 12, 'piece_fall', 'B18 ikon jatuh (2)', 0.3, -4)
A(B(19, 6), 'pop_out', 'B19 karakter otak muncul di laptop mini', 0.4, -4)
A(W(19, 'fokus') - 4, 'keyboard_fast', 'B19 ketikan cepat kolom pencarian', 1.2, -2)
A(W(19, 'bacol'), 'keyboard_fast', 'B19 ketikan cepat (2)', 1.0, -4)
A(W(19, 'onani') - 6, 'whoosh_soft', 'B19 istri ngelambai di depan suami', 0.6, -6)
A(W(20, 'gelisah') - 4, 'td_chair_creak', 'B20 kursi rotan berderit, kaki goyang', 0.4, -3)
A(W(20, 'gelisah'), 'teeth_chatter', 'B20 gemeteran', 0.8, -4)
A(W(20, 'sakau'), 'heavy_breath', 'B20 napas cepat keringat dingin', 2.2, -4)
A(W(20, 'amigdala') - 16, 'pop_out', 'B20 amigdala muncul', 0.4, -4)
A(W(20, 'amigdala'), 'tiny_stomps', 'B20 amigdala hentak-hentak kaki', 1.0, -2)
A(W(20, 'kesenangan'), 'tiny_stomps', 'B20 amigdala nadahin tangan minta HP', 1.0, -4)
# ---------------- PENUTUP ruang keluarga sepi ----------------
T(B(21), 'tr_dissolve', 'B21 blur dissolve → ruang keluarga', 0.8, -2)
T(B(21, 4), 'td_card_click', 'B21 teks fase [!] slide masuk', 0.15, -3)
A(B(21, 6), 'wind_soft', 'B21 angin malam di jendela', 1.3, -6)
A(W(21, 'kalau') - 8, 'paper_flip_fast', 'B21 lembar kalender BESOK bergeser', 0.9, -4)
A(W(21, 'berhenti'), 'paper_page_turn', 'B21 BESOK geser lagi', 0.5, -4)
A(B(22, 2), 'td_notif_pile', 'B22 seribu layar mengerubungi otak', 0.5, -3)
A(B(22, 8), 'digital_signal', 'B22 dengung banyak layar', 1.2, -5)
A(W(22, 'adegan'), 'td_counter_fast', 'B22 counter 1.000 ngitung naik', 0.6, -4)
A(W(22, 'kendalikan'), 'td_counter_fast', 'B22 counter (2)', 0.6, -5)
O(W(22, 'gimana') - 4, 'cam_air', 'B22 pull-out pelan ke rak keluarga', 1.0, -5)
A(W(22, 'keluarga'), 'td_lamp_dim', 'B22 lampu berdiri satu-satunya meredup', 0.6, -2)
A(W(22, 'perjuangkan') + 6, 'sigh', 'B22 penutup sunyi', 1.0, -8)

# ---------------- UI: poin penting POP (15%) ----------------
for n, w in [(1, 'calon'), (2, 'menempel'), (4, 'dopamin'), (5, 'objek'), (6, 'tanpa'), (7, 'uring-uringan'), (9, 'mati'), (10, 'abusive'), (11, 'PFC'),
             (12, 'tengah'), (13, 'barbar'), (14, 'pilih'), (15, 'link'), (17, 'dihiraukan'), (18, 'masuk'), (19, 'cari'), (20, 'gelisah'), (21, 'naif'), (22, 'seribu')]:
    O(KP(n, w), 'pop_soft', f'B{n} POIN PENTING pop', 0.25, -5)

C.sort(key=lambda c: (c['frame'], c['opt']))
KEEP = []
for c in C:
    if c['opt'] and sum(1 for k in KEEP if k['frame'] <= c['frame'] < k['frame'] + (k['dur'] or 1) * FPS) >= 3: continue
    KEEP.append(c)
print('cue opsional dibuang (sudah 3 bunyi bareng):', len(C) - len(KEEP))
C = KEEP
missing_files = [c['file'] for c in C if not os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav'))]
assert not missing_files, f'file tidak ada: {missing_files}'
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
