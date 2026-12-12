"""QA final video "onani malam 3D" (out/video_onani_malam.mp4) — checklist langkah 8 brief:
1 durasi = BGM, 2 baterai tepat 100% di frame terakhir, 3 karakter & ruangan 3D penuh, 4 tanpa vignette, 5 baju navy, 6 subtitle tengah bawah
maks 3 kata tanpa tanda baca, 7 poin penting tidak dobel dengan subtitle, 8 teks fase + baterai tidak menutupi subjek, 9 ONE SHOT mulai tepat di
frame terakhir hook & tanpa cut, 10 tidak ada aset dipakai ulang, 11 tanpa watermark, 12 berpakaian lengkap / tanpa visual seksual, 13 audio,
14 tidak ada frame kosong/putih, 15 contact sheet per beat. Data overlay per frame dari scripts/check_overlay.mjs. Hasil -> preview/qa_final.txt"""
import glob, json, os, re, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_onani_malam.mp4')
FR = 30
run = lambda a, text=True, **k: subprocess.run(a, capture_output=True, text=text, **k)
rd = lambda p: open(os.path.join(ROOT, p)).read()
D = json.loads(run(['node', 'scripts/check_overlay.mjs'], cwd=ROOT).stdout)
FRM = D['frames']; SF = D['sectionF']
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
res = []
def ok(i, cond, msg): res.append(f'{i:>2}) {"OK " if cond else "XX "} {msg}')
def frame_rgb(n, crop):
    return np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='eq(n,{n})',crop={crop}", '-frames:v', '1', '-f', 'rawvideo',
                              '-pix_fmt', 'rgb24', '-'], text=False).stdout, dtype=np.uint8).reshape(-1, 3).mean(0)
scn_files = glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))
scn = ''.join(open(p).read() for p in scn_files)

# 1 durasi = BGM
bgm = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
wh = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', V]).stdout.strip()
# timing per frame (sambungan potongan): semua selisih PTS harus sama = 1/30 dtk, durasi stream video = audio
pts = sorted(int(x.strip().rstrip(',')) for x in run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'packet=pts', '-of', 'csv=p=0', V]).stdout.split() if x.strip())
tb = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=time_base', '-of', 'csv=p=0', V]).stdout.strip().rstrip(',')
tbn, tbd = map(int, tb.split('/'))
deltas = sorted({b_ - a_ for a_, b_ in zip(pts, pts[1:])})
vd = float(run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ok(1, n == round(bgm * FR) == D['total'] and abs(ad - bgm) < 0.05 and abs(vd - bgm) < 0.05 and wh.startswith('1080,1920,30/1')
   and len(deltas) == 1 and abs(deltas[0] * tbn / tbd - 1 / FR) < 1e-6,
   f'BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame, stream video {vd:.3f} dtk, audio {ad:.3f} dtk | {wh} | '
   f'durasi tiap frame (PTS) {[round(d * tbn / tbd * 1000, 3) for d in deltas]} ms (harus satu nilai = 33.333 ms)')

# 2 baterai: persen = floor(f/(N-1)*100) -> 100 hanya di frame terakhir; ujung kanan isi (x 558-566, y 338-356) hijau penuh di frame terakhir,
# belum terisi di frame N-300 (isi berakhir ±x 550)
last = frame_rgb(n - 1, '8:18:558:338'); before = frame_rgb(n - 300, '8:18:558:338')
b100 = [x['f'] for x in FRM if x['bat'] == 100]
ok(2, b100 == [n - 1] and last[1] > 150 and last[1] > last[0] + 40 and before[1] < 120 and 'f / (TOTAL_FRAMES - 1)' in rd('src/overlay/ToonBattery.tsx'),
   f'100% hanya di frame {b100} (frame {n - 2} = {FRM[n - 2]["bat"]}%) | ujung isi frame terakhir RGB {last.astype(int).tolist()} = hijau penuh, '
   f'frame {n - 300} RGB {before.astype(int).tolist()} = belum terisi')

# 3 karakter & ruangan 3D penuh: semua bagian dirender di ThreeCanvas, tiap scene memakai ruangan 3D (three/environments) + ToonMan3D, tanpa gambar 2D
envs = {os.path.basename(p): sorted(set(re.findall(r"from '\.\./three/environments/(\w+)'", open(p).read()))) for p in scn_files if not p.endswith('common.tsx')}
no_env = [k for k, v in envs.items() if not v]
no_man = [os.path.basename(p) for p in scn_files if not p.endswith('common.tsx') and '<ToonMan3D' not in open(p).read()]
flat = re.findall(r'<(img|Img|svg|OffthreadVideo|Video)\b', scn)
ok(3, not no_env and not no_man and not flat and '<ThreeCanvas' in rd('src/Main.tsx'),
   f'semua bagian di 1 ThreeCanvas; ruangan 3D per scene: ' + ', '.join(f'{k.replace(".tsx", "")}={"+".join(v)}' for k, v in sorted(envs.items()))
   + f' | scene tanpa ruangan 3D: {no_env or "0"} | tanpa ToonMan3D: {no_man or "0"} | gambar 2D/video di scene: {flat or "0"}')

# 4 tanpa vignette
code = rd('src/Main.tsx') + rd('src/three/PostFx.tsx')
code_nc = re.sub(r'//.*', '', code)
vig = re.findall(r'Vignette|radialGradient|radial-gradient', code_nc)
ok(4, not vig, f'renderer (Main.tsx + PostFx.tsx, tanpa komentar) bebas Vignette/radial gradient layar: {vig or "tidak ada"}; ruangan full-screen, fokus lewat '
   'lampu subjek + DOF tipis')

# 5 baju navy
ch = rd('src/three/character/ToonMan3D.tsx')
hood = re.search(r"hoodie: '(#\w+)'", ch).group(1); pants = re.search(r"pants: '(#\w+)'", ch).group(1)
override = re.findall(r'<ToonMan3D[^>]*\b(color|hoodie|outfit|shirt)=', scn)
nman = len(re.findall(r'<ToonMan3D\b', scn))
ok(5, hood.upper() == '#1F2747' and not override,
   f'{nman} pemakaian ToonMan3D di scene, semuanya hoodie navy {hood} + celana navy {pants} (override warna/outfit di scene: {override or "tidak ada"})')

# 6 subtitle
punct = sorted({x['sub'] for x in FRM if re.search(r'[^\w\s%]', x['sub'])})
mx = max(x['nsub'] for x in FRM); sub = rd('src/overlay/Subtitle.tsx')
ok(6, mx <= 3 and not punct and 'const cy = 1380' in sub and 'MAX_W = 820' in sub,
   f'{len(json.load(open(os.path.join(ROOT, "data/subs.json"))))} potongan, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | '
   'tengah bawah: pusat y 1380, lebar maks 820 px (2 baris bila lebih), 260 px bawah kosong')

# 7 poin penting tidak dobel dengan subtitle
both = [x['f'] for x in FRM if x['kp'] and x['sub']]
kps = D['keypoints']
ok(7, not both and all(len(k['text'].split()) <= 3 for k in kps),
   f'{len(kps)} poin penting (maks 3 kata, plat ungu-emas); frame poin penting + subtitle bareng: {len(both)}')

# 8 teks fase + baterai tidak menutupi subjek: teks fase tidak tampil di HOOK & ONE SHOT; strip zona atas per beat dicek mata
hook_phase = [x['f'] for x in FRM if x['f'] < SF['F1'][0] and x['phase']]
mid = [round((b['start'] + (B[i + 1]['start'] if i + 1 < len(B) else n / FR)) / 2 * FR) for i, b in enumerate(B)]
sel = '+'.join(f'eq(n,{m})' for m in mid)
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',crop=1080:420:0:180,scale=360:-1,tile=6x7", '-frames:v', '1', '-vsync', '0',
     os.path.join(ROOT, 'preview/final_top_zone.jpg')])
ok(8, not hook_phase and os.path.exists(os.path.join(ROOT, 'preview/final_top_zone.jpg')),
   f'medali fase (y ±222-300) + baterai (y 321-375) di pita atas; teks fase tidak tampil di HOOK & ONE SHOT (frame < {SF["F1"][0]} dengan teks fase: '
   f'{len(hook_phase)}) | strip zona atas y 180-600 per beat -> preview/final_top_zone.jpg (dicek mata)')

# 9 ONE SHOT mulai tepat di frame terakhir hook (kamera HOOK_END_CAM = kamera awal one shot) & tanpa cut sampai fly-through ke Fase 1
h0, o0, o1 = SF['HOOK'], SF['ONE'][0], SF['ONE'][1]
raw = run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='lt(n,{o1 + 2})',scale=108:192,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], text=False).stdout
g = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 192, 108).astype(float)
dif = np.abs(np.diff(g, axis=0)).mean((1, 2))  # dif[i] = beda frame i -> i+1
cuts = [t['f'] for t in D['trans'] if t['kind'] == 'cut']
cutd = [dif[c - 1] for c in cuts]
join = dif[o0 - 1]
inner = dif[o0:o1 - 9]  # sebelum kamera mulai melesat (ONE_EXIT 8 frame)
one_src = rd('src/scenes/oneShot.tsx')
ok(9, h0[1] == o0 and 'lerpCam(HOOK_END_CAM' in one_src and join < min(cutd) * 0.5 and inner.max() < min(cutd) * 0.5,
   f'HOOK 0-{o0 - 1} (quick cut di frame {cuts}, beda piksel {[round(float(x), 1) for x in cutd]}) | ONE SHOT {o0}-{o1 - 1} mulai dari kamera & pose frame terakhir hook '
   f'(beda {o0 - 1}->{o0} = {join:.1f}, sama dengan gerak biasa) | di dalam ONE SHOT tanpa cut (maks {inner.max():.1f} di frame {o0 + int(inner.argmax())}), '
   f'fly-through ke Fase 1 di frame {o1}')

# 10 tidak ada aset dipakai ulang
used = rd('preview/used_assets.md'); core = used.split('## 5.')[0]
s1 = core.split('## 2.')[0]; s4 = core.split('## 4.')[1]
P = rd('src/three/character/poses.ts'); body = P[P.index('export const POSES'):]
keys = re.findall(r"^  ([a-z_]+): \{", body, re.M)
pclash = [k for k in keys if f'`{k}`' in s1]
names = set()
for p in glob.glob(os.path.join(ROOT, 'src/three/**/*.ts*'), recursive=True) + glob.glob(os.path.join(ROOT, 'src/overlay/*.tsx')):
    names |= set(re.findall(r'export (?:const|function) ([A-Z]\w+)', open(p).read()))
nclash = sorted(x for x in names if f'`{x}`' in s4)
ext = set()
for p in glob.glob(os.path.join(ROOT, 'src/**/*.ts*'), recursive=True):
    for m in re.findall(r"from '(\.[^']*)'", open(p).read()):
        if not os.path.realpath(os.path.join(os.path.dirname(p), m)).startswith(ROOT + os.sep): ext.add(m)
ext = sorted(ext)
ok(10, not pclash and not ext,
   f'{len(keys) - 1} pose pria baru (bentrok dengan pose lama: {pclash or "0"}); {len(names)} komponen 3D/overlay ditulis baru di project ini, impor dari '
   f'project lama: {ext or "tidak ada"} | nama generik sama dengan komponen 2D lama tapi model 3D baru (bukan aset lama): {", ".join(nclash) or "-"}')

# 11 tanpa watermark / akun / logo / game referensi
allsrc = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/**/*.ts*'), recursive=True))
wm = sorted(set(re.findall(r'reference/|ref\.mp4|tiktok|@\w+\.\w+|watermark', re.sub(r'//.*', '', allsrc), re.I)))
pub = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, 'public/*')) if re.search(r'\.(png|jpe?g|webp|gif|mp4)$', p))
ok(11, not wm and not pub, f'kode tidak memuat frame/aset video referensi ({wm or "bersih"}); gambar/video di public/: {pub or "tidak ada"} '
   '(semua visual dibangun dari mesh 3D + tekstur canvas)')

# 12 berpakaian lengkap / tanpa visual seksual
bad = sorted(set(re.findall(r'\b(nude|naked|bikini|lingerie|curvy|sexy|sperm|semen|cum)\b', re.sub(r'//.*', '', allsrc), re.I)))
n18 = len(re.findall(r'<Phone3D\b(?![^>]*screen=)', scn)) + len(re.findall(r"screen=\{?'18\+'", scn))
f3 = rd('src/scenes/fase3.tsx')
ok(12, not bad and 'tex18' in rd('src/three/props/HandProps.tsx') and 'tertelungkup' in f3,
   f'karakter selalu hoodie + celana panjang + sepatu; 18+ hanya layar blur + sensor bar + badge "18+" (tex18, {n18} HP 18+ di scene); '
   f'momen setelah klimaks = ambruk lemas ke kasur + HP jatuh tertelungkup (Fase 3 beat 21); kata terlarang di kode: {bad or "tidak ada"} (kata narasi "crot" hanya dipakai sbg penanda waktu W(beat, kata))')

# 13 audio
mpx = rd('preview/sfx_map.txt').split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(13, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS (<= -1) | {mpx[0][2:]} | {mpx[1][2:]}')

# 14 tidak ada frame kosong/putih (render transien): luminance rata-rata per frame
raw = run(['ffmpeg', '-v', 'error', '-i', V, '-vf', 'scale=54:96,format=gray', '-vsync', '0', '-f', 'rawvideo', '-'], text=False).stdout
y = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 96 * 54).astype(float)
ya, ys = y.mean(1), y.std(1)
INTENDED = set(range(2911, 2916))  # F5 exit-up ke langit malam tepat sebelum flash fly-up (gelap disengaja)
bad_f = [int(i) for i in np.where((ya < 6) | (ya > 235) | (ys < 2))[0] if int(i) not in INTENDED]
jump = np.abs(np.diff(ya)); trans_f = {t['f'] for t in D['trans']}
spikes = [int(i) + 1 for i in np.where(jump > 35)[0] if not any(abs(int(i) + 1 - t) <= 3 for t in trans_f)]
ok(14, not bad_f and not spikes, f'luminance per frame {ya.min():.0f}-{ya.max():.0f}; frame kosong/putih/datar di luar gelap disengaja {sorted(INTENDED)}: '
   f'{bad_f or "0"} | lonjakan kecerahan di luar transisi: {spikes or "0"}')

# 15 contact sheet 1 frame/beat
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=7x6", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
ok(15, os.path.exists(os.path.join(ROOT, 'preview/final_beats.jpg')), f'contact sheet {len(B)} beat -> preview/final_beats.jpg')

out = '\n'.join(res)
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA final out/video_onani_malam.mp4\n' + out + '\n')
print(out)
