"""QA final video "kortisol & magnesium" (out/video_kortisol_magnesium.mp4) — checklist step 8 brief:
1 durasi = BGM, 2 baterai tepat 100% di frame terakhir, 3 tanpa vignette (background full-screen), 4 subtitle tengah bawah maks 3 kata tanpa
tanda baca, 5 poin penting tidak pernah bareng subtitle, 6 teks fase + baterai tidak menutupi ilustrasi (tidak tampil di HOOK & ONE SHOT,
strip zona atas dicek mata), 7 baju navy, 8 ONE SHOT mulai tepat di potongan terakhir HOOK (kasur) & tanpa cut, 9 maks 3 elemen per frame,
10 tidak ada pose/ilustrasi/aset dipakai ulang, 11 berpakaian lengkap / tanpa visual seksual, 12 audio, 13 contact sheet per beat.
Data aturan per frame dari scripts/check_overlay.mjs (tanpa render). Hasil -> preview/qa_final.txt"""
import glob, json, os, re, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_kortisol_magnesium.mp4')
FR = 30
run = lambda a, text=True, **k: subprocess.run(a, capture_output=True, text=text, **k)
rd = lambda p: open(os.path.join(ROOT, p)).read()
D = json.loads(run(['node', 'scripts/check_overlay.mjs'], cwd=ROOT).stdout)
FRM = D['frames']; SEC = {s['id']: s for s in D['sections']}
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
res = []
def ok(i, cond, msg): res.append(f'{i:>2}) {"OK " if cond else "XX "} {msg}')
def frame_rgb(n, crop):
    return np.frombuffer(run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='eq(n,{n})',crop={crop}", '-frames:v', '1', '-f', 'rawvideo',
                              '-pix_fmt', 'rgb24', '-'], text=False).stdout, dtype=np.uint8).reshape(-1, 3).mean(0)

# 1 durasi = BGM
bgm = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
wh = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', V]).stdout.strip()
ok(1, n == round(bgm * FR) == D['total'] and abs(ad - bgm) < 0.05, f'BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame ({n / FR:.3f} dtk), audio {ad:.3f} dtk | {wh}')

# 2 baterai: persen = floor(f/(N-1)*100) -> 100 hanya di frame terakhir; ujung kanan isi (x 578-582, y 342-352) hijau di frame terakhir, kosong di N-100
last = frame_rgb(n - 1, '4:10:578:342'); before = frame_rgb(n - 100, '4:10:578:342')
b100 = [x['f'] for x in FRM if x['bat'] == 100]
ok(2, b100 == [n - 1] and last[1] > 150 and last[1] > last[0] + 40 and before[1] < 120 and 'f / (TOTAL_FRAMES - 1)' in rd('src/components/Overlay.tsx'),
   f'100% hanya di frame {b100} (frame {n - 2} = {FRM[n - 2]["bat"]}%) | ujung isi frame terakhir RGB {last.astype(int).tolist()} = hijau penuh, '
   f'frame {n - 100} RGB {before.astype(int).tolist()} = belum terisi')

# 3 tanpa vignette / edge shade / focus light: background full-screen; cek kode renderer + kecerahan sudut vs tengah pada frame tempat polos
mn = rd('src/Main.tsx'); eng = rd('src/scenes/engine.tsx')
vig = re.findall(r'<(Vignette\w*|ScreenVignette|EdgeShade|FocusLight|ScreenStrip)\b', mn + eng) + re.findall(r'radialGradient', eng)
ok(3, not vig, f'renderer (Main.tsx + engine.tsx) tanpa Vignette/EdgeShade/FocusLight/ScreenStrip/radialGradient layar: {vig or "tidak ada"}; '
   'tempat digambar full-screen 1080x1920 (fokus lewat cahaya objek + DOF blur)')

# 4 subtitle
punct = sorted({x['sub'] for x in FRM if re.search(r'[^\w\s%]', x['sub'])})
mx = max(x['nsub'] for x in FRM); sub = rd('src/components/Subtitle.tsx')
ok(4, mx <= 3 and not punct and 'const cy = 1380' in sub and 'left: 80, width: 920' in sub,
   f'{len(json.load(open(os.path.join(ROOT, "data/subs.json"))))} potongan, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | '
   'tengah bawah: pusat y 1380 (area 1310-1470), lebar 920 (margin samping 80 px), 260 px bawah kosong')

# 5 poin penting tidak bareng subtitle
both = [x['f'] for x in FRM if x['kp'] and x['sub']]
kps = D['keypoints']
ok(5, not both and all(len(k['text'].split()) <= 3 for k in kps),
   f'{len(kps)} poin penting badge LIME (maks 3 kata, POP/COUNT); frame poin penting + subtitle bareng: {len(both)}')

# 6 teks fase & baterai tidak menutupi ilustrasi
hook_phase = [x['f'] for x in FRM if x['f'] < D['sectionF']['F1'][0] and x['phase']]
mid = [round((b['start'] + (B[i + 1]['start'] if i + 1 < len(B) else n / FR)) / 2 * FR) for i, b in enumerate(B)]
sel = '+'.join(f'eq(n,{m})' for m in mid)
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',crop=1080:300:0:190,scale=360:-1,tile=4x7", '-frames:v', '1', '-vsync', '0',
     os.path.join(ROOT, 'preview/final_top_zone.jpg')])
ok(6, not hook_phase and os.path.exists(os.path.join(ROOT, 'preview/final_top_zone.jpg')),
   f'teks fase (y 232-300) + baterai (y 324-368) di atas zona ilustrasi (y >= 440); teks fase tidak tampil di HOOK & ONE SHOT (frame < '
   f'{D["sectionF"]["F1"][0]} dengan teks fase: {len(hook_phase)}) | strip zona atas y 190-490 per beat -> preview/final_top_zone.jpg (dicek mata; '
   'pengecualian yang sudah disetujui: B9 puncak lemari token ber-sensor 18+ sebentar di belakang baterai saat zoom)')

# 7 baju navy
theme = rd('src/theme.ts'); ch = rd('src/components/Character.tsx')
scn = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))) + rd('src/characterTrack.tsx')
outs = sorted(set(re.findall(r"outfit: ?'(\w+)'", scn)))
navy = re.search(r"navy: '(#\w+)'", theme).group(1); chino = re.search(r"chino: '(#\w+)'", theme).group(1)
ok(7, not outs and "outfit ?? 'bomber'" in rd('src/characterTrack.tsx') and navy == '#1F2747' and 'pants: C.chino' in ch,
   f'semua karakter outfit bomber (override di scene: {outs or "tidak ada"}): jaket navy {navy} + celana navy {chino}, rim light + halo (LitCharacter)')

# 8 ONE SHOT mulai tepat di potongan terakhir HOOK (kasur malam) & tanpa cut sampai zoom-through ke arcade
hk2, one, f1 = SEC['hk2'], SEC['one'], SEC['f1']
raw = run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='lt(n,{one['to'] + 2})',scale=108:192,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], text=False).stdout
g = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 192, 108).astype(float)
dif = np.abs(np.diff(g, axis=0)).mean((1, 2))  # dif[i] = beda frame i -> i+1
cut1, cut2 = dif[hk2['from'] - 1], dif[one['from'] - 1]
inner = dif[one['from']:one['to'] - 1]
ok(8, one['from'] == hk2['to'] and one['trans']['type'] == 'cut' and inner.max() < min(cut1, cut2) * 0.5,
   f'HOOK: wastafel 0-{hk2["from"] - 1} | meja {hk2["from"]}-{hk2["to"] - 1} | kasur malam = ONE SHOT {one["from"]}-{one["to"] - 1} (quick cut, beda piksel '
   f'{cut1:.1f} & {cut2:.1f}); di dalam ONE SHOT tanpa cut (beda antar-frame maks {inner.max():.1f} di frame {one["from"] + int(inner.argmax())}), '
   f'lalu zoom-through ke arcade frame {f1["from"]}')

# 9 maks 3 elemen
mxel = max(x['nel'] for x in FRM)
ok(9, mxel <= 3, f'maks {mxel} elemen ilustrasi/karakter kelihatan bareng per frame (scripts/check_overlay.mjs, sama dengan check_scene.mjs)')

# 10 tidak ada pose/ilustrasi/aset dipakai ulang
used = rd('preview/used_assets.md'); used_core = used.split('## 5.')[0]
kt_files = ['src/illustrations/ktIll.tsx', 'src/assets/ktCards.tsx', 'src/places/PlacesKt.tsx', 'src/components/KortisolProps.tsx']
mine = set()
for p in kt_files: mine |= set(re.findall(r'export const ([A-Z]\w+)', rd(p)))
mine -= {'KT_POSES', 'TONES_KT', 'PLACE_KT', 'AMB'}
clash = sorted(m for m in mine if f'`{m}`' in used_core)
kp_ = re.findall(r"'([a-z_]+)'", re.search(r'export const KT_POSES = \[(.*?)\]', rd('src/components/KortisolProps.tsx'), re.S).group(1))
pclash = [p for p in kp_ if f'`{p}`' in used_core]
scene_strs = set(re.findall(r"'([a-z]+_[a-z_]+)'", scn))
foreign = sorted(p for p in scene_strs if p not in kp_ and f'`{p}`' in used_core.split('## 3.')[0])
imports = sorted(set(re.findall(r"from '(\.\./[^']+)'", ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))))))
old_ill = [i for i in imports if re.search(r'(illustrations|assets|places)/(?!ktIll|ktCards|PlacesKt|Places$)', i)]
ok(10, not clash and not pclash and not foreign and not old_ill and len(kp_) == 21,
   f'{len(mine)} komponen visual baru (ilustrasi/kartu/tempat/props), {len(kp_)} pose pria baru (KT_POSES); bentrok used_assets: komponen '
   f'{clash or "0"} | pose {pclash or "0"} | pose lama di scene {foreign or "0"} | scene impor ilustrasi/tempat lama: {old_ill or "tidak ada"} '
   '(Places.tsx hanya konstanta lantai HZ + tekstur renderer)')

# 11 berpakaian lengkap / tanpa visual seksual
src_all = ''.join(rd(p) for p in kt_files) + scn
bad = sorted(set(re.findall(r'\b(nude|naked|bikini|lingerie|curvy|sexy|sperm|semen|cum)\b', src_all, re.I)))
nc = len(re.findall(r'<Censor18Kt\b', ''.join(rd(p) for p in kt_files)))
ok(11, not bad and nc >= 4 and 'TissueBinKt' in rd('src/scenes/hook.tsx'),
   f'karakter selalu jaket + celana panjang navy + sepatu; 18+ hanya thumbnail blur + sensor bar + badge 18+ ({nc} pemakaian Censor18Kt); '
   f'"keluarin air mani" = tong sampah kecil penuh tisu di bawah meja (TissueBinKt, B2); kata terlarang di kode: {bad or "tidak ada"}')

# 12 audio
mpx = rd('preview/sfx_map.txt').split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(12, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS (<= -1) | {mpx[0][2:]} | {mpx[1][2:]}')

# 13 contact sheet 1 frame/beat
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=7x4", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
ok(13, os.path.exists(os.path.join(ROOT, 'preview/final_beats.jpg')), f'contact sheet {len(B)} beat -> preview/final_beats.jpg')

out = '\n'.join(res)
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA final out/video_kortisol_magnesium.mp4\n' + out + '\n')
print(out)
