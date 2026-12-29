// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
export type Entrance = 'in' | 'out' | 'flat';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFDFA8', PINKR = '#FF9CCB', CYAN = '#A6F3FF', DAWN = '#FFE9BE';
type M = [bg: string, tone: Tone, ent: Entrance, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228, PK = 330, CY = 188;
const META: M[] = [
  ['kos_study', 'maroon', 'in', WARM, N, {lit: 1}], ['kos_hall', 'brown', 'out', WARM, N], ['fire_stairs', 'green', 'flat', WARM, N], ['bus_stop', 'mustard', 'in', WARM, N, {tl: [30, -8, 'hold']}],
  ['bathroom_sink', 'maroon', 'out', WARM, N], ['living_sofa', 'rust', 'flat', WARM, N], ['kos_kitchen', 'green', 'in', WARM, N], ['bike_parking', 'brown', 'flat', '#FFC79A', N, {tl: [11, 8, 'back']}],
  ['dark_bedroom', 'olive', 'out', PINKR, N], ['noon_office', 'mustard', 'flat', WARM, N], ['kos_balcony', 'green', 'in', PINKR, N, {tl: [30, -7, 'back']}], ['mall_escalator', 'rust', 'flat', WARM, N], ['small_gym', 'maroon', 'out', '#FFF0CE', N, {tl: [20, 7, 'hold']}],
  ['house_porch', 'olive', 'in', DAWN, N], ['library', 'brown', 'flat', WARM, N], ['elevator', 'mustard', 'in', PINKR, N, {tl: [6, -9, 'back'], snap: true}], ['campus_hall', 'plum', 'out', WARM, N], ['clinic_wait', 'rust', 'in', '#B9FFE0', N, {tl: [27, 7, 'hold']}], ['food_stall', 'green', 'flat', '#D9DDE2', N],
  ['gaming_corner', 'olive', 'in', PINKR, PK], ['parked_car', 'mustard', 'flat', PINKR, PK], ['messy_old_room', 'olive', 'out', PINKR, N, {tl: [10, -9, 'back']}], ['garage', 'plum', 'flat', WARM, N], ['futsal', 'mustard', 'in', PINKR, PK, {tl: [14, 7, 'hold']}],
  ['cafe', 'green', 'in', CYAN, 0, {tl: [70, -6, 'back']}], ['city_bus', 'brown', 'flat', WARM, N], ['front_door', 'maroon', 'out', WARM, N], ['basement', 'olive', 'in', PINKR, 174, {tl: [34, 8, 'hold'], char: false}],
  ['morning_window', 'mustard', 'out', DAWN, N], ['city_park', 'olive', 'flat', DAWN, N], ['coworking', 'rust', 'in', '#A8FFF1', N], ['tidy_bedroom', 'green', 'flat', WARM, N], ['science_class', 'plum', 'in', CYAN, CY, {char: false}],
  ['planetarium', 'maroon', 'in', CYAN, CY, {tl: [18, -7, 'back']}], ['sidewalk', 'brown', 'flat', '#C9FFF6', 174, {char: false}], ['barbershop', 'mustard', 'out', WARM, N], ['apartment', 'rust', 'flat', WARM, N], ['midnight_lounge', 'olive', 'in', PINKR, PK, {tl: [30, 7, 'hold'], char: false, slow: true}],
  ['rooftop', 'plum', 'out', '#FFC59B', N], ['station', 'olive', 'flat', WARM, N], ['back_terrace', 'rust', 'in', WARM, N, {tl: [15, 6, 'back']}], ['night_office', 'mustard', 'flat', WARM, N], ['jogging_track', 'green', 'out', DAWN, N, {tl: [29, -7, 'back']}],
  ['restaurant', 'brown', 'in', WARM, N], ['park_bench', 'rust', 'flat', '#FFC59B', N], ['stadium', 'maroon', 'out', '#FFF0CE', N, {tl: [15, 7, 'back']}], ['dawn_road', 'olive', 'out', '#FFD98A', N], ['kos_door', 'mustard', 'in', DAWN, N, {tl: [28, -7, 'hold']}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, ent, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
