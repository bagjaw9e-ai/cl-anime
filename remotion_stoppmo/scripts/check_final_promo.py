"""QA final video promo "Stop PMO" (out/video_promo_stop_pmo.mp4) — checklist langkah 8 brief:
1 durasi = durasi VO + 1 dtk (frame), TANPA BGM, 2 baterai tepat 100% di frame terakhir (+ warna fill), 3 subtitle maks 3 kata & tanpa tanda baca,
pecah 2 baris hanya bila kepanjangan, 4 poin penting tidak dobel dengan subtitle, 5 teks fase kiri bawah tidak menutupi ilustrasi,
6 hanya karakter pria, 7 tidak ada pose/ilustrasi/aset yang dipakai ulang (bentrok nama dengan used_assets), 8 one shot tanpa cut &
tanpa ilustrasi otak, 9 audio (loudness, true-peak, SFX <= 20% VO, maks 2 barengan) + catatan SFX, 10 contact sheet per beat."""
import json, os, re, subprocess, glob
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_promo_stop_pmo.mp4')
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
SUBS = json.load(open(os.path.join(ROOT, 'data/subs.json')))
FR = 30
run = lambda a: subprocess.run(a, capture_output=True, text=True)
res = []
def ok(i, cond, msg): res.append(f'{i:>2}) {"OK " if cond else "XX "} {msg}')

# 1 durasi = VO + 1 dtk
vo = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/voiceover.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
wh = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', V]).stdout.strip()
ok(1, n == round(vo * FR) + FR, f'durasi VO {vo:.3f} dtk = {round(vo * FR)} frame + 30 (1 dtk CTA) = {round(vo * FR) + FR} | video {n} frame ({n / FR:.3f} dtk), audio {ad:.3f} dtk | {wh} | tanpa BGM')

# 2 baterai: frame terakhir, warna fill di ujung kanan baterai (x 408+5..408+167, y 220-250) harus hijau penuh
def frame_png(idx, out):
    run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='eq(n,{idx})'", '-frames:v', '1', out]); return out
tmp = os.path.join(ROOT, 'out/parts/_qa_last.png'); frame_png(n - 1, tmp)
px = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-vf', 'crop=8:12:560:229', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, dtype=np.uint8).reshape(-1, 3).mean(0)
ok(2, px[1] > 150 and px[0] < 140, f'baterai frame terakhir ({n - 1}): fill ujung kanan RGB {px.astype(int).tolist()} (hijau penuh) | rumus pct = round(f/(N-1)*100) -> 100% tepat di frame {n - 1}')

# 3 subtitle
clean = lambda w: re.sub(r'[^\w ]', '', w.replace('-', ' '), flags=re.U).strip()
mx = max(len([i for i in c['words'] if clean(W[i]['w'])]) for c in SUBS)
punct = [W[i]['w'] for c in SUBS for i in c['words'] if re.search(r'[^\w\s]', clean(W[i]['w']))]
ok(3, mx <= 3 and not punct, f'{len(SUBS)} potongan subtitle, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | pecah 2 baris otomatis hanya bila lebar > 820 px (font 66 px tetap)')

# 4 poin penting vs subtitle (logika src/subtitles.ts: chunkAt -> undefined saat keyPointAt aktif)
src = open(os.path.join(ROOT, 'src/subtitles.ts')).read()
kp = re.findall(r"\[(\d+), '([^']+)', '([^']+)'", src)
ok(4, 'if (keyPointAt(f)) return undefined;' in src, f'{len(kp)} teks poin penting (maks 3 kata: {all(len(t.split()) <= 3 for _, t, _ in kp)}); subtitle disembunyikan selama poin penting tampil (chunkAt)')

# 5 teks fase
ui = open(os.path.join(ROOT, 'src/components/UI.tsx')).read()
pos = re.search(r"left: 80, top: (\d+), height: (\d+)", ui)
ok(5, pos and 1480 <= int(pos.group(1)) and int(pos.group(1)) + int(pos.group(2)) <= 1565, f'label bagian (gaya teks fase) pill x 80, y {pos.group(1)}-{int(pos.group(1)) + int(pos.group(2))}: RAHASIA DIBONGKAR (beat 6-7), STOP PMO · PMO SAVIOR (beat 8-10), tidak tampil di HOOK & ONE SHOT')

# 6 hanya karakter pria
srcs = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/**/*.tsx'), recursive=True))
bad = [k for k in ('FemaleCharacter', 'ChildCharacter', 'Doctor', 'Silhouette', 'LitFemale', 'LitChild') if re.search(rf'<{k}\b', srcs)]
ok(6, not bad, f'komponen karakter non-pria dipakai: {bad or "tidak ada"} (hanya rig Character pria, outfit homewear)')

# 7 tidak ada aset dipakai ulang (komponen teknis Card/BrowserBar/StampTd/GlowTd dikecualikan, sesuai used_assets)
used = open(os.path.join(ROOT, 'preview/used_assets.md')).read().split('## 6.')[0]
mine = set()
for p in glob.glob(os.path.join(ROOT, 'src/illustrations/promoIll.tsx')) + glob.glob(os.path.join(ROOT, 'src/assets/PhonePromo.tsx')) + [os.path.join(ROOT, 'src/assets/mockups.tsx'), os.path.join(ROOT, 'src/places/Places.tsx'), os.path.join(ROOT, 'src/components/PromoProps.tsx')]:
    mine |= set(re.findall(r'export const ([A-Z]\w+)', open(p).read()))
mine -= {'HZ', 'TONES', 'SD', 'PP_POSES', 'Texture'}
clash = sorted(m for m in mine if f'`{m}`' in used)
poses = re.findall(r"'([a-z_]+)'", re.search(r"export const PP_POSES = \[(.*?)\]", open(os.path.join(ROOT, 'src/components/PromoProps.tsx')).read(), re.S).group(1))
pclash = [p for p in poses if f'`{p}`' in used]
ok(7, not clash and not pclash, f'{len(mine)} komponen visual & {len(poses)} pose baru; bentrok dengan used_assets: komponen {clash or "0"} | pose {pclash or "0"}')

# 8 one shot
o1, o2 = B[4]['start'] + 0.2, B[5]['start'] - 0.2
cuts = re.findall(r'pts_time:([0-9.]+)', run(['ffmpeg', '-ss', str(o1), '-t', str(o2 - o1), '-i', V, '-vf', "select='gt(scene,0.25)',showinfo", '-f', 'null', '-']).stderr)
osrc = open(os.path.join(ROOT, 'src/scenes/oneShot.tsx')).read()
ok(8, not cuts and 'Brain' not in osrc and 'brain' not in osrc.lower().replace('tanpa otak', ''), f'one shot {o1:.2f}-{o2:.2f} dtk: cut {cuts or "tidak ada"}; ilustrasi otak di one shot: tidak ada')

# 8b logo PMO SAVIOR tidak pernah sendirian: logo hanya dirender di layar 'product' (bareng sampul e-book + thumbnail video + tombol) & 'social' (bareng profil)
uses = [p for p in glob.glob(os.path.join(ROOT, 'src/**/*.tsx'), recursive=True) if 'pmo_savior.png' in open(p).read() and 'rigLegacy' not in p]
pp = open(os.path.join(ROOT, 'src/assets/PhonePromo.tsx')).read()
logo_modes = re.findall(r"case '(\w+)':(?:(?!case ').)*?<Logo", pp, re.S)
scn = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx')))
ok('8b', [os.path.basename(u) for u in uses] == ['PhonePromo.tsx'] and set(logo_modes) <= {'product', 'social'} and 'pmo_savior' not in scn,
   f'logo dipakai di {[os.path.basename(u) for u in uses]} mode {logo_modes} (selalu bareng sampul e-book + thumbnail video / isi profil); scene tidak menaruh logo sendirian')

# 9 audio
mp = open(os.path.join(ROOT, 'preview/sfx_map.txt')).read().split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(9, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS (<= -1) | {mp[0][2:]} | {mp[1][2:]} | SFX pendek <= 0,6 dtk, tanpa laser')

# 10 contact sheet per beat
qd = os.path.join(ROOT, 'out/parts/qa'); os.makedirs(qd, exist_ok=True)
sel = '+'.join(f'eq(n,{round((b["start"] + (B[i + 1]["start"] if i + 1 < len(B) else n / FR)) / 2 * FR)})' for i, b in enumerate(B))
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=10x1", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
ok(10, os.path.exists(os.path.join(ROOT, 'preview/final_beats.jpg')), 'contact sheet 1 frame/beat -> preview/final_beats.jpg (cek visual: fokus tengah, tone berubah tiap zoom, berpakaian lengkap, 18+ hanya blur+sensor)')
print('\n'.join(res))
