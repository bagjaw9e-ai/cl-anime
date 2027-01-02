// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
/** SELANG-SELING otomatis: shot ganjil zoom in, shot genap zoom out (permintaan user, tidak diisi manual) */
export type Entrance = 'in' | 'out';
export const entOf = (n: number): Entrance => n % 2 ? 'in' : 'out';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; /** jarak shot + angle sesuai storyboard */ dist: 'close' | 'medium' | 'wide'; angle: string; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFE3B8', LAMP = '#FFD08A', MOON = '#EFE4FF', ROSE = '#FF9CCB', COOL = '#F4F0FF', DAWN = '#FFE9C4';
export type Dist = 'close' | 'medium' | 'wide';
type M = [bg: string, tone: Tone, dist: Dist, angle: string, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228, K = 318, Y = 44; // rona subjek: navy / pink layar / kuning gaun
const META: M[] = [
  ['living_night_seat', 'green', 'medium', 'POV istri', ROSE, K, {tl: [44, 8, 'hold']}], ['dining_lamps', 'brown', 'close', 'samping kanan', WARM, N], ['tv_room_above', 'green', 'medium', 'atas bahu, dari atas', ROSE, K], ['sofa_wall_side', 'maroon', 'wide', 'samping kanan', COOL, N],
  ['library_desk_above', 'wine', 'close', 'dari atas', WARM, N, {tl: [55, -7, 'hold']}], ['work_mat_above', 'brown', 'medium', 'dari atas (top-down)', WARM, K], ['dark_bed_pov', 'green', 'close', 'POV suami', ROSE, K], ['fan_ceiling_low', 'brown', 'medium', 'dari bawah', ROSE, N],
  ['porch_lantern', 'green', 'close', 'samping kiri', ROSE, K, {tl: [66, 8, 'hold']}], ['gym_rafters', 'plum', 'wide', 'dari bawah', WARM, N], ['wife_side_room', 'plum', 'medium', 'samping kanan', MOON, Y], ['workroom_from_door', 'green', 'wide', 'dari pintu (POV istri)', ROSE, K, {tl: [26, -8, 'hold']}],
  ['pinboard_desk', 'brown', 'close', 'POV suami', ROSE, K], ['gaming_surface', 'green', 'close', 'dari bawah (permukaan meja)', ROSE, K], ['therapy_corner', 'maroon', 'medium', 'depan', WARM, N], ['laundry_night', 'green', 'close', 'POV suami', WARM, 352, {tl: [12, 7, 'hold']}],
  ['fridge_kitchen', 'wine', 'medium', 'samping kiri', WARM, Y], ['dining_from_low', 'brown', 'medium', 'dari bawah', WARM, N, {tl: [22, -9, 'hold']}], ['balcony_city', 'green', 'close', 'samping kepala (profil)', WARM, N], ['floor_level_lounge', 'plum', 'close', 'dari bawah (setinggi kaki)', COOL, Y],
  ['long_hallway_low', 'brown', 'medium', 'dari bawah', WARM, N, {tl: [68, 8, 'hold']}], ['sunrise_window', 'maroon', 'close', 'depan', DAWN, Y], ['tv_bedroom', 'green', 'medium', 'POV istri', ROSE, N], ['vanity_above', 'plum', 'close', 'dari atas', LAMP, Y],
  ['bedroom_doorway', 'wine', 'medium', 'samping kiri', WARM, Y, {tl: [12, -7, 'hold']}], ['wrecked_lounge_above', 'brown', 'wide', 'dari atas (top-down)', WARM, N, {slow: true}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, dist, angle, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent: entOf(i + 1), dist, angle, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
