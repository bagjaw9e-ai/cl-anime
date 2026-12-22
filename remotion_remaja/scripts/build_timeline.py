"""42 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — 42 beat storyboard video "sejak remaja" (beat 1 = ONE SHOT IN, beat 2 = ONE SHOT OUT, satu section kontinu)
 (1,'ONE','Ini yang bakal'),(2,'ONE','Dan efek paling'),
 (3,'J1','Di fase remaja,'),(4,'J1','prefrontal cortex,'),(5,'J1','bagian otak yang'),(6,'J1','masih dalam tahap'),(7,'J1','Tapi tontonan'),
 (8,'J1','ngebuat sistem'),(9,'J1','yang jauh di'),(10,'J1','Akibatnya,'),(11,'J1','atau ngobrol'),(12,'J1','terasa hambar.'),(13,'J1','Dan di situlah'),
 (14,'J2','Di jebakan kedua'),(15,'J2','terjadi pergeseran'),(16,'J2','yang bikin otak'),(17,'J2','Kalau tiap kali'),(18,'J2','otak belajar'),
 (19,'J2','bukan diselesaikan.'),(20,'J2','Lama-lama,'),(21,'J2','tapi ambang'),(22,'J2','yang nuntut'),(23,'J2','buat ngasih'),
 (24,'J2','Menariknya,'),(25,'J2','untuk bisa pulih'),(26,'J2','yang bisa lo dapetin'),(27,'J2','Tapi ada satu jebakan'),
 (28,'J3','Masuk ke bahasan'),(29,'J3','yaitu brain fog'),(30,'J3','Stimulasi neurokimia'),(31,'J3','bikin jaringan'),(32,'J3','Seolah RAM'),
 (33,'J3','Contohnya kayak'),(34,'J3','atau baca satu'),(35,'J3','tapi baru tiga'),(36,'J3','Pas ditanya'),(37,'J3','lo lupa inti'),
 (38,'J3','Atau ngetik'),(39,'J3','Bukan berarti'),(40,'J3','tapi sinyal'),(41,'J3','karena kelelahan'),(42,'J3','dan terus kepikiran'),
]
norm = lambda t: re.sub(r'[^\w]', '', t).lower()
vis = lambda i: len(W[i]['w'].replace('-', ' ').split())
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
            nv = sum(vis(ph[q]) for q in range(i0, j))
            if nv > 3: continue
            c = {1: 3.0, 2: 0.5, 3: 0.0}[nv]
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
OVR = {  # frasa -> ukuran chunk (jumlah kata data; kata ulang "x-x" tampil 2 kata)
 'hal-hal yang butuh proses pelan kayak baca buku': [2, 3, 3],
 'otak belajar bahwa rasa enggak nyaman harus langsung dipadamkan lewat stimulasi instan,': [3, 3, 3, 3],
 'yang bisa lo dapetin di link di bio akun PMO Savior.': [2, 2, 2, 2, 3],
 'Tapi ada satu jebakan terakhir yang lebih ngeri efeknya yang harus lo tahu.': [3, 2, 3, 2, 3],
 'tapi baru tiga baris mata lo udah kosong.': [2, 2, 2, 2],
 'Atau ngetik kalimat simpel aja harus diulang berkali-kali.': [2, 3, 2, 1],
}
for ph, sizes in OVR.items():
    q = ph.split(); n = len(q)
    k0 = next(i for i in range(len(W)) if [w['w'] for w in W[i:i + n]] == q)
    idx = [j for j, c in enumerate(subs) if c['words'][0] >= k0 and c['words'][-1] < k0 + n]
    assert sum(len(subs[j]['words']) for j in idx) == n, ph
    assert sum(sizes) == n, ph
    pp = k0
    for L in sizes: assert sum(vis(i) for i in range(pp, pp + L)) <= 3, (ph, L); pp += L
    new, p = [], k0
    for L in sizes: ws_ = list(range(p, p + L)); new.append({'words': ws_, 's': W[ws_[0]]['s'], 'e': W[ws_[-1]]['e']}); p += L
    subs[idx[0]:idx[-1] + 1] = new
json.dump(subs, open(os.path.join(ROOT, 'data/subs.json'), 'w'), ensure_ascii=False, indent=0)
print(len(out), 'beat,', len(subs), 'chunk; durasi VO', W[-1]['e'])
for b in out: print(f"{b['id']:2d} {b['sec']:7s} {b['start']:7.2f}  {b['text'][:70]}")
print(' | '.join(' '.join(W[i]['w'] for i in c['words']) for c in subs))
