// DOKTER (BARU): figur sederhana ala tokoh putih di referensi — kepala bulat polos tanpa wajah, badan & tungkai batang tebal
// putih-krem dengan outline gelap tebal — memakai JAS DOKTER putih (kerah, saku, pulpen) + stetoskop. (0,0) = tanah di tengah kaki.
// Selalu hidup: napas, weight shift, kepala mengangguk kecil, gestur tangan; ganti pose dengan spring (anticipation + follow-through).
import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Halo} from './Lit';

export type DoctorPose = 'standing' | 'pointing_board' | 'explaining' | 'writing_board' | 'arms_crossed';
type Limb = {a: number; b: number};
type DP = {armR: Limb; armL: Limb; lean: number; tilt: number; write: number; nod: number};
const DPOSES: Record<DoctorPose, DP> = {
  standing: {armR: {a: 10, b: -8}, armL: {a: 10, b: -8}, lean: 0, tilt: 0, write: 0, nod: 0.3},
  // menunjuk papan di KIRI layar dengan spidol, lengan kanan terangkat lurus
  pointing_board: {armR: {a: 118, b: 6}, armL: {a: 14, b: -30}, lean: -4, tilt: -6, write: 0, nod: 0.2},
  // menjelaskan: telapak kiri terbuka ke arah pasien (kanan layar)
  explaining: {armR: {a: 12, b: -40}, armL: {a: 58, b: -70}, lean: 2, tilt: 5, write: 0, nod: 1},
  // menulis di papan (kiri layar): lengan kanan setinggi bahu menggores naik-turun
  writing_board: {armR: {a: 96, b: -18}, armL: {a: 12, b: -20}, lean: -5, tilt: -4, write: 1, nod: 0},
  arms_crossed: {armR: {a: 16, b: -118}, armL: {a: 16, b: -112}, lean: 0, tilt: 3, write: 0, nod: 0.4},
};
type KF<T> = T | Array<[number, T]>;
const activeKF = <T,>(v: KF<T>, f: number) => {
  const l = Array.isArray(v) ? (v as Array<[number, T]>) : [[-1000, v as T] as [number, T]];
  let i = 0;
  for (let k = 0; k < l.length; k++) if (f >= l[k][0]) i = k;
  return {cur: l[i][1], prev: l[Math.max(0, i - 1)][1], at: l[i][0], first: i === 0};
};
const L = (a: number, b: number, t: number) => a + (b - a) * t;
const dir = (d: number) => [Math.sin((d * Math.PI) / 180), Math.cos((d * Math.PI) / 180)];

const SKIN = '#F2EFE8', SKIN_S = '#D9D4C9', INK = '#16181E', COAT = '#FFFFFF', COAT_S = '#DCE3EC', PANTS = '#5A6372', SHOE = '#2A2E38';

export const Doctor: React.FC<{x?: number; y?: number; scale?: number; pose?: KF<DoctorPose>; glow?: number; haloColor?: string; seed?: number; marker?: boolean}> = ({
  x = 540, y = 1250, scale = 1, pose = 'standing', glow = 1, haloColor = '#CFE6FF', seed = 3, marker = true,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const pk = activeKF(pose, frame);
  const k = pk.first ? 1 : spring({frame: frame - pk.at, fps, config: {damping: 11, stiffness: 120, mass: 0.7}});
  const A = DPOSES[pk.prev], B = DPOSES[pk.cur];
  const P: DP = {
    armR: {a: L(A.armR.a, B.armR.a, k), b: L(A.armR.b, B.armR.b, k)}, armL: {a: L(A.armL.a, B.armL.a, k), b: L(A.armL.b, B.armL.b, k)},
    lean: L(A.lean, B.lean, k), tilt: L(A.tilt, B.tilt, k), write: L(A.write, B.write, k), nod: L(A.nod, B.nod, k),
  };
  const breathe = Math.sin(t * 2 * Math.PI * 0.28 + seed);
  const wsh = Math.sin(t * 2 * Math.PI * 0.2 + seed) * 4;
  const micro = (i: number) => Math.sin(t * (1.1 + i * 0.4) + i * 2) * 2.5;
  const wr = P.write * Math.sin(t * 2 * Math.PI * 2.2);
  const armR = {a: P.armR.a + micro(1) + wr * 6, b: P.armR.b + micro(2) + wr * 10};
  const armL = {a: P.armL.a + micro(3) + P.nod * Math.sin(t * 2 * Math.PI * 0.9) * 6, b: P.armL.b + micro(4)};
  const nod = P.nod * Math.max(0, Math.sin(t * 2 * Math.PI * 0.7)) * 4;

  const hipY = -250, shY = -452 - breathe * 2, headC = {x: 0, y: -540 - breathe * 2 + nod};
  const arm = (side: -1 | 1, l: Limb) => {
    const sh = {x: side * 42, y: shY + 10};
    const d1 = dir(side * l.a), el = {x: sh.x + d1[0] * 96, y: sh.y + d1[1] * 96};
    const a2 = side * l.a + side * l.b, d2 = dir(a2), hand = {x: el.x + d2[0] * 86, y: el.y + d2[1] * 86};
    return {sh, el, hand, a2};
  };
  const AR = arm(-1, armR), AL = arm(1, armL);
  const limb = (p: string, w: number, c: string) => (
    <g>
      <path d={p} stroke={INK} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={p} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const armSvg = (a: ReturnType<typeof arm>) => (
    <g>
      {limb(`M ${a.sh.x} ${a.sh.y} L ${a.el.x} ${a.el.y} L ${a.hand.x} ${a.hand.y}`, 40, COAT)}
      <circle cx={a.hand.x} cy={a.hand.y} r={21} fill={SKIN} stroke={INK} strokeWidth={5} />
    </g>
  );
  const legs = [-1, 1].map((sd) => {
    const hip = {x: sd * 26 + wsh * 0.3, y: hipY}, foot = {x: sd * 34, y: -14};
    return (
      <g key={sd}>
        {limb(`M ${hip.x} ${hip.y} L ${(hip.x + foot.x) / 2 + sd * 2} ${(hip.y + foot.y) / 2} L ${foot.x} ${foot.y}`, 44, PANTS)}
        <path d={`M ${foot.x - 26} ${-4} Q ${foot.x - 26} ${-30} ${foot.x} ${-30} Q ${foot.x + 34} ${-30} ${foot.x + 34} ${-4} Z`} fill={SHOE} stroke={INK} strokeWidth={5} />
      </g>
    );
  });
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {glow > 0 && <Halo x={0} y={-330} rx={300} ry={420} color={haloColor} op={0.22 * glow} />}
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.28} />
      <g transform={`translate(${wsh},0)`}>
        {legs}
        <g transform={`rotate(${P.lean},0,${hipY})`}>
          {/* jas dokter: badan + rok jas sampai lutut */}
          <path d={`M -50 ${shY} Q -72 ${shY + 6} -74 ${shY + 50} L -86 -150 Q 0 -132 86 -150 L 74 ${shY + 50} Q 72 ${shY + 6} 50 ${shY} Z`}
            fill={COAT} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M 0 ${shY + 4} L 0 -146`} stroke={COAT_S} strokeWidth={4} />
          {/* kemeja biru muda + dasi di V kerah */}
          <path d={`M -26 ${shY} L 0 ${shY + 74} L 26 ${shY} Z`} fill="#9EC4E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M -7 ${shY + 12} L 7 ${shY + 12} L 4 ${shY + 62} L 0 ${shY + 72} L -4 ${shY + 62} Z`} fill="#2F5FA8" />
          {/* kerah jas (lapel) */}
          <path d={`M -30 ${shY - 2} L -4 ${shY + 82} L -40 ${shY + 40} Z M 30 ${shY - 2} L 4 ${shY + 82} L 40 ${shY + 40} Z`} fill={COAT_S} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          {/* saku dada + pulpen, saku bawah */}
          <rect x={22} y={shY + 82} width={36} height={30} rx={4} fill="none" stroke={COAT_S} strokeWidth={4} />
          <rect x={30} y={shY + 66} width={6} height={30} rx={2} fill="#2F5FA8" />
          <path d={`M -64 -206 l 40 0 M 24 -206 l 40 0`} stroke={COAT_S} strokeWidth={4} strokeLinecap="round" />
          {/* stetoskop melingkar di leher */}
          <path d={`M -24 ${shY - 2} Q -44 ${shY + 70} -14 ${shY + 112} M 24 ${shY - 2} Q 44 ${shY + 64} 18 ${shY + 100}`} stroke="#3A3F4C" strokeWidth={6} fill="none" strokeLinecap="round" />
          <circle cx={-12} cy={shY + 120} r={11} fill="#B8BEC9" stroke={INK} strokeWidth={4} />
          {/* leher + kepala bulat polos (gaya referensi) */}
          <rect x={-14} y={shY - 40} width={28} height={44} fill={SKIN} stroke={INK} strokeWidth={5} />
          <g transform={`rotate(${P.tilt + Math.sin(t * 1.3 + seed) * 1.5},${headC.x},${headC.y + 60})`}>
            <circle cx={headC.x} cy={headC.y} r={64} fill={SKIN} stroke={INK} strokeWidth={6} />
            <path d={`M ${headC.x + 26} ${headC.y - 50} A 56 56 0 0 1 ${headC.x + 58} ${headC.y + 6}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
            <path d={`M ${headC.x - 40} ${headC.y + 40} A 56 56 0 0 0 ${headC.x + 20} ${headC.y + 60}`} stroke={SKIN_S} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
          </g>
          {armSvg(AR)}
          {armSvg(AL)}
          {marker && (P.write > 0.3 || pk.cur === 'pointing_board') && (
            <g transform={`translate(${AR.hand.x},${AR.hand.y}) rotate(${-AR.a2 + 180})`}>
              <rect x={-6} y={6} width={12} height={46} rx={4} fill="#2F5FA8" stroke={INK} strokeWidth={3} />
              <rect x={-4} y={48} width={8} height={10} rx={2} fill="#1A3A70" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};
