// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
export type Entrance = 'in' | 'out' | 'flat';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFDFA8', PINKR = '#FF9CCB', CYAN = '#A6F3FF', DAWN = '#FFE9BE';
type M = [bg: string, tone: Tone, ent: Entrance, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228;
const META: M[] = [
  ['cramped_kos_night', 'green', 'in', PINKR, N, {tl: [17, 7, 'back']}], ['doctor_room', 'rust', 'flat', WARM, N], ['hospital_corridor', 'olive', 'in', '#F2FFD9', N, {}],
  ['school_lab', 'maroon', 'out', WARM, N], ['microscope_room', 'plum', 'in', CYAN, N, {tl: [25, 7, 'hold']}],
  ['storage_shed', 'brown', 'flat', '#FFF3D6', N, {tl: [34, 6, 'back']}], ['meeting_room', 'green', 'out', WARM, N],
  ['coffee_shop', 'mustard', 'in', WARM, N, {snap: true}], ['family_room', 'olive', 'flat', '#FFD2CC', N], ['front_terrace_night', 'brown', 'out', '#FFB9A8', N, {tl: [16, -7, 'hold']}], ['morning_street', 'rust', 'in', DAWN, N, {tl: [15, 7, 'hold']}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, ent, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
