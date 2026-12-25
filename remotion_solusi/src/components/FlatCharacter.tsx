// SUAMI (pemeran utama): identitas rig repo (rambut hitam belah samping bervolume, alis tebal, mata almond, wajah oval tirus, kepala besar, gelang manik
// kayu tangan kanan) gaya flat referensi. 2 kostum: 'beskap' (pengantin putih-krem, kalimat 1-3) dan 'hoodie' navy #1F2747 (kalimat 4-26).
// Origin = pinggul (0,0); lantai berdiri y=+206; bahu y≈-208; pusat kepala ≈ (0,-402); puncak rambut ≈ -665. Tinggi total ±870 px (skala 1).
import React, {useId} from 'react';
import {C, CLOTH, INK, OUT, clamp, rand} from '../theme';
import {EXPR, Expr, ExprName, Features} from './flatFace';
import {ArmG, ArmSkin, HandBase, Joints, KF, Limb, P2, PoseFn, RigSlots, SNEAKER, Shoe, ShoeSkin, jointsAt, kfAt} from './rigCore';
export {pose, jointsAt} from './rigCore';
export type {Joints, PoseFn, RigSlots, P2} from './rigCore';
export type Costume = 'hoodie' | 'beskap';

const HAIR = 'M-139,18 C-160,-38 -170,-112 -146,-170 C-128,-214 -88,-238 -46,-236 C-38,-246 -30,-252 -18,-255 C50,-278 136,-258 162,-196 C186,-144 172,-66 141,18 L127,10 C129,-18 126,-44 115,-68 C100,-58 84,-44 76,-28 C74,-50 68,-66 56,-78 C38,-62 16,-52 -8,-50 C6,-64 14,-78 15,-92 C-20,-92 -50,-108 -62,-134 C-70,-104 -90,-78 -112,-64 C-122,-44 -126,-18 -127,10Z';
const FACE = 'M-128,-70 C-139,-8 -133,48 -105,97 C-79,141 -38,166 0,166 C38,166 79,141 105,97 C133,48 139,-8 128,-70 C118,-150 -118,-150 -128,-70Z';
const HOOD_OUT = 'M0,-292 C96,-296 176,-236 190,-128 C200,-40 184,66 138,128 C104,172 52,192 0,192 C-52,192 -104,172 -138,128 C-184,66 -200,-40 -190,-128 C-176,-236 -96,-296 0,-292Z';
const HOOD_IN = 'M0,-206 C72,-206 126,-166 138,-88 C148,-20 138,58 104,110 C78,148 38,164 0,164 C-38,164 -78,148 -104,110 C-138,58 -148,-20 -138,-88 C-126,-166 -72,-206 0,-206Z';

const Head: React.FC<{j: Joints; e: Expr; f: number; blink: number; look: P2; lit: number; rim?: string; id: string}> = ({j, e, f, blink, look, lit, rim, id}) => {
  const t = j.turn, h = j.hood, up = h > 0.5;
  const hoodY = up ? (1 - h) * 2 * 60 : 0;
  return (
    <g transform={`translate(${j.head[0]},${j.head[1]}) rotate(${j.ha}) translate(0,-152)`}>
      {[-1, 1].map((s) => up && h > 0.7 ? null : (
        <g key={s} transform={`translate(${s * 135 - t * 15},${15 - j.nod * 8}) scale(${1 - Math.max(0, s * t) * 0.4},1)`}><ellipse rx={23} ry={30} fill={C.skin} stroke={INK} strokeWidth={OUT} /><path d={`M${s * 5},-12 q${s * 9},11 ${-s * 1},22`} fill="none" stroke={C.skinLo} strokeWidth={6} strokeLinecap="round" /></g>
      ))}
      <clipPath id={`${id}fc`}><path d={FACE} /></clipPath>
      <path d={FACE} fill={C.skinLo} stroke={INK} strokeWidth={OUT * 1.05} />
      <g clipPath={`url(#${id}fc)`}>
        <path d={FACE} fill={C.skin} transform={`translate(${lit * 9},-10)`} />
        <path d="M-130,-110 H132 V-30 C112,-58 96,-34 76,-10 C74,-34 66,-50 56,-60 C36,-44 10,-34 -14,-32 C0,-48 10,-62 14,-76 C-20,-76 -50,-92 -62,-116 C-70,-86 -92,-60 -114,-46 L-130,-20Z" fill={C.skinLo} transform={`translate(${t * 12},${j.nod * 12})`} opacity={0.9} />
      </g>
      <Features e={e} id={id} f={f} turn={t} nod={j.nod} blink={blink} look={[look[0] + j.lx, look[1] + j.ly]} />
      <g transform={`translate(${t * 11},${j.nod * 9})`}>
        <path d={HAIR} fill={C.hair} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
        <path d="M-62,-132 C-66,-170 -58,-206 -44,-234" stroke={C.hairHi} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-6,-226 C46,-244 106,-230 134,-180" stroke={C.hairHi} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M22,-190 C62,-198 98,-184 114,-150" stroke={C.hairHi} strokeWidth={6.5} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M-134,-128 C-128,-168 -110,-194 -84,-208" stroke={C.hairHi} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d="M44,-100 C62,-106 82,-98 92,-84" stroke={C.hairMid} strokeWidth={7} fill="none" strokeLinecap="round" />
        {rim ? <path d={lit > 0 ? 'M150,-206 C176,-150 164,-74 140,0' : 'M-134,-182 C-160,-130 -156,-60 -136,0'} stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.95} /> : null}
      </g>
      {up ? (
        <g transform={`translate(${t * 4},${hoodY})`}>
          <path d={HOOD_OUT + HOOD_IN} fillRule="evenodd" fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
          <path d={HOOD_OUT + HOOD_IN} fillRule="evenodd" fill={C.navy} transform={`translate(${lit * 4},-5) scale(.985)`} />
          <path d="M-150,-120 C-140,-196 -84,-244 0,-244 C84,-244 140,-196 150,-120" stroke={C.navyHi} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={HOOD_IN} fill="none" stroke={INK} strokeWidth={OUT} />
          {rim ? <path d={lit > 0 ? 'M96,-268 C156,-234 182,-176 184,-90 C186,0 172,64 142,112' : 'M-96,-268 C-156,-234 -182,-176 -184,-90 C-186,0 -172,64 -142,112'} stroke={rim} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
        </g>
      ) : null}
    </g>
  );
};

const Torso: React.FC<{j: Joints; f: number; lit: number; rim?: string; br: number}> = ({j, f, lit, rim, br}) => {
  const sw = Math.sin(f * 0.11) * 3 - j.lean * 0.4;
  const B = 'M-52,-250 C-84,-246 -104,-228 -108,-196 C-112,-120 -114,-50 -114,2 C-114,14 -106,22 -94,22 H94 C106,22 114,14 114,2 C114,-50 112,-120 108,-196 C104,-228 84,-246 52,-250Z';
  return (
    <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${1 + br * 0.002})`}>
      {j.hood < 0.5 ? <g><path d="M-92,-226 C-104,-262 -72,-292 0,-292 C72,-292 104,-262 92,-226Z" fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /></g> : null}
      <path d="M-34,-290 H34 V-226 H-34Z" fill={C.skinLo} stroke={INK} strokeWidth={OUT} />
      <path d={B} fill={C.navyLo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M-50,-242 C-80,-238 -96,-222 -100,-194 C-103,-120 -104,-50 -104,-6 H104 C104,-50 103,-120 100,-194 C96,-222 80,-238 50,-242Z" fill={C.navy} transform={`translate(${lit * 5},-1) scale(.965,1)`} />
      <path d="M-114,-8 H114" stroke={INK} strokeWidth={6} />
      <path d="M-84,2 v11 M-60,2 v13 M-36,2 v13 M-12,2 v13 M12,2 v13 M36,2 v13 M60,2 v13 M84,2 v11" stroke={C.navyHi} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M-50,-98 H50 L78,-34 V-9 H-78 V-34Z" fill={C.navyHi} opacity={0.55} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-44,-91 L-70,-32 M44,-91 L70,-32" stroke={C.navyLo} strokeWidth={4} strokeLinecap="round" strokeDasharray="8 8" />
      <path d="M-94,-120 q10,8 24,8 M94,-150 q-10,8 -22,8 M-92,-60 q6,6 14,6" stroke={C.navyLo} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* kerah tudung depan */}
      <path d="M-86,-232 C-92,-262 -60,-272 -44,-262 C-30,-236 -14,-220 0,-212 C14,-220 30,-236 44,-262 C60,-272 92,-262 86,-232 C74,-204 34,-186 0,-184 C-34,-186 -74,-204 -86,-232Z" fill={C.navyHi} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
      <path d="M-70,-236 C-54,-214 -26,-200 0,-197 C26,-200 54,-214 70,-236" stroke={C.navyLo} strokeWidth={6} fill="none" strokeLinecap="round" />
      {[-1, 1].map((s) => <g key={s}><path d={`M${s * 26},-196 q${s * 4 + sw},34 ${sw * 1.6},${s < 0 ? 66 : 58}`} stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M${s * 26},-196 q${s * 4 + sw},34 ${sw * 1.6},${s < 0 ? 66 : 58}`} stroke={C.cream} strokeWidth={6.5} fill="none" strokeLinecap="round" /><circle cx={s * 26} cy={-196} r={6} fill={C.cream} stroke={INK} strokeWidth={4} /></g>)}
      {rim ? <path d={lit > 0 ? 'M103,-186 C107,-120 108,-60 108,0' : 'M-103,-186 C-107,-120 -108,-60 -108,0'} stroke={rim} strokeWidth={7} strokeLinecap="round" fill="none" /> : null}
    </g>
  );
};


/* ---------- beskap pengantin: kerah tegak, bukaan miring bertrim emas, kancing, saku pinggul, kain batik ---------- */
const BK = CLOTH.beskap;
const TorsoBeskap: React.FC<{j: Joints; f: number; lit: number; rim?: string; br: number}> = ({j, f, lit, rim, br}) => {
  const B = 'M-50,-250 C-82,-246 -102,-228 -106,-196 C-110,-120 -112,-50 -114,6 C-90,18 -40,30 14,34 C46,30 84,18 114,4 C112,-50 110,-120 106,-196 C102,-228 82,-246 50,-250Z', sw = Math.sin(f * 0.08) * 2;
  return (
    <g>
      {/* kain batik membungkus pinggul */}
      <g><path d={`M-108,-20 H108 C${114 + sw},30 ${112 + sw},66 ${102 + sw},96 C40,110 -50,110 ${-104 + sw},92 C-112,60 -114,24 -108,-20Z`} fill="#7B4A2C" stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
        <g fill="none" stroke="#D9A35A" strokeWidth={5} strokeLinecap="round">{[-78, -38, 6, 50].map((x, i) => <path key={x} d={`M${x + sw},${46 + (i % 2) * 8} q10,-14 20,0 q-10,14 -20,0Z M${x + 22 + sw},${78 - (i % 2) * 6} q8,-10 16,0`} />)}</g>
        <path d={`M34,28 C44,56 42,84 ${30 + sw},104`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M-100,88 C-50,103 40,103 98,90`} stroke="#E8B84B" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      <g transform={`rotate(${j.lean}) translate(0,${-br}) scale(1,${1 + br * 0.002})`}>
        <path d="M-34,-290 H34 V-226 H-34Z" fill={C.skinLo} stroke={INK} strokeWidth={OUT} />
        <path d={B} fill={BK.lo} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" />
        <path d="M-48,-242 C-78,-238 -94,-222 -98,-194 C-102,-120 -104,-50 -105,2 C-80,12 -38,22 14,25 C44,22 78,12 105,1 C104,-50 102,-120 98,-194 C94,-222 78,-238 48,-242Z" fill={BK.base} transform={`translate(${lit * 5},-1) scale(.965,1)`} />
        {/* sulur emas tipis */}
        <g fill="none" stroke={BK.lo} strokeWidth={4.5} strokeLinecap="round"><path d="M-78,-150 q16,-16 28,0 q-4,18 -20,12 M-82,-70 q14,-14 26,0 q-4,16 -18,10 M66,-176 q16,-10 22,8 q-6,14 -18,6" /></g>
        {/* bukaan miring + kancing */}
        <path d="M-20,-246 C12,-196 40,-130 44,-60 C46,-24 34,8 14,32" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /><path d="M-20,-246 C12,-196 40,-130 44,-60 C46,-24 34,8 14,32" fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
        {[[2, -178], [20, -132], [28, -86], [28, -40]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r={9} fill={C.gold} stroke={INK} strokeWidth={4.5} /><circle cx={x - 2} cy={y - 3} r={2.6} fill={C.goldHi} /></g>)}
        {/* kerah tegak emas */}
        <path d="M-50,-262 C-30,-250 30,-250 50,-262 L56,-226 C30,-210 -30,-210 -56,-226Z" fill={BK.hi} stroke={INK} strokeWidth={OUT} strokeLinejoin="round" /><path d="M-50,-234 C-28,-220 28,-220 50,-234" stroke={C.gold} strokeWidth={7} fill="none" strokeLinecap="round" />
        {/* ronce melati di dada kiri */}
        <g transform={`translate(72,-168) rotate(${sw})`}><path d="M0,8 q-4,22 4,40 M8,8 q8,18 2,34" stroke={C.leaf} strokeWidth={5} fill="none" strokeLinecap="round" />{[[-9, 0], [9, -3], [0, -13], [0, 9], [2, 28], [6, 42]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i > 3 ? 6 : 9} fill={C.melati} stroke={INK} strokeWidth={4} />)}<circle r={5} fill={C.gold} /></g>
        {/* saku pinggul (sisi kiri layar) */}
        <path d="M-96,-66 L-34,-54 L-38,-2 L-98,-12Z" fill={BK.hi} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-92,-56 L-40,-46" stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
        {rim ? <path d={lit > 0 ? 'M101,-186 C105,-120 107,-60 108,0' : 'M-101,-186 C-105,-120 -107,-60 -108,0'} stroke={rim} strokeWidth={7} strokeLinecap="round" fill="none" /> : null}
      </g>
    </g>
  );
};
const SELOP: ShoeSkin = {c: '#4A2F22', lo: '#2E1C14', mark: '#C98F4A'};
const LegG: React.FC<{h: P2; k: P2; ft: P2; dir: number; a: number; lit: number; rim?: string; c: string; lo: string; shoe: ShoeSkin}> = ({h, k, ft, dir, a, lit, rim, c, lo, shoe}) => (
  <g><Limb s={h} e={k} h={[ft[0], ft[1] - 4]} w={66} hi={c} base={c} lo={lo} rim={rim} lit={lit} cap="round" /><Shoe p={ft} dir={dir} a={a} lit={lit} rim={rim} k={shoe} /></g>
);

export type CharProps = {
  f: number; x?: number; y?: number; s?: number; flip?: boolean;
  poses: KF<PoseFn>; k?: (f: number, i: number) => number; expr: KF<ExprName>; xf?: number; cos?: Costume; noLegs?: boolean; /** di kasur: 'under' = badan di bawah selimut, 'over' = kepala + tangan di atas selimut */ layer?: 'under' | 'over';
  rim?: string; glow?: string; lit?: 1 | -1; look?: P2 | ((f: number) => P2); slots?: (j: Joints, f: number) => RigSlots; shadow?: number; seed?: number;
};

export const FlatCharacter: React.FC<CharProps> = ({f, x = 540, y = 1080, s = 1, flip = false, poses, k, expr, xf = 10, cos = 'hoodie', noLegs, layer, rim, glow, lit = 1, look, slots, shadow = 0, seed = 1}) => {
  const wed = cos === 'beskap', skin: ArmSkin = {cloth: CLOTH[cos], w: 62, bead: true, lace: false}, lc = wed ? {c: '#EFE3C8', lo: '#CDBB92', shoe: SELOP} : {c: C.pants, lo: C.pantsLo, shoe: SNEAKER};
  const id = 'fc' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const j = jointsAt(poses, f, k, xf);
  const br = 2.6 * Math.sin(f * 0.105);
  // kedip deterministik + kedip penutup saat ganti ekspresi
  const ei = kfAt(expr, f); const per = 78, q = Math.floor((f + seed * 31) / per), at = q * per + 14 + Math.floor(rand(q + seed * 7) * 50) - seed * 31;
  const bl = (a: number) => { const u = f - a; return u < 0 || u > 6 ? 0 : u < 3 ? u / 2.4 : (6 - u) / 3; };
  const swap = ei > 0 ? bl(expr[ei][0] - 2) : ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0;
  const nxt = ei + 1 < expr.length ? bl(expr[ei + 1][0] - 2) : 0;
  const calm = /stunned|mad/.test(expr[ei][1]) || (ei > 0 && f - expr[ei][0] < 22) ? 0 : 1; // tidak berkedip tepat setelah ganti ekspresi / saat kaget
  const blink = clamp(Math.max(calm * bl(at), rand(q * 3 + seed) > 0.72 ? calm * bl(at + 8) : 0, swap, nxt));
  const e = EXPR[expr[ei][1]];
  const sac: P2 = [(rand(Math.floor((f + seed * 9) / 37) + seed) - 0.5) * 0.3, (rand(Math.floor((f + seed * 5) / 53) + seed * 3) - 0.5) * 0.2];
  const lk = typeof look === 'function' ? look(f) : look ?? [0, 0];
  const L = flip ? -lit : lit;
  const sl = slots ? slots(j, f) : {};
  const sway = Math.sin(f * 0.052 + seed) * 0.7;
  const arm = (z: string) => (<>{j.Lz === z ? <ArmG j={j} side="L" lit={L} rim={rim} held={sl.heldL} k={skin} /> : null}{j.Rz === z ? <ArmG j={j} side="R" lit={L} rim={rim} held={sl.heldR} k={skin} /> : null}</>);
  const legs = noLegs ? null : (<><LegG h={j.llh} k={j.llk} ft={j.llf} dir={j.lld} a={j.lla} lit={L} rim={rim} {...lc} /><LegG h={j.rlh} k={j.rlk} ft={j.rlf} dir={j.rld} a={j.rla} lit={L} rim={rim} {...lc} /></>);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {shadow ? <ellipse cx={j.px} cy={206} rx={170 * shadow} ry={22 * shadow} fill="#05060C" opacity={0.5} /> : null}
      <g style={glow ? {filter: `drop-shadow(0 0 1.6px ${glow}) drop-shadow(0 0 18px ${glow}4d)`} : undefined}>
        <g transform={`translate(${j.px},${j.py}) rotate(${j.rot + sway * 0.25}) scale(${2 - j.sq},${j.sq})`}>
          {layer === 'over' ? null : (<>
            {sl.behind?.(j)}{arm('0')}{j.lf < 0.5 ? legs : null}
            {wed ? <TorsoBeskap j={j} f={f} lit={L} rim={rim} br={br} /> : <Torso j={j} f={f} lit={L} rim={rim} br={br} />}
            {j.lf >= 0.5 ? legs : null}{sl.onBody?.(j)}{arm('1')}
          </>)}
          {layer === 'under' ? null : (<>
            <g transform={`rotate(${sway} ${j.head[0]} ${j.head[1]})`}><Head j={j} e={e} f={f} blink={blink} look={[lk[0] + sac[0], lk[1] + sac[1]]} lit={L} rim={rim} id={id} /></g>
            {arm('2')}{sl.front?.(j)}
            {sl.handsTop ? (['L', 'R'] as const).map((q) => <g key={q} transform={`translate(${j[`${q}h`][0]},${j[`${q}h`][1]}) rotate(${j[`${q}a`]})`}><HandBase s={j[`${q}S`]} m={q === 'L' ? 1 : -1} tip={0} /></g>) : null}
          </>)}
        </g>
      </g>
    </g>
  );
};
