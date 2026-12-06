import React from 'react';
import {interpolate as fInterp} from 'flubber';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, clamp, lerp, rand} from '../theme';
import {HandsetEm} from '../assets/HandsetEm';
import {BedEdge, DiningChairEm, FrostedDoor} from './EmosiProps';
import {Halo} from './Lit';

/* ---------------------------------------------------------------------------
 * ISTRI TANPA HIJAB (BARU, video "suami emosian"): turunan rig FemaleCharacter (proporsi kepala besar karikatur, mata almond,
 * flat vector tanpa outline) tapi rambut hitam SEBAHU setengah diikat (scrunchie dusty rose), kaos rumahan lengan pendek dusty rose
 * + celana panjang krem longgar + sandal rumah. Kaki digambar (bukan gamis) -> bisa berdiri, melangkah, duduk di tepi kursi/kasur.
 * (0,0) = tanah di tengah kaki, atas = -y. Sudut lengan: 0 = lurus ke bawah, + = menjauh dari badan. R = kiri layar, L = kanan layar.
 * part: 'all' | 'body' (tanpa lengan) | 'arms' (hanya lengan + barang di tangan) -> untuk memeluk suami dari belakang (lengan di depan suami).
 * ------------------------------------------------------------------------- */

export type NHExpression = 'neutral' | 'worried' | 'gentle' | 'scared' | 'hurt' | 'lonely' | 'crying' | 'uncomfortable' | 'suspicious'
  | 'confused' | 'firm_refusal' | 'hopeful' | 'firm';
export type NHPose = 'standing_still'
  | 'gentle_touch_on_shoulder' | 'opening_bills_notebook' | 'shrinking_against_wall' | 'showing_photo_album' | 'hugging_from_behind_on_bed'
  | 'sitting_on_bed_edge_crying_with_phone' | 'knocking_bathroom_door' | 'standing_with_hand_on_door' | 'hugging_self_uncomfortable'
  | 'trying_unlock_phone' | 'holding_husbands_glowing_phone' | 'shaking_head_refusing_arms_crossed' | 'under_interrogation_light_confused';
export const NH_POSES: NHPose[] = ['gentle_touch_on_shoulder', 'opening_bills_notebook', 'shrinking_against_wall', 'showing_photo_album', 'hugging_from_behind_on_bed',
  'sitting_on_bed_edge_crying_with_phone', 'knocking_bathroom_door', 'standing_with_hand_on_door', 'hugging_self_uncomfortable', 'trying_unlock_phone',
  'holding_husbands_glowing_phone', 'shaking_head_refusing_arms_crossed', 'under_interrogation_light_confused'];

type Limb = {a: number; b: number};
type Pose = {pelvisY: number; lean: number; headTilt: number; headDY: number; pitch: number; turn: number; armR: Limb; armL: Limb;
  step: number; perch: number; back: number; shrink: number; tremble: number; knock: number; shake: number; palmR: number; palmL: number; wipe: number};
const P0: Pose = {pelvisY: 205, lean: 0, headTilt: 0, headDY: 0, pitch: 0, turn: 0, armR: {a: 9, b: -8}, armL: {a: 9, b: -8},
  step: 0, perch: 0, back: 0, shrink: 0, tremble: 0, knock: 0, shake: 0, palmR: 0, palmL: 0, wipe: 0};
const mk = (o: Partial<Pose>): Pose => ({...P0, ...o});
const PERCH = {perch: 1, pelvisY: 150};
export const NHPOSES: Record<NHPose, Pose> = {
  standing_still: P0,
  // menyentuh bahu suami (kiri layar) pelan dengan tangan kanan, tangan kiri di perut, kepala miring lembut
  gentle_touch_on_shoulder: mk({armR: {a: 74, b: -12}, armL: {a: 16, b: -96}, lean: -4, turn: -0.35, headTilt: -7, palmR: 1}),
  // duduk di kursi makan membuka buku catatan keuangan dengan dua tangan setinggi dada
  opening_bills_notebook: mk({...PERCH, armR: {a: 34, b: -98}, armL: {a: 34, b: -98}, pitch: 0.18, headTilt: 4, turn: -0.15}),
  // mengkerut menempel dinding: dua tangan mencengkeram di dada, bahu naik, gemetar, badan condong menjauh (ke kanan)
  shrinking_against_wall: mk({armR: {a: 28, b: -142}, armL: {a: 28, b: -138}, shrink: 1, tremble: 0.8, lean: 6, turn: -0.3, headTilt: 9, pitch: 0.12, step: 1}),
  // duduk di tepi kasur menyodorkan album foto terbuka ke suami (kiri layar)
  showing_photo_album: mk({...PERCH, armR: {a: 54, b: -66}, armL: {a: 30, b: -104}, turn: -0.35, headTilt: -5, lean: -3}),
  // berlutut di kasur memeluk suami dari belakang: dua lengan terulur ke kiri melingkar di dada suami, pipi bersandar
  hugging_from_behind_on_bed: mk({...PERCH, armR: {a: 86, b: -22}, armL: {a: 74, b: -52}, lean: -10, headTilt: -13, turn: -0.4, pitch: 0.06}),
  // duduk di tepi kasur menangis: HP (kabar Ibu masuk RS) di tangan kiri di pangkuan, tangan kanan menyeka air mata
  sitting_on_bed_edge_crying_with_phone: mk({...PERCH, armL: {a: 22, b: -92}, armR: {a: 34, b: -150}, wipe: 1, pitch: 0.22, headTilt: 6, shrink: 0.4, tremble: 0.3}),
  // mengetuk pintu kamar mandi (kiri layar) dengan buku jari kanan, tangan kiri di dada, condong mendengar
  knocking_bathroom_door: mk({armR: {a: 118, b: -58}, armL: {a: 20, b: -118}, knock: 1, turn: -0.4, lean: -4, headTilt: -6}),
  // berdiri tegas, telapak kiri menempel di daun pintu rumah (kanan layar), dagu naik
  standing_with_hand_on_door: mk({armL: {a: 82, b: -22}, armR: {a: 10, b: -14}, palmL: 1, turn: 0.3, headTilt: 3, pitch: -0.08, lean: 2}),
  // memeluk diri sendiri (tangan memegang lengan atas yang berseberangan), bahu menutup, berpaling
  hugging_self_uncomfortable: mk({armR: {a: 24, b: -150}, armL: {a: 24, b: -146}, shrink: 0.6, turn: 0.28, headTilt: 7, pitch: 0.12, lean: 2}),
  // mencoba membuka HP suami: dua tangan memegang HP di depan dada, jempol mengetuk
  trying_unlock_phone: mk({armR: {a: 28, b: -116}, armL: {a: 28, b: -116}, pitch: 0.3, headDY: 6, headTilt: 4, knock: 0.35}),
  // mengangkat HP suami yang menyala ke arah suami (kiri layar), layar menghadap keluar, tangan kiri mengepal di sisi
  holding_husbands_glowing_phone: mk({armR: {a: 104, b: -14}, armL: {a: 14, b: -40}, turn: -0.4, lean: -3, headTilt: -4, pitch: -0.05}),
  // menyilangkan tangan, mundur selangkah, menggeleng tegas
  shaking_head_refusing_arms_crossed: mk({armR: {a: 30, b: -130}, armL: {a: 30, b: -126}, step: 1, lean: 5, turn: -0.2, shake: 1, pitch: 0.02}),
  // disorot lampu interogasi dari atas: telapak setengah terangkat bingung, bahu naik, menengadah
  under_interrogation_light_confused: mk({armR: {a: 40, b: -62}, armL: {a: 40, b: -62}, palmR: 1, palmL: 1, shrink: 0.4, pitch: -0.25, headTilt: 7, tremble: 0.3}),
};

/* ---------------- ekspresi ---------------- */
type Brow = {y: number; rot: number};
type Eye = {lid: number; lidB: number; iris: number; dx: number; dy: number};
type ExprDef = {mouth: string; browR: Brow; browL: Brow; eye: Eye; tears: number; blush: number; sweat: number; pale: number};
const E = (o: Partial<Eye>): Eye => ({lid: 0.1, lidB: 0, iris: 1, dx: 0, dy: 0, ...o});
const D = (o: Partial<ExprDef> & {mouth: string}): ExprDef => ({browR: {y: 0, rot: 0}, browL: {y: 0, rot: 0}, eye: E({}), tears: 0, blush: 0, sweat: 0, pale: 0, ...o});
const M = {
  neutral: 'M -14 0 Q 0 4 14 0 Q 0 7 -14 0 Z',
  soft: 'M -16 0 Q 0 8 16 0 Q 0 12 -16 0 Z',
  flatSide: 'M -14 3 Q 2 5 16 -1 Q 2 8 -14 6 Z',
  wavy: 'M -15 3 Q -8 -2 0 3 Q 8 8 15 2 Q 8 10 0 7 Q -8 2 -15 7 Z',
  frown: 'M -16 8 Q 0 -4 16 8 Q 0 1 -16 8 Z',
  tremble: 'M -16 5 Q -8 0 0 4 Q 8 0 16 5 Q 8 9 0 7 Q -8 9 -16 5 Z',
  gasp: 'M -10 0 C -10 -12 10 -12 10 0 C 10 16 -10 16 -10 0 Z',
  cry: 'M -20 10 Q 0 -10 20 10 Q 0 4 -20 10 Z',
  tight: 'M -12 4 L 12 4 L 12 7 L -12 7 Z',
};
export const NHEXPR: Record<NHExpression, ExprDef> = {
  neutral: D({mouth: M.neutral}),
  // BARU: cemas — alis naik di tengah, bibir mengatup miring, lirik ke suami
  worried: D({mouth: 'M -14 4 Q 0 0 14 5 Q 0 8 -14 7 Z', browR: {y: -8, rot: -16}, browL: {y: -8, rot: 16}, eye: E({lid: 0.12, iris: 0.95, dx: -0.45}), sweat: 0.35}),
  // BARU: lembut — senyum kecil tertutup, kelopak setengah turun hangat
  gentle: D({mouth: 'M -16 0 Q 0 9 16 0 Q 0 11 -16 0 Z', browR: {y: -4, rot: -6}, browL: {y: -4, rot: 6}, eye: E({lid: 0.4, lidB: 0.18, dx: -0.4}), blush: 0.55}),
  scared: D({mouth: M.gasp, browR: {y: -12, rot: -16}, browL: {y: -12, rot: 16}, eye: E({lid: 0, iris: 0.6}), sweat: 0.8, pale: 0.5}),
  hurt: D({mouth: M.tremble, browR: {y: -6, rot: -20}, browL: {y: -6, rot: 20}, eye: E({lid: 0.22, dy: 0.3}), tears: 0.45}),
  lonely: D({mouth: M.frown, browR: {y: -2, rot: -12}, browL: {y: -2, rot: 12}, eye: E({lid: 0.45, dx: 0.6, dy: 0.5})}),
  crying: D({mouth: M.cry, browR: {y: -5, rot: -22}, browL: {y: -5, rot: 22}, eye: E({lid: 0.55, lidB: 0.25, dy: 0.3}), tears: 1}),
  uncomfortable: D({mouth: M.tight, browR: {y: -3, rot: -12}, browL: {y: -3, rot: 12}, eye: E({lid: 0.3, dx: 0.7, dy: 0.4}), sweat: 0.5}),
  suspicious: D({mouth: M.flatSide, browR: {y: 4, rot: 10}, browL: {y: -2, rot: -4}, eye: E({lid: 0.45, dx: 0.1, dy: 0.5})}),
  confused: D({mouth: M.wavy, browR: {y: 3, rot: 6}, browL: {y: -12, rot: 8}, eye: E({lid: 0.1, dx: -0.3, dy: -0.4})}),
  // BARU: menolak tegas — alis lurus menukik ke tengah, bibir rapat lurus, tatapan lurus ke suami
  firm_refusal: D({mouth: 'M -15 4 L 15 4 L 14 9 L -14 9 Z', browR: {y: 5, rot: 14}, browL: {y: 5, rot: -14}, eye: E({lid: 0.2, iris: 0.9, dx: -0.5})}),
  hopeful: D({mouth: M.soft, browR: {y: -8, rot: -10}, browL: {y: -8, rot: 10}, eye: E({lid: 0.02, iris: 1.08, dx: -0.4, dy: -0.2}), blush: 0.5}),
  // BARU: tegas tenang — senyum tipis datar, alis mantap
  firm: D({mouth: 'M -14 2 Q 0 6 14 2 Q 0 8 -14 4 Z', browR: {y: 1, rot: 6}, browL: {y: 1, rot: -6}, eye: E({lid: 0.14, iris: 0.95, dx: 0.2})}),
};

const cache = new Map<string, (t: number) => string>();
const morph = (a: string, b: string, t: number) => {
  if (a === b || t >= 1) return b;
  if (t <= 0) return a;
  const k = a + '|' + b;
  if (!cache.has(k)) cache.set(k, fInterp(a, b, {maxSegmentLength: 3}));
  return cache.get(k)!(t);
};
type KF<T> = T | Array<[number, T]>;
const activeKF = <T,>(v: KF<T>, f: number) => {
  const l = Array.isArray(v) ? (v as Array<[number, T]>) : [[-1000, v as T] as [number, T]];
  let i = 0;
  for (let k = 0; k < l.length; k++) if (f >= l[k][0]) i = k;
  return {cur: l[i][1], prev: l[Math.max(0, i - 1)][1], at: l[i][0], first: i === 0};
};
const lerpPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Record<string, unknown>;
  for (const k of Object.keys(a) as (keyof Pose)[]) {
    const va = a[k], vb = b[k];
    o[k] = typeof va === 'number' ? lerp(va, vb as number, t) : {a: lerp((va as Limb).a, (vb as Limb).a, t), b: lerp((va as Limb).b, (vb as Limb).b, t)};
  }
  return o as Pose;
};
const rad = (d: number) => (d * Math.PI) / 180;
const dir = (deg: number) => [Math.sin(rad(deg)), Math.cos(rad(deg))];
const F = 'Poppins';

// warna: kaos dusty rose, celana krem, rambut hitam, scrunchie mauve
const W = {tee: '#C98694', teeD: '#A8687A', teeL: '#E2A6B2', pants: '#E4D6BE', pantsD: '#C4B496', pantsL: '#F2E8D6', hair: '#1C1416', hairL: '#3C2C30',
  scr: '#E9A8B8', shoe: '#7A5A62', sole: '#5A4048'};

// rumah tangga: daun pintu kayu rumah + papan "RUMAH TANGGA" tertutup stiker "PANTI REHAB" dicoret silang merah
export const HouseDoor: React.FC<{t: number; cross?: number}> = ({t, cross = 1}) => (
  <g>
    <rect x={0} y={-760} width={300} height={760} rx={6} fill="#6E4A32" />
    {[[24, -730, 252, 300], [24, -400, 252, 370]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={6} fill="#5E3E28" stroke="#80583C" strokeWidth={4} />)}
    <circle cx={40} cy={-380} r={14} fill="#D9B46A" />
    <g transform={`translate(150,-560) rotate(${Math.sin(t * 0.05) * 1})`}>
      <rect x={-120} y={-44} width={240} height={88} rx={8} fill="#F4EAD6" />
      <text y={10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#5A3A26" opacity={0.35}>RUMAH TANGGA</text>
      <g transform="rotate(-6)">
        <rect x={-108} y={-34} width={216} height={64} rx={6} fill="#FFFFFF" />
        <text y={10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={28} fill="#1F7A6A">PANTI REHAB</text>
        <path d={`M -100 -28 L ${-100 + 200 * Math.min(1, cross * 2)} ${-28 + 54 * Math.min(1, cross * 2)}`} stroke="#E8202E" strokeWidth={9} strokeLinecap="round" />
        <path d={`M 100 -28 L ${100 - 200 * Math.max(0, cross * 2 - 1)} ${-28 + 54 * Math.max(0, cross * 2 - 1)}`} stroke="#E8202E" strokeWidth={9} strokeLinecap="round" />
      </g>
    </g>
  </g>
);
// buku catatan keuangan terbuka: tagihan listrik & cicilan + total merah
export const BillsNotebook: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -130 -80 L 0 -70 L 0 70 L -130 80 Z" fill="#FBF8F0" />
    <path d="M 130 -80 L 0 -70 L 0 70 L 130 80 Z" fill="#F4EFE4" />
    <path d="M 0 -70 L 0 70" stroke="#C9BFA8" strokeWidth={3} />
    {['Listrik', 'Cicilan', 'Air', 'Sekolah'].map((l, i) => (
      <g key={l}>
        <text x={-118} y={-46 + i * 30} fontFamily={F} fontWeight={700} fontSize={14} fill="#4A4A55">{l}</text>
        <rect x={-46} y={-56 + i * 30} width={36} height={9} rx={3} fill="#C9C2B4" />
      </g>
    ))}
    <text x={66} y={-40} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={14} fill="#4A4A55">TOTAL</text>
    <text x={66} y={-8} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={22} fill="#C0283A">{(4.2 + 0.1 * Math.floor((t % 60) / 20)).toFixed(1)} jt</text>
    {[0, 1, 2].map((i) => <rect key={i} x={22} y={14 + i * 18} width={88} height={7} rx={3} fill="#D8D0BE" />)}
  </g>
);
// album foto liburan terbuka: dua foto (pantai + matahari, dua siluet bergandengan), sudut foto ditempel
export const VacationAlbum: React.FC<{t: number; s?: number}> = ({t, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 -100 L 0 -90 L 0 90 L -150 100 Z" fill="#7A4A4E" />
    <path d="M 150 -100 L 0 -90 L 0 90 L 150 100 Z" fill="#8A5458" />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 76},0) rotate(${sd * 3})`}>
        <rect x={-58} y={-66} width={116} height={124} fill="#FFFFFF" />
        <rect x={-50} y={-58} width={100} height={88} fill={sd < 0 ? '#7FC6E8' : '#FFB86A'} />
        <rect x={-50} y={6} width={100} height={24} fill={sd < 0 ? '#F2D8A0' : '#5A9AC8'} />
        <circle cx={sd < 0 ? 26 : -20} cy={-34} r={12 + Math.sin(t * 0.08) * 1} fill="#FFF2B0" />
        {[-10, 10].map((x) => <g key={x}><circle cx={x} cy={-8} r={7} fill="#3A2A2E" /><rect x={x - 6} y={-2} width={12} height={22} rx={5} fill="#3A2A2E" /></g>)}
        <path d="M -4 6 L 4 6" stroke="#3A2A2E" strokeWidth={4} />
        {[[-58, -66], [46, -66]].map(([x, y], i) => <rect key={i} x={x} y={y} width={12} height={12} fill="#E8DCC0" opacity={0.85} transform={`rotate(45,${x + 6},${y + 6})`} />)}
        <path d="M -6 46 q 6 -8 12 0 q -6 8 -12 0" fill="#E8506E" />
      </g>
    ))}
  </g>
);

export type NHProps = {
  x?: number; y?: number; scale?: number; expression?: KF<NHExpression>; pose?: KF<NHPose>; lookAt?: {x: number; y: number}; blinkSeed?: number;
  rim?: boolean; rimColor?: string; rimColor2?: string; id?: string; noProps?: boolean; noFurn?: boolean; part?: 'all' | 'body' | 'arms'; propK?: number;
};

export const FemaleCharacterNoHijab: React.FC<NHProps> = ({
  x = 540, y = 1250, scale = 1, expression = 'neutral', pose = 'standing_still', lookAt = {x: 0, y: 0}, blinkSeed = 5,
  rim = false, rimColor = '#FFF4E0', rimColor2 = '#FFB23F', id = 'nh', noProps = false, noFurn = false, part = 'all', propK = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  const pk = activeKF(pose, frame);
  const k0 = frame - pk.at;
  const antic = pk.first ? 0 : k0 >= 0 && k0 < 6 ? Math.sin((k0 / 6) * Math.PI) * 0.1 : 0;
  const sp = (d: number, st: number, dm: number) => (pk.first ? 1 : spring({frame: frame - pk.at - d, fps, config: {damping: dm, stiffness: st, mass: 0.7}}) - antic);
  const A = NHPOSES[pk.prev], B = NHPOSES[pk.cur];
  const Pb = lerpPose(A, B, sp(0, 170, 15)), Pa = lerpPose(A, B, sp(2, 120, 11)), Ph = lerpPose(A, B, sp(3, 105, 10));
  const P: Pose = {...Pb, armR: Pa.armR, armL: Pa.armL, headTilt: Ph.headTilt, headDY: Ph.headDY, pitch: Ph.pitch, turn: Ph.turn};
  const isBack = B.back > 0.5;
  const perch = P.perch;

  const ek = activeKF(expression, frame);
  const et0 = ek.first ? 1 : clamp((frame - ek.at) / 7);
  const et = et0 * et0 * (3 - 2 * et0);
  const Xa = NHEXPR[ek.prev], Xb = NHEXPR[ek.cur];
  const L = (a: number, b: number) => lerp(a, b, et);
  const X = {
    mouth: morph(Xa.mouth, Xb.mouth, et), browR: {y: L(Xa.browR.y, Xb.browR.y), rot: L(Xa.browR.rot, Xb.browR.rot)},
    browL: {y: L(Xa.browL.y, Xb.browL.y), rot: L(Xa.browL.rot, Xb.browL.rot)},
    eye: {lid: L(Xa.eye.lid, Xb.eye.lid), lidB: L(Xa.eye.lidB, Xb.eye.lidB), iris: L(Xa.eye.iris, Xb.eye.iris), dx: L(Xa.eye.dx, Xb.eye.dx), dy: L(Xa.eye.dy, Xb.eye.dy)},
    tears: L(Xa.tears, Xb.tears), blush: L(Xa.blush, Xb.blush), sweat: L(Xa.sweat, Xb.sweat), pale: L(Xa.pale, Xb.pale),
  };

  // idle hidup: napas, weight shift, gestur kecil, gemetar, ketuk, geleng
  const breathe = Math.sin(t * 2 * Math.PI * 0.3 + blinkSeed);
  const wsh = Math.sin(t * 2 * Math.PI * 0.21 + blinkSeed) * (1 - perch);
  const micro = (k: number) => Math.sin(t * (1.2 + k * 0.33) + k * 2.3) + 0.4 * Math.sin(t * (2.1 + k * 0.4) + k);
  const trem = P.tremble * Math.sin(t * 34) * 1.2;
  const knockW = P.knock * (Math.sin(t * 2 * Math.PI * 2.6) > 0.2 ? 1 : -0.6);
  const wipeW = P.wipe * Math.sin(t * 2 * Math.PI * 0.8);
  const armR = {a: P.armR.a + micro(1) * 2 + trem + wipeW * 4, b: P.armR.b + micro(2) * 3 + knockW * 12 + wipeW * 6};
  const armL = {a: P.armL.a + micro(3) * 2 + trem, b: P.armL.b + micro(4) * 3};
  const lean = P.lean + wsh * 1.2 + trem * 0.6;
  const shakeT = P.shake * Math.sin(t * 2 * Math.PI * 2.2) * (0.6 + 0.4 * Math.max(0, Math.sin(t * 2 * Math.PI * 0.4)));
  const turn = P.turn + shakeT * 0.55;

  let blink = 0;
  {
    const per = 2.2 + rand(blinkSeed) * 1.8, kk = Math.floor(t / per), tb = t - kk * per - rand(blinkSeed + kk * 7.1) * 0.6;
    if (tb >= 0 && tb < 0.17) blink = Math.sin((tb / 0.17) * Math.PI);
  }
  let glance = 0;
  {
    const gp = 1.9 + rand(blinkSeed * 3.3) * 0.6, gk = Math.floor(t / gp), gt = t - gk * gp;
    if (rand(gk * 4.1 + blinkSeed) > 0.45 && gt > 0.3 && gt < 1.0) glance = (rand(gk * 7.7 + blinkSeed) > 0.5 ? 1 : -1) * 0.4;
  }

  const shrink = P.shrink;
  const pelvisY = P.pelvisY;
  const torsoH = 160 * (1 + breathe * 0.008) * (1 - 0.05 * shrink);
  const armPts = (side: -1 | 1, l: Limb) => {
    const sh = {x: side * 52, y: -torsoH + 26 + shrink * 8};
    const a1 = side * l.a, d1 = dir(a1);
    const el = {x: sh.x + d1[0] * 74, y: sh.y + d1[1] * 74};
    const a2 = a1 + side * l.b, d2 = dir(a2);
    return {sh, el, hand: {x: el.x + d2[0] * 68, y: el.y + d2[1] * 68}, a2};
  };
  const AR = armPts(-1, armR), AL = armPts(1, armL);
  const skin = C.skin, skinS = C.skinShade;

  const arm = (pts: ReturnType<typeof armPts>, side: -1 | 1, palm: number) => {
    const d = dir(pts.a2);
    const m = {x: pts.sh.x + (pts.el.x - pts.sh.x) * 0.58, y: pts.sh.y + (pts.el.y - pts.sh.y) * 0.58};
    return (
      <g>
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${pts.el.x} ${pts.el.y} L ${pts.hand.x - d[0] * 10} ${pts.hand.y - d[1] * 10}`} stroke={skin} strokeWidth={26}
          strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={`M ${pts.el.x} ${pts.el.y} L ${pts.hand.x - d[0] * 14} ${pts.hand.y - d[1] * 14}`} stroke={skinS} strokeWidth={4} opacity={0.4}
          strokeLinecap="round" transform={`translate(${side * 7},2)`} />
        {/* lengan kaos pendek (menutup 58 % lengan atas) */}
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${m.x} ${m.y}`} stroke={W.tee} strokeWidth={40} strokeLinecap="round" fill="none" />
        <path d={`M ${pts.sh.x} ${pts.sh.y} L ${m.x} ${m.y}`} stroke={W.teeL} strokeWidth={7} strokeLinecap="round" opacity={0.4} transform={`translate(${-side * 9},-3)`} />
        <g transform={`translate(${pts.hand.x},${pts.hand.y}) rotate(${-pts.a2})`}>
          {palm > 0.5 ? (
            <g>
              <ellipse cx={0} cy={4} rx={15} ry={17} fill={skin} />
              {[-8, -2.5, 3, 8.5].map((fx, i) => <rect key={i} x={fx - 3} y={10} width={6} height={13 - Math.abs(i - 1.5) * 1.5} rx={3} fill={skin} />)}
              <ellipse cx={-side * 14} cy={0} rx={5} ry={9} fill={skin} transform={`rotate(${side * 40})`} />
            </g>
          ) : (
            <g>
              <ellipse cx={0} cy={2} rx={14} ry={16} fill={skin} />
              <ellipse cx={-side * 11} cy={-3} rx={6} ry={9} fill={skin} transform={`rotate(${side * 30})`} />
              <path d="M -9 10 Q 0 18 9 10" stroke={skinS} strokeWidth={2.2} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
    );
  };

  // ---------- kepala: wajah + rambut sebahu setengah diikat ----------
  const tx = turn * 12, pDY = P.pitch * 22;
  const eye = (cx: number, side: -1 | 1) => {
    const lid = clamp(Math.max(X.eye.lid, blink));
    const ix = (X.eye.dx + glance + lookAt.x * 0.8) * 6, iy = (X.eye.dy + lookAt.y * 0.8) * 3.6;
    const W2 = 19;
    const almond = `M ${-W2} 0 Q 0 -16 ${W2} 0 Q 0 12 ${-W2} 0 Z`;
    const lidY = lerp(-12, 7, lid), botY = lerp(9, -2, X.eye.lidB);
    const cid = `${id}-ne${side}`;
    return (
      <g transform={`translate(${cx + tx},${pDY})`}>
        <clipPath id={cid}><path d={almond} /></clipPath>
        <path d={almond} fill="#FFFFFF" />
        <g clipPath={`url(#${cid})`}>
          <circle cx={ix} cy={iy + 1} r={10 * X.eye.iris} fill="#4A2B1C" />
          <circle cx={ix} cy={iy + 1} r={5.4 * X.eye.iris} fill="#120A0A" />
          <circle cx={ix + 3.5} cy={iy - 3} r={2.8} fill="#FFFFFF" opacity={0.9} />
          <rect x={-30} y={-30} width={60} height={lidY + 30} fill={skin} />
          <rect x={-30} y={botY} width={60} height={30} fill={skin} />
        </g>
        <path d={`M ${-W2 - 2} ${Math.min(lidY, 0) + 1} Q 0 ${lidY - 4} ${W2 + 2} ${Math.min(lidY, 0) + 1}`} stroke="#241418" strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={`M ${side * (W2 - 1)} ${Math.min(lidY, 0)} l ${side * 7} -5 M ${side * (W2 - 6)} ${Math.min(lidY, 0) - 3} l ${side * 6} -6`} stroke="#241418" strokeWidth={3} strokeLinecap="round" />
      </g>
    );
  };
  const brow = (cx: number, b: Brow) => (
    <rect x={-17} y={-3.5} width={34} height={7} rx={3.5} fill="#2A1A1C" transform={`translate(${cx + tx * 1.1},${-30 + b.y + pDY}) rotate(${b.rot})`} />
  );
  const headY = -torsoH - 18 - 92 + P.headDY + Math.sin(t * Math.PI) * 0.8;
  const FACE = 'M 0 -84 C 48 -84 72 -52 72 -8 C 72 40 44 78 0 86 C -44 78 -72 40 -72 -8 C -72 -52 -48 -84 0 -84 Z';
  const sw = Math.sin(t * 1.4 + blinkSeed) * 3; // rambut bergoyang
  // massa rambut belakang: membulat di atas, jatuh sebahu, ujung sedikit mengembang
  const HAIR_BACK = `M 0 -112 C 70 -112 104 -70 100 -8 C 98 40 104 82 ${112 + sw} 116 Q 80 128 54 112 L 40 60 L -40 60 L -54 112 Q -80 128 ${-112 + sw} 116 C -104 82 -98 40 -100 -8 C -104 -70 -70 -112 0 -112 Z`;
  // poni & atas kepala: belah samping (kiri layar), sapuan ke kanan
  const HAIR_TOP = `M -82 -6 C -96 -70 -54 -116 0 -114 C 60 -114 98 -74 86 -4 C 80 -30 66 -54 42 -64 C 10 -56 -18 -60 -34 -76 C -44 -50 -62 -30 -82 -6 Z`;
  // ikatan setengah rambut: simpul kecil di puncak belakang kepala, ujung rambut menjuntai + pita tipis dusty rose
  const scr = (
    <g transform="translate(6,-112)">
      <path d={`M -16 6 Q -22 -14 0 -20 Q 22 -14 16 6 Z`} fill={W.hair} />
      <path d={`M 10 -6 Q ${30 + sw} 6 ${26 + sw} 30`} stroke={W.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={-14} y={2} width={28} height={6} rx={3} fill={W.scr} />
    </g>
  );
  const head = (
    <g transform={`translate(0,${-torsoH}) rotate(${P.headTilt + Math.sin(t * 1.6) * 0.8 + shakeT * 3}) translate(0,${headY + torsoH})`}>
      <path d={HAIR_BACK} fill={W.hair} />
      {isBack ? (
        <g>
          <path d="M 0 -112 C 70 -112 104 -70 100 -8 L 96 60 Q 0 90 -96 60 L -100 -8 C -104 -70 -70 -112 0 -112 Z" fill={W.hair} />
          <path d={`M 6 -96 Q ${16 + sw} -40 ${8 + sw} 20`} stroke={W.hair} strokeWidth={30} strokeLinecap="round" fill="none" />
          <path d="M -60 -80 C -30 -100 30 -104 66 -84" stroke={W.hairL} strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
          <g transform="translate(-8,-14)">{scr}</g>
        </g>
      ) : (
        <g>
          <g transform={`translate(${tx * 0.3},${pDY * 0.3})`}>
            <rect x={-20} y={64} width={40} height={50} fill={skinS} />
            <path d={FACE} fill={`url(#${id}-nskin)`} />
          </g>
          <ellipse cx={-40 + tx} cy={30 + pDY} rx={14} ry={7} fill="#FF7A8A" opacity={X.blush * 0.35} />
          <ellipse cx={40 + tx} cy={30 + pDY} rx={14} ry={7} fill="#FF7A8A" opacity={X.blush * 0.35} />
          <path d={FACE} fill="#B9C4E0" opacity={X.pale * 0.25} transform={`translate(${tx * 0.3},${pDY * 0.3})`} />
          {eye(-30, -1)}
          {eye(30, 1)}
          {brow(-30, X.browR)}
          {brow(30, X.browL)}
          <path d={`M ${3 + tx * 1.2} ${8 + pDY} Q ${9 + tx * 1.2} ${22 + pDY} ${tx * 1.2} ${26 + pDY}`} stroke={skinS} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <g transform={`translate(${tx * 1.1},${50 + pDY * 0.9})`}><path d={X.mouth} fill="#A8445A" /></g>
          {/* anting kecil */}
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 74 + tx * 0.3} cy={22 + pDY * 0.5} r={4} fill="#E8D08A" />)}
          <g transform={`translate(${tx * 0.35},${pDY * 0.25})`}>
            <path d={HAIR_TOP} fill={W.hair} />
            <path d="M -30 -100 C 0 -110 40 -104 66 -80" stroke={W.hairL} strokeWidth={7} fill="none" opacity={0.65} strokeLinecap="round" />
            <path d="M -34 -76 C -24 -92 -6 -104 10 -110" stroke={W.hairL} strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />
            {/* helai samping membingkai wajah */}
            <path d={`M -80 -10 Q -86 40 ${-80 + sw * 0.5} 92`} stroke={W.hair} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d={`M 82 -8 Q 88 40 ${80 + sw * 0.5} 90`} stroke={W.hair} strokeWidth={14} fill="none" strokeLinecap="round" />
          </g>
          {scr}
          <path d="M 60 -34 q 7 12 0 17 q -7 -5 0 -17 Z" fill={C.mint} opacity={X.sweat * 0.9} />
          {X.tears > 0.05 && [-1, 1].map((sd) => {
            const ph = (t * 1.3 + (sd > 0 ? 0.5 : 0)) % 1;
            return (
              <g key={sd} opacity={X.tears}>
                <path d={`M ${sd * 30 + tx - 6} ${10 + pDY} Q ${sd * 35 + tx} ${36 + pDY} ${sd * 32 + tx} ${62 + pDY}`} stroke={C.mint} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
                <circle cx={sd * 33 + tx} cy={18 + pDY + ph * 60} r={5} fill={C.mint} opacity={1 - ph} />
              </g>
            );
          })}
          {/* gelembung kecil "Mas..." (sentuh bahu) */}
          {!noProps && pk.cur === 'gentle_touch_on_shoulder' && (
            <g transform={`translate(-170,-110) scale(${0.95 + 0.05 * Math.sin(t * 3)})`}>
              <rect x={-66} y={-30} width={132} height={60} rx={30} fill="#FFFFFF" />
              <path d="M 30 26 L 56 50 L 46 22 Z" fill="#FFFFFF" />
              <text y={11} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={30} fill="#7A3A4E">Mas...</text>
            </g>
          )}
          {/* garis geleng */}
          {P.shake > 0.5 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 112} -40 q ${sd * 16} 24 0 48`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(shakeT)} />)}
          {pk.cur === 'under_interrogation_light_confused' && [0, 1, 2].map((i) => {
            const ph = ((t * 0.6) + i / 3) % 1;
            return <text key={i} x={-110 + i * 100} y={-140 - ph * 40} fontFamily={F} fontWeight={800} fontSize={38} fill="#FFE45A" opacity={Math.sin(ph * Math.PI)}>?</text>;
          })}
        </g>
      )}
    </g>
  );

  // ---------- kaki (celana panjang krem longgar + sandal rumah) ----------
  const legs = (() => {
    const hips = [-24, 24];
    if (perch > 0.5) {
      // duduk di tepi: paha mengarah ke kamera (pendek), betis turun ke lantai
      return (
        <g>
          {hips.map((hx, i) => (
            <g key={i}>
              <path d={`M ${hx * 1.5} ${-pelvisY + 22} L ${hx * 1.7} -16`} stroke={W.pants} strokeWidth={46} strokeLinecap="round" />
              <path d={`M ${hx * 1.5 + (i ? -14 : 14)} ${-pelvisY + 30} L ${hx * 1.7 + (i ? -14 : 14)} -20`} stroke={W.pantsD} strokeWidth={4} opacity={0.5} />
              <ellipse cx={hx * 1.5} cy={-pelvisY + 10} rx={34} ry={26} fill={W.pantsL} />
              <ellipse cx={hx * 1.75} cy={-4} rx={30} ry={11} fill={W.shoe} />
            </g>
          ))}
        </g>
      );
    }
    return (
      <g>
        {hips.map((hx, i) => {
          const fx = hx * 1.25 + (i === 0 ? -P.step * 34 : P.step * 6);
          return (
            <g key={i}>
              <path d={`M ${hx} ${-pelvisY + 10} L ${fx} -14`} stroke={W.pants} strokeWidth={50} strokeLinecap="round" />
              <path d={`M ${hx + (i ? -16 : 16)} ${-pelvisY + 20} L ${fx + (i ? -16 : 16)} -18`} stroke={W.pantsD} strokeWidth={4} opacity={0.5} />
              <path d={`M ${hx + (i ? 14 : -14)} ${-pelvisY + 20} L ${fx + (i ? 14 : -14)} -18`} stroke={W.pantsL} strokeWidth={5} opacity={0.45} />
              <ellipse cx={fx} cy={-4} rx={32} ry={12} fill={W.shoe} />
              <rect x={fx - 22} y={-16} width={44} height={8} rx={4} fill={W.sole} />
            </g>
          );
        })}
      </g>
    );
  })();

  // ---------- barang di tangan ----------
  const mid = {x: (AR.hand.x + AL.hand.x) / 2, y: (AR.hand.y + AL.hand.y) / 2};
  const handProps = (() => {
    if (noProps) return null;
    switch (pk.cur) {
      case 'opening_bills_notebook': return <g transform={`translate(${mid.x},${mid.y - 30})`}><BillsNotebook t={frame} s={0.72} /></g>;
      case 'showing_photo_album': return <g transform={`translate(${AR.hand.x + 10},${AR.hand.y - 50}) rotate(-8)`}><VacationAlbum t={frame} s={0.62} /></g>;
      case 'sitting_on_bed_edge_crying_with_phone': return <g transform={`translate(${AL.hand.x - 4},${AL.hand.y - 40}) rotate(-12)`}><HandsetEm t={frame} w={62} h={128} mode="msg" glow={0.7} /></g>;
      case 'trying_unlock_phone': return <g transform={`translate(${mid.x},${mid.y - 44})`}><HandsetEm t={frame} w={70} h={144} mode="lock" glow={0.8} /></g>;
      case 'holding_husbands_glowing_phone': return <g transform={`translate(${AR.hand.x - 6},${AR.hand.y - 56}) rotate(-8)`}><HandsetEm t={frame} w={74} h={152} mode="adult" glow={1.3} /></g>;
      default: return null;
    }
  })();
  // ---------- furnitur (frame luar, di belakang badan) ----------
  const furn = (() => {
    if (noProps || noFurn) return null;
    switch (pk.cur) {
      case 'opening_bills_notebook': return <DiningChairEm s={0.84} />;
      case 'showing_photo_album': case 'sitting_on_bed_edge_crying_with_phone': return <BedEdge w={300} top={-132} />;
      case 'hugging_from_behind_on_bed': return <BedEdge w={300} top={-132} />;
      case 'knocking_bathroom_door': return <g transform="translate(-420,0)"><FrostedDoor t={frame} w={280} h={800} /></g>;
      case 'standing_with_hand_on_door': return <g transform="translate(150,0)"><HouseDoor t={frame} cross={clamp(propK > 0 ? propK : 1)} /></g>;
      case 'under_interrogation_light_confused':
        return (
          <g>
            <path d="M -60 -900 L 60 -900 L 260 0 L -260 0 Z" fill="#FFF6D0" opacity={0.18 + 0.04 * Math.sin(t * 9)} />
            <ellipse cx={0} cy={-4} rx={260} ry={34} fill="#FFF6D0" opacity={0.3} />
            <g transform="translate(0,-900)"><path d="M -70 0 L 70 0 L 50 -60 L -50 -60 Z" fill="#2A2E36" /><ellipse cx={0} cy={0} rx={70} ry={14} fill="#FFFBE6" /></g>
          </g>
        );
      default: return null;
    }
  })();

  const torsoG = (
    <g transform={`translate(${wsh * 4},${-pelvisY}) rotate(${lean})`}>
      {part !== 'arms' && (
        <g>
          {/* kaos dusty rose: bahu -> pinggang -> keliman di pinggul */}
          <path d={`M -56 ${-torsoH + 18} Q -66 ${-torsoH + 6} -40 ${-torsoH + 2} L 40 ${-torsoH + 2} Q 66 ${-torsoH + 6} 56 ${-torsoH + 18}
            L 50 ${-torsoH * 0.45} Q 44 ${-torsoH * 0.3} 54 14 Q 0 24 -54 14 Q -44 ${-torsoH * 0.3} -50 ${-torsoH * 0.45} Z`} fill={`url(#${id}-ntee)`} />
          <path d={`M -22 ${-torsoH + 2} Q 0 ${-torsoH + 26} 22 ${-torsoH + 2}`} fill={skinS} />
          <path d={`M -26 ${-torsoH + 2} Q 0 ${-torsoH + 30} 26 ${-torsoH + 2}`} stroke={W.teeD} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M -50 8 Q 0 18 50 8" stroke={W.teeD} strokeWidth={4} fill="none" opacity={0.7} />
          <path d={`M -34 ${-torsoH * 0.55} Q -16 ${-torsoH * 0.48} -8 ${-torsoH * 0.52}`} stroke={W.teeD} strokeWidth={3} fill="none" opacity={0.5} />
          {head}
        </g>
      )}
      {part !== 'body' && !isBack && arm(AR, -1, P.palmR)}
      {part !== 'body' && !isBack && arm(AL, 1, P.palmL)}
      {part !== 'body' && handProps}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${id}-nskin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={skin} /><stop offset="0.65" stopColor={skin} /><stop offset="1" stopColor={skinS} />
        </linearGradient>
        <linearGradient id={`${id}-ntee`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={W.teeL} /><stop offset="0.45" stopColor={W.tee} /><stop offset="1" stopColor={W.teeD} />
        </linearGradient>
        <filter id={`${id}-nrim`} x="-35%" y="-25%" width="170%" height="150%" colorInterpolationFilters="sRGB">
          <feOffset in="SourceAlpha" dx={5} dy={4} result="o1" />
          <feComposite in="SourceAlpha" in2="o1" operator="out" result="e1" />
          <feGaussianBlur in="e1" stdDeviation={1.5} result="e1b" />
          <feFlood floodColor={rimColor} />
          <feComposite in2="e1b" operator="in" result="r1" />
          <feOffset in="SourceAlpha" dx={-5} dy={2} result="o2" />
          <feComposite in="SourceAlpha" in2="o2" operator="out" result="e2" />
          <feGaussianBlur in="e2" stdDeviation={1.5} result="e2b" />
          <feFlood floodColor={rimColor2} />
          <feComposite in2="e2b" operator="in" result="r2" />
          <feMerge result="rims"><feMergeNode in="r1" /><feMergeNode in="r2" /></feMerge>
          <feGaussianBlur in="rims" stdDeviation={6} result="rimGlow" />
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="dil" />
          <feGaussianBlur in="dil" stdDeviation={16} result="dilB" />
          <feFlood floodColor={rimColor2} floodOpacity={0.35} />
          <feComposite in2="dilB" operator="in" result="back" />
          <feMerge><feMergeNode in="back" /><feMergeNode in="rimGlow" /><feMergeNode in="SourceGraphic" /><feMergeNode in="rims" /></feMerge>
        </filter>
      </defs>
      {part !== 'arms' && furn}
      {part !== 'arms' && <ellipse cx={0} cy={6} rx={perch > 0.5 ? 120 : 96} ry={14} fill="#000" opacity={0.28} />}
      <g filter={rim ? `url(#${id}-nrim)` : undefined}>
        {part !== 'arms' && legs}
        {torsoG}
      </g>
    </g>
  );
};

// istri "terang": halo backlight + rim light 2 sisi (wajib bila latar senada)
export const LitWife: React.FC<NHProps & {halo?: number; haloColor?: string}> = ({halo = 1, haloColor = '#FFB648', ...props}) => {
  const x = props.x ?? 540, y = props.y ?? 1250, s = props.scale ?? 1;
  return (
    <g>
      {halo > 0 && props.part !== 'arms' && <Halo x={x} y={y - 330 * s} rx={250 * s} ry={330 * s} color={haloColor} op={0.32 * halo} />}
      <FemaleCharacterNoHijab rim {...props} />
    </g>
  );
};
