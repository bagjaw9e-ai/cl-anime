// Jadwal SFX: frame lokal shot (EV = kejadian di animasi). Dibaca scripts/sfx_cues.py → data/sfx_cues.json (mix audio, sfx_map).
// cls: poin = ⚡ poin penting (PALING KUAT, 30% volume VO; bunyi lain mengecil sebentar), ent = entrance & aksi = aksi (20%), trans = cut/flash/whip/badge (15%), amb = suasana (kelas aksi, lebih pelan).
// cut = bunyi transisi tiap hard cut: puncaknya tepat di frame cut, ekornya pendek (diatur scripts/sfx_cues.py).
// need = nama bunyi yang BELUM ADA di library; `file` = pengganti sementara dari library.
import {EV} from './characterTrack';
import {SHOTS} from './shots';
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
const HIT = (n: number, ...L: [file: string, note: string, dur: number, g?: number, off?: number][]) => { for (const [file, note, dur, g = 0, off = 0] of L) add('poin', n, SHOTS[n - 1].tl![0] + 1, file, `⚡ ${note}`, {dur, g, off}); };

// ===== TRANSISI TIAP CUT (yang ganti fase: 4 zoom-through, 8 flash, 16 whip, 22 flash, ditulis di shot-nya) =====
const CUTS: Record<number, [file: string, note: string]> = {
  2: ['cam_whoosh', 'swish lembut'], 3: ['whoosh_fast', 'swish cepat'], 5: ['td_lamp_dim', 'lampu tidur redup'], 6: ['td_blanket_toss', 'swish selimut'], 7: ['paper_page_turn', 'lembar buku biologi'],
  9: ['light_sweep_air', 'cahaya jendela nyapu'], 10: ['td_whip_bed', 'swish berat ke kasur'], 11: ['paper_flip_fast', 'lembar buku di rak'], 12: ['paper_scan_whoosh', 'sapuan kertas'], 13: ['spot_thunk', 'lampu panggung "thunk"'], 14: ['card_burst', 'swish kaca lab'], 15: ['t30_dark', 'hembusan gelap'],
  17: ['tr_dissolve', 'udara ringan'], 18: ['whoosh_trans', 'swish'], 19: ['td_whip_study', 'swish ke pojok baca'], 20: ['switch_off', 'lampu lorong mati "klik"'], 21: ['tr_dark_fade', 'hembusan gelap'],
  23: ['light_switch', 'lampu nakas "klik"'], 24: ['cloth_drop', 'swish kain'], 25: ['t30_air', 'udara malam dari jendela'], 26: ['td_snap_clock', 'snap lembut'], 27: ['door_close_soft', 'pintu kamar pelan'], 28: ['whoosh_throw', 'swish ke dapur'], 29: ['t30_dissolve', 'udara berkilau'],
};
for (const [n, [file, note]] of Object.entries(CUTS)) add('trans', +n, 0, file, `cut: ${note}`, {cut: true});

// ===== JANGAN LANGSUNG MARAH =====
T(1, 1, 'pop_soft', 'badge JANGAN LANGSUNG MARAH pop'); IN(1, 'td_whoosh_new', -6); A(1, EV[1].land, 'body_flop_bed', 'suami tepar ke bantal "buk"', {g: 2}); HIT(1, ['bass_hit', 'impact berat', 0.6, -1]); A(1, EV[1].zz, 'cute_snore', 'dengkur pendek', {dur: 0.9, g: -1});
A(1, EV[1].fume, 'steam_hiss', 'asap kesel di kepala istri "ssss"', {dur: 0.5, g: -4}); A(1, 52, 'td_clock_tick', 'jam tengah malam "tik" (1)', {g: -6}); A(1, EV[1].zz2, 'cute_snore', 'dengkur lagi', {dur: 0.65, g: -4});
FLAT(2, 'soft_hit', 'thump pelan', -7); A(2, EV[2].think, 'bubble_pop', 'bubble CUEK BANGET pop', {g: 1}); A(2, EV[2].crack, 'crack_soft', 'hati retak kecil "krek"', {dur: 0.4, g: 0});
OUT(3, 'whoosh_soft', -6); A(3, EV[3].realize, 'hmm_cartoon', 'istri baru sadar "hm"', {g: -4}); A(3, EV[3].stamp, 'stamp_thud', 'cap LUMRAH "dug"', {g: 2}); A(3, EV[3].nod, 'ting_short', 'ngangguk "ding"', {dur: 0.35, g: -1});
// ===== REAKSI TUBUH SUAMI =====
T(4, 0, 't30_light', 'zoom-through ganti fase', {dur: 0.8, g: 0}); T(4, 3, 'pop_soft', 'badge REAKSI TUBUH SUAMI pop'); A(4, EV[4].flop, 'bed_sit', 'badan jatuh ke kasur', {g: 1}); A(4, EV[4].flop + 7, 'td_relief_exhale', 'napas panjang', {g: 0});
FLAT(5, 'td_phone_fabric', 'kepala di bantal', -7); A(5, EV[5].fill, 'td_bar_rise', 'prolaktin naik di tabung', {dur: 0.9, g: -2}); for (const [i, t] of [EV[5].fill + 2, EV[5].fill + 13, EV[5].fill + 24].entries()) A(5, t, 'td_liquid_drip', `cairan "blup" (${i + 1})`, {dur: 0.3, g: -1}); A(5, EV[5].yawn, 'yawn', 'nguap lebar', {off: 0.16, dur: 0.9, g: 1});
IN(6, 'whoosh_soft', -8); for (const [i, t] of [2, 11, 20, 31, 44, 60].entries()) A(6, t, 'td_heartbeat2', `detak jantung ${i < 3 ? 'cepat' : 'makin pelan'} (${i + 1})`, {dur: 0.32, g: 1 - i * 0.8}); A(6, EV[6].end + 1, 'monitor_beep', '72 BPM "bip"', {dur: 0.16, g: -5});
OUT(7, 'whoosh_air', -7); A(7, 3, 'nx_otot_tegang', 'otot tegang', {dur: 0.8, g: -5}); A(7, EV[7].drop, 'boing_down', 'per mengendur "boing"', {dur: 0.5, g: -1}); A(7, EV[7].land, 'td_mattress_sink', 'lengan jatuh ke kasur', {dur: 0.4, g: 1});
// ===== KENAPA ISTRI MASIH SEGAR =====
T(8, 0, 'imp_flash', 'flash ganti fase', {dur: 0.5, g: -1}); T(8, 2, 'pop_soft', 'badge KENAPA ISTRI MASIH SEGAR pop'); FLAT(8, 'bed_sit', 'istri bangun', -8); A(8, EV[8].click, 'light_switch', 'saklar "klik"', {g: 3});
IN(9, 'whoosh_air', -7); A(9, 14, 'twinkle_stars', 'kilau semangat', {dur: 0.7, g: -4}); for (const [i, [t, w]] of ([[EV[9].b1, 'kalender'], [EV[9].b2, 'foto'], [EV[9].b3, 'liburan']] as [number, string][]).entries()) A(9, t, 'bubble_pop', `topik ${w} pop`, {g: -1 + i});
FLAT(10, 'blanket_rustle', 'selimut kebuka', -5); A(10, EV[10].up, 'whoosh_up', 'bendera putih naik', {g: -5}); A(10, EV[10].wave, 'paper_flap', 'bendera berkibar', {g: 1}); A(10, 27, 'cute_snore', 'dengkur kecil', {dur: 0.55, g: -5});
OUT(11, 'whoosh_soft', -8); A(11, EV[11].ting, 'bulb_ding', 'lampu ide "ting"', {dur: 0.6, g: 2});
IN(12, 'whoosh_soft', -8); A(12, EV[12].nav, 'marker_down', 'garis suami turun', {dur: 0.35, g: -3}); A(12, EV[12].trace, 'highlighter_swipe', 'jari nelusurin garis istri "srek"', {g: 0}); A(12, EV[12].trace + 14, 'pen_scribble', 'spidol lanjut', {dur: 0.45, g: -3}); A(12, EV[12].glide + 13, 'ting_short', 'ujung garis nyala', {dur: 0.3, g: -5});
FLAT(13, 'pop_out', 'layar grafik pop', -7); A(13, EV[13].fall, 'fall_whoosh', 'garis suami terjun', {dur: 0.35, g: -4}); A(13, EV[13].zero, 'dull_knife', 'mentok nol "dung"', {g: 2}); A(13, EV[13].glow, 'shimmer_rise', 'garis istri masih nyala', {dur: 0.4, g: -5});
OUT(14, 'whoosh_air', -7); A(14, EV[14].full, 'glass_clink', 'tabung suami penuh "ting"', {dur: 0.45, g: 1}); A(14, EV[14].low, 'crystal_ting', 'tabung istri rendah "ting"', {dur: 0.5, g: -1}); A(14, EV[14].nod, 'nx_ngantuk_yawn', 'suami ngantuk', {dur: 0.6, g: -6});
IN(15, 'whoosh_soft', -8); AMB(15, 2, 96, 'crickets', 'jangkrik malam', {g: -9, fade: 10}); for (const [i, t] of [EV[15].s1, EV[15].s2, EV[15].s3].entries()) A(15, t + 11, 'boing', `domba ${i + 1} lompat "boing"`, {dur: 0.35, g: -1}); A(15, EV[15].rise, 'td_liquid_drip', 'prolaktin mentok rendah', {dur: 0.3, g: -3}); A(15, EV[15].dash, 'pop_out', 'garis PUAS & NGANTUK muncul', {g: -4}); A(15, 58, 'td_clock_tick', 'detak jam', {g: -4}); A(15, EV[15].no, 'blip_nope', 'belum kesentuh', {dur: 0.3, g: -4});
// ===== HORMON KEDEKATAN =====
T(16, -1, 'tr_whip', 'whip ganti fase', {g: 1}); T(16, 3, 'pop_soft', 'badge HORMON KEDEKATAN pop'); for (const [i, t] of [6, 17, 28].entries()) A(16, t, 'td_clock_tick', `jam yang sama "tik" (${i + 1})`, {g: 1 - i}); A(16, 9, 'snore_soft', 'suami pulas', {dur: 0.6, g: -6});
IN(17, 'whoosh_soft', -8); HIT(17, ['chime_soft', 'oksitosin ngalir, chime hangat', 0.9, 1], ['bass_hit', 'impact lembut', 0.5, -3]); A(17, 9, 'water_bubbles', 'molekul gelembung', {dur: 0.5, g: -3});
FLAT(18, 'sofa_sink', 'duduk di sofa', -6); A(18, EV[18].card, 'pop_out', 'kartu genggaman pop', {g: 0}); A(18, EV[18].touch, 'td_soft_ting', 'nyentuh kartu "ting"', {dur: 0.4, g: -2});
OUT(19, 'whoosh_soft', -7); A(19, 4, 'td_paper_pat', 'meluk bantal', {g: -2}); A(19, EV[19].bub, 'bubble_pop', 'bubble pelukan pop', {g: 0}); A(19, EV[19].sigh, 'td_sigh_drowsy', 'desah kecil', {dur: 0.55, g: 0});
add('ent', 20, 1, 'door_creak', 'flat, pintu kebuka dikit', {off: 1.35, dur: 0.5, g: -6}); A(20, EV[20].snore, 'snore_soft', 'dengkuran keras dari kamar', {dur: 0.75, g: 3});
IN(21, 'whoosh_air', -7); A(21, EV[21].reach, 'td_blanket_toss', 'tangan mau meluk', {dur: 0.35, g: -5}); A(21, 14, 'snore_soft', 'dengkur', {dur: 0.6, g: -4}); HIT(21, ['imp_deflate', 'cuma punggung', 0.8], ['bass_hit', 'impact berat', 0.6, -1]); A(21, 52, 'td_sigh_drowsy', '"huft"', {dur: 0.5, g: 0});
// ===== HAL KECIL BUAT ISTRI =====
T(22, 0, 'imp_flash', 'flash ganti fase', {dur: 0.35, g: -3}); T(22, 2, 'pop_soft', 'badge HAL KECIL BUAT ISTRI pop'); A(22, EV[22].open, 'hmm_cartoon', 'satu mata kebuka "hm?"', {g: 2, dur: 0.35});
FLAT(23, 'bed_sit', 'duduk di bangku kasur', -6); A(23, EV[23].card, 'pop_out', 'kartu HAL KECIL pop', {g: 0}); A(23, EV[23].hmm - 8, 'scratch_hmm', 'garuk kepala mikir', {dur: 0.6, g: -1}); A(23, EV[23].peek, 'ting_short', 'lirikan penuh harap', {dur: 0.3, g: -3}); A(23, 82, 'td_clock_tick', 'jeda "tik"', {g: -7});
OUT(24, 'whoosh_soft', -7); A(24, EV[24].turn, 'blanket_rustle', 'suami balik badan, selimut', {dur: 0.4, g: 0}); HIT(24, ['warm_swell', 'pelukan hangat', 0.9, 1, 0.45], ['soft_hit', 'impact lembut', 0.4, -1]); for (const [i, t] of [EV[24].tick, EV[24].tick + 13].entries()) A(24, t, 'td_clock_tick', `timer "tik" (${i + 1})`, {g: 1});
FLAT(25, 'td_phone_fabric', 'usapan pertama', -4, 2); A(25, EV[25].s1 + 6, 'sparkle', 'kilau lembut', {off: 0.2, dur: 0.5, g: -3}); A(25, EV[25].s2 + 1, 'td_paper_pat', 'usapan kedua', {g: -3});
IN(26, 'whoosh_soft', -9); A(26, EV[26].say, 'pop_soft', 'bubble "sayang kamu" pop', {g: 0}); A(26, EV[26].say + 3, 'td_soft_ting', 'hati "ting"', {dur: 0.5, g: -3}); A(26, EV[26].say + 8, 'td_calm_breath', 'bisikan "sayang kamu"', {dur: 0.98, g: 1, need: 'whisper_sayang'}); A(26, EV[26].doze + 4, 'td_calm_breath', 'mata merem, napas tidur', {g: -2});
OUT(27, 'whoosh_soft', -8); AMB(27, 0, 24, 'crickets', 'malam tenang', {g: -5, fade: 8}); A(27, EV[27].settle + 5, 'td_mattress_sink', 'rebahan nyaman', {dur: 0.35, g: -3});
FLAT(28, 'soft_hit', 'thump pelan', -8); for (const [i, [t, w]] of ([[EV[28].c1, 'PELUK 5 MENIT'], [EV[28].c2, 'USAP RAMBUT'], [EV[28].c3, 'BILANG SAYANG']] as [number, string][]).entries()) A(28, t, 'check_tick', `centang ${w} "tik"`, {dur: 0.25, g: 1 + i * 0.5}); A(28, EV[28].c3 + 9, 'sparkle', 'selesai semua', {off: 0.2, dur: 0.6, g: -3});
IN(29, 'whoosh_soft', -8); A(29, EV[29].snore, 'cute_snore', 'dengkuran lucu', {dur: 0.9, g: 0}); A(29, EV[29].tuck, 'blanket_rustle', 'benerin selimut', {dur: 0.45, g: -2}); A(29, EV[29].lean, 'td_phone_fabric', 'nyender di bahu', {g: -3}); A(29, 44, 'cute_snore', 'dengkuran lagi', {dur: 0.6, g: -3}); HIT(29, ['chime_soft', 'chime akhir', 0.75, 1], ['soft_hit', 'impact lembut', 0.4, -1]);
export const SFX: Cue[] = C;
