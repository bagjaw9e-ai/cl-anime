"""src/lyrics.ts + src/beats.ts -> src/sections.ts
Batas section di downbeat; tiap scene storyboard mulai di beat (atau 1/8 beat) terdekat SEBELUM/PAS kata pertamanya,
supaya kartu sudah masuk saat kata dinyanyikan. Reff: scene per baris di downbeat/beat."""
import json, re
def arr(name, src):
    return json.loads(re.search(rf'export const {name}[^=]*= (\[.*?\]);', src, re.S).group(1))
B = open('src/beats.ts').read(); Ly = open('src/lyrics.ts').read()
BEATS, DOWN = arr('BEATS', B), arr('DOWNBEATS', B)
EIGHTHS = sorted(set([round(b, 3) for b in BEATS] + [round(b + 0.4, 3) for b in BEATS]))
LINES = arr('LINES', Ly); DUR = 115.287
SEC = [  # (id, mulai, akhir) — di downbeat (bridge: beat sebelum pickup "Lebih" 88,95)
    ('bait1', 0.0, 25.83), ('reff1', 25.83, 38.63), ('bait2', 38.63, 64.23), ('reff2', 64.23, 77.03),
    ('interlude', 77.03, 88.23), ('bridge', 88.23, 102.63), ('reff3', 102.63, DUR)]
# scene storyboard: (no, section, baris lirik pertama, ringkasan)
SB = [(1, 0, 'HP grid blur 18+ + counter 1.000+ SUAMI'), (2, 1, 'KARTU SUAMI dicap PENGECUT'), (3, 2, 'pintu kamar mandi, kunci muter'),
      (4, 3, 'chat WA Istri: nunggu di kamar, tak dibalas'), (5, 4, 'tumpukan chat "capek kerja, besok aja" Sen-Min'),
      (6, 5, 'riwayat browser blur jam 00.47-02.15'), (7, 6, 'polaroid istri meluk bantal nangis 05.00'),
      (8, 7, 'kloset di-flush, tisu hanyut'), (9, 8, 'layar HP mati memantulkan wajah kosong'),
      (10, 9, 'REFF papan gabus: polaroid + benang merah ke foto suami'), (11, 10, 'foto pernikahan di kasur robek'),
      (12, 11, 'kamar gelap, titik merah HP, gebrak meja, kertas terbang'), (13, 12, 'kertas hati ditusuk pin, tinta merah netes'),
      (14, 13, 'HASIL KONSULTASI DOKTER (kop klinik)'), (15, 14, 'baris diagnosis di-stabilo'), (16, 15, 'siluet tubuh berpakaian, saraf putus-putus'),
      (17, 16, 'scan otak: visual korteks & striatum dilingkari'), (18, 17, 'grafik reaksi: input 18+ melonjak'),
      (19, 18, 'foto pernikahan + meter DOPAMIN jatuh'), (20, 19, 'grafik gergaji COOLIDGE EFFECT'), (21, 20, 'split bawah RANJANG: loyo'),
      (22, 21, 'split atas LAYAR: melotot pegang HP'),
      (101, 22, 'REFF2 papan gabus + dokumen medis, benang lebih banyak'), (102, 23, 'foto pernikahan robek jadi 4'),
      (103, 24, 'kamar gelap gebrak meja (lebih merah)'), (104, 25, 'kertas hati 2 pin, tinta netes'),
      (23, 26, 'scan otak SEBELUM/SESUDAH slider'), (24, 27, 'Kartu Keluarga: Kepala Keluarga memudar'),
      (25, 28, 'hasil lab OKSITOSIN: RENDAH'), (26, 29, 'stempel DINGIN / NGAMUK / MISKIN GAIRAH'),
      (201, 30, 'REFF3 papan penuh'), (202, 31, 'foto pernikahan robek'), (203, 32, 'gebrak meja'), (204, 33, 'kertas hati -> pull-out, lampu redup, titik merah')]
def sec_of(t):
    for s in SEC:
        if s[1] <= t < s[2]: return s[0]
    return SEC[-1][0]
def snap(t, grid):
    # kandidat di [t-0.6, t+0.12]; utamakan beat (bonus) yang paling dekat ke t-0.1
    best = None
    for g in grid:
        if t - 0.6 <= g <= t + 0.12:
            c = abs(g - (t - 0.1)) - (0.12 if any(abs(g - b) < 1e-3 for b in BEATS) else 0)
            if best is None or c < best[0]: best = (c, g)
    return best[1] if best else t
SC = []
for no, li, txt in SB:
    t = LINES[li]['s']
    st = 0.0 if no == 1 else snap(t, EIGHTHS)
    for sid, a, b in SEC:  # scene pertama tiap section = awal section (downbeat)
        if abs(st - a) < 1.0: st = a
    s = sec_of(st + 0.01)
    SC.append(dict(no=no, sec=s, line=li, start=round(st, 3), lyric=round(t, 3), text=txt))
SC.append(dict(no=0, sec='interlude', line=-1, start=77.03, lyric=None, text='INTERLUDE (instrumental 77-89 dtk): lihat catatan'))
SC.sort(key=lambda x: x['start'])
for i, c in enumerate(SC): c['end'] = SC[i + 1]['start'] if i + 1 < len(SC) else DUR
ts = ['// AUTO-GENERATED oleh scripts/build_sections.py. Waktu dalam detik; start scene di-snap ke beat/1/8-beat terdekat sebelum kata pertama.',
      "export type SectionId = 'bait1' | 'reff1' | 'bait2' | 'reff2' | 'interlude' | 'bridge' | 'reff3';",
      'export const DURATION = %.3f;' % DUR, 'export const FPS = 30;',
      'export const DURATION_FRAMES = Math.round(DURATION * FPS); // 3459',
      'export const SECTIONS: {id: SectionId; s: number; e: number}[] = ' + json.dumps([dict(id=a, s=b, e=c) for a, b, c in SEC]) + ';',
      'export type SceneDef = {no: number; sec: SectionId; line: number; start: number; end: number; lyric: number | null; text: string};',
      'export const SCENES: SceneDef[] = ' + json.dumps(SC, ensure_ascii=False).replace('}, {', '},\n  {') + ';', '']
open('src/sections.ts', 'w').write('\n'.join(ts))
for c in SC:
    on = 'downbeat' if any(abs(c['start'] - d) < 1e-3 for d in DOWN) else 'beat' if any(abs(c['start'] - d) < 1e-3 for d in BEATS) else '1/8' if c['start'] in EIGHTHS else '-'
    print(f"{c['no']:3d} {c['sec']:9s} {c['start']:7.2f}-{c['end']:7.2f} ({c['end']-c['start']:4.1f}s) vokal@{c['lyric']} [{on}] {c['text']}")
