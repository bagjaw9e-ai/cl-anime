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

# ---------------- HOOK (quick cut) ----------------
T(2, 'tr_snap_zoom', 'B1 snap zoom ke tangan', 0.38, -2)
A(10, 'tissue_pull', 'B1 tisu ditarik (pendek), tangan berhenti di udara', 0.45)
T(bf(2), 'tr_whip', 'B2 whip ke kasur dari atas', 0.4, -2)
A(wf(2, 'bokep', -2), 'phone_buzz_slide', 'B2 getar HP singkat di balik selimut', 0.5, -2)
T(bf(3), 'tr_snap_zoom', 'B3 snap push ke jam weker', 0.38, -3)
A(bf(3, 3), 'clock_tick', 'B3 detak jam weker 1', 0.25)
A(wf(3, 'tidur', 2), 'clock_tick', 'B3 detak jam weker 2 (jarum loncat 00.00)', 0.25)
# ---------------- ONE SHOT ----------------
T(bf(4), 'whoosh_soft', 'B4 masuk one shot (cut ke kamar)', 0.5, -5)
A(wf(4, 'ngasih'), 'sigh', 'B4 helaan napas pendek (terkulai)', 0.6, -1)
A(bf(5, 4), 'dial_clicks', 'B5 klik putaran pelan komidi putar ikon', 0.6, -2)
A(wf(5, 'pola'), 'dial_clicks', 'B5 klik putaran makin cepat', 0.6, -2)
# ---------------- FASE 1 ----------------
T(bf(6), 'neon_hum', 'B6 lampu kota berdengung halus (reveal apartemen + teks fase 1)', 0.6, -4)
A(wf(7, 'prolaktin', 6), 'glass_drip', 'B7 tetesan kaca 1 (PROLAKTIN)', 0.4)
A(wf(7, 'oksitosin', 6), 'glass_drip', 'B7 tetesan kaca 2 (OKSITOSIN)', 0.4)
A(bf(8, 2), 'blanket_rustle', 'B8 kain lembut (kelopak berat)', 0.5, -2)
A(bf(9, 6), 'body_flop_bed', 'B9 kasur mengempis lembut (tenggelam)', 0.6, -2)
A(wf(10, 'bukan'), 'stamp_thud', 'B10 stempel PAKSA', 0.45)
A(wf(11, 'kelelahan'), 'bulb_tik', 'B11 "tik" bohlam putus', 0.35)
A(wf(12, 'dopamin'), 'clock_fast', 'B12 counter DOPAMIN berdetak cepat', 0.6, -3)
A(wf(13, 'cara', -4), 'screen_tap', 'B13 tap layar toggle', 0.12)
A(wf(13, 'masuk'), 'screen_tap', 'B13 tap layar toggle lagi (terkunci)', 0.12)
for i, w in enumerate(['dopamin', 'bokep', 'ngocok.']):
    A(wf(14, w), 'link_click', f'B14 klik berurutan {i + 1}/3 (panah CARA TIDUR)', 0.2, -1)
A(wf(15, 'perlahan'), 'hum_down', 'B15 dengung melemah pendek (reseptor)', 0.6, -3)
A(wf(16, 'ketergantungan', 4), 'cable_plug', 'B16 colokan "klik" (saraf-charger)', 0.4)
A(bf(17, 4), 'blanket_rustle', 'B17 selimut (guling-guling)', 0.5, -2)
A(bf(17, 40), 'boing', 'B17 "boing" kecil domba nabrak pagar', 0.4, -4)
A(wf(18, 'link'), 'chime_soft', 'B18 ting lembut (tombol link di bio)', 0.6, -2)
T(wf(19, 'dengerin', -6), 'switch_off', 'B19 lampu amber meredup', 0.5, -3)
# ---------------- FASE 2 ----------------
T(bf(20), 'tr_whip', 'B20 whip ke ruang kerja (+ teks fase 2)', 0.45, -2)
T(wf(20, 'pola'), 'stamp_thud', 'B20 stempel POLA', 0.45)
A(wf(21, 'pintas'), 'paper_tear', 'B21 dinding kertas labirin dirobek', 0.5, -1)
A(wf(22, 'sumbu'), 'station_chime', 'B22 bel stasiun pendek (HPA)', 0.6, -2)
A(wf(23, 'jalur'), 'toy_train_loop', 'B23 roda kereta pendek', 0.6, -3)
A(wf(24, 'dilepas'), 'glass_drip', 'B24 tetes cairan KORTISOL', 0.4)
A(wf(25, 'membuat', -2), 'wheel_creak', 'B25 kursi kerja berderit pendek (duduk tegak)', 0.5, -3)
A(wf(26, 'berdetak'), 'heartbeat', 'B26 detak jantung 2x', 0.6, -1)
A(bf(27, 2), 'bath_fan_hum', 'B27 kipas langit-langit berputar pendek', 0.6, -5)
A(wf(28, 'sulit'), 'crack_soft', 'B28 "krek" sendi bahu pelan', 0.4, -3)
A(wf(29, 'lega,'), 'sigh', 'B29 helaan napas lega', 0.6)
A(wf(30, 'bukan'), 'paper_flap', 'B30 tumpukan tagihan ditepuk pelan', 0.45, -2)
A(wf(31, 'mengalihkan'), 'spot_thunk', 'B31 lampu sorot "klak" pindah ke HP', 0.45, -2)
A(wf(32, 'meredam'), 'muffle_down', 'B32 suara ruangan teredam (headphone)', 0.6, -3)
A(bf(33, 4), 'heavy_breath', 'B33 napas pelan tenang', 0.6, -6)
A(wf(34, 'sesaat', 4), 'ting_short', 'B34 timer "ting" pendek (habis)', 0.35, -2)
A(bf(35, 6), 'notif_soft', 'B35 notifikasi bertumpuk 1', 0.5, -3)
A(bf(35, 34), 'phone_ping', 'B35 notifikasi bertumpuk 2', 0.5, -4)
A(wf(36, 'menancapkan', 8), 'hammer_nail', 'B36 palu 1', 0.35)
A(wf(36, 'pola', 8), 'hammer_nail', 'B36 palu 2', 0.35)
for i, w in enumerate(['harus', 'coli', 'dulu.']):
    A(wf(37, w, 6), 'pen_check', f'B37 centang pulpen {i + 1}/3', 0.35, -1)
# ---------------- FASE 3 ----------------
T(bf(38, 12), 'puddle_taps', 'B38 tetesan sisa hujan (reveal balkon + teks fase 3)', 0.6, -3)
for i, w in enumerate(['konten', 'berulang', 'gairah']):
    A(wf(39, w), 'screen_tap', f'B39 tap layar {i + 1}/3', 0.12, -1)
A(wf(40, 'baru', -2), 'screen_tap', 'B40 tap (konten baru)', 0.12)
T(wf(40, 'baru'), 'whoosh_fast', 'B40 whoosh pendek punch-in', 0.4, -4)
A(wf(41, 'konten'), 'phone_typing', 'B41 ketikan cepat pendek', 0.6, -2)
A(wf(42, 'Coolidge'), 'phone_ping', 'B42 notifikasi autoplay pendek', 0.5, -3)
T(bf(43), 'tr_push', 'B43 extreme zoom ke mata merah', 0.45, -4)
A(wf(43, 'waspada'), 'link_click2', 'B43 klik tab 1', 0.3, -2)
A(wf(43, 'terstimulasi,'), 'link_click2', 'B43 klik tab 2', 0.3, -2)
A(wf(44, 'cahaya'), 'phone_hum', 'B44 dengung layar halus', 0.6, -6)
A(wf(45, 'akhirnya'), 'cloth_drop', 'B45 HP jatuh ke kain (pangkuan)', 0.5, -1)
A(wf(46, 'terpotong'), 'scissors_snip', 'B46 gunting memotong timeline', 0.4)
T(bf(47), 'tr_whip', 'B47 whip ke pagi', 0.45, -2)
A(bf(47, 4), 'alarm_clock_bell', 'B47 alarm pendek', 0.6, -4)
A(wf(47, 'tubuh'), 'cup_tray', 'B47 gelas kopi diletakkan', 0.5, -2)
A(wf(48, 'kebutuhan'), 'bar_rise', 'B48 bar MALAM INI naik pendek', 0.6, -3)
A(wf(49, 'kebutuhan', -4), 'chess_knock', 'B49 balok kayu masuk "tok" (HP nyelip ke dasar piramida)', 0.4)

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
