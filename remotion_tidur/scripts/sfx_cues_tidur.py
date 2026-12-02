"""Jadwal SFX video "sebelum tidur" -> data/sfx_cues.json + preview/sfx_missing.txt.
Frame diambil dari timeline beat/kata, SAMA dengan animasi di src/scenes/* (bf/wf). Jenis:
  anim  = animasi/ilustrasi/gerakan karakter                     -> 20% volume VO
  trans = transisi + camera movement + teks fase                  -> 15% volume VO
Semua SFX PENDEK (dipotong maks 0,6 dtk + fade out 3 frame), low-pass ringan (tidak nyaring), foley natural, DILARANG laser/zap/sci-fi.
File dari public/sfx. Bunyi yang belum ada filenya ditandai MISSING (+ fallback terdekat dari library) -> preview/sfx_missing.txt.
Argumen: nama MISSING yang SUDAH tersedia (disintesis / dikirim user) -> dipakai langsung, bukan fallback."""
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

MISSING = {
    'glass_drip': ('tetesan cairan jatuh dari pipet kaca ("plik" lembut, bening, tanpa gema panjang)', 'water_bubbles'),
    'bulb_tik': ('"tik" kecil filamen bohlam putus + desis listrik super singkat (tanpa zap)', 'crack_soft'),
    'station_chime': ('bel stasiun kereta pendek "ting-tong" 2 nada lembut', 'ting_short'),
    'hammer_nail': ('palu besi memukul paku ke papan kayu ("tok" kayu + logam pendek)', 'knock_tap'),
    'phone_typing': ('ketikan cepat jempol di layar HP (klik keyboard virtual halus, ±8 ketukan)', 'screen_tap'),
}
USE = set(sys.argv[1:])
C = []
# g = offset dB per cue (negatif = lebih pelan)
def A(frame, f, note, dur=0.6, g=0.0): C.append({'frame': int(frame), 'cls': 'anim', 'file': f, 'note': note, 'dur': min(0.6, dur), 'g': g})
def T(frame, f, note, dur=0.6, g=0.0): C.append({'frame': int(frame), 'cls': 'trans', 'file': f, 'note': note, 'dur': min(0.6, dur), 'g': g})

# SEMUA SFX = sintesis baru td_* (scripts/make_sfx_tidur.py), frame = frame KEJADIAN animasi di src/scenes/* (bukan sekadar kata).
# ---------------- HOOK (quick cut) ----------------
T(1, 'td_snap_hand', 'B1 snap zoom ke tangan')
A(6, 'td_tissue_pull', 'B1 tisu ditarik, berhenti mendadak di "onani"')
T(bf(2), 'td_whip_bed', 'B2 whip ke kasur dari atas', g=-1)
A(wf(2, 'bokep', -2), 'td_phone_buzz', 'B2 getar HP singkat di balik selimut (garis getar muncul)')
T(bf(3), 'td_snap_clock', 'B3 snap push ke jam weker', g=-1)
A(bf(3, 2), 'td_clock_tick', 'B3 detak jam weker (23.58)')
A(wf(3, 'tidur'), 'td_clock_jump', 'B3 jarum loncat ke 00.00 (+ shake)')
# ---------------- ONE SHOT ----------------
T(bf(4), 'td_room_enter', 'B4 masuk kamar (one shot mulai)', g=-2)
A(wf(4, 'ngasih'), 'td_sigh_drowsy', 'B4 helaan napas pendek (terkulai, kelopak turun)')
A(bf(5, 3), 'td_carousel_slow', 'B5 komidi putar ikon mulai berputar pelan', g=-1)
A(wf(5, 'pola', 4), 'td_carousel_fast', 'B5 putaran makin cepat', g=-1)
# ---------------- FASE 1 ----------------
T(bf(6), 'td_city_hum', 'B6 lampu kota berdengung halus (reveal apartemen + teks fase 1)')
A(wf(7, 'prolaktin', 8), 'td_glass_drip', 'B7 tetesan kaca PROLAKTIN')
A(wf(7, 'oksitosin', 8), 'td_glass_drip', 'B7 tetesan kaca OKSITOSIN')
A(bf(8, 2), 'td_eyelid_cloth', 'B8 kain lembut (kelopak berat digantungi beban)')
A(bf(9, 4), 'td_mattress_sink', 'B9 kasur mengempis lembut (badan tenggelam)')
A(wf(10, 'bukan', 7), 'td_stamp_paksa', 'B10 cap PAKSA menghantam kartu')
A(wf(11, 'kelelahan', 1), 'td_bulb_tik', 'B11 "tik" filamen bohlam putus')
A(wf(12, 'dopamin'), 'td_counter_fast', 'B12 counter DOPAMIN berdetak cepat (1)')
A(wf(12, 'dopamin', 20), 'td_counter_fast', 'B12 counter berdetak makin cepat (2)')
A(wf(13, 'cara', -4), 'td_screen_tap', 'B13 tap layar toggle')
A(wf(13, 'masuk'), 'td_screen_tap', 'B13 tap lagi (masih terkunci)')
L14 = wf(14, 'lonjakan'); D14 = (bf(15) - 6 - L14) / 3.4
for i in range(3): A(L14 + round(i * D14), 'td_card_click', f'B14 panah CARA TIDUR nyala {i + 1}/3')
A(L14 + round(3.1 * D14), 'td_card_click', 'B14 toggle DEEP SLEEP kebuka', g=-2)
A(wf(15, 'perlahan'), 'td_signal_fade', 'B15 sinyal reseptor melemah')
A(wf(16, 'ketergantungan', 8), 'td_plug_click', 'B16 colokan charger masuk ke saraf')
A(bf(17, 4), 'td_blanket_toss', 'B17 selimut tersibak (guling-guling)')
A(1070, 'td_sheep_bump', 'B17 domba nabrak pagar')
A(wf(17, 'kalau'), 'td_blanket_toss', 'B17 balik badan (mulai hitung domba)', g=-3)
A(wf(18, 'link'), 'td_soft_ting', 'B18 tombol LINK DI BIO menyala')
T(bf(19), 'td_lamp_dim', 'B19 lampu amber meredup')
# ---------------- FASE 2 ----------------
T(bf(20), 'td_whip_study', 'B20 whip ke ruang kerja (+ teks fase 2)')
T(wf(20, 'pola', 7), 'td_stamp_paksa', 'B20 cap POLA di clipboard (15%)')
A(wf(21, 'pintas', 2), 'td_paper_tear', 'B21 dinding kertas labirin disobek')
A(wf(22, 'mengaktifkan', 2), 'td_station_chime', 'B22 stasiun H menyala (bel stasiun)')
A(wf(23, 'jalur', 2), 'td_train_wheels', 'B23 kereta jalan H -> A (1)')
A(wf(23, 'otak'), 'td_train_wheels', 'B23 kereta jalan (2)', g=-2)
A(wf(24, 'dilepas', 8), 'td_liquid_drip', 'B24 tetes KORTISOL ke aliran darah')
A(bf(25), 'td_chair_creak', 'B25 kursi berderit (duduk tegak)')
A(wf(25, 'membuat'), 'td_lamp_on', 'B25 lampu meja menyala')
A(wf(26, 'berdetak'), 'td_heartbeat2', 'B26 detak jantung 2x (BPM naik)')
A(bf(27), 'td_fan_spin', 'B27 kipas langit-langit berputar')
A(wf(28, 'sulit'), 'td_joint_crack', 'B28 "krek" sendi bahu pelan')
A(wf(29, 'lega,'), 'td_relief_exhale', 'B29 helaan napas lega di sofa')
A(wf(30, 'bukan'), 'td_paper_pat', 'B30 tumpukan tagihan ditepuk (tetap utuh)')
A(wf(31, 'mengalihkan'), 'td_spot_clack', 'B31 lampu sorot pindah ke HP')
A(bf(32, 4), 'td_headphone_on', 'B32 headphone dipasang')
A(wf(32, 'meredam'), 'td_muffle', 'B32 suara ruangan teredam')
A(bf(33, 4), 'td_calm_breath', 'B33 napas tenang pelan', g=-2)
A(wf(34, 'sesaat', 4), 'td_timer_ting', 'B34 timer habis 00.00')
A(bf(35, 3), 'td_notif_pile', 'B35 notifikasi bertumpuk (1)')
A(bf(35, 36), 'td_notif_pile', 'B35 notifikasi bertumpuk (2)', g=-1)
for k, fr in enumerate((2556, 2584)): A(fr, 'td_hammer_nail', f'B36 palu memukul paku {k + 1}')
L37 = wf(37, 'harus'); D37 = (bf(38) - 10 - L37) / 3.2
for i in range(3): A(L37 + round(i * D37), 'td_pen_tick', f'B37 centang pulpen {i + 1}/3')
# ---------------- FASE 3 ----------------
T(bf(38, 12), 'td_rain_reveal', 'B38 tetesan sisa hujan (reveal balkon + teks fase 3)')
L39 = wf(39, 'konten'); D39 = (wf(39, 'menurun') + 4 - L39) / 3
for i in range(3): A(L39 + round(i * D39), 'td_screen_tap', f'B39 tap layar {i + 1}x (thumbnail sama)')
A(wf(40, 'konten'), 'td_whoosh_new', 'B40 thumbnail BARU masuk')
T(wf(40, 'baru'), 'td_punch_in', 'B40 punch-in kecil')
A(wf(41, 'konten'), 'td_phone_typing', 'B41 ketikan cepat (1)')
A(wf(41, 'otak'), 'td_phone_typing', 'B41 ketikan cepat (2)', g=-2)
A(wf(42, 'dikenal'), 'td_notif_soft', 'B42 notifikasi autoplay')
T(bf(43), 'td_push_eye', 'B43 extreme zoom ke mata merah')
A(wf(43, 'waspada'), 'td_tab_click', 'B43 tab baru 1')
A(wf(43, 'terstimulasi,'), 'td_tab_click', 'B43 tab baru 2')
A(wf(44, 'cahaya'), 'td_screen_glow', 'B44 dengung layar halus (sinar biru)')
A(bf(45, 2), 'td_phone_fabric', 'B45 HP jatuh ke pangkuan (ketiduran)')
A(wf(46, 'terpotong'), 'td_scissors_cut', 'B46 gunting memotong timeline (1)')
A(wf(46, 'terpotong', 12), 'td_scissors_cut', 'B46 potongan kedua', g=-2)
T(bf(47), 'td_whip_morning', 'B47 whip ke pagi')
A(bf(47, 4), 'td_alarm_short', 'B47 alarm pendek', g=-2)
A(wf(47, 'tubuh'), 'td_cup_set', 'B47 gelas kopi diletakkan')
A(wf(48, 'malam', 1), 'td_bar_rise', 'B48 bar KEMARIN naik', g=-2)
A(wf(48, 'kebutuhan'), 'td_bar_rise', 'B48 bar MALAM INI naik tinggi')
A(wf(49, 'kebutuhan', -2), 'td_block_tok', 'B49 HP menyelip ke dasar piramida "tok"')

out, miss = [], {}
for c in sorted(C, key=lambda c: c['frame']):
    f = c['file']
    if f in MISSING and f not in USE:
        miss.setdefault(f, []).append(c['note'].split(' ')[0])
        c = {**c, 'file': MISSING[f][1], 'missing': f}
    assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
    out.append(c)
json.dump({'cues': out}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), ensure_ascii=False, indent=0)
lines = ['# SFX yang BELUM ADA filenya di public/sfx (sementara pakai fallback dari library). Pilihan: gua sintesis / lo kirim file / tetap fallback.',
         '# nama | deskripsi bunyi | dipakai di beat | fallback sementara']
for k, v in MISSING.items():
    if k in miss: lines.append(f'{k}.wav | {v[0]} | {", ".join(miss[k])} | {v[1]}.wav')
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(out), 'cue;', len(miss), 'bunyi missing ->', ', '.join(miss))
