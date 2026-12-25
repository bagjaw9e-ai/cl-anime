"""26 kalimat storyboard -> data/beats.json (batas kalimat dari word-level Whisper) + chunk subtitle maks 3 kata (data/subs.json)
+ jadwal teks poin penting (data/keys.json). Chunk dipotong di tanda baca/jeda, hindari 1 kata & akhir di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
PH = {i: p for p, r in {'A': (1, 3), 'B': (4, 6), 'C': (7, 11), 'D': (12, 17), 'E': (18, 23), 'F': (24, 26)}.items() for i in range(r[0], r[1] + 1)}
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
vis = lambda i: len(W[i]['w'].replace('-', ' ').split())
beats, a = [], 0
for i, w in enumerate(W):
    if w['w'][-1] in '.?!':
        n = len(beats) + 1
        beats.append({'id': n, 'ph': PH[n], 'w0': a, 'w1': i + 1, 'start': 0.0 if n == 1 else W[a]['s'], 'text': ' '.join(x['w'] for x in W[a:i + 1])}); a = i + 1
assert len(beats) == 26 and a == len(W)
json.dump(beats, open(os.path.join(ROOT, 'data/beats.json'), 'w'), ensure_ascii=False, indent=0)

# ---------- poin penting: (kalimat, teks, kata mulai, kata akhir (ikut tertutup), warna) ----------
K = [(1, 'BUKAN SOLUSI', 'bukanlah', 'untuk', 'merah'), (2, 'MALAPETAKA', 'malapetaka', 'untuk', 'merah'), (4, 'BUKAN KURANG SEKS', 'bukan', 'seks,', 'biru'),
     (5, 'POLA TETAP SAMA', 'pola', 'sama.', 'oranye'), (8, 'BEBAN PSIKOLOGIS', 'beban', 'psikologis.', 'ungu'), (10, 'MALAH MARAH', 'malah', 'marah.', 'merah'),
     (11, 'ADA RAHASIA', 'ada', 'disembunyikan.', 'pink'), (14, 'JUSTRU TERBALIK', 'justru', 'terbalik.', 'oranye'), (15, 'HABITUASI', 'habituasi,', 'habituasi,', 'biru'),
     (17, 'PIKIRAN ENTAH KEMANA', 'pikirannya', 'lain.', 'ungu'), (19, 'SANG ISTRI', 'sang', 'istri.', 'pink'), (20, 'PENGKHIANATAN', 'pengkhianatan.', 'pengkhianatan.', 'merah'),
     (21, 'HILANG PERCAYA', 'kehilangan', 'percaya.', 'biru'), (22, 'BETRAYAL TRAUMA', 'betrayal', 'trauma,', 'ungu'), (23, 'BUKAN SALAH ISTRI', 'jauh', 'datang.', 'pink'),
     (25, 'JANGAN NAIF', 'jangan', 'kalau', 'merah'), (26, 'LINK DI BIO', 'lewat', 'untuk', 'oranye')]
keys, cover = [], {}
for bid, text, a, z, col in K:
    b = beats[bid - 1]; rng = range(b['w0'], b['w1'])
    i0 = next(i for i in rng if norm(W[i]['w']) == norm(a)); i1 = next(i for i in rng if i >= i0 and norm(W[i]['w']) == norm(z))
    nxt = W[i1 + 1]['s'] if i1 + 1 < len(W) else W[i1]['e'] + 1
    keys.append({'beat': bid, 'text': text, 's': W[i0]['s'], 'e': round(max(min(nxt, W[i1]['e'] + 0.35), W[i1]['e']), 3), 'color': col, 'count': False})
    for i in range(i0, i1 + 1): cover[i] = len(keys)
json.dump(keys, open(os.path.join(ROOT, 'data/keys.json'), 'w'), ensure_ascii=False, indent=0)

# ---------- chunk subtitle ----------
STARTERS = set('tapi padahal melainkan jadi yang untuk dari ke di dan atau karena kalau yaitu lalu saat sebelum sebagai dengan lewat malah bisa bakal cuma justru tetapi begitu akan harus sering bagaimana kenapa'.split())
ENDBAD = STARTERS | set('bukan tidak rasa cara konsep paling masih banyak link pria punya soal kurang para sang ada adiksi cukup makin sulit urusan video beban tetap jauh semacam orang'.split())
bstart = {b['w0'] for b in beats}
phrases, cur = [], []
for i, w in enumerate(W):
    if cur and (i in bstart or cover.get(i) != cover.get(i - 1)): phrases.append(cur); cur = []   # batas poin penting = batas chunk (tidak dobel)
    cur.append(i)
    if re.search(r'[.,?!:]$', w['w']) or i == len(W) - 1: phrases.append(cur); cur = []
OVR = {  # frasa -> ukuran chunk manual
}
subs = []
for ph in phrases:
    if ph[0] in cover: continue                                                                      # tertutup poin penting
    txt = ' '.join(W[i]['w'] for i in ph); n = len(ph)
    if txt in OVR: seg, p = [], 0
    else:
        best = [0.0] + [1e9] * n; prev = [0] * (n + 1)
        for j in range(1, n + 1):
            for L in (1, 2, 3):
                i0 = j - L
                if i0 < 0: continue
                nv = sum(vis(ph[q]) for q in range(i0, j))
                if nv > 3: continue
                c = {1: 3.0, 2: 0.5, 3: 0.0}[nv]
                if nv == 1 and W[ph[i0]]['e'] - W[ph[i0]]['s'] > 0.5: c = 1.6
                if j < n:
                    nx, la = W[ph[j]], W[ph[j - 1]]
                    if norm(nx['w']) in STARTERS: c -= 0.9
                    if nx['s'] - la['e'] > 0.18: c -= 1.0
                    if norm(la['w']) in ENDBAD: c += 2.0
                if best[i0] + c < best[j]: best[j] = best[i0] + c; prev[j] = i0
        seg, j = [], n
        while j > 0: seg.append(ph[prev[j]:j]); j = prev[j]
        seg = seg[::-1]
    if txt in OVR:
        for L in OVR[txt]: seg.append(ph[p:p + L]); p += L
        assert p == n, txt
    subs += [{'words': s, 's': W[s[0]]['s'], 'e': W[s[-1]]['e']} for s in seg]
assert all(sum(map(vis, c['words'])) <= 3 for c in subs) and sum(len(c['words']) for c in subs) + len(cover) == len(W)
json.dump(subs, open(os.path.join(ROOT, 'data/subs.json'), 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    for b in beats: print(f"{b['id']:2d} {b['ph']} {b['start']:7.2f}  {b['text'][:64]}")
    print(len(subs), 'chunk'); print(' | '.join(' '.join(W[i]['w'] for i in c['words']) for c in subs))
    for k in keys: print(k['beat'], k['text'], k['s'], k['e'], round(k['e'] - k['s'], 2))
