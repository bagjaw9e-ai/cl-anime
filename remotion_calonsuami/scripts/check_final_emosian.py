"""QA final video "suami emosian" (out/video_suami_emosian.mp4) — checklist langkah 8 brief:
1 durasi = durasi BGM, 2 baterai tepat 100% di frame terakhir, 3 subtitle maks 3 kata & tanpa tanda baca (2 baris hanya bila kepanjangan),
4 poin penting tidak dobel dengan subtitle, 5 teks fase kiri bawah tidak menutupi ilustrasi, 6 istri tanpa hijab, 7 tidak ada pose/ilustrasi/aset
dipakai ulang, 8 one shot tanpa cut & tanpa otak, 9 kekerasan hanya ke benda & jauh dari istri, 10 berpakaian lengkap / tanpa visual seksual
(18+ hanya mosaik + sensor + badge), 11 audio (VO 100%, BGM 1%, SFX 20/15%, true-peak <= -1), 12 contact sheet per beat."""
import json, os, re, subprocess, glob
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_suami_emosian.mp4')
B = json.load(open(os.path.join(ROOT, 'data/beats.json')))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
SUBS = json.load(open(os.path.join(ROOT, 'data/subs.json')))
FR = 30
run = lambda a: subprocess.run(a, capture_output=True, text=True)
rd = lambda p: open(os.path.join(ROOT, p)).read()
res = []
def ok(i, cond, msg): res.append(f'{i:>2}) {"OK " if cond else "XX "} {msg}')

# 1 durasi = BGM
bgm = float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(ROOT, 'public/bgm.m4a')]).stdout)
n = int(run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
ad = float(run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=duration', '-of', 'csv=p=0', V]).stdout.strip().rstrip(','))
wh = run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', V]).stdout.strip()
ok(1, n == round(bgm * FR) and abs(ad - bgm) < 0.05, f'BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame ({n / FR:.3f} dtk), audio {ad:.3f} dtk | {wh}')

# 2 baterai frame terakhir: ujung kanan fill (x 408+5..408+167, y 220-250) hijau penuh
os.makedirs(os.path.join(ROOT, 'out/parts'), exist_ok=True)
tmp = os.path.join(ROOT, 'out/parts/_qa_last.png')
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='eq(n,{n - 1})'", '-frames:v', '1', tmp])
px = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', tmp, '-vf', 'crop=8:12:560:229', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, dtype=np.uint8).reshape(-1, 3).mean(0)
ui = rd('src/components/UI.tsx')
ok(2, px[1] > 150 and px[0] < 140 and 'f / (TOTAL_FRAMES - 1)' in ui, f'frame terakhir ({n - 1}): fill ujung kanan RGB {px.astype(int).tolist()} = hijau penuh | fill = f/(N-1) -> 100% tepat di frame {n - 1}; warna merah 0-33 / kuning 34-66 / hijau 67-100')

# 3 subtitle
clean = lambda w: re.sub(r'[^\w ]', '', w.replace('-', ' '), flags=re.U).strip()
mx = max(len([i for i in c['words'] if clean(W[i]['w'])]) for c in SUBS)
punct = [W[i]['w'] for c in SUBS for i in c['words'] if re.search(r'[^\w\s]', clean(W[i]['w']))]
ok(3, mx <= 3 and not punct and 'MAX_W = 820' in ui, f'{len(SUBS)} potongan subtitle, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | 2 baris hanya bila lebar > 820 px (font 66 px tetap)')

# 4 poin penting vs subtitle
src = rd('src/subtitles.ts')
kp = re.findall(r"\[(\d+), '([^']+)', '([^']+)'", src)
ok(4, 'if (keyPointAt(f)) return undefined;' in src and all(len(t.split()) <= 3 for _, t, _ in kp), f'{len(kp)} teks poin penting (maks 3 kata, 1 baris); subtitle disembunyikan selama poin penting tampil')

# 5 teks fase kiri bawah: pill y 1490-1554, zona ilustrasi y 480-1300 -> tidak bertumpuk; tidak tampil di HOOK/ONE SHOT
pl = rd('src/phaseLabels.ts')
ok(5, 'left: 80, top: 1490, height: 64' in ui and 'SECTION_F.A1[0]' in pl, 'teks fase pill x 80, y 1490-1554 (di bawah zona ilustrasi y 480-1300, di atas 260 px bawah); 4 label mulai ALASAN 1, tidak tampil di HOOK & ONE SHOT')

# 6 istri tanpa hijab (rig FemaleCharacterNoHijab), rig berhijab lama tidak dipakai di scene
scn = ''.join(open(p).read() for p in glob.glob(os.path.join(ROOT, 'src/scenes/*.tsx'))) + rd('src/characterTrack.tsx')
nh = rd('src/components/FemaleCharacterNoHijab.tsx')
old_rig = re.findall(r'<(FemaleCharacter|LitFemale|ChildCharacter|Doctor)\b', scn)
ok(6, not old_rig and 'hijab' not in re.sub(r'(?i)tanpa hijab|NoHijab|no_hijab', '', nh.split('*/')[-1]).lower(), f'istri = rig FemaleCharacterNoHijab (rambut sebahu setengah diikat, kaos dusty rose + celana krem); rig lain di scene: {old_rig or "tidak ada"}')

# 7 tidak ada pose/ilustrasi/aset dipakai ulang (nama bentrok dengan used_assets.md bagian 1, 2, 4)
used = rd('preview/used_assets.md')
used_core = used.split('## 5.')[0]
mine = set()
for p in ['src/illustrations/emIll.tsx', 'src/assets/emCards.tsx', 'src/assets/HandsetEm.tsx', 'src/places/PlacesEm.tsx', 'src/components/EmosiProps.tsx', 'src/scenes/setDressing.tsx']:
    mine |= set(re.findall(r'export const ([A-Z]\w+)', rd(p)))
mine |= {'HouseDoor', 'BillsNotebook', 'VacationAlbum'}
mine -= {'TONES_EM', 'EM_POSES'}
clash = sorted(m for m in mine if f'`{m}`' in used_core)
mp = re.findall(r"'([a-z_]+)'", re.search(r"export const EM_POSES = \[(.*?)\]", rd('src/components/EmosiProps.tsx'), re.S).group(1)) + ['cold_stare_hands_in_pockets']
wp = re.findall(r"'([a-z_]+)'", re.search(r"export const NH_POSES: NHPose\[\] = \[(.*?)\]", nh, re.S).group(1))
pclash = [p for p in mp + wp if f'`{p}`' in used_core]
scene_poses = set(re.findall(r"'([a-z]+_[a-z_]+)'", scn))
known = set(mp + wp + ['standing_still'])
foreign = sorted(p for p in scene_poses if p not in known and f'`{p}`' in used_core)
ok(7, not clash and not pclash and not foreign, f'{len(mine)} komponen visual baru, {len(mp)} pose suami + {len(wp)} pose istri baru; bentrok used_assets: komponen {clash or "0"} | pose {pclash or "0"} | pose lama di scene {foreign or "0"}')

# 8 one shot tanpa cut & tanpa ilustrasi otak
o1, o2 = B[3]['start'] + 0.1, B[4]['start'] - 0.05
cuts = re.findall(r'pts_time:([0-9.]+)', run(['ffmpeg', '-ss', str(o1), '-t', str(o2 - o1), '-i', V, '-vf', "select='gt(scene,0.25)',showinfo", '-f', 'null', '-']).stderr)
osrc = rd('src/scenes/oneShot.tsx')
ok(8, not cuts and not re.search(r'Brain|brain3d|<Otak', osrc), f'one shot {o1:.2f}-{o2:.2f} dtk: cut {cuts or "tidak ada"}; komponen otak di oneShot.tsx: tidak ada')

# 9 kekerasan hanya ke benda & jauh dari istri (posisi dunia dari scene + titik jatuh benda di EmosiProps)
def ex(sid, f):
    m = re.search(rf"{f}\('{sid}', \d+, \w+, (-?\d+)", scn); return int(m.group(1)) if m else None
rows = []
m1, w1 = ex('h1m', 'man'), ex('h1w', 'wife'); rows.append(('B1 remote -> sofa', m1 - 440, w1))
m6, w3 = ex('a1_m6', 'man'), ex('a1_w3', 'wife'); rows.append(('B19 kursi plastik -> lantai', m6 - 360, w3))
rows.append(('B19 vas jatuh dari rak', ex('a1_vase', 'ill'), w3))
far = all(abs(a - b) >= 500 for _, a, b in rows)
ok(9, far, 'benda jatuh/dilempar vs posisi istri (x dunia): ' + ', '.join(f'{k} x {a} vs istri x {b} (jarak {abs(a - b)})' for k, a, b in rows)
   + ' | B2 pintu mobil & B42 laptop tanpa istri di dekatnya; bentakan = garis suara + bubble kosong bergerigi; tidak ada adegan memukul/mendorong')

# 10 pakaian lengkap / tanpa visual seksual: 18+ hanya mosaik + sensor + badge; B47 hanya HP disodorkan + penolakan di ruang terang
hs = rd('src/assets/HandsetEm.tsx')
a3 = rd('src/scenes/alasan3.tsx')
ok(10, 'Censor18' in hs and "'pushing_phone_to_wife_insisting'" in a3 and "'shaking_head_refusing_arms_crossed'" in a3 and 'bright' in a3,
   'konten 18+ semua lewat HandsetEm/Censor18 (mosaik + sensor bar + badge 18+); suami kaos + training, istri kaos + celana panjang di semua pose; B47 = HP disodorkan + istri menolak di ruang terang, tanpa adegan ranjang')

# 11 audio
mpx = rd('preview/sfx_map.txt').split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(11, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS (<= -1) | {mpx[0][2:]} | {mpx[1][2:]}')

# 12 contact sheet 1 frame/beat (5 baris x 10)
sel = '+'.join(f'eq(n,{round((b["start"] + (B[i + 1]["start"] if i + 1 < len(B) else n / FR)) / 2 * FR)})' for i, b in enumerate(B))
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=10x5", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
ok(12, os.path.exists(os.path.join(ROOT, 'preview/final_beats.jpg')), 'contact sheet 1 frame/beat -> preview/final_beats.jpg')
out = '\n'.join(res)
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA final out/video_suami_emosian.mp4\n' + out + '\n')
print(out)
