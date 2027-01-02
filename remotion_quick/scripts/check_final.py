"""QA video final -> preview/qa_final.txt. Pakai: python3 scripts/check_final.py [file] [sheet_probe.png] (sheet: node scripts/sheets.mjs preview/_probe.png:16:0,1,..,2N-1:Probe:135)"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from scipy.signal import lfilter
from meta import load, ts
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); M = load(); V = sys.argv[1] if len(sys.argv) > 1 else M['out']; PROBE = sys.argv[2:3]; TOTAL = M['total']; NOCH = M['tanpa_karakter']; out = []; run = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout
def log(ok, s): out.append(f"{'OK  ' if ok else 'GAGAL'} | {s}")
probe = lambda p, st: json.loads(run('ffprobe', '-v', 'error', '-count_packets', '-select_streams', st, '-show_entries', 'stream=width,height,r_frame_rate,nb_read_packets,duration,codec_name:format=duration', '-of', 'json', p))
def raw(p, w, h, pix): c = 3 if pix == 'rgb24' else 1; return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'scale={w}:{h}:flags=area,format={pix}', '-f', 'rawvideo', '-'], capture_output=True).stdout, np.uint8).reshape((-1, h, w) + ((3,) if c == 3 else ()))
with ThreadPoolExecutor(6) as ex:
    J = dict(fin=ex.submit(raw, V, 108, 192, 'rgb24'), ani=ex.submit(raw, 'preview/animatic.mp4', 108, 192, 'rgb24'), aud=ex.submit(run, 'python3', 'scripts/check_audio.py', V), sh=ex.submit(run, 'python3', 'scripts/check_shots.py', *PROBE), tx=ex.submit(run, 'node', 'scripts/text_check.mjs'),
             tp=ex.submit(lambda: subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', V, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr)); J = {k: f.result() for k, f in J.items()}
S = json.load(open('data/shots.json')); fin, ani = J['fin'], J['ani']; POIN = M['poin']
v, a, vo = probe(V, 'v')['streams'][0], probe(V, 'a')['streams'], float(probe('public/voiceover.m4a', 'a')['format']['duration']); vd = float(v['duration'])
log((v['width'], v['height'], v['r_frame_rate']) == (1080, 1920, '30/1'), f"{v['width']}x{v['height']} @ {v['r_frame_rate']} ({v['codec_name']})"); log(int(v['nb_read_packets']) == TOTAL and abs(vd - vo) <= 1 / 30 + .002, f"{v['nb_read_packets']} frame = {vd:.3f} dtk, VO {vo:.3f} dtk (selisih {1000 * (vd - vo):+.0f} ms)"); log(len(a) == 1, f'{len(a)} stream audio')
d = np.array([np.abs(x.astype(int) - y).mean() for x, y in zip(fin, ani)]); log(len(fin) == len(ani) == TOTAL and d.max() < 4, f'tiap frame sama dengan preview yang disetujui: beda rata-rata {d.mean():.2f}, maks {d.max():.2f} dari 255 (frame {d.argmax()})')
fl = [i for i, x in enumerate(fin) if x.std() < 4]; log(len(fl) <= 6, f'frame polos/kosong: {fl or "tidak ada"}'); m = np.array([np.abs(np.diff(fin[i:i + 16].astype(int), axis=0)).mean() for i in range(0, TOTAL - 16, 8)]); log(m.min() > .1, f'gambar selalu bergerak: jendela 0,5 dtk paling diam beda {m.min():.2f} (frame {8 * m.argmin()}), median {np.median(m):.2f}')
c = np.array([np.abs(fin[s['start']].astype(int) - fin[s['start'] - 1])[52 * 192 // 240:].mean() for s in S[1:]]); log(c.min() > 5, f'{len(S) - 1} cut keras kebaca di batas shot (beda terkecil {c.min():.1f} di shot {c.argmin() + 2})')
nv = {}  # hoodie navy: biru gelap jenuh (diukur dari file final)
for s in S:  # dicek sepanjang shot (tiap 3 frame), yang dipakai = porsi terbesar; lengan close-up masuk-keluar layar
    x = fin[s['start']:s['end']:3].astype(float); r, g, b = x[..., 0], x[..., 1], x[..., 2]; nv[s['n']] = 100 * ((b > r + 12) & (b > g + 8) & (b < 130) & (r < 75)).mean((1, 2)).max()
SU = set(ts("import {ACT} from './src/characterTrack'; console.log(JSON.stringify(Object.entries(ACT).filter(([,v])=>v.who==='m').map(([k])=>+k%100)))")); HND = set(M['cek']['navy_kecil'])  # shot yang ada suaminya / cuma kelihatan sedikit (isi di data/video.json cek.navy_kecil)
lo = [n for n in SU if nv.get(n, 9) < (.12 if n in HND else .5)]; log(not lo, f'hoodie navy kebaca di semua shot yang ada suaminya (terkecil {min([nv[n] for n in SU if n in nv] or [0]):.1f}% layar; kurang: {lo or "-"})')
# teks hook: diam & tampil di tiap frame
tk = raw(V, 270, 480, 'rgb24')[:, 32:96].astype(int); yl = ((tk[..., 0] > 190) & (tk[..., 1] > 200) & (tk[..., 2] < 130)); wt = (tk.min(-1) > 205); ref = [np.median(yl[8:], 0) > .5, np.median(wt[8:], 0) > .5]; hit = [np.array([(f & m).sum() / m.sum() for f in q[8:]]) for q, m in zip((yl, wt), ref)]
log(min(h.min() for h in hit) > .93, f'teks hook tampil & diam di tiap frame 8-{TOTAL - 1}: piksel kuning {100 * hit[0].min():.0f}%+, putih {100 * hit[1].min():.0f}%+ sama; frame 0 terbaca ({yl[0].sum() + wt[0].sum()} piksel terang)')
ys, xs = np.where(ref[0] | ref[1]); log(abs((ys.min() + ys.max()) / 2 + 32 - 60) < 4 and abs((xs.min() + xs.max()) / 2 - 135) < 3, f'teks hook rata tengah, pusat blok y {4 * ((ys.min() + ys.max()) / 2 + 32):.0f}, lebar {4 * (xs.max() - xs.min()):.0f} px')
for l in J['sh'].strip().split('\n'):
    if l[:2] in ('OK', 'GA'): log(l.startswith('OK'), l.split(None, 1)[1])
for l in J['tx'].strip().split('\n'): log(l.startswith('OK'), l.split(None, 1)[1])
src = {os.path.join(p, f): open(os.path.join(p, f)).read() for p, _, fs in os.walk('src') for f in fs if f.endswith(('.ts', '.tsx'))}
bad = [(k, x) for k, q in src.items() if 'censor' not in k and 'HookText' not in k for x in re.findall(r"(?:text|title|label|children)=?:?\s*[{\[(]*['\"]([^'\"]+)['\"]|>([^<>{}]+)</text>", q) if re.search(r'crot|onani|bokep|pornografi|\bcoli\b|ejakulasi|orgasme', ' '.join(x), re.I)]; log(not bad, f'teks di gambar tanpa sensor: {bad or "tidak ada"}')
log(not re.search(r'Battery|Baterai', src['src/Main.tsx']) and '<HookText' in src['src/Main.tsx'], 'tidak ada ikon baterai, teks hook terpasang'); log(not any(re.search(r'\bbgm\b|music', q, re.I) for q in src.values()), 'tidak ada BGM di komposisi')
q = J['aud'].strip().split('\n'); log(float(re.search(r'geser maks ([\d.]+)', q[0])[1]) < 5 and abs(float(re.search(r'median ([+-][\d.]+)', q[0])[1])) < .1, q[0]); log(float(re.search(r': (-[\d.]+) dBFS di', q[1])[1]) < -60, q[1]); log('shot tanpa SFX: -' in q[3], q[3])
C = json.load(open('data/sfx_cues.json'))['cues']; cut = [s['n'] for s in S[1:] if not any(k['cls'] == 'trans' and abs(k['event'] - s['start']) <= 1 for k in C)]; log(not cut, f'bunyi transisi di {len(S) - 1} cut (tanpa: {cut or "-"})'); ns = [s['n'] for s in S if not any(k['n'] == s['n'] and k['cls'] in ('ent', 'aksi', 'poin') for k in C)]; log(not ns, f'bunyi adegan di {len(S)} shot (tanpa: {ns or "-"})')
B = np.load('data/_bus.npy'); SR = 48000; N = min(B.shape[1], int(TOTAL / 30 * SR)); tot = B.sum(0); w = int(.4 * SR); hop = SR // 20
def kw(x): return lfilter([1, -2, 1], [1, -1.99004745483398, 0.99007225036621], lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585], x))  # K-weighting (LUFS), sama dengan mix_audio.py
def wn(z): z = kw(z); P = np.concatenate([[0], np.cumsum(z ** 2)]); return np.array([np.sqrt((P[min(i + w // 2, len(z))] - P[max(0, i - w // 2)]) / w) for i in range(0, N, hop)])
WP, WB = wn(B[2]), wn(B[0] + B[1])  # impact ⚡ vs semua bunyi lain (entrance + aksi + transisi + suasana)
seg = lambda W, s: 20 * np.log10(W[int(s['start'] / 30 * 20):int(s['end'] / 30 * 20) + 1].max() + 1e-9); lo = min(seg(WP, S[n - 1]) for n in POIN); hi = max(seg(WB, s) for s in S)
log(lo > hi, f'⚡ paling kuat: kekerasan (K-weighted) impact terlemah {lo:.1f} dB > bunyi lain terkeras di seluruh video {hi:.1f} dB (selisih {lo - hi:.1f} dB)')
dec = lambda p: np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-map', '0:a', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).mean(1)
x, y = dec(V), dec('public/voiceover.m4a'); n = min(len(x), len(y), N); r, z = x[:n] - y[:n], tot[:n]; k = float(np.dot(r, z) / np.dot(z, z)); log(abs(k - 1) < .05, f'SFX di file final = hasil mix yang dicek (level x{k:.2f})')
mp = open('preview/sfx_map.txt').read().split('\n')[:3]; log(float(re.search(r'⚡ (\d+)-', mp[2])[1]) >= 28, mp[2][2:]); tp = float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', J['tp'].split('Summary')[-1])[1]); log(tp <= -1, f'true-peak di file final {tp} dBFS (batas -1)'); log('Semua sudah ada' in open('preview/sfx_missing.txt').read(), 'SFX missing: 0')
if PROBE:
    for l in run('python3', 'scripts/check_costume.py', *PROBE).strip().split('\n'):
        if l[:2] in ('OK', 'GA'): log(l.startswith('OK'), l.split(None, 1)[1])
        elif 'porsi' in l: log(True, l.strip())
if __name__ == '__main__':
    open('preview/qa_final.txt', 'w').write(f"# QA FINAL video {M['judul']} ({M['out']})\n" + '\n'.join(out) + '\n'); print('\n'.join(out)); sys.exit(any(o.startswith('GAGAL') for o in out))
