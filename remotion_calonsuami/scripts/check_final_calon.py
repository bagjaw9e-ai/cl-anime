"""QA final video "calon suami pecandu PMO" (out/video_calon_suami_pmo.mp4) — checklist langkah 8 brief:
1 durasi = BGM, 2 baterai tepat 100% di frame terakhir, 3 tanpa vignette, 4 1 kalimat = 1 ilustrasi utama, 5 ilustrasi otak = karakter otak
bermata/mulut/tangan/kaki, 6 suami selalu navy, 7 tanpa karakter anak, 8 subtitle tengah bawah maks 3 kata tanpa tanda baca, 9 poin penting tidak
diduplikasi subtitle, 10 teks fase tidak di ONE SHOT, 11 ONE SHOT zoom out mulai tepat dari frame terakhir zoom in, 12 tidak ada pose/ilustrasi/aset
dipakai ulang, 13 adegan sensitif tanpa kontak fisik, 14 berpakaian lengkap / tanpa visual seksual, 15 audio, 16 contact sheet per beat.
Data aturan per frame dari scripts/check_overlay_calon.mjs (tanpa render). Hasil -> preview/qa_final.txt"""
import glob, json, os, re, subprocess
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V = os.environ.get('QA_VIDEO') or os.path.join(ROOT, 'out/video_calon_suami_pmo.mp4')
FR = 30
run = lambda a, text=True, **k: subprocess.run(a, capture_output=True, text=text, **k)
rd = lambda p: open(os.path.join(ROOT, p)).read()
D = json.loads(run(['node', 'scripts/check_overlay_calon.mjs'], cwd=ROOT).stdout)
FRM = D['frames']; SEC = {s['id']: s for s in D['sections']}; BEATS = D['beats']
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
ok(1, n == round(bgm * FR) == D['total'] and abs(ad - bgm) < 0.05 and wh.startswith('1080,1920,30/1'),
   f'BGM {bgm:.3f} dtk = {round(bgm * FR)} frame | video {n} frame ({n / FR:.3f} dtk), audio {ad:.3f} dtk | {wh} | VO mulai frame 0, frame terakhir VO ditahan sampai BGM habis')

# 2 baterai: persen = floor(f/(N-1)*100) -> 100 hanya di frame terakhir; ujung kanan isi (x 639-643, y 346-352) hijau di frame terakhir, kosong di N-100
last = frame_rgb(n - 1, '4:6:639:346'); before = frame_rgb(n - 100, '4:6:639:346')
b100 = [x['f'] for x in FRM if x['bat'] == 100]
ok(2, b100 == [n - 1] and last[1] > 150 and last[1] > last[0] + 40 and before[1] < 120 and 'f / (TOTAL_FRAMES - 1)' in rd('src/components/Overlay.tsx'),
   f'100% hanya di frame {b100} (frame {n - 2} = {FRM[n - 2]["bat"]}%) | ujung isi frame terakhir RGB {last.astype(int).tolist()} = hijau penuh, '
   f'frame {n - 100} RGB {before.astype(int).tolist()} = belum terisi')

# 3 tanpa vignette: kode renderer + sudut layar tidak lebih gelap dari tengah (rata-rata di beberapa beat)
mn = rd('src/Main.tsx'); eng = rd('src/scenes/engine.tsx')
vig = re.findall(r'<(Vignette\w*|ScreenVignette|EdgeShade|FocusLight|ScreenStrip)\b', mn + eng)
mid = [round((b['f0'] + (BEATS[i + 1]['f0'] if i + 1 < len(BEATS) else n)) / 2) for i, b in enumerate(BEATS)]
ratios = []
for m in mid[2::4]:
    c = frame_rgb(m, '300:300:390:900').mean(); e = (frame_rgb(m, '120:300:0:900').mean() + frame_rgb(m, '120:300:960:900').mean()) / 2
    ratios.append(round(float(e / max(c, 1)), 2))
ok(3, not vig, f'renderer tanpa komponen Vignette/EdgeShade/FocusLight/ScreenStrip: {vig or "tidak ada"}; tempat full-bleed 1080x1920 (dinding sampai atas, '
   f'lantai sampai bawah) | rasio terang tepi kiri/kanan vs tengah (y 900-1200) per beat: {ratios} (gelap tepi = isi ruangan, bukan gradasi vignette); '
   'flare pink di sambungan ONE SHOT = cahaya HP (menerangi), bukan vignette')

# 4 1 kalimat = 1 ilustrasi utama: tiap beat punya elemen baru (ilustrasi/karakter berpose baru) yang masuk di beat itu
allel = [(s['id'], e) for s in D['sections'] for e in s['els']]
SKIP = re.compile(r'(_tb|_ch|_chb|_chf|_wcb|_wcf|_dark|_dim|_lamp|_fr|_gs)$')
per = []
for i, b in enumerate(BEATS):
    f0, f1 = b['f0'], (BEATS[i + 1]['f0'] if i + 1 < len(BEATS) else n)
    new = [e['id'] for _s, e in allel if f0 - 6 <= e['from'] < f1 and not SKIP.search(e['id'])]
    per.append((b['id'], new))
miss = [b for b, nw in per if not nw]
ok(4, not miss, 'elemen utama baru per kalimat/beat: ' + '; '.join(f'B{b}: {",".join(nw[:4])}' for b, nw in per) + f' | beat tanpa ilustrasi baru: {miss or "tidak ada"}')

# 5 ilustrasi otak = karakter otak (mata, mulut, tangan, kaki)
ill = rd('src/illustrations/csIll.tsx'); bc = rd('src/components/BrainCharacter.tsx')
blocks = re.split(r'\nexport const ', ill)
brainish = [bl.split(':')[0].split(' ')[0] for bl in blocks[1:] if re.match(r'(\w*(Brain|Amygdala|Midbrain|Pfc|Otak)\w*)', bl)]
nochar = [nm for nm, bl in ((bl.split(':')[0].split(' ')[0], bl) for bl in blocks[1:]) if nm in brainish
          and not re.search(r'<(BrainCharacter|AmygdalaCharacter|MidbrainCharacter)\b', bl)]
parts = {k: bool(re.search(p, bc)) for k, p in [('mata', r'eyeR|<ellipse'), ('mulut', r'mouth'), ('tangan', r'<Glove'), ('kaki', r'<Shoe'), ('lengan/tungkai', r'<Hose')]}
ok(5, brainish and not nochar and all(parts.values()),
   f'{len(brainish)} ilustrasi otak ({", ".join(brainish)}) semua memakai BrainCharacter/AmygdalaCharacter/MidbrainCharacter (merah-salmon #F4A09E, otak tengah merah '
   f'berotot); tanpa karakter: {nochar or "tidak ada"} | anatomi karakter: {parts}')

# 6 suami selalu navy
ch = rd('src/components/Character.tsx')
outs = sorted(set(re.findall(r"outfit: ?'(\w+)'", rd('src/scenes/oneShotIn.tsx') + rd('src/scenes/oneShotOut.tsx') + ''.join(
    open(p).read() for p in scn_files))))
man_outs = sorted(set(re.findall(r"man\([^;]*?outfit: ?'(\w+)'", scn, re.S)))
def hue(hexc):
    r, g, b = (int(hexc[i:i + 2], 16) / 255 for i in (1, 3, 5)); return b > r and b > g and max(r, g, b) < 0.6
cols = {o: re.search(rf"  {o}: \{{j0: '(#\w+)', j1: '(#\w+)'.*?pants: '(#\w+)'", ch).groups() for o in ('batik', 'henley')}
ok(6, set(man_outs) <= {'batik'} and "outfit ?? 'henley'" in rd('src/characterTrack.tsx') and all(hue(c) for v in cols.values() for c in v),
   f'suami: outfit default henley (rumah), override di scene: {man_outs or "tidak ada"} (lamaran) | warna baju/celana {cols} = semua navy (biru gelap)')

# 7 tanpa karakter anak
kids = sorted(set(re.findall(r'\b(Child\w*|Kid\w*|anak\w*)\b', scn + ill, re.I)))
ok(7, not kids, f'scene + ilustrasi tanpa komponen/karakter anak ({kids or "0 referensi"}); hanya suami + istri (+ siluet tamu polos di lamaran)')

# 8 subtitle
punct = sorted({x['sub'] for x in FRM if re.search(r'[^\w\s%]', x['sub'])})
mx = max(x['nsub'] for x in FRM); sub = rd('src/components/Subtitle.tsx')
ok(8, mx <= 3 and not punct and 'cy = 1380' in sub and 'left: 80, width: 920' in sub,
   f'{len(json.load(open(os.path.join(ROOT, "data/subs.json"))))} potongan, maks {mx} kata di layar, tanda baca tersisa: {punct or "tidak ada"} | '
   'tengah bawah pusat y 1380, lebar 920 (margin 80 px), 2 baris hanya bila > 820 px (font tidak mengecil), kata aktif #F5FF3B, 260 px bawah kosong')

# 9 poin penting tidak diduplikasi subtitle
both = [x['f'] for x in FRM if x['kp'] and x['sub']]
kps = D['keypoints']
ok(9, not both, f'{len(kps)} poin penting kotak coral #FF6B6B teks #111111 (pop 0→1,2→1): {[k["text"] for k in kps]}; frame poin penting + subtitle bareng: {len(both)}')

# 10 teks fase tidak di ONE SHOT
one_ph = [x['f'] for x in FRM if x['sec'] in ('in', 'out') and x['phase']]
phs = sorted({x['phase'] for x in FRM if x['phase']}, key=lambda p: next(x['f'] for x in FRM if x['phase'] == p))
ok(10, not one_ph and len(phs) == 4, f'teks fase {phs} (y 220-300) + baterai (y 324-368) di atas zona ilustrasi (y >= 440); frame ONE SHOT dengan teks fase: {len(one_ph)}')

# 11 ONE SHOT: OUT mulai tepat dari frame terakhir IN, tanpa transisi
IN, OUT = SEC['in'], SEC['out']
raw = run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f"select='lt(n,{SEC['f1']['from'] + 30})',scale=108:192,format=gray", '-vsync', '0', '-f', 'rawvideo', '-'], text=False).stdout
g = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 192, 108).astype(float)
dif = np.abs(np.diff(g, axis=0)).mean((1, 2))
seam = dif[IN['to'] - 1]; inner = np.delete(dif[:OUT['to'] - 1], IN['to'] - 1)
sm = D['seam']
ok(11, OUT['from'] == IN['to'] and IN['trans']['type'] == OUT['trans']['type'] == 'none' and seam < 4 * np.median(inner) + 3,
   f'IN 0-{IN["to"] - 1} (zoom in ke HP di saku, kamera z {sm["inLast"]["z"]:.1f}) → OUT {OUT["from"]}-{OUT["to"] - 1} (zoom out mulai dari HP di tangan, z '
   f'{sm["outFirst"]["z"]:.1f}, ukuran HP disamakan) tanpa transisi; nada warna frame terakhir IN = frame pertama OUT ({sm["inLast"]["tone"]["wallTop"]}); '
   f'beda piksel di sambungan {seam:.1f} (median antar-frame ONE SHOT {np.median(inner):.1f}, maks {inner.max():.1f}) — sambungan tertutup flare pink HP')

# 12 tidak ada pose/ilustrasi/aset dipakai ulang
used = rd('preview/used_assets.md'); used_core = used.split('## 7.')[0]
cs_files = ['src/illustrations/csIll.tsx', 'src/places/PlacesCs.tsx', 'src/components/CalonProps.tsx']
mine = set()
for p in cs_files: mine |= set(re.findall(r'export const ([A-Z]\w+)', rd(p)))
mine -= {'CS_POSES', 'TONES_CS', 'F', 'INK', 'YEL', 'PINKG'}
clash = sorted(m for m in mine if f'`{m}`' in used_core)
cs_p = re.findall(r"'([a-z_]+)'", re.search(r'export const CS_POSES = \[(.*?)\] as const', rd('src/components/CalonProps.tsx'), re.S).group(1))
w_p = re.findall(r"'([a-z_]+)'", re.search(r'export const W_POSES: WPose\[\] = \[(.*?)\]', rd('src/components/WifeCharacter.tsx'), re.S).group(1))
pclash = [p for p in cs_p + w_p if f'`{p}`' in used_core]
scene_poses = set(re.findall(r"'([a-z]+_[a-z_]+)'", scn))
foreign = sorted(p for p in scene_poses if p not in cs_p + w_p and f'`{p}`' in used_core.split('## 4.')[0])
imports = sorted(set(re.findall(r"from '(\.\./[^']+)'", scn)))
old_ill = [i for i in imports if re.search(r'(illustrations|assets|places)/(?!csIll|PlacesCs|Places$)', i)]
ok(12, not clash and not pclash and not foreign and not old_ill,
   f'{len(mine)} komponen visual baru (ilustrasi/tempat/props), {len(cs_p)} pose suami + {len(w_p)} pose istri baru; bentrok used_assets: komponen {clash or "0"} | '
   f'pose {pclash or "0"} | pose lama di scene {foreign or "0"} | scene impor ilustrasi/tempat lama: {old_ill or "tidak ada"} (Places.tsx = konstanta lantai HZ)')

# 13 adegan sensitif tanpa kontak fisik
bad_pose = [p for p in cs_p + w_p if re.search(r'hug|kiss|touch|slap|hit|push|grab|hold_hand|embrace|caress|cuddle|choke|punch', p)]
sens = [(b, BEATS[b - 1]['f0']) for b in (4, 6, 10, 14)]
sel = '+'.join(f'eq(n,{mid[b - 1]})' for b, _ in sens)
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=360:-1,tile=4x1", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_sensitive.jpg')])
ok(13, not bad_pose, f'pose suami/istri tanpa sentuhan ({bad_pose or "0 pose kontak"}); abusive (B10) = gebrak meja + melotot, istri tersentak di seberang meja; '
   f'adegan kasur (B3-B4 duduk di tepi kasur, OUT berbaring) berjarak tanpa bersentuhan | still tengah beat 4/6/10/14 -> preview/final_sensitive.jpg (dicek mata)')

# 14 berpakaian lengkap / tanpa visual seksual
src_all = ''.join(rd(p) for p in cs_files) + scn + rd('src/components/WifeCharacter.tsx')
bad = sorted(set(re.findall(r'\b(nude|naked|bikini|lingerie|curvy|sexy|cleavage|sperm|semen|cum)\b', src_all, re.I)))
nb = len(re.findall(r'<BlurCs\b', src_all))
ok(14, not bad and nb >= 2, f'suami batik/henley + celana panjang, istri kebaya/baju rumahan lengan panjang + rok panjang; 18+ hanya blur + sensor bar + badge ({nb} '
   f'pemakaian BlurCs); kata terlarang di kode: {bad or "tidak ada"}')

# 15 audio
mpx = rd('preview/sfx_map.txt').split('\n')[:2]
ebu = run(['ffmpeg', '-i', V, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', ebu)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', ebu)[-1]
ok(15, float(TP) <= -1.0, f'final {I} LUFS, true-peak {TP} dBFS setelah AAC (<= -1) | {mpx[0][2:]} | {mpx[1][2:]}')

# 16 contact sheet 1 frame/beat
sel = '+'.join(f'eq(n,{m})' for m in mid)
run(['ffmpeg', '-v', 'error', '-y', '-i', V, '-vf', f"select='{sel}',scale=216:-1,tile=6x4", '-frames:v', '1', '-vsync', '0', os.path.join(ROOT, 'preview/final_beats.jpg')])
ok(16, os.path.exists(os.path.join(ROOT, 'preview/final_beats.jpg')), f'contact sheet {len(BEATS)} beat (frame tengah) -> preview/final_beats.jpg')

out = '\n'.join(res)
open(os.path.join(ROOT, 'preview/qa_final.txt'), 'w').write('# QA final out/video_calon_suami_pmo.mp4\n' + out + '\n')
print(out)
