// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
export type Entrance = 'in' | 'out' | 'flat';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; /** jarak shot + angle sesuai storyboard */ dist: 'close' | 'medium' | 'wide'; angle: string; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFE3B8', LAMP = '#FFD08A', MOON = '#EFE4FF', ROSE = '#FF9CCB', COOL = '#F4F0FF', DAWN = '#FFE9C4';
export type Dist = 'close' | 'medium' | 'wide';
type M = [bg: string, tone: Tone, ent: Entrance, dist: Dist, angle: string, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228, K = 318, Y = 44; // rona subjek: navy / pink layar / kuning gaun
const META: M[] = [
  ['living_night_seat', 'green', 'in', 'medium', 'POV istri', ROSE, K, {tl: [44, 8, 'hold']}], ['dining_lamps', 'brown', 'flat', 'close', 'samping kanan', WARM, N], ['tv_room_above', 'green', 'in', 'medium', 'atas bahu, dari atas', ROSE, K], ['sofa_wall_side', 'maroon', 'flat', 'wide', 'samping kanan', COOL, N],
  ['library_desk_above', 'wine', 'in', 'close', 'dari atas', WARM, N, {tl: [55, -7, 'hold']}], ['work_mat_above', 'brown', 'flat', 'medium', 'dari atas (top-down)', WARM, K], ['dark_bed_pov', 'green', 'in', 'close', 'POV suami', ROSE, K], ['fan_ceiling_low', 'brown', 'out', 'medium', 'dari bawah', ROSE, N],
  ['porch_lantern', 'green', 'in', 'close', 'samping kiri', ROSE, K, {tl: [66, 8, 'hold']}], ['gym_rafters', 'plum', 'out', 'wide', 'dari bawah', WARM, N], ['wife_side_room', 'plum', 'flat', 'medium', 'samping kanan', MOON, Y], ['workroom_from_door', 'green', 'in', 'wide', 'dari pintu (POV istri)', ROSE, K, {tl: [26, -8, 'hold']}],
  ['pinboard_desk', 'brown', 'flat', 'close', 'POV suami', ROSE, K], ['gaming_surface', 'green', 'out', 'close', 'dari bawah (permukaan meja)', ROSE, K], ['therapy_corner', 'maroon', 'in', 'medium', 'depan', WARM, N], ['laundry_night', 'green', 'in', 'close', 'POV suami', WARM, 352, {tl: [12, 7, 'hold']}],
  ['fridge_kitchen', 'wine', 'flat', 'medium', 'samping kiri', WARM, Y], ['dining_from_low', 'brown', 'in', 'medium', 'dari bawah', WARM, N, {tl: [22, -9, 'hold']}], ['balcony_city', 'green', 'flat', 'close', 'samping kepala (profil)', WARM, N], ['floor_level_lounge', 'plum', 'out', 'close', 'dari bawah (setinggi kaki)', COOL, Y],
  ['long_hallway_low', 'brown', 'out', 'medium', 'dari bawah', WARM, N, {tl: [68, 8, 'hold']}], ['sunrise_window', 'maroon', 'flat', 'close', 'depan', DAWN, Y], ['tv_bedroom', 'green', 'in', 'medium', 'POV istri', ROSE, N], ['vanity_above', 'plum', 'flat', 'close', 'dari atas', LAMP, Y],
  ['bedroom_doorway', 'wine', 'in', 'medium', 'samping kiri', WARM, Y, {tl: [12, -7, 'hold']}], ['wrecked_lounge_above', 'brown', 'out', 'wide', 'dari atas (top-down)', WARM, N, {slow: true}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, ent, dist, angle, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent, dist, angle, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
