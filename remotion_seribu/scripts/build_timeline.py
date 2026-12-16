"""27 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — storyboard video "seribu adegan" (27 potongan narasi)
 (1,'IN','Ngelihat ceweknya aja'),(2,'OUT','Sementara di dunia'),
 (3,'F1','Berdasarkan research'),(4,'F1','itu seperti yang'),(5,'F1','itu bisa menyebabkan'),(6,'F1','Jadi kalau lu'),(7,'F1','apalagi lima kali'),
 (8,'F1','itu most likely'),(9,'F1','itu bisa membuat'),
 (10,'F2','Orang-orang gitu pada'),(11,'F2','"Ya adiksi pornografi'),(12,'F2','"Ah enggak lah'),(13,'F2','Kalau memang bener-bener'),(14,'F2','ya udah, if'),
 (15,'F3','Tapi yang gua'),(16,'F3','ada berapa pernikahan'),(17,'F3','Ada berapa hati'),(18,'F3','"Gila, dia'),(19,'F3','Adiksi itu bikin'),
 (20,'F3','Iya, kan?'),(21,'F3','Pokoknya enggak bisa'),(22,'F3','terus marah-marah'),(23,'F3','Ya kayak gitu-gitulah'),(24,'F3','Itu nyata.'),
 (25,'F4','Jadi buat orang-orang'),(26,'F4','Oke, anggap aja'),(27,'F4','Tapi kalau perilaku'),
]
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
NW = [norm(w['w']) for w in W]
k = 0; out = []
for bid, sec, txt in BEATS:
    q = [norm(x) for x in txt.split()]
    while NW[k:k + len(q)] != q: k += 1
    out.append({'id': bid, 'sec': sec, 'w0': k, 'start': 0.0 if bid == 1 else W[k]['s']}); k += len(q)
for i, b in enumerate(out):
    b['w1'] = out[i + 1]['w0'] if i + 1 < len(out) else len(W)
    b['text'] = ' '.join(w['w'] for w in W[b['w0']:b['w1']])
json.dump(out, open(os.path.join(ROOT, 'data/beats.json'), 'w'), ensure_ascii=False, indent=0)
# subtitle chunks (segmentasi optimal per frasa; batas beat juga jadi batas frasa)
STARTERS = {'tapi', 'padahal', 'makanya', 'ditambah', 'bahkan', 'walaupun', 'masalahnya', 'kalau','tapi','karena','dan','atau','jadi','buat','yang','bahkan','sampai','maka','bahwa','walaupun','dibanding','tanpa','tiap','cuma','sebagai','bukan','dari','ke','sama','di'}
ENDBAD = STARTERS | {'otak','fungsi','jalan','masa','human','brain','prefrontal','layar','dalam','pada','insting','sistem','kadar','hormon','garis','mimpi','hawa','sama','pusat','lewat','per','makin','mulai','lagi','udah','punya','bisa','dia','lo','tahun','jurnal','paling'}
bstart = {b['w0'] for b in out}
phrases, cur = [], []
for i, w in enumerate(W):
    if i in bstart and cur: phrases.append(cur); cur = []
    cur.append(i)
    if re.search(r'[.,?!]$', w['w']) or i == len(W) - 1: phrases.append(cur); cur = []
subs = []
for ph in phrases:
    n = len(ph); best = [0.0] + [1e9] * n; prev = [0] * (n + 1)
    for j in range(1, n + 1):
        for L in (1, 2, 3):
            i0 = j - L
            if i0 < 0: continue
            c = {1: 3.0, 2: 0.5, 3: 0.0}[L]
            if j < n:
                nx, la = W[ph[j]], W[ph[j - 1]]
                if norm(nx['w']) in STARTERS: c -= 0.9
                if nx['s'] - la['e'] > 0.18: c -= 1.0
                if norm(la['w']) in ENDBAD: c += 2.0
            if best[i0] + c < best[j]: best[j] = best[i0] + c; prev[j] = i0
    seg, j = [], n
    while j > 0: seg.append(ph[prev[j]:j]); j = prev[j]
    subs += [{'words': s, 's': W[s[0]]['s'], 'e': W[s[-1]]['e']} for s in seg[::-1]]
# koreksi manual pasangan chunk berurutan: "a|b" -> jumlah kata chunk pertama yang baru
FIX = {}
txt = lambda c: ' '.join(W[i]['w'] for i in c['words'])
for i in range(len(subs) - 1):
    k = FIX.get(txt(subs[i]) + '|' + txt(subs[i + 1]))
    if k:
        ws_ = subs[i]['words'] + subs[i + 1]['words']
        subs[i] = {'words': ws_[:k], 's': W[ws_[0]]['s'], 'e': W[ws_[k - 1]]['e']}
        subs[i + 1] = {'words': ws_[k:], 's': W[ws_[k]]['s'], 'e': W[ws_[-1]]['e']}
# override manual: frasa (urutan kata persis) -> ukuran chunk baru
OVR = {
 'lu udah seribu adegan ada di sini.': [2, 2, 3],
 'Tapi yang gua hadapi,': [2, 2],
 '"Gila, dia lebih suka sama porno dibandingkan sama gue, Mbak."': [2, 2, 3, 3],
 'Iya, kan?': [2],
 '"Ah gua enggak percaya, Mbak, enggak ada kerusakan otak."': [2, 3, 2, 2],
 'Oke, anggap aja enggak ada kerusakan otak dalam 20 tahun.': [3, 2, 2, 3],
 # kata ulang ("apa-apa" tampil "apa apa" = 2 kata di layar) -> chunk dipendekkan supaya maks 3 kata TERLIHAT
 '"Ah enggak lah, gua enggak apa-apa, gua enggak apa-apa."': [3, 2, 1, 2, 1],
 'Kalau memang bener-bener tidak ada efek dopamin sama sekali dalam adiksi pornografi,': [2, 2, 2, 3, 3],
 'Ada berapa hati yang patah gara-gara,': [3, 2, 1],
 'Ya kayak gitu-gitulah,': [2, 1],
 'Jadi buat orang-orang yang bilang,': [2, 1, 2],
}
for ph, sizes in OVR.items():
    q = ph.split(); n = len(q)
    k0 = next(i for i in range(len(W)) if [w['w'] for w in W[i:i + n]] == q)
    idx = [j for j, c in enumerate(subs) if c['words'][0] >= k0 and c['words'][-1] < k0 + n]
    assert sum(len(subs[j]['words']) for j in idx) == n, ph
    assert sum(sizes) == n, ph
    new, p = [], k0
    for L in sizes: ws_ = list(range(p, p + L)); new.append({'words': ws_, 's': W[ws_[0]]['s'], 'e': W[ws_[-1]]['e']}); p += L
    subs[idx[0]:idx[-1] + 1] = new
json.dump(subs, open(os.path.join(ROOT, 'data/subs.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), 'beat,', len(subs), 'chunk; durasi VO', W[-1]['e'])
for b in out: print(f"{b['id']:2d} {b['sec']:7s} {b['start']:7.2f}  {b['text'][:70]}")
print(' | '.join(' '.join(W[i]['w'] for i in c['words']) for c in subs))
