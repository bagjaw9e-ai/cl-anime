"""Jadwal SFX video promo "Stop PMO" -> data/sfx_cues.json + preview/sfx_missing.txt.
Brief video ini: SFX PENDEK (maks 0,6 dtk, ekor dipotong + fade), TIDAK NYARING (low-pass ringan di mixer), TANPA laser/zap/sci-fi.
Jenis: anim (animasi/ilustrasi/gerakan karakter) 20% VO | trans (transisi + camera move + label bagian) 15% VO. TANPA BGM.
Frame = frame KEJADIAN animasi di src/scenes/* (bf/wf + progres elemen). File dari public/sfx; yang belum ada -> MISSING (+ fallback).
Argumen: nama MISSING yang SUDAH tersedia (disintesis / dikirim user) -> dipakai langsung."""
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
    'plug_pull': ('kepala charger dicabut dari stop kontak: gesek logam pendek + "plop" plastik lepas', 'td_plug_click'),
    'face_splash': ('cipratan air ke muka di wastafel (2 percikan telapak + tetesan), pendek', 'water_slosh'),
    'stopwatch_click': ('klik tombol stopwatch logam (mekanik, kering, satu klik)', 'remote_click'),
}
USE = set(sys.argv[1:])
C = []
def A(frame, f, note, dur=0.6, g=0.0): C.append({'frame': int(frame), 'cls': 'anim', 'file': f, 'note': note, 'dur': min(0.6, dur), 'g': g})
def T(frame, f, note, dur=0.6, g=0.0): C.append({'frame': int(frame), 'cls': 'trans', 'file': f, 'note': note, 'dur': min(0.6, dur), 'g': g})

# ---------------- HOOK ----------------
T(1, 'td_snap_hand', 'B1 snap zoom ke colokan')
A(7, 'plug_pull', 'B1 colokan charger dicabut (layar HP 18+ mati)', 0.4)
T(bf(2), 'td_whip_bed', 'B2 whip ke nakas', 0.4, -1)
A(bf(2, 5), 'chest_hinge', 'B2 tutup kotak pengunci diturunkan', 0.45, -2)
A(wf(2, 'PMO', 4), 'lock_click', 'B2 kunci kotak "klik" (timer mulai)', 0.4)
A(bf(3, 1), 'face_splash', 'B3 cipratan air ke muka', 0.5)
T(wf(3, 'pulihkan'), 'td_snap_clock', 'B3 snap zoom ke cermin', 0.34, -2)
A(bf(4), 'curtain_open', 'B4 tirai digeser lebar', 0.6)
T(bf(4, 3), 'td_punch_in', 'B4 push + light flare', 0.26, -3)
# ---------------- ONE SHOT ----------------
T(bf(5), 'td_room_enter', 'B5 masuk meja belajar (one shot mulai)', 0.5, -3)
A(bf(5, 2), 'pencil_write', 'B5 pensil menulis pendek', 0.55, -2)
A(wf(5, 'ilmiah'), 'stopwatch_click', 'B5 stopwatch klik (mulai jalan)', 0.3)
# ---------------- BEAT 6-7 ----------------
T(bf(6), 'tr_dissolve', 'B6 pull-out dari grafik -> studio (+ label RAHASIA DIBONGKAR)', 0.5, -2)
A(wf(6, 'rahasianya', 6), 'link_click', 'B6 klik trackpad (zoom ke layar laptop)', 0.2)
L6 = wf(6, 'udah')
for i in range(3): A(L6 + 1 + i * 7, 'pop_soft', f'B6 file "pop" melompat keluar folder {i + 1}/3', 0.3, -1)
A(bf(7, 6), 'td_screen_tap', 'B7 tap tombol SKIP INTRO', 0.1)
T(wf(7, 'basa-basi'), 'td_punch_in', 'B7 punch-in ke tombol', 0.26, -2)
# ---------------- BEAT 8-10 ----------------
T(bf(8), 'td_whip_study', 'B8 whip -> ruang tamu (+ label STOP PMO · PMO SAVIOR)', 0.45)
A(wf(8, 'cek'), 'screen_scroll', 'B8 scroll halaman produk pendek', 0.5, -2)
T(bf(9), 'neon_buzz_soft', 'B9 buzz neon pendek (logo PMO SAVIOR flicker) 15%', 0.6, -2)
A(wf(10, 'link', -8) + 22, 'td_screen_tap', 'B10 jari tap link di bio', 0.1)
A(wf(10, 'link', -8) + 25, 'td_soft_ting', 'B10 ting lembut (riak tap)', 0.6, -2)

out, miss = [], {}
for c in sorted(C, key=lambda c: c['frame']):
    f = c['file']
    if f in MISSING and f not in USE:
        miss.setdefault(f, []).append(c['note'].split(' ')[0]); c = {**c, 'file': MISSING[f][1], 'missing': f}
    assert os.path.exists(os.path.join(ROOT, 'public/sfx', c['file'] + '.wav')), c['file']
    out.append(c)
json.dump({'cues': out}, open(os.path.join(ROOT, 'data/sfx_cues.json'), 'w'), ensure_ascii=False, indent=0)
lines = ['# SFX yang BELUM ADA filenya di public/sfx (sementara pakai fallback dari library). Pilihan: gua sintesis / lo kirim file / tetap fallback.',
         '# nama | deskripsi bunyi | dipakai di beat | fallback sementara']
for k, v in MISSING.items():
    if k in miss: lines.append(f'{k}.wav | {v[0]} | {", ".join(miss[k])} | {v[1]}.wav')
open(os.path.join(ROOT, 'preview/sfx_missing.txt'), 'w').write('\n'.join(lines) + '\n')
print(len(out), 'cue;', len(miss), 'missing ->', ', '.join(miss))
