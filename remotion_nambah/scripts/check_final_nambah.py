"""QA final out/video_nambah_lagi.mp4 sesuai brief -> preview/qa_final.txt. Data overlay dari scripts/check_overlay.tsx, audio dari scripts/check_audio.py."""
import json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
import numpy as np
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); V = 'out/video_nambah_lagi.mp4'; TOTAL, HOLD = 3360, 3329; out = []; run = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout
def log(ok, s): out.append(f"{'INFO' if ok is None else 'OK  ' if ok else 'GAGAL'} | {s}")
probe = lambda p, st: json.loads(run('ffprobe', '-v', 'error', '-count_packets', '-select_streams', st, '-show_entries', 'stream=width,height,r_frame_rate,nb_read_packets,duration,codec_name,channels:format=duration', '-of', 'json', p))
def frames(p, w, h, ss=0, n=None, pix='gray', extra=''):
    c = 3 if pix == 'rgb24' else 1; cmd = ['ffmpeg', '-v', 'error', '-ss', f'{max(0, ss - .5) / 30 if ss else 0:.5f}', '-i', p, '-vf', f'{extra}scale={w}:{h}:flags=area,format={pix}'] + (['-frames:v', str(n)] if n else []) + ['-f', 'rawvideo', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.uint8).reshape((-1, h, w) + ((3,) if c == 3 else ())).astype(float)
def f_all(p):
    with ThreadPoolExecutor(2) as ex: return np.concatenate(list(ex.map(lambda s: frames(p, 54, 96, s, TOTAL // 2), [0, TOTAL // 2])))
with ThreadPoolExecutor(3) as ex:
    fa, fb = ex.submit(f_all, V), ex.submit(f_all, 'preview/animatic.mp4'); js = os.path.join(tempfile.gettempdir(), f'co{os.getpid()}.js')
    fo = ex.submit(lambda: (run('npx', '--no-install', 'esbuild', 'scripts/check_overlay.tsx', '--bundle', '--platform=node', '--outfile=' + js, '--log-level=error'), run('node', js))[1]); fin, ani, ov = fa.result(), fb.result(), fo.result()
v, a, b = probe(V, 'v')['streams'][0], probe(V, 'a')['streams'], probe('public/bgm.m4a', 'a'); bd = float(b['format']['duration']); vd = float(v['duration'])
log((v['width'], v['height'], v['r_frame_rate']) == (1080, 1920, '30/1'), f"{v['width']}x{v['height']} @ {v['r_frame_rate']} ({v['codec_name']})"); log(int(v['nb_read_packets']) == TOTAL and abs(vd - bd) < 1 / 30, f"{v['nb_read_packets']} frame = {vd:.3f} dtk, BGM {bd:.3f} dtk (selisih {1000 * (vd - bd):+.0f} ms, < 1 frame)"); log(len(a) == 1, f'{len(a)} stream audio')
d = np.abs(fin - ani[:len(fin)]).mean((1, 2)); log(len(fin) == TOTAL and d.max() < 4, f'tiap frame sama dengan animatic yang disetujui: beda rata-rata {d.mean():.2f}, maks {d.max():.2f} dari 255 (frame {d.argmax()})')
flat = [i for i, x in enumerate(fin) if x.std() < 3]; log(len(flat) <= 8, f'frame polos: {flat} (kilat/gelap transisi 10,8 dtk, 44 dtk, 63,5 dtk, 74,9 dtk)')
h = frames(V, 108, 192, HOLD + 1, TOTAL - HOLD - 1); q = np.abs(np.diff(h[:, 40:], axis=0)).mean((1, 2)).max(); log(q < .6, f'gambar ditahan dari frame {HOLD} sampai BGM habis (beda antar frame maks {q:.2f}), baterai tetap jalan')
B = json.load(open('data/beats.json')); area = []
def hood(x):
    s = x['start'] * 30; e = B[x['id']]['start'] * 30 if x['id'] < 21 else HOLD; best = 0
    for u in (.12, .35, .6, .85):
        im = frames(V, 270, 480, int(s + (e - s) * u), 1, 'rgb24')[0]; c = im[95:325, 25:245]; r, g, bl = c[..., 0], c[..., 1], c[..., 2]; best = max(best, float(np.mean((abs(r - 0x1F) < 20) & (abs(g - 0x27) < 20) & (abs(bl - 0x47) < 24)) * 100))
    return x['id'], best
with ThreadPoolExecutor(4) as ex: area = list(ex.map(hood, B))
log(min(p for _, p in area) > 2.5, f'hoodie navy #1F2747 ada di 21 kalimat (luas di zona tengah {min(p for _, p in area):.1f}-{max(p for _, p in area):.1f}%)')
L = ov.strip().split('\n'); m = re.search(r'maks (\d+) kata \| dobel (\d+) f', L[0]); log(int(m[1]) <= 3 and m[2] == '0' and L[0].endswith('bermasalah: -'), 'subtitle: ' + L[0]); log(None, L[1]); log('f3358=99% f3359=100%' in L[2], L[2].split('|')[0].strip() + ' (tepat 100% hanya di frame terakhir)')
src = {os.path.join(p, f): open(os.path.join(p, f)).read() for p, _, fs in os.walk('src') for f in fs if f.endswith(('.ts', '.tsx'))}
raw = [(k, x) for k, t in src.items() if 'censor.ts' not in k for x in re.findall(r"(?:text|title|value|barLabel|label)=?:?\s*[{\[(]*['\"]([^'\"]+)['\"]", t) if re.search(r'crot|onani|bokep', x, re.I)]; log(not raw, f'teks layar tanpa sensor (crot/onani/bokep): {raw or "tidak ada"}')
poses = set(re.findall(r'export const (\w+): PoseFn', src['src/components/flatPoses.ts'])); used = set(re.findall(r"'(\w+)'\]", re.sub(r'expr:.*?\]\]', '', src['src/characterTrack.ts']))) & poses; old = open('preview/used_assets.md').read().split('## 1.')[1].split('## 5.')[0]; clash = [p for p in poses if f'`{p}`' in old]
log(len(used) == 21 and not clash, f'pose baru dipakai {len(used)}/{len(poses)}, bentrok dengan pose lama: {clash or "tidak ada"}')
c = run('python3', 'scripts/check_audio.py', V).strip().split('\n'); mp = open('preview/sfx_map.txt').read().split('\n')[:3]
g = float(re.search(r'geser maks ([\d.]+)', c[0])[1]); log(g < 5, c[0]); log('= 2.0% VO' in mp[0], mp[0][2:].split('| ')[2].strip()); tp = float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', V, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary')[-1])[1])
log(tp <= -1, f'true-peak di file final {tp} dBFS (batas -1)'); s = float(re.search(r'\) ([\d.]+)% VO', mp[2])[1]); log(s <= 10, mp[2][2:]); log('tidak ada lagi' in open('preview/sfx_missing.txt').read(), 'SFX missing: 0 (phone_unlock & round_bell disintesis setelah disetujui)')
open('preview/qa_final.txt', 'w').write('# QA FINAL video nambah lagi (out/video_nambah_lagi.mp4)\n' + '\n'.join(out) + '\n'); print('\n'.join(out)); sys.exit(any(x.startswith('GAGAL') for x in out))
