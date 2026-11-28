"""57 beat storyboard -> data/beats.json (start = timestamp kata pertama beat) + chunk subtitle 3 kata (data/subs.json).
Chunk: dipotong di tanda baca / jeda > 0,18 dtk, maks 3 kata, hindari chunk 1 kata & akhir chunk di kata sambung."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'data/words.json')))
BEATS = [  # (id, bagian, teks awal beat) — storyboard video "suami pengecut" (29 beat)
 (1,'HOOK','Bokep dan onani'),(2,'HOOK','udah bikin ribuan'),(3,'HOOK','jadi pengecut'),(4,'HOOK','yang enggak punya'),
 (5,'ONESHOT','Dia lebih milih'),
 (6,'B1','Kalau di kasur'),(7,'B1','Itu karena otaknya'),(8,'B1','Dia tega biarin'),(9,'B1','sementara jatah'),(10,'B1','demi kepuasan'),
 (11,'B2','Di dunia medis,'),(12,'B2','yang merusak saraf'),(13,'B2','Keseringan nonton'),(14,'B2','bikin visual cortex'),
 (15,'B2','cuma bereaksi'),(16,'B2','Akibatnya, tubuh'),(17,'B2','enggak lagi sanggup'),(18,'B2','Otaknya udah tumpul'),
 (19,'B2','bikin dia loyo'),(20,'B2','tapi malah beringas'),
 (21,'B3','Lebih ngerinya'),(22,'B3','bikin wibawa'),(23,'B3','Hormon oksitosinnya'),(24,'B3','bikin dia jadi'),
 (25,'B3','gampang ngamuk,'),(26,'B3','dan miskin gairah.'),
 (27,'CTA','Buat para suami'),(28,'CTA','langsung kuasai'),(29,'CTA','buat nyambung ulang'),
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
ENDBAD = STARTERS | {'otak','fungsi','jalan','masa','human','brain','prefrontal','layar','dalam','pada','insting','sistem','pusat','lewat','per','makin','mulai','lagi','udah','punya','bisa','dia','lo','tahun','jurnal','paling'}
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
OVR = {'Dia lebih milih ngunci pintu kamar mandi daripada nyentuh istrinya sendiri.': [3, 2, 2, 2, 2],
       'Kalau di kasur selalu ngeles capek kerja pas malam hari.': [3, 2, 2, 3],
       'Itu karena otaknya masih jadi budak imajinasi.': [3, 2, 2],
       'Buat para suami yang enggak mau keluarganya hancur gara-gara kebiasaan sampah,': [3, 3, 2, 3],
       'langsung kuasai konsep neuroplasticity dari PMO Savior lewat link di bio': [3, 1, 3, 2, 2],
       'buat nyambung ulang saraf otak lo yang udah rusak parah.': [3, 3, 2, 2]}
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
