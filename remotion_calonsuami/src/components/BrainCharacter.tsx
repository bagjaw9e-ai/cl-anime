// KARAKTER OTAK BARU video "calon suami pecandu PMO" (desain 2D baru, bukan Brain/MidbrainMascot/AmygdalaBrain lama):
// otak kartun pink-salem tampak depan (2 belahan + fisura tengah + lipatan jelas), MATA besar berekspresi, MULUT bisa ngomong/teriak/cemberut,
// lengan ramping "rubber hose" + SARUNG TANGAN putih 4 jari, kaki ramping + SEPATU kecil. Bisa jalan, lari, duduk, pegang benda, gestur.
// (0,0) = tanah di antara kaki; pusat otak (0,-BODY_Y). t = frame. Semua bagian selalu bergerak (napas, kedip, goyang).
import React from 'react';
import {useSid} from './Phone';

export type BrainExpr = 'smile' | 'drool' | 'panic' | 'sweat' | 'rage' | 'dazed' | 'satisfied' | 'hooked' | 'cry' | 'sakau'
  | 'bored' | 'focus' | 'denial' | 'shout';
export type BrainPose = 'idle' | 'hug' | 'offer' | 'coverEars' | 'reach' | 'type' | 'flex' | 'unwrap' | 'overwhelm' | 'beg' | 'cheer' | 'shrug';
export type PfcState = 'none' | 'glow' | 'cracked' | 'bandaged' | 'healing';

const F = 'Poppins';
export const BR = {base: '#F4A09E', shade: '#DE7E86', hi: '#FFCAC4', fold: '#C45A6C', line: '#6E2438', glove: '#FFFFFF', gloveS: '#D9DCE6',
  shoe: '#8E2B3B', shoeHi: '#C9485A', sole: '#F4EEE8', mouth: '#5A1726', tongue: '#FF7A8A'};
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cl = (x: number) => Math.max(0, Math.min(1, x));

/* garis bentuk "awan" berlobus (siluet otak): titik di elips, kontrol bezier didorong keluar */
export const lobePath = (rx: number, ry: number, n: number, push = 1.14, seed = 0, rot = 0) => {
  const P = (a: number, k: number) => [Math.cos(a) * rx * k, Math.sin(a) * ry * k * (Math.sin(a) > 0 ? 0.9 : 1)];
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = rot + (i / n) * Math.PI * 2, am = rot + ((i + 0.5) / n) * Math.PI * 2, a1 = rot + ((i + 1) / n) * Math.PI * 2;
    const p0 = P(a0, 1), c = P(am, push + (rnd(seed + i) - 0.5) * 0.06), p1 = P(a1, 1);
    d += i === 0 ? `M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} ` : '';
    d += `Q ${c[0].toFixed(1)} ${c[1].toFixed(1)} ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} `;
  }
  return d + 'Z';
};

/* sarung tangan kartun putih 4 jari (ujung lengan di 0,0; arah = sudut deg, 0 = ke bawah) */
export const Glove: React.FC<{x: number; y: number; ang: number; s?: number; open?: boolean; fist?: boolean; point?: boolean}> = ({x, y, ang, s = 1, open, fist, point}) => (
  <g transform={`translate(${x},${y}) rotate(${-ang}) scale(${s})`}>
    <rect x={-11} y={-6} width={22} height={12} rx={5} fill={BR.glove} stroke={BR.line} strokeWidth={3} />
    {fist ? (
      <g>
        <rect x={-17} y={4} width={34} height={28} rx={12} fill={BR.glove} stroke={BR.line} strokeWidth={3} />
        <path d="M -10 14 L 10 14 M -10 22 L 10 22" stroke={BR.gloveS} strokeWidth={3} strokeLinecap="round" />
      </g>
    ) : point ? (
      <g>
        <rect x={-15} y={4} width={30} height={24} rx={11} fill={BR.glove} stroke={BR.line} strokeWidth={3} />
        <rect x={-4} y={22} width={9} height={24} rx={4.5} fill={BR.glove} stroke={BR.line} strokeWidth={3} />
      </g>
    ) : (
      <g>
        {[-12, -4, 4, 12].map((fx, i) => (
          <rect key={i} x={fx - 4.5} y={open ? 16 : 14} width={9} height={open ? 26 - Math.abs(i - 1.5) * 3 : 18} rx={4.5} fill={BR.glove} stroke={BR.line} strokeWidth={2.6}
            transform={open ? `rotate(${(i - 1.5) * 12},${fx},18)` : undefined} />
        ))}
        <ellipse cx={0} cy={14} rx={17} ry={15} fill={BR.glove} stroke={BR.line} strokeWidth={3} />
        <ellipse cx={-15} cy={8} rx={6} ry={9} fill={BR.glove} stroke={BR.line} strokeWidth={2.6} transform="rotate(30,-15,8)" />
        <path d="M -8 10 Q 0 6 8 10" stroke={BR.gloveS} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    )}
  </g>
);

/* sepatu kartun kecil (bulat, ujung membulat ke depan) */
export const Shoe: React.FC<{x: number; y: number; dir?: number; s?: number; color?: string}> = ({x, y, dir = 1, s = 1, color = BR.shoe}) => (
  <g transform={`translate(${x},${y}) scale(${dir * s},${s})`}>
    <path d="M -14 -16 Q -16 -2 -12 2 L 28 2 Q 34 0 32 -8 Q 28 -20 8 -20 Q -6 -22 -14 -16 Z" fill={color} stroke={BR.line} strokeWidth={3} />
    <rect x={-14} y={-2} width={48} height={8} rx={4} fill={BR.sole} stroke={BR.line} strokeWidth={2.4} />
    <ellipse cx={14} cy={-13} rx={8} ry={3.5} fill="#FFFFFF" opacity={0.35} />
  </g>
);

/* lengan rubber hose (bahu -> tangan, tikungan siku lembut) */
export const Hose: React.FC<{a: {x: number; y: number}; b: {x: number; y: number}; bend?: number; w?: number; color?: string}> = ({a, b, bend = 0.25, w = 15, color = BR.shade}) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / L) * L * bend, cy = my + (dx / L) * L * bend;
  const d = `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
  return (
    <g>
      <path d={d} stroke={BR.line} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
    </g>
  );
};
const angOf = (a: {x: number; y: number}, b: {x: number; y: number}) => (Math.atan2(b.x - a.x, b.y - a.y) * 180) / Math.PI;

/* ---------------- WAJAH (dipakai otak utama, amigdala, otak tengah) ---------------- */
type Eye = 'open' | 'half' | 'closed' | 'heart' | 'spiral' | 'wide' | 'squint' | 'happy';
type FaceDef = {eye: Eye; pupil: number; pdx: number; pdy: number; brow: number; browRot: number; mouth: string; tongue: number; drool: number;
  sweat: number; tears: number; shake: number; blush: number; vein: number; steam: number; teeth: number; talk: number};
const FD = (o: Partial<FaceDef> & {mouth: string}): FaceDef => ({eye: 'open', pupil: 1, pdx: 0, pdy: 0, brow: 0, browRot: 0, tongue: 0, drool: 0, sweat: 0,
  tears: 0, shake: 0, blush: 0, vein: 0, steam: 0, teeth: 0, talk: 0, ...o});
const MO = {
  smile: 'M -30 -6 Q 0 30 30 -6 Q 0 8 -30 -6 Z',
  drool: 'M -34 -10 Q 0 40 34 -10 Q 0 2 -34 -10 Z',
  panic: 'M -30 0 Q -15 -14 0 -2 Q 15 -14 30 0 Q 22 40 0 40 Q -22 40 -30 0 Z',
  rage: 'M -38 -10 Q 0 -18 38 -10 L 32 24 Q 0 30 -32 24 Z',
  dazed: 'M -18 6 Q -8 -4 2 6 Q 10 14 20 4 Q 12 18 2 14 Q -8 6 -18 12 Z',
  satisfied: 'M -26 -2 Q 0 18 26 -2 Q 0 10 -26 -2 Z',
  cry: 'M -30 20 Q 0 -16 30 20 Q 0 8 -30 20 Z',
  sakau: 'M -30 4 L -20 -4 L -10 6 L 0 -4 L 10 6 L 20 -4 L 30 4 L 26 16 L -26 16 Z',
  bored: 'M -22 6 Q 0 0 22 8 Q 0 8 -22 10 Z',
  focus: 'M -16 4 L 16 4 L 16 9 L -16 9 Z',
  denial: 'M -12 0 C -12 -14 12 -14 12 0 C 12 16 -12 16 -12 0 Z',
  shout: 'M -26 -6 C -26 -34 26 -34 26 -6 C 26 40 -26 40 -26 -6 Z',
  sweat: 'M -26 4 Q -13 -6 0 4 Q 13 14 26 2 Q 14 18 0 12 Q -14 6 -26 12 Z',
};
export const BRAIN_FACE: Record<BrainExpr, FaceDef> = {
  smile: FD({mouth: MO.smile, eye: 'open', blush: 0.6, tongue: 0.5}),
  drool: FD({mouth: MO.drool, eye: 'half', pdy: -0.3, brow: -6, browRot: -8, tongue: 1, drool: 1, blush: 0.8}),
  panic: FD({mouth: MO.panic, eye: 'wide', pupil: 0.5, brow: -14, browRot: -14, sweat: 1, shake: 0.5}),
  sweat: FD({mouth: MO.sweat, eye: 'open', pupil: 0.75, brow: -8, browRot: -18, sweat: 1.4, pdx: -0.4}),
  rage: FD({mouth: MO.rage, eye: 'squint', pupil: 0.7, brow: 10, browRot: 24, vein: 1, steam: 1, teeth: 1, shake: 0.4}),
  dazed: FD({mouth: MO.dazed, eye: 'spiral', brow: -8, browRot: -4}),
  satisfied: FD({mouth: MO.satisfied, eye: 'happy', blush: 0.9, brow: -6, browRot: -6}),
  hooked: FD({mouth: MO.drool, eye: 'heart', tongue: 0.8, drool: 0.6, blush: 1, brow: -10, browRot: -6}),
  cry: FD({mouth: MO.cry, eye: 'closed', tears: 1, brow: -6, browRot: -20, shake: 0.2}),
  sakau: FD({mouth: MO.sakau, eye: 'wide', pupil: 0.45, brow: -10, browRot: -20, sweat: 1.2, shake: 1, teeth: 1}),
  bored: FD({mouth: MO.bored, eye: 'half', pdx: 0.6, pdy: 0.3, brow: 4, browRot: 2, tongue: 0}),
  focus: FD({mouth: MO.focus, eye: 'wide', pupil: 0.55, pdy: 0.5, brow: 6, browRot: 16, sweat: 0.5}),
  denial: FD({mouth: MO.denial, eye: 'closed', brow: -10, browRot: -4, talk: 1}),
  shout: FD({mouth: MO.shout, eye: 'squint', brow: 10, browRot: 26, vein: 1, teeth: 0.6, shake: 0.6, talk: 0.6}),
};

export const Face: React.FC<{t: number; expr: BrainExpr; s?: number; eyeR?: number; gap?: number; mouthY?: number; seed?: number; look?: number; browColor?: string; unibrow?: boolean; fangs?: boolean}> = ({
  t, expr, s = 1, eyeR = 30, gap = 50, mouthY = 64, seed = 1, look = 0, browColor = BR.line, unibrow, fangs,
}) => {
  const X = BRAIN_FACE[expr];
  const id = useSid('bf');
  const tt = t / 30;
  // kedip (kecuali mata tertutup/hati/spiral)
  let blink = 0;
  { const per = 2.4 + rnd(seed) * 1.6, k = Math.floor(tt / per), tb = tt - k * per - rnd(seed + k) * 0.5; if (tb >= 0 && tb < 0.16) blink = Math.sin((tb / 0.16) * Math.PI); }
  const glance = Math.sin(tt * 0.9 + seed) > 0.75 ? 0.35 : Math.sin(tt * 0.9 + seed) < -0.85 ? -0.35 : 0;
  const shx = X.shake * Math.sin(t * 2.7) * 2.2;
  const eye = (side: -1 | 1) => {
    const cx = side * gap, ry = eyeR * 1.18, rx = eyeR;
    const px = (X.pdx + look + glance) * rx * 0.4, py = X.pdy * ry * 0.4;
    const pr = rx * 0.42 * X.pupil;
    const lid = X.eye === 'half' ? 0.45 : X.eye === 'squint' ? 0.38 : 0;
    const L = Math.max(lid, blink);
    if (X.eye === 'closed') {
      return <path d={`M ${cx - rx} 4 Q ${cx} ${X.tears > 0 ? 18 : -14} ${cx + rx} 4`} stroke={BR.line} strokeWidth={6} fill="none" strokeLinecap="round" />;
    }
    if (X.eye === 'happy') {
      return <path d={`M ${cx - rx} 8 Q ${cx} -22 ${cx + rx} 8`} stroke={BR.line} strokeWidth={7} fill="none" strokeLinecap="round" />;
    }
    return (
      <g>
        <clipPath id={`${id}${side}`}><ellipse cx={cx} cy={0} rx={rx} ry={ry * (X.eye === 'wide' ? 1.12 : 1)} /></clipPath>
        <ellipse cx={cx} cy={0} rx={rx} ry={ry * (X.eye === 'wide' ? 1.12 : 1)} fill="#FFFFFF" stroke={BR.line} strokeWidth={4} />
        <g clipPath={`url(#${id}${side})`}>
          {X.eye === 'heart' ? (
            <g transform={`translate(${cx + px * 0.5},${py + 2}) scale(${1 + 0.12 * Math.sin(t * 0.5)})`}>
              <path d="M 0 16 C -30 -4 -22 -26 -10 -24 C -4 -24 0 -18 0 -14 C 0 -18 4 -24 10 -24 C 22 -26 30 -4 0 16 Z" fill="#FF3D7F" transform={`scale(${rx / 26})`} />
              <ellipse cx={-6} cy={-10} rx={4} ry={3} fill="#FFFFFF" opacity={0.8} />
            </g>
          ) : X.eye === 'spiral' ? (
            <g transform={`translate(${cx},0) rotate(${t * 9 * side})`}>
              <path d="M 0 0 m -3 0 a 3 3 0 1 1 6 0 a 7 7 0 1 1 -14 0 a 11 11 0 1 1 22 0 a 15 15 0 1 1 -30 0" stroke={BR.line} strokeWidth={4} fill="none" transform={`scale(${rx / 26})`} />
            </g>
          ) : (
            <g>
              <circle cx={cx + px} cy={py + 2} r={pr} fill="#1A0E14" />
              <circle cx={cx + px + pr * 0.35} cy={py - pr * 0.3} r={pr * 0.32} fill="#FFFFFF" />
            </g>
          )}
          <rect x={cx - rx - 2} y={-ry - 4} width={rx * 2 + 4} height={ry * 2 * L + 4} fill={BR.base} />
          {L > 0.05 && <path d={`M ${cx - rx} ${-ry + ry * 2 * L} L ${cx + rx} ${-ry + ry * 2 * L}`} stroke={BR.line} strokeWidth={4} />}
        </g>
      </g>
    );
  };
  const brow = (side: -1 | 1) => (
    <rect x={-eyeR * 0.75} y={-6} width={eyeR * 1.5} height={unibrow ? 16 : 11} rx={6} fill={browColor}
      transform={`translate(${side * gap},${-eyeR * 1.5 + X.brow}) rotate(${side * X.browRot})`} />
  );
  // mulut: ngomong (talk) = buka-tutup
  const talkK = X.talk > 0 ? 0.65 + 0.35 * Math.abs(Math.sin(t * 0.55)) : 1;
  const chatter = expr === 'sakau' ? Math.sin(t * 2.4) * 2 : 0;
  return (
    <g transform={`translate(${shx},0) scale(${s})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * (gap + eyeR * 0.3)} cy={eyeR * 1.35} rx={eyeR * 0.6} ry={eyeR * 0.3} fill="#FF5C7A" opacity={X.blush * 0.45} />)}
      {eye(-1)}{eye(1)}
      {unibrow ? (
        <path d={`M ${-gap - eyeR} ${-eyeR * 1.45 + X.brow} Q 0 ${-eyeR * 1.45 + X.brow + 14} ${gap + eyeR} ${-eyeR * 1.45 + X.brow}`} stroke={browColor} strokeWidth={18} strokeLinecap="round" fill="none" />
      ) : (<>{brow(-1)}{brow(1)}</>)}
      <g transform={`translate(0,${mouthY + chatter}) scale(1,${talkK})`}>
        <clipPath id={`${id}m`}><path d={X.mouth} /></clipPath>
        <path d={X.mouth} fill={BR.mouth} stroke={BR.line} strokeWidth={4} strokeLinejoin="round" />
        <g clipPath={`url(#${id}m)`}>
          {X.tongue > 0 && <ellipse cx={0} cy={22} rx={18} ry={14} fill={BR.tongue} opacity={X.tongue} />}
          {X.teeth > 0 && <rect x={-40} y={-20} width={80} height={10} fill="#FFFFFF" opacity={X.teeth} />}
          {expr === 'sakau' && <rect x={-40} y={4} width={80} height={8} fill="#FFFFFF" />}
        </g>
        {fangs && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 14 - 5} -8 L ${sd * 14 + 5} -8 L ${sd * 14} 6 Z`} fill="#FFFFFF" stroke={BR.line} strokeWidth={2} />)}
      </g>
      {X.drool > 0 && (() => {
        const ph = (t / 40) % 1;
        return (
          <g opacity={X.drool}>
            <path d={`M 18 ${mouthY + 18} Q 22 ${mouthY + 30 + ph * 30} 18 ${mouthY + 40 + ph * 36}`} stroke="#BFEAFF" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} />
            <circle cx={18} cy={mouthY + 44 + ph * 38} r={6 + ph * 2} fill="#BFEAFF" />
          </g>
        );
      })()}
      {X.sweat > 0 && [0, 1, 2].map((i) => {
        const ph = ((t / 34) + i / 3) % 1;
        return i < Math.ceil(X.sweat * 2) ? (
          <path key={i} d="M 0 -12 Q 9 2 0 10 Q -9 2 0 -12 Z" fill="#9FE3FF" stroke={BR.line} strokeWidth={2}
            transform={`translate(${(i % 2 ? -1 : 1) * (gap + eyeR + 18 + i * 6)},${-eyeR * 1.2 + ph * 60})`} opacity={1 - ph} />
        ) : null;
      })}
      {X.tears > 0 && [-1, 1].map((sd) => {
        const ph = ((t / 22) + (sd > 0 ? 0.5 : 0)) % 1;
        return (
          <g key={sd}>
            <path d={`M ${sd * gap} 10 Q ${sd * (gap + 8)} 40 ${sd * (gap + 4)} 80`} stroke="#9FE3FF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
            <circle cx={sd * (gap + 4)} cy={20 + ph * 80} r={7} fill="#9FE3FF" opacity={1 - ph} />
          </g>
        );
      })}
      {X.vein > 0 && (
        <g transform={`translate(${gap + eyeR + 10},${-eyeR * 2.1}) scale(${1 + 0.15 * Math.sin(t * 0.8)})`} opacity={X.vein}>
          <path d="M -12 -3 L -4 -3 L -4 -12 M 4 -12 L 4 -3 L 12 -3 M 12 4 L 4 4 L 4 13 M -4 13 L -4 4 L -12 4" stroke="#E8202E" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ---------------- OTAK UTAMA ---------------- */
export const BODY_Y = 196;          // tinggi pusat badan otak dari tanah
const RX = 150, RY = 118;
// target tangan per pose (relatif pusat otak), sudut tekuk
const POSE_HANDS: Record<BrainPose, {R: [number, number]; L: [number, number]; bend: number; open?: boolean; fist?: boolean}> = {
  idle: {R: [-190, 70], L: [190, 70], bend: 0.18},
  hug: {R: [-46, 104], L: [46, 104], bend: -0.32},                 // memeluk benda di depan perut
  offer: {R: [110, 10], L: [196, -30], bend: -0.2},              // nadah benda di samping kanan-atas (layar menghadap mulut)
  coverEars: {R: [-150, -10], L: [150, -10], bend: 0.5, open: true},
  reach: {R: [-170, 60], L: [210, -30], bend: 0.12, open: true},
  type: {R: [-40, 96], L: [40, 96], bend: -0.2},
  flex: {R: [-200, -70], L: [200, -70], bend: 0.55, fist: true},
  unwrap: {R: [-90, -120], L: [100, -140], bend: 0.3},
  overwhelm: {R: [-120, -150], L: [120, -150], bend: 0.3, open: true},
  beg: {R: [-30, 40], L: [30, 40], bend: -0.4, open: true},
  cheer: {R: [-190, -170], L: [190, -170], bend: 0.2, open: true},
  shrug: {R: [-200, -30], L: [200, -30], bend: 0.4, open: true},
};

export type BrainProps = {
  t: number; expr?: BrainExpr; pose?: BrainPose; s?: number; walk?: number; run?: number; sit?: number; pfc?: PfcState; pfcK?: number; crack?: number;
  chamber?: boolean; squash?: number; held?: React.ReactNode; heldY?: number; tint?: number; look?: number; seed?: number; glow?: number;
  handsOverride?: {R?: [number, number]; L?: [number, number]};
  puff?: number; // pipi menggembung (mulut penuh), 0..1
  inner?: React.ReactNode; // isi rongga amigdala (chamber) — mis. <AmygdalaCharacter s={0.4}/>
};

export const BrainCharacter: React.FC<BrainProps> = ({
  t, expr = 'smile', pose = 'idle', s = 1, walk = 0, run = 0, sit = 0, pfc = 'none', pfcK = 1, crack = 0, chamber = false, squash = 0,
  held, heldY = 0, tint = 0, look = 0, seed = 1, glow = 0, handsOverride, inner, puff = 0,
}) => {
  const id = useSid('br');
  const tt = t / 30;
  const X = BRAIN_FACE[expr];
  const breathe = Math.sin(tt * 2 * Math.PI * 0.45 + seed) * 0.018;
  const cyc = tt * 2 * Math.PI * (1.8 + run * 1.8);
  const mv = walk + run;
  const hop = -Math.abs(Math.sin(cyc)) * (walk * 10 + run * 22);
  const shk = X.shake * (Math.sin(t * 2.1) * 2 + Math.sin(t * 3.7) * 1.4);
  const sq = squash + (expr === 'sakau' ? Math.sin(t * 1.9) * 0.02 : 0);
  const sx = 1 + sq + breathe, sy = 1 - sq + breathe;
  const by = -BODY_Y + hop + sit * 40;
  const tilt = Math.sin(tt * 1.1 + seed) * 2.5 + run * 8 + walk * 3 + shk * 0.6;
  // tangan (relatif pusat otak), lengan dari sisi badan
  const H = POSE_HANDS[pose];
  const wig = (k: number) => Math.sin(tt * (1.3 + k * 0.4) + k * 2 + seed) * 5;
  const typing = pose === 'type' ? Math.sin(t * 1.6) * 10 : 0;
  const swing = Math.sin(cyc) * (walk * 30 + run * 60);
  const pR = handsOverride?.R ?? H.R, pL = handsOverride?.L ?? H.L;
  const hR = {x: pR[0] + wig(1) + (pose === 'idle' ? swing : 0), y: pR[1] + wig(2) + typing};
  const hL = {x: pL[0] + wig(3) - (pose === 'idle' ? swing : 0), y: pL[1] + wig(4) - typing};
  const shR = {x: -RX * 0.86, y: 30}, shL = {x: RX * 0.86, y: 30};
  // kaki
  const leg = (side: -1 | 1) => {
    const hip = {x: side * 42, y: by + RY * 0.82};
    const k = Math.sin(cyc + (side > 0 ? Math.PI : 0));
    if (sit > 0.5) {
      const knee = {x: side * 70 + 40, y: hip.y + 30};
      const foot = {x: side * 60 + 60, y: 0};
      return (
        <g key={side}>
          <Hose a={hip} b={knee} bend={0.1} w={13} />
          <Hose a={knee} b={{x: foot.x, y: foot.y - 14}} bend={0} w={13} />
          <Shoe x={foot.x} y={foot.y} dir={1} />
        </g>
      );
    }
    const fx = side * 46 + k * (walk * 34 + run * 60);
    const lift = Math.max(0, -k) * (walk * 26 + run * 46) + (expr === 'sakau' ? Math.max(0, Math.sin(t * 1.3 + side)) * 8 : 0);
    const foot = {x: fx, y: -lift};
    return (
      <g key={side}>
        <Hose a={hip} b={{x: foot.x, y: foot.y - 14}} bend={side * 0.12 * (1 - mv)} w={13} />
        <Shoe x={foot.x} y={foot.y} dir={mv > 0.1 ? 1 : side} />
      </g>
    );
  };
  // retakan (garis zigzag gelap) di badan
  const cracks = crack > 0 && (
    <g opacity={cl(crack * 1.4)} stroke="#5A1A2A" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M -120 -40 L -92 -30 L -98 -8 L -70 4" strokeDasharray={200} strokeDashoffset={200 * (1 - cl(crack))} />
      <path d="M 104 -70 L 84 -52 L 96 -34 L 74 -20" strokeDasharray={200} strokeDashoffset={200 * (1 - cl(crack * 1.2))} />
      <path d="M -30 -110 L -18 -88 L -34 -76 L -22 -58" strokeDasharray={200} strokeDashoffset={200 * (1 - cl(crack * 0.9))} />
      <path d="M 40 74 L 58 88 L 50 104" strokeDasharray={120} strokeDashoffset={120 * (1 - cl(crack * 1.1))} />
    </g>
  );
  // PFC (bagian DEPAN/atas-depan = pita dahi di atas mata)
  const pfcEl = (() => {
    if (pfc === 'none') return null;
    const k = cl(pfcK);
    const region = 'M -118 -44 Q -110 -104 0 -112 Q 110 -104 118 -44 Q 60 -66 0 -64 Q -60 -66 -118 -44 Z';
    if (pfc === 'glow') {
      return (
        <g>
          <path d={region} fill="#FFD84A" opacity={0.75 * k} />
          <path d={region} fill="none" stroke="#FFF3A0" strokeWidth={5} opacity={k} />
          <ellipse cx={0} cy={-84} rx={150} ry={70} fill="#FFD84A" opacity={0.2 * k * (0.8 + 0.2 * Math.sin(t * 0.3))} />
        </g>
      );
    }
    // cracked / bandaged / healing: abu + retak; perban kasa melilit; healing = perban terbuka (k = progres buka) + retakan menutup
    const heal = pfc === 'healing' ? k : 0;
    const gray = pfc === 'healing' ? 1 - heal : 1;
    return (
      <g>
        <path d={region} fill="#8E8A94" opacity={0.85 * gray} />
        <path d={region} fill="#FFD84A" opacity={0.65 * heal} />
        <g stroke="#3A3440" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={gray}>
          <path d="M -70 -98 L -58 -80 L -72 -68 L -60 -56" /><path d="M 10 -110 L 0 -92 L 16 -80 L 4 -64" /><path d="M 74 -96 L 62 -82 L 78 -70" />
        </g>
        {(pfc === 'bandaged' || pfc === 'healing') && (() => {
          const open = heal; // 0 = terlilit, 1 = terlepas (melambai jatuh)
          return (
            <g opacity={1 - cl((open - 0.75) * 4)}>
              <path d={`M -150 -62 Q 0 ${-96 - open * 10} 150 -62 L 150 -36 Q 0 ${-70 - open * 10} -150 -36 Z`} fill="#F4F1EA" stroke="#B9B2A4" strokeWidth={3}
                transform={`translate(0,${open * 40}) rotate(${open * 18},150,-50)`} />
              {[-100, -40, 20, 80].map((x) => <path key={x} d={`M ${x} -78 L ${x + 14} -46`} stroke="#D8D1C2" strokeWidth={2.5} transform={`translate(0,${open * 40}) rotate(${open * 18},150,-50)`} />)}
              <path d={`M 140 -48 q ${30 + open * 60} ${10 + Math.sin(t * 0.3) * 8} ${44 + open * 90} ${40 + open * 50}`} stroke="#F4F1EA" strokeWidth={14} fill="none" strokeLinecap="round" />
              <rect x={-26} y={-82} width={52} height={30} rx={4} fill="#F2E3C2" stroke="#C9B48A" strokeWidth={2.5} transform={`translate(0,${open * 40}) rotate(${open * 18},150,-50)`} />
            </g>
          );
        })()}
        <g transform="translate(0,-142)">
          <rect x={-34} y={-18} width={68} height={32} rx={9} fill="#14161C" opacity={0.85} />
          <text y={7} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={20} letterSpacing={2} fill={heal > 0.5 ? '#FFE45A' : '#FFFFFF'}>PFC</text>
        </g>
      </g>
    );
  })();
  const body = lobePath(RX, RY, 13, 1.13, seed);
  const tintCol = tint > 0 ? '#FF2A3A' : '#5A6070';
  return (
    <g transform={`scale(${s})`}>
      <defs>
        <radialGradient id={`${id}g`} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor={BR.hi} /><stop offset="0.5" stopColor={BR.base} /><stop offset="1" stopColor={BR.shade} />
        </radialGradient>
      </defs>
      {glow > 0 && <ellipse cx={0} cy={by} rx={RX * 1.6} ry={RY * 1.7} fill="#FFD84A" opacity={0.22 * glow} />}
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.28} />
      {leg(-1)}{leg(1)}
      <g transform={`translate(${shk},${by}) rotate(${tilt}) scale(${sx},${sy})`}>
        {/* lengan di belakang badan bila tangan di samping */}
        <Hose a={shR} b={hR} bend={H.bend} />
        <Hose a={shL} b={hL} bend={-H.bend} />
        {/* batang otak kecil */}
        <path d="M -22 100 Q -24 128 -14 138 L 14 138 Q 24 128 22 100 Z" fill={BR.shade} stroke={BR.line} strokeWidth={4} />
        <path d={body} fill={`url(#${id}g)`} stroke={BR.line} strokeWidth={6} strokeLinejoin="round" />
        {tint > 0 && <path d={body} fill={tintCol} opacity={0.3 * tint} />}
        {/* fisura tengah + lipatan (gyri) */}
        <path d="M 0 -128 Q -12 -106 4 -90 Q 16 -74 0 -58" stroke={BR.fold} strokeWidth={5.5} fill="none" strokeLinecap="round" />
        <g stroke={BR.fold} strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.95}>
          <path d="M -40 -110 Q -60 -92 -44 -78 Q -26 -64 -48 -50" /><path d="M -96 -90 Q -76 -84 -84 -66 Q -92 -50 -70 -46" />
          <path d="M -134 -34 Q -112 -40 -114 -18" /><path d="M -128 20 Q -110 10 -104 30 Q -98 50 -118 58" /><path d="M -84 74 Q -66 64 -56 84" />
          <path d="M 40 -110 Q 60 -92 44 -78 Q 26 -64 48 -50" /><path d="M 96 -90 Q 76 -84 84 -66 Q 92 -50 70 -46" />
          <path d="M 134 -34 Q 112 -40 114 -18" /><path d="M 128 20 Q 110 10 104 30 Q 98 50 118 58" /><path d="M 84 74 Q 66 64 56 84" />
        </g>
        <path d="M -70 -96 Q -40 -118 -10 -112" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.45} />
        {pfcEl}
        {cracks}
        {chamber && (
          <g>
            <ellipse cx={96} cy={56} rx={42} ry={34} fill="#7A2238" stroke={BR.line} strokeWidth={4} />
            <ellipse cx={96} cy={62} rx={34} ry={24} fill="#5A1428" />
            {inner && <g transform="translate(96,84)">{inner}</g>}
          </g>
        )}
        <g transform="translate(0,6)"><Face t={t} expr={expr} seed={seed} look={look} /></g>
        {puff > 0.02 && [-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 50} cy={70} rx={30 * puff} ry={26 * puff} fill={BR.hi} stroke={BR.line} strokeWidth={4} />
            <ellipse cx={sd * 54} cy={64} rx={12 * puff} ry={7 * puff} fill="#FF8C9A" opacity={0.7} />
          </g>
        ))}
        {held && <g transform={`translate(${(hR.x + hL.x) / 2},${(hR.y + hL.y) / 2 + heldY})`}>{held}</g>}
        <Glove x={hR.x} y={hR.y} ang={angOf(shR, hR)} open={H.open} fist={H.fist} s={1.35} />
        <Glove x={hL.x} y={hL.y} ang={angOf(shL, hL)} open={H.open} fist={H.fist} s={1.35} />
      </g>
    </g>
  );
};

/* ---------------- AMIGDALA (almond pink tua, mungil, tinggal DI DALAM otak utama) ---------------- */
export type AmygPose = 'idle' | 'stuck' | 'stomp' | 'peek';
export const AmygdalaCharacter: React.FC<{t: number; expr?: BrainExpr; pose?: AmygPose; s?: number; seed?: number; pullTo?: {x: number; y: number}; label?: boolean}> = ({
  t, expr = 'smile', pose = 'idle', s = 1, seed = 3, pullTo, label = true,
}) => {
  const id = useSid('am');
  const tt = t / 30;
  const st = pose === 'stomp' ? Math.sin(t * 0.9) : 0;
  const tug = pose === 'stuck' ? Math.sin(tt * 2 * Math.PI * 1.3) : 0;
  const lean = pose === 'stuck' ? -16 + tug * 6 : pose === 'stomp' ? st * 4 : Math.sin(tt * 1.6 + seed) * 3;
  const hop = pose === 'stomp' ? -Math.abs(st) * 10 : 0;
  const almond = 'M 0 -62 C 40 -60 52 -10 44 22 C 36 52 16 64 0 64 C -16 64 -36 52 -44 22 C -52 -10 -40 -60 0 -62 Z';
  // tangan
  const shR = {x: -38, y: 6}, shL = {x: 38, y: 6};
  const handTarget = (side: -1 | 1) => {
    if (pose === 'stuck' && pullTo) return {x: pullTo.x + side * 10, y: pullTo.y};
    if (pose === 'stomp') return {x: side * 52, y: -78 + Math.sin(t * 0.9 + side) * 8};
    if (pose === 'peek') return {x: side * 40, y: -40};
    return {x: side * 62, y: 36 + Math.sin(tt * 2 + side) * 4};
  };
  const hR = handTarget(-1), hL = handTarget(1);
  const legs = [-1, 1].map((sd) => {
    const lift = pose === 'stomp' ? Math.max(0, Math.sin(t * 0.9 + (sd > 0 ? Math.PI : 0))) * 22 : 0;
    return (
      <g key={sd}>
        <Hose a={{x: sd * 16, y: 56}} b={{x: sd * 22 + (pose === 'stuck' ? -14 : 0), y: 104 - lift}} bend={0} w={8} />
        <Shoe x={sd * 22 + (pose === 'stuck' ? -14 : 0)} y={118 - lift} dir={pose === 'stuck' ? -1 : sd} s={0.6} />
      </g>
    );
  });
  return (
    <g transform={`scale(${s}) translate(0,${-118 + hop})`}>
      <defs>
        <radialGradient id={`${id}g`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#E66A8E" /><stop offset="0.6" stopColor="#C2456B" /><stop offset="1" stopColor="#9A2E52" /></radialGradient>
      </defs>
      {legs}
      <g transform={`rotate(${lean},0,60)`}>
        <Hose a={shR} b={hR} bend={0.2} w={8} color="#B23C62" />
        <Hose a={shL} b={hL} bend={-0.2} w={8} color="#B23C62" />
        <path d={almond} fill={`url(#${id}g)`} stroke={BR.line} strokeWidth={5} />
        <path d="M -8 -48 Q 6 -20 -4 10 Q -12 34 2 52" stroke="#9A2E52" strokeWidth={4} fill="none" opacity={0.7} />
        <path d="M -24 -40 Q -32 -20 -28 0" stroke="#FFB3C8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
        <g transform="translate(0,-6) scale(0.42)"><Face t={t} expr={expr} seed={seed} eyeR={30} gap={42} mouthY={70} /></g>
        <Glove x={hR.x} y={hR.y} ang={angOf(shR, hR)} s={0.62} />
        <Glove x={hL.x} y={hL.y} ang={angOf(shL, hL)} s={0.62} />
        {label && <g transform="translate(0,-82)">
          <rect x={-52} y={-15} width={104} height={26} rx={8} fill="#14161C" opacity={0.85} />
          <text y={5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={15} letterSpacing={1.5} fill="#FFFFFF">AMIGDALA</text>
        </g>}
      </g>
    </g>
  );
};

/* ---------------- OTAK TENGAH (merah berotot, primitif: alis tebal menyatu, taring kecil) ---------------- */
export type MidPose = 'idle' | 'lift' | 'flex' | 'roar';
export const MidbrainCharacter: React.FC<{t: number; pose?: MidPose; s?: number; grow?: number; liftK?: number; seed?: number; barbell?: React.ReactNode}> = ({
  t, pose = 'idle', s = 1, grow = 0, liftK, seed = 7, barbell,
}) => {
  const id = useSid('mb');
  const tt = t / 30;
  const g = 1 + grow * 0.9;
  const lk = liftK ?? (pose === 'lift' ? 0.5 - 0.5 * Math.cos(tt * 2 * Math.PI * 0.7) : 0); // 0 = barbel di dada, 1 = di atas kepala
  const pump = pose === 'flex' ? Math.abs(Math.sin(tt * 2 * Math.PI * 0.9)) : 0;
  const body = lobePath(108, 86, 11, 1.15, seed + 2);
  const handY = -40 - lk * 150, handX = 120 - lk * 10;
  // lengan berotot: lengan atas + bisep menggembung + lengan bawah tebal
  const arm = (side: -1 | 1) => {
    const sh = {x: side * 92, y: 10};
    const hand = pose === 'lift' || pose === 'roar' ? {x: side * handX, y: handY} : pose === 'flex' ? {x: side * 130, y: -90 - pump * 10} : {x: side * 140, y: 80};
    const el = pose === 'flex' ? {x: side * 170, y: 10} : {x: (sh.x + hand.x) / 2 + side * 46, y: (sh.y + hand.y) / 2 + 20};
    const bic = 1 + grow * 0.6 + pump * 0.25;
    return (
      <g key={side}>
        <path d={`M ${sh.x} ${sh.y} L ${el.x} ${el.y} L ${hand.x} ${hand.y}`} stroke={BR.line} strokeWidth={42} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${sh.x} ${sh.y} L ${el.x} ${el.y} L ${hand.x} ${hand.y}`} stroke="#C42A36" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={(sh.x + el.x) / 2} cy={(sh.y + el.y) / 2 - 6} rx={34 * bic} ry={24 * bic} fill="#D8343C" stroke={BR.line} strokeWidth={4}
          transform={`rotate(${(Math.atan2(el.y - sh.y, el.x - sh.x) * 180) / Math.PI},${(sh.x + el.x) / 2},${(sh.y + el.y) / 2 - 6})`} />
        <ellipse cx={(sh.x + el.x) / 2 - side * 6} cy={(sh.y + el.y) / 2 - 16} rx={12 * bic} ry={6} fill="#FF7A80" opacity={0.6} />
        <Glove x={hand.x} y={hand.y} ang={angOf(el, hand)} s={1.15} fist />
      </g>
    );
  };
  return (
    <g transform={`scale(${s * g})`}>
      <defs>
        <radialGradient id={`${id}g`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FF6A6A" /><stop offset="0.55" stopColor="#D8343C" /><stop offset="1" stopColor="#9E1C28" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.3} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 34} -70 L ${sd * 54} -36 L ${sd * 50} -14`} stroke={BR.line} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${sd * 34} -70 L ${sd * 54} -36 L ${sd * 50} -14`} stroke="#C42A36" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Shoe x={sd * 50} y={0} dir={sd} s={1.2} color="#3A1A22" />
        </g>
      ))}
      <g transform={`translate(0,-160) rotate(${Math.sin(tt * 1.3) * 2})`}>
        {arm(-1)}{arm(1)}
        <path d={body} fill={`url(#${id}g)`} stroke={BR.line} strokeWidth={6} strokeLinejoin="round" />
        <g stroke="#8E1622" strokeWidth={4.5} fill="none" strokeLinecap="round">
          <path d="M 0 -96 Q -10 -80 2 -66" /><path d="M -60 -70 Q -44 -60 -54 -44" /><path d="M 60 -70 Q 44 -60 54 -44" />
          <path d="M -96 -10 Q -80 -14 -82 6" /><path d="M 96 -10 Q 80 -14 82 6" /><path d="M -50 60 Q -36 52 -28 66" /><path d="M 50 60 Q 36 52 28 66" />
        </g>
        <g transform="translate(0,8) scale(0.82)"><Face t={t} expr={pose === 'roar' ? 'shout' : 'rage'} seed={seed} eyeR={24} gap={44} mouthY={56} unibrow fangs browColor="#2A0A10" /></g>
        {barbell && <g transform={`translate(0,${handY})`}>{barbell}</g>}
        <g transform="translate(0,-122)">
          <rect x={-74} y={-17} width={148} height={30} rx={9} fill="#14161C" opacity={0.88} />
          <text y={6} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={17} letterSpacing={1.5} fill="#FFFFFF">OTAK TENGAH</text>
        </g>
      </g>
    </g>
  );
};
