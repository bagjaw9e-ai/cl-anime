"""QA sinkron: energi vokal (stem Demucs) + onset kata (lyrics.ts) + pergantian chunk caption + pergantian kartu/adegan
(sections.ts) + grid beat/downbeat (beats.ts) -> preview/sync_check.png (1 baris per 20 dtk) + ringkasan teks.
Pakai: python3 scripts/sync_check.py <vocals.wav>"""
import sys, json, re, numpy as np, soundfile as sf
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
def arr(name, src): return json.loads(re.search(rf'export const {name}[^=]*= (\[.*?\]);', src, re.S).group(1))
B = open('src/beats.ts').read(); L = open('src/lyrics.ts').read(); S = open('src/sections.ts').read()
BEATS, DOWN = arr('BEATS', B), arr('DOWNBEATS', B)
WORDS, CHUNKS, SCENES = arr('WORDS', L), arr('CHUNKS', L), arr('SCENES', S)
a, sr = sf.read(sys.argv[1], always_2d=True); a = a.mean(1)
hop = sr // 100; env = np.array([np.sqrt((a[i:i + hop] ** 2).mean()) for i in range(0, len(a) - hop, hop)])
db = 20 * np.log10(env + 1e-6); tt = np.arange(len(db)) / 100
DUR = 115.287; ROW = 20; n = int(np.ceil(DUR / ROW))
fig, axs = plt.subplots(n, 1, figsize=(26, 3.1 * n), facecolor='#0E1420')
for r, ax in enumerate(axs):
    t0, t1 = r * ROW, min(DUR, (r + 1) * ROW)
    ax.set_facecolor('#0E1420'); ax.set_xlim(t0, t0 + ROW); ax.set_ylim(-60, 12)
    m = (tt >= t0) & (tt < t1); ax.fill_between(tt[m], -60, db[m], color='#3A6EA5', alpha=0.8, lw=0)
    for b in BEATS:
        if t0 <= b < t1: ax.axvline(b, color='#4A5568', lw=0.8)
    for d in DOWN:
        if t0 <= d < t1: ax.axvline(d, color='#A0AEC0', lw=1.6)
    for w in WORDS:
        if t0 <= w['s'] < t1:
            ax.plot([w['s'], w['s']], [-14, -4], color='#2EC4B6' if w['key'] else '#FFFFFF', lw=1.4)
            ax.text(w['s'], -16, w['t'], color='#2EC4B6' if w['key'] else '#E2E8F0', fontsize=8, rotation=90, va='top', ha='right')
    for c in CHUNKS:
        if t0 <= c['s'] < t1: ax.plot([c['s']], [-2], marker='v', color='#FFE45C', ms=7)
    for s in SCENES:
        if t0 <= s['start'] < t1:
            ax.axvline(s['start'], color='#E5484D', lw=2.4, ymin=0.82)
            ax.text(s['start'] + 0.05, 9, f"{s['no']} {s['sec']}", color='#FF9A9E', fontsize=9, va='top')
    ax.tick_params(colors='#A0AEC0', labelsize=8); ax.set_yticks([])
    for sp in ax.spines.values(): sp.set_color('#2A3446')
axs[0].set_title('SYNC CHECK — biru: energi vokal Demucs · garis abu tipis: beat · abu tebal: downbeat · putih/teal: onset kata (teal = kotak kunci) · '
                 'kuning ▼: chunk caption ganti · merah: kartu/adegan ganti', color='#F2EEE6', fontsize=13, loc='left')
plt.tight_layout(); plt.savefig('preview/sync_check.png', dpi=72, facecolor='#0E1420')
# ringkasan: jarak pergantian kartu ke beat terdekat
off = [min(abs(s['start'] - b) for b in BEATS + [x + 0.4 for x in BEATS]) for s in SCENES if s['start'] > 0]
ondb = sum(1 for s in SCENES if any(abs(s['start'] - d) < 0.01 for d in DOWN)); onb = sum(1 for s in SCENES if any(abs(s['start'] - d) < 0.01 for d in BEATS))
print(f'{len(SCENES)} pergantian: {ondb} tepat downbeat, {onb} tepat beat (termasuk downbeat), maks jarak ke grid 1/8 = {max(off) * 1000:.0f} ms')
lead = [s['lyric'] - s['start'] for s in SCENES if s['lyric'] is not None]
print(f'kartu masuk sebelum kata pertamanya: median {np.median(lead):.2f} dtk, min {min(lead):.2f}, maks {max(lead):.2f}')
gaps = [CHUNKS[i + 1]['s'] - CHUNKS[i]['e'] for i in range(len(CHUNKS) - 1)]
print(f'{len(CHUNKS)} chunk caption; celah kosong >0: {sum(1 for g in gaps if g > 0.01)} (hanya di jeda instrumental), maks kata/chunk {max(len(c["w"]) for c in CHUNKS)}')
