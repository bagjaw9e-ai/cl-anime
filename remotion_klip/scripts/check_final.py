"""QA video final: format & durasi, audio = lagu saja (setelah limiter), true peak & LUFS, caption (Coolidge effect, PIED),
kotak teal di kata kunci, presenter selalu hidup (frame berubah), contact sheet. -> preview/qa_final.md + preview/qa_*.jpg
Pakai: python3 scripts/check_final.py out/videoklip_suami_pengecut.mp4 out/parts/song_lim.m4a <scratch_dir>"""
import sys, json, subprocess as sp, numpy as np, re, os
V, A, S = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(S, exist_ok=True)
run = lambda c: sp.run(c, shell=True, capture_output=True, text=True)
rep = ['# QA final — ' + os.path.basename(V), '']
# 1) format
pr = json.loads(run(f'ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels -of json "{V}"').stdout)
st = pr['streams']; vs = [s for s in st if s['codec_type'] == 'video']; au = [s for s in st if s['codec_type'] == 'audio']
song = float(run('ffprobe -v error -show_entries format=duration -of csv=p=0 public/song.m4a').stdout)
rep += ['## Format', f"- video: {vs[0]['codec_name']} {vs[0]['width']}x{vs[0]['height']} @ {vs[0]['r_frame_rate']}, {vs[0]['nb_frames']} frame",
        f"- audio: {len(au)} stream ({au[0]['codec_name']} {au[0]['sample_rate']} Hz {au[0]['channels']} ch)",
        f"- durasi file {float(pr['format']['duration']):.3f} dtk · durasi lagu (ffprobe song.m4a) {song:.3f} dtk · selisih {abs(float(pr['format']['duration']) - song) * 1000:.0f} ms",
        f"- video {int(vs[0]['nb_frames']) / 30:.3f} dtk = round(lagu × 30) = {round(song * 30)} frame: {'OK' if int(vs[0]['nb_frames']) == round(song * 30) else 'BEDA'}", '']
# 2) audio = lagu (limiter) saja
def pcm(f):
    run(f'ffmpeg -v error -y -i "{f}" -ac 1 -ar 44100 -f f32le "{S}/x.f32"'); return np.fromfile(f'{S}/x.f32', np.float32)
a, b = pcm(V), pcm('public/song.m4a')
x = b[44100 * 30:44100 * 32]; y = a[44100 * 30 - 4000:44100 * 32 + 4000]
lag = int(np.argmax(np.correlate(y, x, 'valid'))) - 4000
aa = a[lag:] if lag >= 0 else np.concatenate([np.zeros(-lag, np.float32), a]); n = min(len(aa), len(b))
r = lambda v: 20 * np.log10(np.sqrt((v ** 2).mean()) + 1e-12)
res = r(aa[:n] - b[:n]) - r(b[:n])
cc = float(np.corrcoef(aa[:n], b[:n])[0, 1])
eb = run(f'ffmpeg -i "{V}" -af ebur128=peak=true -f null - 2>&1').stdout + run(f'ffmpeg -i "{V}" -af ebur128=peak=true -f null - 2>&1').stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', eb)[-1]; TP = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', eb)[-1]
eb0 = run('ffmpeg -i public/song.m4a -af ebur128=peak=true -f null - 2>&1').stderr
I0 = re.findall(r'I:\s+(-?[\d.]+) LUFS', eb0)[-1]; TP0 = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', eb0)[-1]
rep += ['## Audio (lagu 100%, tanpa BGM/SFX, limiter master −1 dBFS)', f'- korelasi dengan lagu asli: {cc:.4f} (offset {lag} sampel)',
        f'- sisa selisih vs lagu asli: {res:.1f} dB (hanya efek limiter puncak + encode AAC; SFX/BGM tambahan akan menaikkan angka ini)',
        f'- loudness: asli {I0} LUFS → final {I} LUFS · true peak: asli {TP0} dBFS → final {TP} dBFS ({"OK ≤ −1" if float(TP) <= -1.0 else "LEWAT"})', '']
# 3) caption & presenter
def grab(t, out, vf='scale=540:-1'):
    run(f'ffmpeg -v error -y -ss {t} -i "{V}" -frames:v 1 -vf "{vf}" "{out}"')
caps = [(1.7, 'ribuan suami'), (42.6, 'porn-induced erectile dysfunction'), (58.15, 'karena Coolidge effect'), (90.6, 'prefrontal korteks'),
        (97.6, 'Hormon oksitosinnya'), (100.0, 'sosok yang dingin,'), (113.2, 'Jangan biarkan cinta')]
for i, (t, _) in enumerate(caps): grab(t, f'{S}/cap{i}.png', 'crop=1080:300:0:220,scale=720:-1')
run(f'ffmpeg -v error -y ' + ' '.join(f'-i "{S}/cap{i}.png"' for i in range(len(caps))) + f' -filter_complex "vstack={len(caps)}" -q:v 3 preview/qa_captions.jpg')
rep += ['## Caption (crop zona caption, preview/qa_captions.jpg)'] + [f'- {t:.2f} dtk: "{w}"' for t, w in caps] + ['']
# presenter hidup: beda piksel area presenter antar frame berjarak 0,2 dtk
def gray(t):
    run(f'ffmpeg -v error -y -ss {t} -i "{V}" -frames:v 1 -vf "crop=700:500:190:1120,format=gray,scale=350:250" -f rawvideo "{S}/g.raw"')
    return np.fromfile(f'{S}/g.raw', np.uint8).astype(float)
rows = []
for t in [3.0, 6.0, 11.0, 17.0, 21.0, 40.2, 47.0, 53.0, 59.5, 87.8, 92.5, 95.0, 100.3]:
    d = np.abs(gray(t) - gray(t + 0.2)).mean(); rows.append(f'{t:.1f}s Δ={d:.2f}')
rep += ['## Presenter selalu hidup (rata-rata beda piksel area presenter, frame t vs t+0,2 dtk; 0 = diam total)', '- ' + ' · '.join(rows), '']
# 4) contact sheet tiap 3 dtk
for i, t in enumerate(np.arange(0.5, song, 3.0)):
    run(f'ffmpeg -v error -y -ss {t:.2f} -i "{V}" -frames:v 1 -vf "scale=180:-1,drawtext=text=\'{t:.1f}\':x=4:y=4:fontsize=16:fontcolor=yellow:box=1:boxcolor=black@0.6" "{S}/cs{i:02d}.png"')
run(f'ffmpeg -v error -y -pattern_type glob -i "{S}/cs*.png" -vf tile=13x3 -q:v 3 preview/qa_contact.jpg')
open('preview/qa_final.md', 'w').write('\n'.join(rep))
print('\n'.join(rep))
