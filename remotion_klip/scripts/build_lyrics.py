"""data/words.json (forced alignment) -> src/lyrics.ts
- koreksi manual (onset energi vokal) untuk kata yang meleset
- kata kunci per baris (kotak teal), chunk caption maks 3 kata, tanpa jeda kosong antar-chunk"""
import json, re
DUR = 115.287  # ffprobe public/song.m4a
d = json.load(open('data/words.json')); W = d['words']; L = d['lines']
# --- koreksi manual: indeks kata -> (start, end) / start saja (dicek terhadap peta energi vokal 40 ms) ---
FIX_START = {'Lebih': 88.95, 'Hormon': 96.86}
for w in W:
    if w['w'] in FIX_START and w['sec'] == 'bridge': w['s'] = FIX_START[w['w']]
for i in range(1, len(W)):  # monoton & tanpa overlap
    W[i]['s'] = max(W[i]['s'], W[i - 1]['s'] + 0.05)
    W[i - 1]['e'] = min(W[i - 1]['e'], W[i]['s']) if W[i]['s'] - W[i - 1]['e'] < 0.3 else W[i - 1]['e']
# --- kata kunci per baris (frasa = kata berurutan) ---
KEY = {
    0: ['ribuan', 'suami'], 1: ['pengecut'], 2: ['ngunci'], 3: ['istrinya'], 4: ['ngeles'], 5: ['budak'], 6: ['nangis'],
    7: ['kloset'], 8: ['ilusi.'], 9: ['delusi'], 10: ['mimpi'], 11: ['amarah,'], 12: ['berdarah-darah.'],
    13: ['medis,'], 14: ['erectile', 'dysfunction'], 15: ['saraf'], 16: ['visual', 'korteks', 'striatum'], 17: ['berlebihan.'],
    18: ['dopamin'], 19: ['Coolidge', 'effect'], 20: ['loyo'], 21: ['beringas'],
    26: ['prefrontal', 'korteks'], 27: ['musnah.'], 28: ['oksitosinnya'], 29: ['dingin,', 'ngamuk,', 'miskin', 'gairah.'],
}
for r in (22, 30):  # reff 2 & 3 = reff 1
    for k in range(4): KEY[r + k] = KEY[9 + k]
# --- chunking per baris: DP, maks 3 kata, jangan memecah frasa kunci, utamakan putus setelah koma ---
def chunks_for(idx):
    n = len(idx); key = KEY.get(W[idx[0]]['line'], [])
    isk = [W[i]['w'] in key for i in idx]
    best = [0] + [1e9] * n; prev = [0] * (n + 1)
    for j in range(1, n + 1):
        for sz in (1, 2, 3):
            i = j - sz
            if i < 0: continue
            c = {1: 2.2, 2: 0.6, 3: 0.0}[sz]
            if j < n and isk[j - 1] and isk[j] and W[idx[j - 1]]['w'] in key and W[idx[j]]['w'] in key and \
               key.index(W[idx[j]]['w']) == key.index(W[idx[j - 1]]['w']) + 1 and not W[idx[j - 1]]['w'].endswith(','):
                c += 50  # frasa kunci terpotong
            for k in range(i, j - 1):
                if W[idx[k]]['w'][-1] in ',.': c += 3  # koma/titik di tengah chunk
            if best[i] + c < best[j]: best[j] = best[i] + c; prev[j] = i
    out = []; j = n
    while j > 0: out.append(idx[prev[j]:j]); j = prev[j]
    return out[::-1]
CH = []
for li in range(len(L)):
    idx = [i for i, w in enumerate(W) if w['line'] == li]
    CH += chunks_for(idx)
# tampil: dari awal kata pertama s/d awal chunk berikut (tanpa jeda); di jeda panjang (>1,2 dtk) tahan 0,6 dtk lalu hilang
chunks = []
for k, c in enumerate(CH):
    s = W[c[0]]['s'] if k else 0.0
    nxt = W[CH[k + 1][0]]['s'] if k + 1 < len(CH) else None
    endw = W[c[-1]]['e']
    e = nxt if nxt is not None and nxt - endw < 1.2 else endw + 0.6
    chunks.append(dict(w=c, s=round(s, 3), e=round(min(e, DUR), 3)))
words = [dict(t=w['w'], s=round(w['s'], 3), e=round(w['e'], 3), line=w['line'], key=w['w'] in KEY.get(w['line'], [])) for w in W]
lines = [dict(sec=l['sec'], text=l['text'], s=words[min(i for i, w in enumerate(words) if w['line'] == li)]['s'],
              e=words[max(i for i, w in enumerate(words) if w['line'] == li)]['e']) for li, l in enumerate(L)]
ts = ['// AUTO-GENERATED oleh scripts/build_lyrics.py dari data/words.json (forced alignment Whisper-small DTW ke vokal Demucs).',
      '// Waktu dalam detik. key = kata kunci berkotak teal. Jangan edit manual: ubah KEY/FIX di skrip lalu jalankan ulang.',
      'export type Word = {t: string; s: number; e: number; line: number; key: boolean};',
      'export type Line = {sec: string; text: string; s: number; e: number};',
      'export type Chunk = {w: number[]; s: number; e: number};',
      'export const WORDS: Word[] = ' + json.dumps(words, ensure_ascii=False) + ';',
      'export const LINES: Line[] = ' + json.dumps(lines, ensure_ascii=False) + ';',
      'export const CHUNKS: Chunk[] = ' + json.dumps(chunks) + ';', '']
open('src/lyrics.ts', 'w').write('\n'.join(ts).replace('},{', '},\n  {'))
for c in chunks: print(f"{c['s']:7.2f}-{c['e']:7.2f}  " + ' '.join(('[' + words[i]['t'] + ']') if words[i]['key'] else words[i]['t'] for i in c['w']))
