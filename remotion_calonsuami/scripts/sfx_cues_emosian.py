"""Jadwal SFX video "suami emosian" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief: SFX BEBAS & sesuai narasi (boleh synth/laser/whoosh/glitch/foley, panjang bebas). Jenis: anim (animasi/ilustrasi/gerak karakter)
= 20% VO | trans (transisi + camera move + teks fase) = 15% VO. BGM 1% utuh (mixer). Frame = frame KEJADIAN animasi di src/scenes/*.
File dari public/sfx; yang belum ada -> MISSING (dipakai fallback sampai disintesis). rev=True = diputar terbalik (reverse).
Argumen: nama MISSING yang SUDAH tersedia (disintesis / dikirim user) -> dipakai langsung."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
MISSING = {
    'car_door_slam': ('pintu mobil dibanting: hentakan logam tebal + getar kaca + gema carport basah', 'door_slam'),
    'sandpaper_rub': ('amplas digosok bolak-balik 3x di permukaan (gesekan kasar kering)', 'pencil_scratch'),
    'score_buzzer': ('buzzer papan skor pertandingan (bunyi "beeeep" kasar pendek) + klik angka', 'scoreboard_flip'),
    'gas_stove_whoomp': ('kompor gas: klik pemantik 2x lalu api menyembur "whoomp" + desis gas', 'match_strike'),
    'calculator_keys': ('jari menekan tombol kalkulator plastik 5-6x cepat + bip kecil', 'cashier_beep'),
    'plastic_chair_clatter': ('kursi plastik dibanting ke lantai keramik: hantaman plastik berongga + memantul 2x', 'thud'),
    'vending_drop': ('barang jatuh ke laci mesin vending: "dug" berongga logam + dentang kecil', 'thud'),
    'ac_beep': ('bip remote AC berulang (4x, nada tinggi pendek) tiap suhu turun', 'remote_click'),
    'mask_on': ('topeng plastik dipasang ke muka: "klak" plastik + gesekan tali karet', 'rubber_squeak'),
    'joystick_shove': ('tuas joystick direbut/digeser paksa: klak-klak plastik keras + per (spring)', 'switches_snap'),
    'laptop_slam': ('layar laptop dibanting tutup: hentakan plastik-logam datar + getar meja', 'book_slam'),
}
USE = set(sys.argv[1:])
C = []
def add(cls, frame, f, note, dur=None, g=0.0, rev=False):
    miss = f in MISSING and f not in USE
    C.append({'frame': int(frame), 'cls': cls, 'file': MISSING[f][1] if miss else f, 'note': note, 'dur': dur, 'g': g, 'rev': rev,
              **({'missing': f} if miss else {})})
A = lambda *a, **k: add('anim', *a, **k)
T = lambda *a, **k: add('trans', *a, **k)

# ---------------- HOOK (quick cut 3 tempat) ----------------
T(1, 'tr_snap_zoom', 'B1 snap zoom ke suami (ruang tamu)', 0.5)
A(9, 'whoosh_throw', 'B1 remote dilempar', 0.4, -2)
A(20, 'soft_hit', 'B1 remote mantul di sofa', 0.5)
A(21, 'bass_hit', 'B1 impact + garis suara', 0.7, -3)
T(44, 'tr_whip', 'B2 whip ke carport malam', 0.4)
A(53, 'car_door_slam', 'B2 pintu mobil dibanting', 1.0)
T(65, 'tr_snap_zoom', 'B3 snap zoom ke sudut kamar gelap', 0.5, -1)
A(76, 'td_phone_buzz', 'B3 HP bergetar di tangan', 0.8)
A(100, 'alert_glitch', 'B3 snap push + glitch (pornografi)', 0.7)
# ---------------- ONE SHOT ----------------
A(134, 'dark_hum', 'B4 dengung tegang (zoom pelan)', 3.4, -2)
for i, f in enumerate(range(140, 236, 15)):
    A(f, 'clock_tick', f'B4 detak hitung mundur #{i + 1}', 0.4, -2 + i * 0.4)
A(188, 'low_rumble', 'B4 "bom waktu" gemuruh rendah', 1.6, -3)
# ---------------- ALASAN 1 ----------------
T(239, 'tr_dissolve', 'B5 match cut album -> pull-out', 0.8)
T(245, 'whoosh_soft', 'TEKS FASE "ALASAN 1" slide dari kiri', 0.5, -2)
A(262, 'tape_pull', 'B5 kartu ALASAN #1 ditempel (selotip)', 0.6)
A(362, 'td_signal_fade', 'B6 sinyal peta putus-putus', 1.4)
A(405, 'digital_signal', 'B6 KEHILANGAN SINYAL', 0.8, -2)
A(445, 'td_counter_fast', 'B7 counter MALAM KE- berdetak cepat', 1.8)
A(515, 'sandpaper_rub', 'B8 PFC digosok amplas', 1.6)
A(570, 'monitor_beep', 'B9 beep monitor EEG', 0.8)
A(592, 'hum_down', 'B9 gelombang frontal makin datar', 1.2, -2)
A(645, 'scoreboard_flip', 'B10 angka NAFSU nambah', 0.6)
A(700, 'score_buzzer', 'B10 buzzer papan skor (akal kalah)', 0.9)
A(758, 'click_sharp', 'B11 tombol alarm amigdala ditekan', 0.3)
A(762, 'td_alarm_short', 'B11 alarm', 0.9, -2)
A(820, 'crank_scribble', 'B12 jarum seismograf liar', 2.2)
A(853, 'siren_soft', 'B12 sirene + gemuruh (reaktif)', 1.8, -2)
A(945, 'fader_slide', 'B13 slider WATAK digeser', 0.7)
A(976, 'soft_hit', 'B13 mentok TEMPERAMENTAL (impact)', 0.5)
T(986, 'tr_whip', 'B14 whip ke kompor', 0.4)
A(994, 'gas_stove_whoomp', 'B14 kompor menyala besar', 1.2)
A(1028, 'paper_unfold', 'B15 gulungan daftar alasan terurai', 1.4)
A(1112, 'blanket_rustle', 'B16 tangan istri di bahu (kain lembut)', 0.8, -3)
A(1142, 'book_open', 'B17 buku catatan keuangan dibuka', 0.7)
A(1170, 'calculator_keys', 'B17 tagihan dijejer + kalkulator', 0.9)
A(1203, 'chair_scrape', 'B18 kursi bergeser keras (berdiri)', 0.8)
A(1223, 'muffled_shout', 'B18 bentakan teredam (garis suara)', 0.9)
A(1290, 'plastic_chair_clatter', 'B19 kursi plastik dibanting ke lantai (jauh dari istri)', 1.0)
A(1336, 'plate_break', 'B19 vas jatuh & pecah', 1.2)
A(1352, 'bulb_flicker', 'B20 lampu gantung berkedip', 1.5)
T(1425, 'cam_air', 'B20 kamera pan ke lorong gelap', 1.0, -2)
T(1462, 'dark_hum', 'B20 drone gelap (dolly ke lorong)', 2.6)
# ---------------- ALASAN 2 ----------------
T(1529, 'tr_dark_fade', 'B21 fade lewat gelap -> kamar tidur', 1.2)
T(1550, 'whoosh_soft', 'TEKS FASE "ALASAN 2" slide dari kiri', 0.5, -2)
for i, f in enumerate([1580, 1598, 1616, 1634]):
    A(f, 'cup_tray' if i % 2 else 'glass_clink', f'B21 gelas {"SMLX"[i]} diletakkan', 0.5, -1)
for i, f in enumerate([1672, 1684, 1696, 1708]):
    A(f, 'screen_tap', f'B22 tombol + ditekan #{i + 1}', 0.25)
A(1676, 'imp_dopamine', 'B22 angka DOPAMIN melonjak (synth naik)', 1.6, -2)
A(1768, 'key_lock', 'B23 kunci DOPAMIN dimasukkan', 0.5)
A(1790, 'gear_jam', 'B23 kunci macet (D2 tumpul)', 0.8)
A(1846, 'pages_flip', 'B24 halaman album liburan dibalik', 1.0)
A(1922, 'click_sharp', 'B25 tombol vending dipencet', 0.3)
A(1958, 'vending_drop', 'B25 HP 18+ jatuh ke laci', 0.8)
A(2052, 'td_mattress_sink', 'B26 kasur bergeser pelan (tangan dilepas)', 1.2)
A(2150, 'ac_beep', 'B27 bip remote AC (24 -> 16)', 1.2)
A(2172, 'wind_soft', 'B27 hembusan angin dingin', 1.6, -1)
A(2218, 'td_blanket_toss', 'B28 selimut ditarik menutup kepala', 0.9)
A(2290, 'soft_sob', 'B29 isakan pelan', 2.0)
A(2302, 'phone_notification_soft', 'B29 pesan "Ibu masuk RS" muncul', 0.6, -2)
A(2382, 'screen_scroll', 'B30 scroll HP', 0.8)
A(2400, 'notif_soft', 'B30 notifikasi', 0.5, -3)
A(2422, 'door_lock_click', 'B31 kunci pintu kamar mandi', 0.5)
A(2430, 'bath_fan_hum', 'B31 kipas exhaust berputar', 1.0, -2)
A(2462, 'knock_tap', 'B32 istri mengetuk pintu', 0.8)
A(2486, 'muffled_shout', 'B32 bentakan teredam dari celah pintu', 0.9)
A(2508, 'tape_pull', 'B32 kertas JANGAN GANGGU ditempel', 0.6)
# ---------------- BUKAN PANTI REHAB ----------------
T(2516, 'tr_dark_fade', 'B33 fade lewat gelap -> lorong rehab', 1.2)
A(2532, 'neon_on', 'B33 lampu neon lorong nyala', 1.0)
T(2538, 'whoosh_soft', 'TEKS FASE "BUKAN PANTI REHAB" slide dari kiri', 0.5, -2)
A(2554, 'marker_down', 'B33 stiker PANTI REHAB dicoret silang', 0.6)
A(2610, 'paper_tear', 'B34 formulir PEMULIHAN dirobek', 1.0)
A(2700, 'link_click', 'B35 klik MULAI PEMULIHAN', 0.4)
A(2702, 'chime_soft', 'B35 chime hangat + chip LINK DI BIO', 1.4)
A(2730, 'td_bar_rise', 'B36 bar PEMULIHAN terisi', 1.8)
A(2790, 'sparkle', 'B36 saraf tersambung (sparkle)', 1.0)
for i, f in enumerate([2830, 2840, 2850, 2860, 2870]):
    A(f, 'neon_off', f'B37 lampu lorong padam #{i + 1}', 0.5, -2 - i * 0.6)
T(2846, 'low_rumble', 'B37 drone (dolly ke pintu 3)', 2.4)
# ---------------- ALASAN 3 ----------------
T(2914, 'tr_door_light', 'B38 tembus pintu 3 -> ruang keluarga', 1.0)
T(2930, 'whoosh_soft', 'TEKS FASE "ALASAN 3" slide dari kiri', 0.5, -2)
A(2960, 'mask_on', 'B38 topeng senyum dipasang', 0.6)
A(3046, 'alert_glitch', 'B38 glitch: HP disembunyikan di punggung', 0.7, -1)
A(3110, 'joystick_shove', 'B39 joystick direbut paksa', 0.8)
A(3150, 'power_down', 'B39 PFC meredup (power-down)', 1.3)
A(3240, 'desk_slam', 'B40 meja panco dihentak', 0.6)
A(3255, 'bass_hit', 'B40 impact (nafsu menang)', 0.8, -2)
A(3300, 'dark_hum', 'B41 dengung rendah', 3.0, -2)
A(3390, 'heavy_breath', 'B41 napas tertahan', 1.2, -3)
T(3431, 'tr_whip', 'B42 whip ke laptop', 0.4)
A(3444, 'laptop_slam', 'B42 laptop dibanting tutup', 0.6)
A(3476, 'paper_rustle', 'B43 kertas buket berdesir', 0.9)
for i, f in enumerate([3514, 3523, 3532]):
    A(f, 'chess_tap', f'B44 jari mengetuk pelipis #{i + 1}', 0.25)
A(3523, 'imp_warp', 'B44 distorsi pelan (gaslighting)', 1.0, -3)
A(3566, 'screen_tap', 'B45 ikon Kalkulator ditekan', 0.25)
A(3586, 'drawer_lock', 'B45 brankas tersembunyi terkunci', 0.6)
for i, f in enumerate([3646, 3664, 3682]):
    A(f, 'td_phone_buzz', f'B46 getar error SALAH #{i + 1}', 0.35)
    A(f + 2, 'blip_nope', f'B46 bip SALAH #{i + 1}', 0.3, -3)
A(3698, 'dark_hum', 'B47 dengung tegang (ruang terang)', 2.0, -3)
A(3716, 'footsteps_short', 'B47 istri melangkah mundur', 0.9)
T(3770, 'tr_snap_zoom', 'B48 snap zoom ke suami', 0.5, -2)
A(3771, 'imp_end_hit', 'B48 hit dramatis (ketahuan)', 1.0)
A(3778, 'heavy_breath', 'B48 napas tertahan', 0.8, -3)
A(3803, 'whoosh_up', 'B49 panah memutar balik (whoosh terbalik)', 0.9, 0, True)
A(3842, 'imp_spotlight', 'B50 lampu sorot interogasi nyala', 1.0)
A(3850, 'hum_down', 'B50 drone menurun sampai akhir', 2.6, -2)

C.sort(key=lambda c: c['frame'])
json.dump({'cues': C}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), indent=1)
miss = sorted({c['missing'] for c in C if 'missing' in c})
lines = ['# SFX yang BELUM ADA di public/sfx (sementara pakai fallback). Disintesis HANYA setelah disetujui user.',
         '# nama.wav | deskripsi bunyi | dipakai di | fallback sementara']
for m in miss:
    where = ', '.join(c['note'].split(' ')[0] for c in C if c.get('missing') == m)
    lines.append(f'{m}.wav | {MISSING[m][0]} | {where} | {MISSING[m][1]}.wav')
done = [m for m in MISSING if m in USE]
if done:
    lines += ['', '# SUDAH DISINTESIS (disetujui user, scripts/make_sfx_emosian.py -> public/sfx):']
    lines += [f'{m}.wav | {MISSING[m][0]}' for m in done]
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(C), 'cue |', len(miss), 'missing:', ', '.join(miss))
