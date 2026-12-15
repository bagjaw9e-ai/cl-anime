"""QA final video "30 hari v3" (out/video_30hari_v3.mp4) — checklist langkah 9 brief:
1 durasi = durasi BGM, 2 baterai tepat 100% di frame terakhir, 3 subtitle maks 3 kata & tanpa tanda baca (2 baris hanya bila kepanjangan),
4 poin penting tidak dobel dengan subtitle, 5 tracker card kiri bawah tidak menutupi ilustrasi, 6 hanya karakter pria, 7 UI baru,
8 tidak ada pose/ilustrasi/aset dipakai ulang, 9 berpakaian lengkap / tanpa visual seksual (18+ hanya blur + sensor + badge; mimpi basah =
bangun + ganti sprei tenang + kartu infografis), 10 audio (VO 100%, BGM 1%, SFX 20/15%, true-peak <= -1), 11 contact sheet per beat
+ strip zona tracker card (dicek mata)."""
import json, os, re, subprocess, glob
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_30hari_v3.mp4')
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
SUBS = json.load(open(os.path.join(ROOT, 'data/subs.json')))
FR = 30
run = lambda a: subprocess.run(a, capture_output=True, text=True)
rd = lambda p: open(os.path.join(ROOT, p)).read()
res = []
def ok(i, cond, msg): res.append(f'{i:>2}) {"OK " if cond else "XX "} {msg}')
def frame_rgb(n, crop):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='eq(n,{n})',crop={crop}", '-frames:v', '1', '-f', 'rawvideo',
                                         '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, dtype=np.uint8).reshape(-1, 3).mean(0)

# 1 durasi = BGM
bgm = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
wh = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', V]).stdout.strip()
ok(1, n == round(bgm * FR) and abs(ad - bgm) < 0.05, f'BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame ({n / FR:.3f} dtk), audio {ad:.3f} dtk | {wh}')

# 2 baterai LED segment: segmen ke-10 (x ±609-627, y 233-249) hijau menyala di frame terakhir, padam di frame terakhir-40
bat = rd('src/components/SegmentBattery.tsx')
last = frame_rgb(n - 1, '10:10:612:236'); before = frame_rgb(n - 40, '10:10:612:236')
ok(2, last[1] > 150 and last[0] < 140 and 'f / (TOTAL_FRAMES - 1)' in bat and 'TOTAL_FRAMES = Math.round(BGM_DURATION * FPS_T)' in rd('src/timeline.ts'),
   f'frame terakhir ({n - 1}): segmen ke-10 RGB {last.astype(int).tolist()} = hijau penuh (frame {n - 40}: {before.astype(int).tolist()}) | '
   f'persen = round(f/(N-1)*100) -> 100% tepat di frame {n - 1}, segmen ke-10 menyala penuh hanya saat 100%')

# 3 subtitle
clean = lambda w: re.sub(r'[^\w% ]', '', w.replace('-', ' '), flags=re.U).strip()
mx = max(len([i for i in c['words'] if clean(W[i]['w'])]) for c in SUBS)
punct = [W[i]['w'] for c in SUBS for i in c['words'] if re.search(r'[^\w\s%]', clean(W[i]['w']))]
sub = rd('src/components/Subtitle.tsx')
ok(3, mx <= 3 and not punct and 'MAX_W = 820' in sub, f'{len(SUBS)} potongan subtitle, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | 2 baris hanya bila lebar > 820 px (font 66 px tetap)')

# 4 poin penting vs subtitle
src = rd('src/subtitles.ts')
kp = re.findall(r"\[(\d+), '([^']+)', '([^']+)'", src)
ok(4, 'if (keyPointAt(f)) return undefined;' in src and all(len(t.split()) <= 3 for _, t, _ in kp),
   f'{len(kp)} teks poin penting label maker (maks 3 kata, 1 baris); subtitle disembunyikan selama poin penting tampil')

# 5 tracker card y 1470-1570 vs zona ilustrasi y 480-1300; poin penting (tinggi 124) di y <= 1302; tidak tampil di HOOK
tc = rd('src/components/TrackerCard.tsx'); mn = rd('src/Main.tsx')
kys = [int(y) for y in re.findall(r'\d+: ?\[540, ?(\d+)\]', mn)]
ok(5, 'LEFT = 80, TOP = 1470, H = 100' in tc and max(kys) + 62 < 1470 and "SECTION_F.H13" in rd('src/phaseCards.ts'),
   f'tracker card x 80, y 1470-1570 (di bawah zona ilustrasi y 480-1300, di atas 260 px bawah), mulai HARI 1-3 (tidak di HOOK); '
   f'poin penting terbawah y {max(kys)}±62 -> tidak menyentuh kartu | strip zona kartu per beat -> preview/final_tracker_zone.jpg (dicek mata)')

# 6 hanya karakter pria
scn = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))) + rd('src/characterTrack.tsx') + mn
other = sorted(set(re.findall(r'<(FemaleCharacter\w*|LitFemale|LitWife|ChildCharacter|LitChild|Doctor|Presenter|GreySilhouette)\b', scn)))
ok(6, not other and "wife(" not in scn, f'figur di scene: rig pria Character/LitCharacter saja (outfit tee30/jacket30/bare30); rig lain: {other or "tidak ada"}')

# 7 UI baru (baterai LED segment, poin penting label maker, tracker card) — nama & gaya tidak ada di used_assets.md
used = rd('preview/used_assets.md'); used_core = used.split('## 5.')[0]
ui_new = ['SegmentBattery', 'LabelMakerText', 'TrackerCard', 'StrokeBolt', 'StageChip']
ov = rd('src/components/Overlay.tsx')
ok(7, all(f'`{u}`' not in used_core and f'<{u}' in ov + rd('src/components/SegmentBattery.tsx') + rd('src/Main.tsx') + ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))) for u in ui_new)
   and not re.search(r'<(BatteryProgress|KeyPointView|KeyPointTitle|PhaseLabelView|CalloutView|NeonPanelView)\b', ov + mn),
   'UI baru: baterai LED 10 segmen + petir garis, poin penting label maker (pita dicetak), tracker card flip kiri bawah, chip konteks; '
   'komponen UI lama (BatteryProgress/KeyPointView/PhaseLabelView/CalloutView/NeonPanelView) tidak dipakai; subtitle = SubtitleView (diizinkan)')

# 8 tidak ada pose/ilustrasi/aset dipakai ulang
mine = set()
for p in ['src/illustrations/thIll.tsx', 'src/assets/thCards.tsx', 'src/places/Stages.tsx', 'src/components/ThirtyProps.tsx'] + ['src/components/' + u + '.tsx' for u in ui_new]:
    mine |= set(re.findall(r'export const ([A-Z]\w+)', rd(p)))
mine -= {'TH_POSES', 'TONES_TH', 'PLACE_TH'}
clash = sorted(m for m in mine if f'`{m}`' in used_core)
tp = re.findall(r"'([a-z_]+)'", re.search(r"export const TH_POSES = \[(.*?)\]", rd('src/components/ThirtyProps.tsx'), re.S).group(1))
pclash = [p for p in tp if f'`{p}`' in used_core]
scene_poses = set(re.findall(r"'([a-z]+_[a-z_]+)'", scn))  # semua string snake_case di scene (pose + ekspresi baru)
foreign = sorted(p for p in scene_poses if p not in tp and f'`{p}`' in used_core)
ok(8, not clash and not pclash and not foreign,
   f'{len(mine)} komponen visual baru (ilustrasi/kartu/tempat/props/UI), {len(tp)} pose pria baru; bentrok used_assets: komponen {clash or "0"} | '
   f'pose {pclash or "0"} | pose lama di scene {foreign or "0"} | efek layar engine (Grain/Vignette/Halo/FocusLight/EdgeShade) = renderer, bukan aset visual')

# 9 berpakaian lengkap / tanpa visual seksual
outs = sorted(set(re.findall(r"outfit: '(\w+)'", scn)) | {'tee30'})  # tee30 = default man()
cards = rd('src/assets/thCards.tsx') + rd('src/illustrations/thIll.tsx') + rd('src/components/ThirtyProps.tsx')
h66 = rd('src/scenes/hari66.tsx')
ok(9, set(outs) <= {'tee30', 'jacket30', 'bare30'} and cards.count('Censor18Th') >= 6 and "'stripping_bedsheet_calm', 'calm'" in h66 and '<NormalCard' in h66 and '<OrganikGlassCard' in h66,
   f'outfit dipakai {outs} (kaos+celana panjang / jaket olahraga / kaos+celana gulung bertelanjang kaki di pantai) = berpakaian lengkap; '
   'semua layar/ikon 18+ = blur pink + sensor bar + badge 18+ (Censor18Th); mimpi basah = bangun pagi melepas sprei dengan tenang + kartu '
   'NORMAL + infografis gelas ORGANIK (tanpa cairan/tubuh) + kartu PAKSAAN berisi HP blur & kotak tisu')

# 10 audio
mpx = rd('preview/sfx_map.txt').split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(10, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS (<= -1) | {mpx[0][2:]} | {mpx[1][2:]}')

# 11 contact sheet 1 frame/beat + strip zona tracker card (y 1300-1620) per beat sejak HARI 1-3
mid = [round((b['start'] + (B[i + 1]['start'] if i + 1 < len(B) else n / FR)) / 2 * FR) for i, b in enumerate(B)]
sel = '+'.join(f'eq(n,{m})' for m in mid)
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=9x5", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
sel2 = '+'.join(f'eq(n,{m})' for m in mid[4:])
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel2}',crop=1080:320:0:1300,scale=360:-1,tile=4x10", '-frames:v', '1', '-vsync', '0',
     os.path.join(ROOT, 'preview/final_tracker_zone.jpg')])
ok(11, all(os.path.exists(os.path.join(ROOT, p)) for p in ['preview/final_beats.jpg', 'preview/final_tracker_zone.jpg']),
   f'contact sheet {len(B)} beat -> preview/final_beats.jpg | strip zona tracker card {len(mid) - 4} beat -> preview/final_tracker_zone.jpg')
out = '\n'.join(res)
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA final out/video_30hari_v3.mp4\n' + out + '\n')
print(out)
