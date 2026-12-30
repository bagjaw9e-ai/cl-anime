// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
export type Entrance = 'in' | 'out' | 'flat';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFDFA8', PINKR = '#FF9CCB', CYAN = '#A6F3FF';
type M = [bg: string, tone: Tone, ent: Entrance, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228;
const META: M[] = [
  ['kos_bunk_room', 'green', 'in', PINKR, N, {tl: [16, 8, 'hold']}], ['radiology_room', 'rust', 'flat', '#D9F6FF', N], ['hospital_corridor', 'olive', 'in', '#F4FFE0', N],
  ['school_lab', 'maroon', 'out', WARM, N], ['microscope_room', 'plum', 'in', CYAN, N, {tl: [26, 7, 'back']}],
  ['crate_warehouse', 'brown', 'flat', '#FFF3CF', N, {tl: [35, -8, 'hold']}], ['meeting_room', 'green', 'out', WARM, N],
  ['coffee_bar', 'mustard', 'in', WARM, N], ['family_room', 'olive', 'flat', WARM, N], ['night_terrace', 'brown', 'out', '#FFC79A', N, {tl: [12, 7, 'hold']}], ['morning_street', 'rust', 'in', '#FFD98A', N, {tl: [15, -7, 'hold']}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, ent, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
