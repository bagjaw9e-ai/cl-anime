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
  2: ['curtain_open', 'tirai periksa disibak'], 3: ['door_close_soft', 'pintu ayun rumah sakit'], 5: ['switch_off', 'lampu ruang mikroskop mati "klik"'], 7: ['td_snap_clock', 'snap'], 9: ['whoosh_trans', 'swish'], 10: ['iron_gate_creak', 'pagar teras'], 11: ['light_sweep_air', 'cahaya pagi nyapu'],
};
for (const [n, [file, note]] of Object.entries(CUTS)) add('trans', +n, 0, file, `cut: ${note}`, {cut: true});

// ===== LEPAS DARI PMO =====
T(1, 1, 'pop_soft', 'badge LEPAS DARI PMO pop'); IN(1, 'td_whoosh_new', -6); A(1, 0, 'rope_strain', 'kabel earphone ketarik tegang', {off: 0.3, dur: 0.5, g: -1}); A(1, EV[1].pull + 1, 'zip_jacket', 'sentakan kedua, lengan baju', {dur: 0.25, g: -5});
POIN(1, EV[1].snap, 'thread_snap', 'kabel putus "tas"', {g: 2, need: 'cable_snap'}); HIT(1, ['bass_hit', 'impact berat', 0.6, -1]); A(1, EV[1].snap + 3, 'whoosh_throw', 'HP melayang jatuh', {dur: 0.3, g: -6}); POIN(1, EV[1].land, 'td_block_tok', 'HP jatuh telungkup "tak"', {off: 0.13, g: 0, need: 'phone_drop_floor'});
FLAT(2, 'soft_hit', 'film didorong ke lightbox', -6); A(2, 1, 'paper_flap', 'film scan dibawa ke lightbox', {g: -2, need: 'film_wobble'}); A(2, EV[2].pin + 1, 'td_card_click', 'film kejepit klip', {g: -3}); A(2, EV[2].on, 'light_switch', 'lightbox nyala "klik"', {off: 0.1, dur: 0.4, g: 2}); AMB(2, EV[2].on + 1, 36, 'neon_hum', 'dengung lightbox', {g: -7, fade: 4}); A(2, EV[2].bar, 'bar_rise', 'bar PEMULIHAN ngisi', {dur: 0.7, g: -4});
IN(3, 'whoosh_air', -6); A(3, 2, 'paper_flap', 'film scan diangkat ke lampu', {g: -3, need: 'film_wobble'}); for (const [i, t] of [EV[3].pulse, EV[3].pulse + 13].entries()) A(3, t, 'heartbeat_heavy', `denyut rendah (${i + 1})`, {off: 0.8, dur: 0.4, g: 1}); A(3, EV[3].tag, 'monitor_beep', 'TERSAKITI, bip peringatan (1)', {dur: 0.16, g: -1}); A(3, EV[3].tag + 11, 'monitor_beep', 'bip peringatan (2)', {dur: 0.16, g: -1});
// ===== METODE ILMIAH =====
T(4, 0, 'imp_flash', 'flash ganti fase', {dur: 0.5}); T(4, 2, 'pop_soft', 'badge METODE ILMIAH pop'); for (const [i, t] of [EV[4].c1, EV[4].c2, EV[4].c3].entries()) A(4, t + 1, 'pen_check', `pulpen centang "srek" (${i + 1})`, {off: 0.06, g: 1 + i * 0.4}); AMB(4, 0, 29, 'water_bubbles', 'buih labu', {off: 0.2, g: -5, fade: 3});
IN(5, 'push_whoosh', -7); A(5, EV[5].focus + 1, 'lens_turn', 'putar lensa mikroskop', {off: 0.2, dur: 0.55, g: 0}); A(5, EV[5].lens, 'bubble_pop', 'lingkaran tampilan pop', {g: -3}); A(5, EV[5].grow, 'branch_grow', 'cabang saraf memanjang', {off: 0.55, dur: 0.5, g: -3});
HIT(5, ['zap_beam', 'dua neuron nyambung "zing"', 0.62], ['imp_rewire', 'percikan sambungan', 1.0, -2], ['bass_hit', 'impact', 0.5, -4]); A(5, EV[5].label + 2, 'ting_short', 'label NEUROPLASTICITY "ting"', {g: -2}); A(5, 40, 'shimmer_rise', 'sinyal ngalir', {off: 0.1, dur: 0.5, g: -6});
// ===== TANPA BASA-BASI =====
T(6, -1, 'tr_whip', 'whip ganti fase', {g: 1}); T(6, 3, 'pop_soft', 'badge TANPA BASA-BASI pop'); FLAT(6, 'metal_ding', 'linggis nyelip ke tutup peti', -6, 2); A(6, EV[6].pry1 + 2, 'seesaw_creak', 'kayu berderak (1)', {off: 0.2, dur: 0.4, g: 0}); A(6, EV[6].pry2, 'chest_hinge', 'kayu berderak (2)', {off: 0.1, dur: 0.6, g: 1}); A(6, 25, 'wood_plank_crack', 'paku lepas "krek"', {off: 0.12, dur: 0.2, g: -1});
HIT(6, ['wood_plank_crack', 'tutup peti kebuka "krak"', 0.5, 1], ['bass_hit', 'impact berat', 0.7]); POIN(6, EV[6].open + 1, 'imp_spotlight', 'cahaya nyembur', {dur: 0.9, g: -3}); A(6, EV[6].cards, 'papers_fly', 'kartu beterbangan', {off: 0.35, dur: 0.75, g: -1}); for (const [i, t] of [44, 48, 52, 56].entries()) A(6, t, 'td_card_click', `kartu berhenti (${i + 1})`, {g: -6});
OUT(7, 'whoosh_air', -7); A(7, 1, 'muffled_talk', 'bubble ngoceh "bla bla"', {off: 0.45, dur: 0.24, g: -3}); A(7, EV[7].pop, 'party_popper', 'bubble pecah "dor"', {g: 3, dur: 0.4, need: 'balloon_burst'}); A(7, EV[7].card + 1, 'paper_flip_fast', 'kartu INTINYA dikeluarin', {off: 0.42, dur: 0.3, g: -1});
// ===== CEK LINK DI BIO =====
T(8, 0, 't30_light', 'flash ganti fase', {off: 0.4, dur: 0.5}); T(8, 2, 'pop_soft', 'badge CEK LINK DI BIO pop'); for (const [i, t] of [EV[8].f1, EV[8].f2, EV[8].f3].entries()) A(8, t + 1, 'paper_page_turn', `halaman dibalik "srek" (${i + 1})`, {off: 0.22, dur: 0.24, g: 0}); A(8, EV[8].cover, 'sparkle', 'cover e-book kilau', {off: 0.36, dur: 0.4, g: -1});
add('ent', 9, 1, 'whoosh_fast', 'flat, kartu video masuk', {off: 0.18, g: -5}); A(9, EV[9].press, 'click_sharp', 'tombol play "klik"', {g: 3}); A(9, EV[9].bar, 'swipe_fast', 'video mulai, whoosh pendek', {dur: 0.3, g: -3}); A(9, 24, 'stream_intro', 'progress bar jalan', {dur: 0.7, g: -5}); A(9, EV[9].thumb + 2, 'swell_positive', 'PMO SAVIOR + jempol', {off: 1.1, dur: 0.6, g: -3});
OUT(10, 'whoosh_up', -7); A(10, 7, 'td_phone_fabric', 'badan nongol dari balik layar', {g: -2}); HIT(10, ['crystal_ting', 'tombol LINK DI BIO nyala "ting"', 0.5, 1], ['bass_hit', 'impact', 0.22, -3]); A(10, 12, 'pop_out', 'panah muncul', {g: -4}); A(10, 28, 'boing', 'panah mantul', {dur: 0.22, g: -4}); A(10, EV[10].tap, 'screen_tap', 'jari ngetuk tombol', {g: 1});
A(11, EV[11].t1, 'td_clock_tick', 'ketuk jam "tik"', {g: 3}); A(11, EV[11].t2, 'td_clock_tick', 'ketuk jam "tok"', {g: 3}); A(11, EV[11].point - 3, 'whoosh_throw', 'tangan nunjuk ke kamera', {dur: 0.2, g: -4}); HIT(11, ['imp_end_hit', 'nunjuk ke kamera, impact penutup', 0.55], ['bass_hit', 'impact berat', 0.55, -1]); AMB(11, 0, 32, 'birds_morning', 'burung pagi', {off: 1.3, g: -8, fade: 3});
void W;
export const SFX: Cue[] = C;
