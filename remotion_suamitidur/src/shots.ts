// 1 frasa (koma/titik) = 1 shot. start/end dari timestamp Whisper + jeda (data/shots.json); cut ±2 frame sebelum kata pertama.
// hue = rona subjek/ilustrasi utama (untuk cek kontras ≥ 60° dengan nada tempat, scripts/check_shots.py). tl = [frame mulai miring, derajat, 'hold' | 'back'].
import data from '../data/shots.json';
import type {Tone} from './theme';
export type Entrance = 'in' | 'out' | 'flat';
export type Shot = {n: number; start: number; end: number; d: number; text: string; bg: string; tone: Tone; ent: Entrance; tilt: boolean; tl?: [number, number, 'hold' | 'back']; char: boolean; hue: number; rim: string; lit: 1 | -1; /** zoom in pelan 30 frame */ slow?: boolean; /** zoom in kilat 6 frame */ snap?: boolean};
export const TOTAL = data[data.length - 1].end; // = durasi VO × 30 dibulatkan ke atas (scripts/build_shots.py)
const WARM = '#FFE3B8', LAMP = '#FFD08A', MOON = '#EFE4FF', MINT = '#D6FFE6', ROSE = '#FFC2D8';
type M = [bg: string, tone: Tone, ent: Entrance, rim: string, hue: number, extra?: Partial<Shot>];
const N = 228; // rona piyama navy (kontras tempat vs daster kuning dicek terpisah: scripts/check_costume.py)
const META: M[] = [
  ['bedside_midnight', 'maroon', 'in', WARM, N, {tl: [8, 8, 'back']}], ['vanity_corner', 'plum', 'flat', WARM, N], ['doctor_practice', 'green', 'out', WARM, N],
  ['bed_from_above', 'wine', 'in', WARM, N], ['pillow_side_lamp', 'brown', 'flat', LAMP, N], ['wrist_on_quilt', 'maroon', 'in', ROSE, N, {char: false}], ['biology_class', 'green', 'out', MINT, N],
  ['lamp_switch_corner', 'plum', 'flat', LAMP, N], ['night_window_seat', 'brown', 'in', WARM, N], ['bed_foot_end', 'maroon', 'flat', WARM, N], ['book_study', 'green', 'out', WARM, N], ['chalk_classroom', 'brown', 'in', WARM, N], ['dark_projector_hall', 'plum', 'flat', WARM, N], ['hormone_lab', 'maroon', 'out', WARM, N], ['ceiling_view', 'wine', 'in', LAMP, N],
  ['split_bedroom', 'brown', 'flat', WARM, N], ['sheer_curtain_side', 'plum', 'in', ROSE, N, {tl: [2, -7, 'hold']}], ['family_sofa_wall', 'green', 'flat', WARM, N], ['bedroom_reading_nook', 'maroon', 'out', WARM, N], ['hallway_ajar', 'brown', 'flat', LAMP, N, {char: false}], ['wife_bedside', 'plum', 'in', MOON, N, {tl: [38, -8, 'hold']}],
  ['husband_pillow', 'maroon', 'in', LAMP, N], ['nightstand_side', 'brown', 'flat', LAMP, N], ['tufted_bed_close', 'wine', 'out', WARM, N, {tl: [10, 7, 'hold']}], ['moon_window', 'plum', 'flat', MOON, N], ['dim_lamp_wall', 'maroon', 'in', LAMP, N], ['doorway_wide', 'brown', 'out', LAMP, N], ['kitchen_corkboard', 'green', 'flat', WARM, N], ['moonlit_canopy', 'plum', 'in', MOON, N, {tl: [66, -7, 'hold']}],
];
export const SHOTS: Shot[] = data.map((q, i) => [q, META[i % META.length]] as const).map(([q, [bg, tone, ent, rim, hue, x]], i) => ({n: i + 1, start: q.start, end: q.end, d: q.end - q.start, text: q.text, bg, tone, ent, rim, hue, char: true, lit: 1 as const, tilt: !!x?.tl, ...x}));
export const shotAt = (f: number) => { let i = SHOTS.length - 1; while (i > 0 && f < SHOTS[i].start) i--; return i; };
/** frame lokal kata ke-i (0-based) di shot n */
export const W = (n: number, i: number) => data[n - 1].words[i].f;
