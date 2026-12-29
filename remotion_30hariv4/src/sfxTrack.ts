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
const CUTS: Record<number, [file: string, note: string]> = {
  2: ['cam_whoosh', 'swish lembut'], 3: ['whoosh_fast', 'swish cepat'], 4: ['tr_dark_fade', 'hembusan gelap'], 6: ['td_whip_bed', 'swish berat'], 7: ['whoosh_trans', 'swish'], 8: ['t30_whip', 'swish galak'],
  9: ['switch_off', 'lampu kamar mati "klik"'], 10: ['light_sweep_air', 'terang siang masuk'], 11: ['td_snap_hand', 'snap'], 12: ['td_whip_study', 'swish'], 13: ['whoosh_fast', 'swish cepat'],
  15: ['paper_page_turn', 'lembar buku dibalik'], 16: ['td_snap_clock', 'snap'], 17: ['td_whip_study', 'swish'], 18: ['t30_dark', 'hembusan gelap'], 19: ['tr_dissolve', 'udara ringan'], 20: ['tr_dark_fade', 'hembusan gelap'], 21: ['door_close_soft', 'pintu mobil nutup'],
  22: ['suck_swoosh', 'kesedot ke kamar lama'], 23: ['whoosh_trans', 'swish'], 24: ['whoosh_throw', 'lemparan'], 25: ['light_sweep_air', 'cahaya nyapu'], 26: ['td_snap_clock', 'snap'], 27: ['whoosh_throw', 'swish mundur'], 28: ['t30_dark', 'hembusan gelap'],
  30: ['tr_dissolve', 'udara ringan'], 31: ['td_snap_clock', 'snap'], 32: ['switch_off', 'lampu kamar mati "klik"'], 33: ['light_sweep_air', 'cahaya nyapu'], 34: ['t30_dissolve', 'udara berkilau'], 35: ['highlighter_swipe', 'goresan spidol'], 36: ['td_whip_morning', 'swish pede'],
  37: ['td_whip_bed', 'swish berat'], 38: ['tr_dark_fade', 'hembusan gelap'], 40: ['whoosh_trans', 'swish'], 41: ['td_snap_hand', 'snap'], 42: ['paper_scan_whoosh', 'sapuan kertas'], 43: ['t30_whip', 'swish cepat'], 44: ['tr_dissolve', 'udara ringan'], 45: ['td_blanket_toss', 'swish kain'],
  47: ['t30_air', 'udara pagi'], 48: ['whoosh_throw', 'lemparan'],
};
for (const [n, [file, note]] of Object.entries(CUTS)) add('trans', +n, 0, file, `cut: ${note}`, {cut: true});

// ===== STOP PMO 30 HARI =====
T(1, 1, 'pop_soft', 'badge STOP PMO 30 HARI pop'); IN(1, 'td_whoosh_new', -5);
A(1, EV[1].drop, 'td_phone_fabric', 'HP ditaruh ke laci', {g: -3}); A(1, EV[1].push, 'metal_drawer', 'laci didorong', {off: 0.1, dur: 0.33, g: -4}); A(1, EV[1].dug, 'thud', 'laci ketutup "dug"', {dur: 0.5, g: 2});
OUT(2, 'whoosh_soft'); A(2, 7, 'footsteps_walk', 'langkah pertama', {dur: 0.2, g: -5}); A(2, EV[2].step, 'step_ting', 'injak checkpoint 1 "ting"', {off: 1.55, dur: 0.7, g: 1});
FLAT(3, 'pop_out', 'papan AWAS pop'); A(3, EV[3].brake, 'rubber_squeak', 'sepatu ngerem', {dur: 0.25, g: -5}); A(3, W(3, 1), 'ac_beep', 'bip pendek peringatan', {dur: 0.12, g: -2}); A(3, W(3, 1) + 7, 'ac_beep', 'bip kedua', {dur: 0.12, g: -2});
IN(4, 'whoosh_air'); A(4, 18, 'crack_creep', 'lantai mulai retak', {off: 0.1, dur: 0.38, g: -4}); A(4, EV[4].snap, 'wood_plank_crack', 'bendera 2 patah "krek"', {dur: 0.45, g: 1}); HIT(4, ['bass_hit', 'impact berat', 0.6], ['imp_glass_crack', 'lantai retak', 0.8, -2]); A(4, EV[4].fall, 'body_flop_bed', 'jatuh berlutut "buk"', {g: 2});
// ===== MINGGU PERTAMA =====
T(5, 0, 'imp_flash', 'flash ganti fase', {dur: 0.5}); T(5, 2, 'pop_soft', 'badge MINGGU PERTAMA pop'); A(5, EV[5].splash, 'face_splash', 'air nyiprat', {g: 1}); AMB(5, 6, 24, 'water_flow', 'keran ngucur', {g: -5});
FLAT(6, 'sofa_sink', 'badan di sofa'); A(6, EV[6].buzz + 1, 'phone_buzz_slide', 'HP getar di meja', {dur: 0.5, g: 0}); A(6, 17, 'td_phone_fabric', 'garuk + kain sofa', {g: -6});
IN(7, 'push_whoosh', -6); A(7, EV[7].boil, 'kettle_whistle', 'ketel bersiul', {off: 0.28, dur: 0.9, g: -4}); A(7, 14, 'steam_hiss', 'uap dari kepala "ssss"', {dur: 0.5, g: -5});
FLAT(8, 'swipe_fast', 'helm diangkat', -6, 3); POIN(8, EV[8].slam, 'desk_slam', 'helm dibanting ke jok "plak"', {g: 1, dur: 0.6, need: 'helmet_slam'}); HIT(8, ['thud', 'impact berat', 0.5, -1]);
OUT(9, 'whoosh_up', -6); A(9, EV[9].spin - 3, 'clock_fast', 'detak jam cepat', {dur: 1.0, g: -2}); A(9, 12, 'blanket_rustle', 'guling-guling di selimut', {dur: 0.6, g: -3});
FLAT(10, 'soft_hit', 'kepala nyender', -5); A(10, EV[10].yawn, 'yawn', 'nguap', {off: 0.16, dur: 0.72, g: -1}); A(10, EV[10].drop, 'td_cup_set', 'kepala jatuh + gelas kopi', {g: 0});
IN(11, 'whoosh_soft', -6); for (const [i, t] of [EV[11].empty, EV[11].empty + 9, EV[11].empty + 18].entries()) A(11, t, 'monitor_beep', `bar DOPAMIN kosong bip (${i + 1})`, {dur: 0.16, g: -3}); A(11, EV[11].slide, 'phone_slide_table', 'HP meluncur ke tangan', {g: -1}); HIT(11, ['bass_hit', 'impact berat', 0.6], ['imp_drain', 'dopamin nagih', 0.8, -2]); A(11, EV[11].pull, 'hand_swat', 'tangan ditarik', {g: 0});
FLAT(12, 'pop_out', 'pop kecil', -6); A(12, EV[12].tap, 'ting_short', 'ketuk pelipis "ting"', {g: 0}); AMB(12, 0, 18, 'gears_soft', 'eskalator jalan', {g: -8});
OUT(13, 'whoosh_air', -6); A(13, EV[13].lift, 'whoosh_up', 'dumbbell diangkat', {g: -5}); POIN(13, EV[13].lock, 'dumbbell_set_down', 'dumbbell "clank"', {dur: 0.8, g: 1}); HIT(13, ['imp_end_hit', 'impact berat', 0.8, -1]);
// ===== MINGGU KEDUA =====
T(14, -1, 'tr_whip', 'whip ganti fase', {g: 1}); T(14, 3, 'pop_soft', 'badge MINGGU KEDUA pop'); A(14, EV[14].pull + 2, 'ribbon_snap', 'tali sepatu ditarik kenceng "srrt"', {g: 1, dur: 0.38, need: 'shoelace_pull'}); A(14, 14, 'confident_stomp', 'kaki siap jalan', {dur: 0.3, g: -2});
FLAT(15, 'book_open', 'buku kebuka', -5); A(15, EV[15].zero, 'gauge_click', 'jarum sampai 0 "tik"', {off: 0.3, dur: 0.3, g: 1}); A(15, 13, 'paper_page_turn', 'balik halaman', {g: -3});
A(16, EV[16].alert, 'td_notif_soft', 'notif 18+', {g: 0}); A(16, EV[16].jump, 'zap_beam', 'gauge melonjak "zing"', {dur: 0.45, g: -3}); HIT(16, ['bass_hit', 'impact berat', 0.6], ['imp_panic', 'kaget', 0.6, -2]);
OUT(17, 'td_whoosh_new'); A(17, EV[17].fall, 'bar_fall', 'jarum jatuh di bawah NORMAL', {g: -2}); A(17, EV[17].arrows, 'pop_out', 'dua panah muncul', {g: -4}); A(17, W(17, 7) + 1, 'hmm_cartoon', 'bimbang "hmm"', {g: -4});
IN(18, 'whoosh_soft', -6); A(18, 9, 'monitor_beep', 'monitor detak "bip"', {dur: 0.16, g: -4}); A(18, EV[18].flat, 'ekg_flatline', 'garis datar, bip panjang', {dur: 0.68, g: -2}); HIT(18, ['soft_hit', 'impact', 0.5], ['imp_flatline', 'flatline', 0.6, -1]);
FLAT(19, 'chew', 'ngunyah', -5); AMB(19, EV[19].gray, 63, 'wind_room', 'angin kosong, warna luntur', {g: -5, fade: 10}); A(19, EV[19].float, 'tr_air_rise', 'badan melayang', {dur: 0.8, g: -8});
IN(20, 'whoosh_air'); AMB(20, 12, 84, 'phone_hum', 'dengung HP', {g: -8, fade: 8}); A(20, EV[20].timer, 'pop_out', 'timer 00:30 muncul', {g: -5}); for (let i = 0; i < 3; i++) A(20, 26 + i * 18, 'td_clock_tick', `timer jalan "tik" (${i + 1})`, {g: -6});
FLAT(21, 'soft_hit', 'thump pelan', -6); A(21, EV[21].tap, 'screen_tap', 'jempol ngetap', {g: 2}); A(21, EV[21].flash, 'imp_flash', 'layar flash pink', {dur: 0.6, g: -1});
OUT(22, 'whoosh_soft', -6); A(22, EV[22].spin + 6, 'loop_whoosh', 'panah SIKLUS LAMA muter', {g: 0}); HIT(22, ['thud', 'impact berat', 0.6], ['imp_warp', 'kesedot siklus', 0.8, -1]); A(22, EV[22].erase, 'sandpaper_rub', 'tanda X kehapus', {dur: 0.55, g: -1, need: 'eraser_wipe'}); A(22, 42, 'loop_whoosh', 'ketarik ke siklus', {g: -3, dur: 0.45});
FLAT(23, 'pop_soft', 'pop telunjuk', 0, 2); A(23, 6, 'td_soft_ting', '"dengerin" ting', {dur: 0.45, g: -1});
IN(24, 'push_whoosh'); A(24, EV[24].pull - 6, 'seesaw_creak', 'tali tegang "krekk"', {dur: 1.1, g: -2, need: 'rope_strain'}); HIT(24, ['giant_step', 'hentakan kaki berat', 0.3], ['bass_hit', 'impact berat', 0.6, -2]); A(24, 26, 'knee_scrape', 'sepatu keseret', {g: -3}); A(24, 42, 'knee_scrape', 'keseret lagi', {g: -4});
IN(25, 'td_whoosh_new', -6); A(25, EV[25].path, 'shimmer_rise', 'jalur baru di otak nyala', {dur: 1.0, g: -6}); for (const [i, t] of [22, 36, 50].entries()) A(25, t, 'node_pop', `jalur otak nyambung "tik" (${i + 1})`, {g: -2 + i}); A(25, EV[25].glow, 'td_screen_glow', 'tombol LINK DI BIO nyala', {g: -3}); HIT(25, ['imp_neon', 'LINK DI BIO nyala', 0.9], ['soft_hit', 'impact', 0.4, -1]); A(25, EV[25].tap, 'round_bell', 'tombol ditunjuk "ting"', {g: 0});
FLAT(26, 'pop_out', 'pop kecil', -6); A(26, EV[26].scroll, 'screen_scroll', 'scroll HP', {g: -3}); A(26, EV[26].write, 'pen_scribble', 'nyatet di buku', {g: -2}); AMB(26, 7, 27, 'engine_idle_soft', 'mesin bus', {g: -7});
A(27, 2, 'door_lock_click', 'gagang pintu', {off: 0.15, g: 0}); A(27, EV[27].turn, 'td_whoosh_new', 'balik badan', {g: -6});
IN(28, 'whoosh_soft', -5); A(28, EV[28].rug, 'cloth_drop', 'karpet kesibak', {g: 1}); HIT(28, ['mousetrap_snap', 'jebakan "cetrek"', 0.4], ['imp_end_hit', 'impact berat', 1.0]); A(28, 60, 'td_phone_buzz', 'HP getar di dasar lubang', {g: -4}); AMB(28, EV[28].trap, 88, 'dark_hum', 'dengung rendah dari lubang', {g: -5, fade: 8});
// ===== MINGGU KETIGA =====
T(29, 0, 't30_light', 'zoom-through ganti fase', {dur: 1.0, g: 0}); T(29, 3, 'pop_soft', 'badge MINGGU KETIGA pop'); A(29, EV[29].open + 6, 'curtain_open', 'tirai disibak', {off: 0.3, dur: 0.6, g: 0});
FLAT(30, 'pop_out', 'pop kecil', -7); A(30, EV[30].fog + 8, 'wind_soft', 'kabut buyar, angin lembut', {off: 0.3, dur: 0.9, g: -1}); A(30, 18, 'twinkle_stars', 'pikiran jernih', {dur: 0.55, g: -4});
IN(31, 'whoosh_air', -6); A(31, 1, 'keyboard_fast', 'ketik cepat', {dur: 0.6, g: -3}); A(31, EV[31].hit, 'ting_short', 'FOKUS 85% + panah kena target "ting"', {g: -1});
FLAT(32, 'td_phone_fabric', 'badan di kasur', -7); A(32, EV[32].breath, 'td_calm_breath', 'napas tidur', {g: -3}); A(32, 2, 'td_clock_tick', 'detak jam pelan (1)', {g: -8}); A(32, 24, 'td_clock_tick', 'detak jam pelan (2)', {g: -8});
A(33, EV[33].on + 1, 'holo_blip', 'hologram otak nyala', {dur: 0.8, g: 0}); AMB(33, 6, 31, 'soft_hum', 'dengung hologram', {g: -6});
IN(34, 'td_whoosh_new', -5); A(34, EV[34].touch, 'crystal_ting', 'jari nyentuh otak "ting"', {dur: 0.6, g: -2}); HIT(34, ['imp_rewire', 'jalur baru nyala "shing"', 1.0], ['bass_hit', 'impact', 0.6, -2]); A(34, 26, 'shimmer_rise', 'jalur ngegambar', {dur: 0.7, g: -6});
FLAT(35, 'pop_out', 'kotak kalender pop', -5); for (let i = 0; i < 7; i++) A(35, EV[35].first + i * EV[35].step, 'check_tick', `X + segmen jalur ke-${i + 1} "tik"`, {dur: 0.2, g: -2 + i * 0.3});
OUT(36, 'whoosh_soft', -5); A(36, EV[36].glint, 'sparkle', 'kacamata kilau', {off: 0.2, dur: 0.7, g: -1}); A(36, 34, 'mascot_hmph', 'kepedean "ehem"', {g: 0, need: 'ahem'});
FLAT(37, 'pop_soft', 'pop kecil', -7); A(37, EV[37].off, 'plug_pull', 'perisai lepas "pop"', {g: 1}); A(37, EV[37].land, 'shield_clang', 'perisai jatuh', {dur: 0.35, g: -3});
add('ent', 38, 12, 'whoosh_soft', 'zoom in pelan, whoosh masuk', {g: -5}); AMB(38, 2, 75, 'crickets', 'jangkrik', {g: -7, fade: 10}); A(38, EV[38].notif, 'td_phone_buzz', 'HP nyala sendiri di sofa', {g: -1}); HIT(38, ['imp_end_hit', 'impact berat', 1.0], ['imp_deflate', 'pemicu ngintip', 0.8, -3]); AMB(38, 30, 75, 'low_rumble', 'dengung rendah', {g: -6, fade: 8}); A(38, EV[38].peek + 10, 'td_notif_soft', 'notif kedua', {g: -5});
// ===== MINGGU KEEMPAT =====
T(39, 0, 'imp_flash', 'flash ganti fase', {dur: 0.5}); T(39, 2, 'pop_soft', 'badge MINGGU KEEMPAT pop'); A(39, 10, 'wind_soft', 'angin rooftop', {off: 0.3, dur: 0.5, g: -4}); A(39, 4, 'paper_flap', 'kalender 28 X diangkat', {g: -2});
FLAT(40, 'soft_hit', 'thump pelan', -7); A(40, EV[40].buzz + 1, 'td_phone_buzz', 'HP getar', {g: 0}); A(40, EV[40].up + 6, 'gauge_rise', 'jarum naik ke tengah', {dur: 0.45, g: -5});
IN(41, 'whoosh_air', -7); A(41, EV[41].drop, 'td_phone_fabric', 'HP masuk kotak', {g: -2}); A(41, EV[41].close + 4, 'td_block_tok', 'tutup kotak', {g: 0}); POIN(41, EV[41].lock, 'lock_click', 'gembok "klik"', {g: 1}); HIT(41, ['confident_stomp', 'impact mantap', 0.45]); A(41, EV[41].breath + 1, 'td_relief_exhale', 'napas lega', {g: -1});
FLAT(42, 'stamp_thud', 'cap DEADLINE', -3, 2); A(42, 5, 'paper_slide', 'kertas numpuk', {g: -2}); A(42, 14, 'paper_flap', 'kertas jatuh', {g: -4});
OUT(43, 'whoosh_up', -6); A(43, EV[43].refuse + 2, 'blip_nope', 'pintu PMO ditolak', {g: -3}); A(43, EV[43].open, 'door_open', 'pintu LARI kebuka', {off: 0.12, dur: 0.6, g: 0}); HIT(43, ['imp_spotlight', 'pintu LARI dipilih', 0.8], ['confident_stomp', 'hentakan lari', 0.4]); for (const [i, t] of [36, 42, 49, 55].entries()) A(43, t, 'footsteps_walk', `langkah lari (${i + 1})`, {off: [0.02, 0.51, 0.98, 1.46][i], dur: 0.17, g: -2});
IN(44, 'whoosh_soft', -7); AMB(44, 11, 28, 'wedding_ambience', 'suasana resto', {off: 0.9, g: -5, need: 'resto_ambience'}); A(44, EV[44].put, 'td_block_tok', 'HP ditaruh telungkup "tak"', {g: 1}); A(44, 20, 'spoon_clink', 'denting sendok', {dur: 0.4, g: -8});
FLAT(45, 'pop_out', 'pop kecil', -7); A(45, EV[45].bubble, 'bubble_pop', 'bubble pikiran muncul', {g: -5, dur: 0.3}); A(45, EV[45].pop, 'balloon_deflate', 'bubble kempes', {dur: 0.2, g: -7}); A(45, EV[45].pop + 1, 'bubble_pop', 'bubble pecah "pop"', {g: 2});
// ===== SETELAH 30 HARI =====
T(46, -1, 'tr_whip', 'whip ganti fase', {g: 1}); T(46, 3, 'pop_soft', 'badge SETELAH 30 HARI pop'); A(46, 8, 'footsteps_walk', 'langkah lari', {off: 0.51, dur: 0.17, g: -3}); POIN(46, EV[46].tape, 'ribbon_snap', 'pita finis putus', {g: 0}); HIT(46, ['bass_hit', 'impact berat', 0.7]); A(46, EV[46].tape + 2, 'party_popper', 'sorak kecil + tepuk tangan', {dur: 1.05, g: -1, need: 'crowd_cheer_small'});
OUT(47, 'td_whoosh_new', -7); A(47, 9, 'wind_soft', 'angin pagi', {dur: 1.0, g: -5}); A(47, 13, 'chime_soft', 'chime fajar', {dur: 0.65, g: -1});
IN(48, 'whoosh_soft', -5); A(48, EV[48].ready, 'marker_down', 'spidol siap di kotak HARI 1', {dur: 0.4, g: -3}); HIT(48, ['imp_end_hit', 'nunjuk ke kamera', 1.2], ['bass_hit', 'impact berat', 0.8, -1]); for (const [i, t] of [EV[48].p1, EV[48].p2, EV[48].p3].entries()) A(48, t + 8, 'paper_crumple', `kertas alasan jatuh (${i + 1})`, {dur: 0.28, g: -3});
export const SFX: Cue[] = C;
