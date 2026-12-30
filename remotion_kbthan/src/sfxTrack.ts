// Jadwal SFX: frame lokal shot (EV = kejadian di animasi). Dibaca scripts/sfx_cues.py → data/sfx_cues.json (mix audio, sfx_map).
// cls: poin = ⚡ poin penting (PALING KUAT, 30% volume VO; bunyi lain mengecil sebentar), ent = entrance & aksi = aksi (20%), trans = cut/flash/whip/badge (15%), amb = suasana (kelas aksi, lebih pelan).
// cut = bunyi transisi tiap hard cut: puncaknya tepat di frame cut, ekornya pendek (diatur scripts/sfx_cues.py).
// need = nama bunyi yang BELUM ADA di library; `file` = pengganti sementara dari library.
import {EV} from './characterTrack';
import {SHOTS, W} from './shots';
export type Cue = {n: number; event: number; cls: 'poin' | 'ent' | 'aksi' | 'trans' | 'amb'; file: string; note: string; dur?: number; g: number; off?: number; rev?: boolean; fade?: number; need?: string; cut?: boolean};
type O = Partial<Omit<Cue, 'n' | 'event' | 'cls' | 'file' | 'note'>>;
const C: Cue[] = [], add = (cls: Cue['cls'], n: number, t: number, file: string, note: string, o: O = {}) => { C.push({n, event: SHOTS[n - 1].start + Math.round(t), cls, file, note, g: 0, ...o}); };
const A = (n: number, t: number, file: string, note: string, o?: O) => add('aksi', n, t, file, note, o);
const T = (n: number, t: number, file: string, note: string, o?: O) => add('trans', n, t, file, note, o);
const AMB = (n: number, a: number, b: number, file: string, note: string, o: O = {}) => add('amb', n, a, file, note, {dur: (b - a) / 30, fade: 6, g: -8, ...o});
/** entrance: zoom in = whoosh masuk, zoom out = whoosh dibalik (mundur), flat = pop/thump lembut */
const IN = (n: number, file: string, g = -4) => add('ent', n, 5, file, 'zoom in, whoosh masuk', {g});
const OUT = (n: number, file: string, g = -4) => add('ent', n, 5, file, 'zoom out, whoosh mundur', {g, rev: true});
const FLAT = (n: number, file: string, what: string, g = -3, t = 1) => add('ent', n, t, file, `flat, ${what}`, {g});
/** ⚡ impact berlapis: [bunyi berat, bunyi khas] tepat di frame kamera miring */
const HIT = (n: number, ...L: [file: string, note: string, dur: number, g?: number][]) => { for (const [file, note, dur, g = 0] of L) add('poin', n, SHOTS[n - 1].tl![0] + 1, file, `⚡ ${note}`, {dur, g}); };
/** bunyi khas ⚡ yang kejadiannya bukan persis di frame miring */
const POIN = (n: number, t: number, file: string, note: string, o?: O) => add('poin', n, t, file, `⚡ ${note}`, o);

// ===== TRANSISI TIAP CUT (yang ganti fase: flash/whip/zoom-through, ditulis di shot-nya) =====
const CUTS: Record<number, [file: string, note: string]> = {}; // GANTI: tiap shot selain ganti fase -> [file, catatan], contoh di remotion_30hariv4
for (const [n, [file, note]] of Object.entries(CUTS)) add('trans', +n, 0, file, `cut: ${note}`, {cut: true});
void [A, T, AMB, IN, OUT, FLAT, HIT, POIN, EV, W]; // GANTI: SFX per shot
export const SFX: Cue[] = C;
