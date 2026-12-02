"""Jadwal SFX v2 video "sebelum tidur" (MENGIKUTI NARASI) -> data/sfx_cues.json.
1 SFX naratif per kalimat/beat (nx_*, scripts/make_sfx_narasi.py; boleh panjang & sci-fi/laser atas permintaan user) + SFX transisi kamera
(td_*, scripts/make_sfx_tidur.py). Frame = awal kejadian animasi / kata narasi; bagian penting di dalam file SFX diletakkan supaya jatuh
tepat di frame animasi (mis. cap, palu, domba, panah kartu, timer habis). Jenis: anim 20% VO | trans 15% VO."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
FPS = 30
norm = lambda s: ''.join(ch for ch in s.lower() if ch.isalnum() or ch == '-')
def bf(b, off=0): return round(B[b - 1]['start'] * FPS) + off
def wf(b, w, off=0, nth=0):
    hits = [x for x in W[B[b - 1]['w0']:B[b - 1]['w1']] if norm(x['w']) == norm(w)]
    return round(hits[nth]['s'] * FPS) + off
C = []
def A(frame, f, note, g=0.0, dur=None): C.append({'frame': int(frame), 'cls': 'anim', 'file': f, 'note': note, 'dur': dur, 'g': g})
def T(frame, f, note, g=0.0, dur=None): C.append({'frame': int(frame), 'cls': 'trans', 'file': f, 'note': note, 'dur': dur, 'g': g})

# ---------------- HOOK ----------------
T(1, 'td_snap_hand', 'B1 snap zoom ke tangan')
A(6, 'nx_jangan_tissue', 'B1 "Jangan pernah onani": tisu ditarik, berhenti mendadak + "dung" peringatan')
T(bf(2), 'td_whip_bed', 'B2 whip ke kasur dari atas', -1)
A(wf(2, 'nonton'), 'nx_bokep_buzz', 'B2 "nonton bokep": HP 18+ bergetar di balik selimut')
T(bf(3), 'td_snap_clock', 'B3 snap push ke jam weker', -1)
A(bf(3), 'nx_sebelum_tidur', 'B3 "sebelum tidur": detak weker + jarum loncat 00.00 + lonceng')
# ---------------- ONE SHOT ----------------
A(wf(4, 'ngasih', -7), 'nx_ngantuk_yawn', 'B4 "efek ngantuk": nguap panjang (terkulai)')
A(bf(5, 8), 'nx_fatal_loop', 'B5 "berakibat fatal pada pola": komidi putar makin cepat -> hantaman di "otak"')
# ---------------- FASE 1 ----------------
T(bf(6), 'nx_fase_reveal', 'B6 reveal apartemen + teks fase 1 (kota berdengung)')
A(wf(7, 'prolaktin', 8), 'nx_hormon_pour', 'B7 "hormon prolaktin dan oksitosin": tetes kaca + cairan menyebar berkilau')
A(bf(8, 2), 'nx_mata_berat', 'B8 "mata langsung berat": beban turun -> "dung" di "berat"')
A(bf(9), 'nx_tubuh_rileks', 'B9 "tubuh rileks": hembusan + kasur mengempis')
A(wf(10, 'bukan', 7) - 46, 'nx_sinyal_palsu', 'B10 "bukan sinyal istirahat alami": gelombang tenang patah -> glitch + buzzer + cap PAKSA')
A(wf(11, 'kelelahan', 1), 'nx_kelelahan_mendadak', 'B11 "kelelahan mendadak": filamen putus + power-down')
A(wf(12, 'dopamin'), 'nx_dopamin_banjir', 'B12 "dibanjiri dopamin ... secara instan": counter + riser laser + kilau')
A(wf(13, 'cara'), 'nx_deep_sleep_lock', 'B13 "mode deep sleep": tap layar + bunyi terkunci')
A(wf(14, 'lonjakan'), 'nx_lonjakan_ngocok', 'B14 "lonjakan dopamin tinggi": 3 panah kartu + laser zap + toggle terbuka')
A(wf(15, 'perlahan'), 'nx_reseptor_lemah', 'B15 "reseptor dopamin perlahan melemah": sinyal antena melemah satu-satu')
A(wf(16, 'ketergantungan', 6), 'nx_colokan_ketergantungan', 'B16 "ketergantungan": colokan + listrik mengalir')
A(bf(17), 'nx_susah_tidur', 'B17 "susah tidur nyenyak": selimut + jam + domba nabrak pagar')
A(wf(18, 'dipulihkan', 9), 'nx_neuroplasticity', 'B18 "neuroplasticity ... link di bio": kilau harapan + chime di "link"')
A(bf(19), 'nx_fase_kedua_tease', 'B19 "wajib dengerin ... fase kedua": lampu redup + drone tegang')
# ---------------- FASE 2 ----------------
T(bf(20), 'td_whip_study', 'B20 whip ke ruang kerja (+ teks fase 2)')
A(wf(20, 'pola', 7) - 62, 'nx_amigdala_pola', 'B20 "amigdala ... pola": alarm otak berdenyut -> cap POLA')
A(wf(21, 'pintas', 2), 'nx_jalan_pintas', 'B21 "jalan pintas": kertas sobek + laser zip ke HP')
A(wf(22, 'mengaktifkan'), 'nx_sumbu_hpa', 'B22 "sumbu HPA": 3 stasiun menyala + bel stasiun')
A(wf(23, 'jalur'), 'nx_kereta_adrenalin', 'B23 "jalur ... kelenjar adrenalin": kereta melaju')
A(wf(24, 'dilepas', 8), 'nx_kortisol_alir', 'B24 "kortisol dilepas ke aliran darah": tetes + aliran darah')
A(bf(25, 5), 'nx_waspada', 'B25 "tetap waspada": kursi berderit + lampu meja nyala + stinger')
A(wf(26, 'berdetak'), 'nx_jantung_cepat', 'B26 "jantung berdetak lebih cepat": detak makin cepat')
A(bf(27), 'nx_pikiran_berputar', 'B27 "pikiran terus berputar": kipas + pusaran')
A(wf(28, 'otot'), 'nx_otot_tegang', 'B28 "otot sulit rileks": otot menegang + krek')
A(wf(29, 'memberikan'), 'nx_rasa_lega', 'B29 "rasa lega": napas lega panjang')
A(wf(30, 'bukan'), 'nx_bukan_solusi', 'B30 "bukan menyelesaikan stres": tepuk tagihan + buzzer salah')
A(wf(31, 'mengalihkan'), 'nx_alihkan_fokus', 'B31 "mengalihkan fokus": lampu sorot pindah ke HP')
A(bf(32, 4), 'nx_redam_respons', 'B32 "meredam respons": headphone + dunia teredam')
A(bf(33), 'nx_rasa_tenang', 'B33 "rasa tenang": napas tenang + pad lembut')
A(wf(34, 'sesaat', 4) - 60, 'nx_stres_sesaat', 'B34 "stres sesaat": timer berdetak -> ting habis + headphone lepas')
A(bf(35, 3), 'nx_pemicu_tetap', 'B35 "pemicu ... tetap ada": notifikasi bertumpuk')
A(2556, 'nx_tancap_pola', 'B36 "menancapkan pola": palu 2x (frame pukulan rig 2556, 2584)')
A(wf(37, 'harus'), 'nx_ritual_malam', 'B37 "harus buka bokep dan coli dulu": 3 centang + gembok terkunci')
# ---------------- FASE 3 ----------------
T(bf(38, 12), 'td_rain_reveal', 'B38 reveal balkon + teks fase 3 (tetes sisa hujan)')
A(wf(38, 'ini'), 'nx_mengerikan', 'B38 "ini yang mengerikan": drone horor')
A(wf(39, 'konten'), 'nx_gairah_turun', 'B39 "gairah perlahan menurun": tap 1x/2x/3x + nada turun')
A(wf(40, 'konten'), 'nx_konten_barbar', 'B40 "konten baru lebih barbar, gairah naik": laser power-up')
T(wf(40, 'baru'), 'td_punch_in', 'B40 punch-in kamera', -2)
A(wf(41, 'konten'), 'nx_terus_mencari', 'B41 "terus mencari": ketikan cepat + blip dopamin kecil')
A(wf(42, 'Coolidge', -4), 'nx_coolidge', 'B42 "Coolidge effect": stinger + autoplay tanpa ujung')
A(bf(43), 'nx_terstimulasi', 'B43 "waspada dan terstimulasi": zoom mata + klik tab beruntun')
A(wf(44, 'cahaya'), 'nx_cahaya_layar', 'B44 "cahaya layar menunda kantuk": sinar biru berdengung')
A(bf(45, 2), 'nx_akhirnya_rileks', 'B45 "rileks akhirnya datang": HP jatuh ke pangkuan + hembusan ketiduran + burung subuh')
A(wf(46, 'terpotong'), 'nx_tidur_terpotong', 'B46 "waktu tidur terpotong": gunting + glitch potong')
T(bf(47), 'td_whip_morning', 'B47 whip ke pagi')
A(bf(47, 4), 'nx_pagi_zombie', 'B47 "rentan stres keesokan harinya": alarm + gelas kopi + erangan lelah')
A(wf(48, 'malam'), 'nx_kebutuhan_naik', 'B48 "kebutuhan PMO jauh lebih besar": bar naik bertingkat')
A(wf(49, 'kebutuhan', -6), 'nx_kebutuhan_primer', 'B49 "kebutuhan primer": "tok" ke dasar piramida + dentuman sinematik')

for c in C: assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
json.dump({'cues': sorted(C, key=lambda c: c['frame'])}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), ensure_ascii=False, indent=0)
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('# SFX missing: TIDAK ADA — semua SFX disintesis baru (v2 mengikuti narasi: scripts/make_sfx_narasi.py nx_*; transisi kamera td_*).\n')
print(len(C), 'cue')
