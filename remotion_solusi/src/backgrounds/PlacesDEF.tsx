// TEMPAT BARU fase D (kamar tidur), E (teras belakang malam hujan), F (halaman depan menjelang subuh sampai fajar emas).
import React from 'react';
import {INK, clamp, io, lerp, rand} from '../theme';
import {useUid} from '../illustrations/base';
import {Cone, Dust, Halo, Lyr, Pal, PlaceProps, Pool, Stars, layerCam, mixC, range} from './kit';
import {Bloom, NightWindow, Plant, Room, Steam, ln, lnA, visIdx} from './PlacesABC';
import {FOOT} from './tones';

/* ================= D. KAMAR TIDUR ================= */
export const ZD = {bed: 540, gauge: 1900, edge: 3260};
/** kipas langit-langit: bilah berputar dilihat dari bawah-depan (elips) */
export const CeilingFan: React.FC<{x: number; y: number; f: number; p: Pal; s?: number}> = ({x, y, f, p, s = 1}) => {
  const a0 = f * 0.13, wd = mixC(p.nr, '#8A5B3C', 0.35), bl = [0, 1, 2, 3, 4].map((i) => { const a = a0 + (i / 5) * 6.283; return {a, d: Math.sin(a)}; }).sort((q, w) => q.d - w.d);
  const blade = (a: number) => { const c = Math.cos(a), n = Math.sin(a), R = 330, k = 0.2, w = 34, px = -n * w, py = c * w * k + 7; return `M${c * 60 + px * 0.5},${n * 60 * k + py * 0.4} L${c * R + px},${n * R * k + py} L${c * R - px},${n * R * k - py} L${c * 60 - px * 0.5},${n * 60 * k - py * 0.4}Z`; };
  return <g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,-600 V-40" {...lnA(p, 24)} /><path d="M0,-600 V-40" stroke={mixC(p.nr, p.li, 0.2)} strokeWidth={12} />{bl.filter((b) => b.d < 0).map((b) => <path key={b.a} d={blade(b.a)} fill={mixC(wd, p.nd, 0.3)} {...ln(p, 7)} />)}<path d="M-64,-34 H64 L52,30 H-52Z" fill={mixC(p.nr, p.li, 0.24)} {...ln(p, 8)} />{bl.filter((b) => b.d >= 0).map((b) => <path key={b.a} d={blade(b.a)} fill={wd} {...ln(p, 7)} />)}<ellipse cy={40} rx={44} ry={26} fill={mixC(p.wi, '#FFFFFF', 0.3)} {...ln(p, 7)} /><circle cy={44} r={130} fill={p.wi} opacity={0.14} style={{filter: 'blur(24px)'}} /></g>;
};
/** nakas + lampu tidur; permukaan y≈0 */
export const Nightstand: React.FC<{x: number; y: number; s?: number; p: Pal; lamp?: boolean; f: number; children?: React.ReactNode}> = ({x, y, s = 1, p, lamp = true, f, children}) => { const wd = mixC('#8A5B3C', p.nr, 0.42); return (
  <g transform={`translate(${x},${y}) scale(${s})`}><path d="M-110,16 V250 H110 V16Z" fill={wd} {...ln(p, 9)} /><path d="M-92,46 H92 V122 H-92Z M-92,140 H92 V218 H-92Z" fill={mixC(wd, '#000000', 0.16)} {...ln(p, 6)} /><circle cy={84} r={9} fill={p.li} /><circle cy={178} r={9} fill={p.li} /><rect x={-128} y={-8} width={256} height={30} rx={8} fill={mixC(wd, p.li, 0.16)} {...ln(p, 8)} />
    {lamp ? <g transform="translate(56,-8)"><circle cy={-120} r={150} fill={p.li} opacity={0.2 + 0.02 * Math.sin(f * 0.3)} style={{filter: 'blur(22px)'}} /><path d="M-24,0 H24 M0,0 V-70" {...lnA(p, 15)} /><path d="M-38,-154 H38 L60,-66 H-60Z" fill={mixC(p.li, p.gl, 0.14)} {...ln(p, 8)} /></g> : null}{children}</g>); };
export const Bedroom: React.FC<PlaceProps & {hx?: number; dim?: number}> = ({cam, f, p, hx = 540}) => {
  const u = useUid('pd'), zx = (z: number) => z * 0.84 + 540 * 0.16, wd = mixC('#8A5B3C', p.nr, 0.5);
  return (
    <g>
      <Room cam={cam} f={f} p={p} u={u} pat="panel" hx={hx} floor={<><ellipse cx={ZD.gauge} cy={1306} rx={540} ry={84} fill={mixC(p.gl, p.g0, 0.66)} {...ln(p, 6)} /><ellipse cx={ZD.gauge} cy={1306} rx={470} ry={66} fill="none" stroke={mixC(p.li, p.g0, 0.6)} strokeWidth={7} strokeDasharray="4 26" strokeLinecap="round" /><ellipse cx={ZD.edge} cy={1316} rx={580} ry={80} fill={mixC(p.gl, p.g0, 0.7)} {...ln(p, 6)} /></>}>
        <Lyr cam={cam} d={0.84}>
          <g transform={`translate(${zx(ZD.bed)},0)`}><NightWindow x={-376} y={560} w={236} h={350} f={f} p={p} id={`${u}n1`} />{[[330, 470, 130, 160], [446, 540, 84, 110]].map(([x, y, w, h], i) => <g key={i}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={mixC(p.li, p.s2, 0.6)} {...ln(p, 11)} />{i ? <Bloom x={x} y={y} r={26} c={mixC('#FF9DB4', p.s2, 0.3)} d={mixC('#D9607E', p.s2, 0.3)} /> : <path d={`M${x - 46},${y + 56} q20,-90 46,-40 q18,-74 46,40Z`} fill={mixC(p.gl, p.nd, 0.2)} />}</g>)}</g>
          <g transform={`translate(${zx(ZD.gauge)},0)`}><NightWindow x={-330} y={600} w={270} h={420} f={f + 20} p={p} id={`${u}n2`} /></g>
          <g transform={`translate(${zx(ZD.edge)},0)`}><NightWindow x={40} y={580} w={380} h={420} f={f + 44} p={p} id={`${u}n3`} /></g>
        </Lyr>
        <Lyr cam={cam} d={1}>
          {/* lemari baju */}
          <g transform={`translate(${ZD.gauge + 560},0)`}><path d="M-190,1206 V440 H190 V1206Z" fill={wd} {...ln(p, 11)} /><path d="M0,452 V1196 M-160,484 H-26 V1168 H-160Z M26,484 H160 V1168 H26Z" {...lnA(p, 7)} /><path d="M-40,800 v80 M40,800 v80" stroke={p.li} strokeWidth={13} strokeLinecap="round" /></g>
          <Plant x={ZD.gauge - 560} y={1208} s={0.92} f={f} p={p} kind={0} />
          <Plant x={ZD.edge + 520} y={1208} s={0.96} f={f} p={p} kind={2} />
        </Lyr>
      </Room>
      <Lyr cam={cam} d={0.92}>{[ZD.bed, ZD.gauge, ZD.edge].map((z) => <CeilingFan key={z} x={z * 0.92 + 540 * 0.08} y={318} f={f} p={p} s={0.92} />)}</Lyr>
      <Dust f={f} cam={cam} c={p.li} n={18} o={0.36} seed={29} />
    </g>
  );
};

/* ================= E. TERAS BELAKANG MALAM HUJAN ================= */
export const ZE = {door: 540, glass: 1900, garden: 3260};
export const Rain: React.FC<{f: number; cam: {x: number}; n?: number; o?: number; y1?: number; seed?: number; w?: number; sp?: number; c?: string}> = ({f, cam, n = 60, o = 0.5, y1 = 1920, seed = 1, w = 4, sp = 46, c = '#BFDcff'}) => (
  <path d={Array.from({length: n}, (_, i) => { const v = sp * (0.8 + rand(i * 3 + seed) * 0.5), L = 46 + rand(i) * 50, y = ((rand(i * 7 + seed) * 2300 + f * v) % (y1 + 200)) - 120, x = (((rand(i * 11 + seed) * 1300 - (y + 100) * 0.16 - cam.x * 0.3) % 1300) + 1300) % 1300 - 100; return `M${x.toFixed(1)},${y.toFixed(1)} l${(-L * 0.16).toFixed(1)},${L.toFixed(1)}`; }).join('')} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />
);
const Puddle: React.FC<{x: number; y: number; rx: number; f: number; p: Pal; i: number}> = ({x, y, rx, f, p, i}) => <g><ellipse cx={x} cy={y} rx={rx} ry={rx * 0.15} fill={mixC(p.g0, p.li, 0.24)} opacity={0.6} />{[0, 1].map((k) => { const v = ((f + k * 19 + i * 11) % 38) / 38; return <ellipse key={k} cx={x + (rand(Math.floor((f + k * 19 + i * 11) / 38) + i * 3 + k) - 0.5) * rx} cy={y} rx={8 + v * 54} ry={2 + v * 9} fill="none" stroke={mixC(p.li, '#FFFFFF', 0.4)} strokeWidth={4} opacity={0.6 * (1 - v)} />; })}</g>;
/** panel pintu kaca geser menghadap teras; isi = ruangan dalam (dengan karakter samar) */
export const SlidingDoor: React.FC<{x: number; f: number; p: Pal; id: string; w?: number; h?: number; inside?: React.ReactNode; lit?: number; drops?: number; split?: boolean}> = ({x, f, p, id, w = 640, h = 830, inside, lit = 1, drops = 22, split = true}) => {
  const y0 = 1240 - h, warm = mixC('#C98A4C', p.s1, 1 - 0.72 * lit), fr = mixC(p.nr, '#DDE6F6', 0.42);
  return (
    <g transform={`translate(${x},0)`}>
      <clipPath id={id}><rect x={-w / 2} y={y0} width={w} height={h} /></clipPath>
      <rect x={-w / 2} y={y0} width={w} height={h} fill={warm} /><g clipPath={`url(#${id})`}>
        <path d={`M${-w / 2},1140 H${w / 2} V1240 H${-w / 2}Z`} fill={mixC(warm, '#000000', 0.34)} /><path d={`M${w * 0.18},${y0 + 150} h${w * 0.2} v110 h${-w * 0.2}Z`} fill={mixC(warm, '#FFFFFF', 0.16)} stroke={mixC(warm, '#000000', 0.4)} strokeWidth={9} /><circle cx={-w * 0.24} cy={y0 + 90} r={180} fill={p.li} opacity={0.22 * lit} style={{filter: 'blur(30px)'}} />
        {inside}
        <rect x={-w / 2} y={y0} width={w} height={h} fill="#8FC0FF" opacity={0.13} /><path d={`M${-w / 2},${y0 + h * 0.62} L${w * 0.08},${y0} H${w * 0.22} L${-w / 2},${y0 + h * 0.8}Z M${w * 0.1},${y0 + h} L${w / 2},${y0 + h * 0.4} V${y0 + h * 0.52} L${w * 0.2},${y0 + h}Z`} fill="#fff" opacity={0.08} />
        {Array.from({length: drops}, (_, i) => { const v = ((f * (0.5 + rand(i) * 0.9) + i * 61) % 260) / 260, dx = -w / 2 + rand(i * 3.7) * w, dy = y0 + v * h; return <g key={i} opacity={0.8}><path d={`M${dx},${dy - 64} q${Math.sin(i) * 7},30 0,64`} stroke="#CFE6FF" strokeWidth={4} opacity={0.4} fill="none" strokeLinecap="round" /><ellipse cx={dx} cy={dy} rx={5 + rand(i) * 3} ry={8 + rand(i) * 3} fill="#DCEEFF" /></g>; })}
      </g>
      <path d={split ? `M0,${y0} V1240` : ''} {...lnA(p, 36)} /><path d={split ? `M0,${y0} V1240` : ''} stroke={fr} strokeWidth={22} /><rect x={-w / 2} y={y0} width={w} height={h} fill="none" {...ln(p, 40)} /><rect x={-w / 2} y={y0} width={w} height={h} fill="none" stroke={fr} strokeWidth={25} />
      {split ? <path d={`M30,${y0 + h * 0.5} v90`} stroke={INK} strokeWidth={15} strokeLinecap="round" /> : null}
    </g>
  );
};
export const BackPorch: React.FC<PlaceProps & {hx?: number; lamp?: number; storm?: number; flash?: number; inside?: React.ReactNode; glassInside?: React.ReactNode; doorLit?: number}> = ({cam, f, p, hx = 540, lamp = 1, storm = 0.5, flash = 0, inside, glassInside, doorLit = 0.8}) => {
  const u = useUid('pe'), [e, g] = range(cam, 0.8), [c, d] = range(cam, 1), [a, b] = range(cam, 0.3), wall = mixC(p.s1, p.nr, 0.5), wood = mixC(p.nr, '#8A5B3C', 0.32), sway = Math.sin(f * 0.045) * 5;
  const gardenL = ZE.garden - 420;
  return (
    <g>
      <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixC(p.s0, '#DCE8FF', flash * 0.6)} /><stop offset="0.6" stopColor={mixC(p.s1, '#DCE8FF', flash * 0.5)} /><stop offset="1" stopColor={p.s2} /></linearGradient><rect x={-20} y={-20} width={1120} height={1960} fill={`url(#${u}s)`} />
      <Lyr cam={cam} d={0.3}>
        {visIdx(a, b, 520).map((i) => <path key={i} transform={`translate(${i * 520 + ((f * 0.5) % 520)},${190 + rand(i) * 120})`} d="M-190,40 q-50,-70 40,-90 q30,-80 130,-50 q90,-40 130,40 q100,10 60,100Z" fill={mixC(p.s1, p.nd, 0.35)} opacity={0.8} />)}
        <path d={visIdx(a, b, 190).map((i) => { const x = i * 190, h = 240 + rand(i) * 150; return `M${x - 14},1180 V${1180 - h * 0.4} C${x - 130},${1180 - h * 0.5} ${x - 110},${1180 - h} ${x},${1180 - h * 1.05} C${x + 110},${1180 - h} ${x + 130},${1180 - h * 0.5} ${x + 14},${1180 - h * 0.4} V1180Z`; }).join('')} fill={p.fa} transform={`skewX(${sway * 0.15})`} />
      </Lyr>
      {flash > 0.05 ? <Lyr cam={cam} d={0.3}><path d={`M${ZE.garden * 0.3 + 540 * 0.7 + 210},120 l-60,190 60,-10 -84,230 26,-150 -58,12 44,-272Z`} fill="#FFFBE0" opacity={flash} /></Lyr> : null}
      <Rain f={f} cam={cam} n={50} o={0.26 + storm * 0.16} w={3} sp={36} seed={9} />
      {/* pagar kebun belakang */}
      <Lyr cam={cam} d={0.7}><path d={visIdx(...range(cam, 0.7), 74).map((i) => `M${i * 74},1190 V960 l31,-24 l31,24 V1190Z`).join('')} fill={p.fb} stroke={mixC(p.nd, '#000000', 0.4)} strokeWidth={5} /><path d={`M${e - 300},1010 H${g + 300} M${e - 300},1130 H${g + 300}`} stroke={mixC(p.fb, p.nr, 0.4)} strokeWidth={15} /></Lyr>
      <Lyr cam={cam} d={1}>
        {/* dinding rumah + atap teras (sampai gardenL) */}
        <rect x={-900} y={-400} width={gardenL + 900} height={1620} fill={wall} /><path d={Array.from({length: 17}, (_, i) => `M-900,${i * 74 + 30} H${gardenL}`).join('')} stroke={mixC(wall, '#000000', 0.24)} strokeWidth={6} /><path d={`M${gardenL},-400 V1220`} {...lnA(p, 18)} />
        <path d={`M-900,1150 H${gardenL} V1220 H-900Z`} fill={mixC(wall, '#000000', 0.2)} {...ln(p, 6)} />
        <SlidingDoor x={ZE.door} f={f} p={p} id={`${u}d1`} inside={inside} lit={doorLit} /><SlidingDoor x={ZE.glass} f={f + 40} p={p} id={`${u}d2`} inside={glassInside} lit={doorLit * 0.75} w={760} h={860} split={false} />
        {/* lantai dek */}
        <linearGradient id={`${u}g`} x1="0" y1="1216" x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mixC(p.g0, wood, 0.4)} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <rect x={c - 300} y={1216} width={d - c + 600} height={1500} fill={`url(#${u}g)`} /><path d={[1216, 1262, 1330, 1428, 1560].map((y) => `M${c - 300},${y} H${d + 300}`).join('') + visIdx(c - 300, d + 300, 380).map((i) => `M${i * 380},1216 V1262 M${i * 380 + 170},1262 V1330 M${i * 380 + 60},1330 V1428`).join('')} stroke={mixC(p.g1, '#000000', 0.3)} strokeWidth={6} />
        <Halo x={hx} y={840} r={640} c={p.gl} o={0.44 * (0.35 + 0.65 * lamp)} id={`${u}h`} />
        {/* lampu teras tiap sudut */}
        {[ZE.door, ZE.glass, ZE.garden].map((z, i) => <g key={z} transform={`translate(${z},0)`}><Cone x={0} y={330} x2={0} y2={1300} w0={56} w1={440} c={p.li} o={0.4 * lamp} id={`${u}c${i}`} /><g transform={`rotate(${sway * 0.3} 0 180)`}><path d="M0,150 V272" {...lnA(p, 10)} /><path d="M-58,330 L-40,272 H40 L58,330Z" fill={mixC(p.nr, p.li, 0.3)} {...ln(p, 8)} /><ellipse cy={332} rx={44} ry={14} fill={mixC(p.nr, '#FFF6DE', lamp)} /><circle cy={338} r={140} fill={p.li} opacity={0.26 * lamp} style={{filter: 'blur(24px)'}} /></g></g>)}
        {/* tiang teras terbuka di sudut kebun */}
        {[gardenL + 60, ZE.garden + 500].map((x) => <g key={x}><path d={`M${x},1230 V60`} {...lnA(p, 54)} /><path d={`M${x},1230 V60`} stroke={wood} strokeWidth={38} /><path d={`M${x - 34},1230 h68`} {...lnA(p, 34)} /></g>)}
        <path d={`M${gardenL + 60},1010 H${ZE.garden + 500} M${gardenL + 60},1180 H${ZE.garden + 500}`} {...lnA(p, 32)} /><path d={`M${gardenL + 60},1010 H${ZE.garden + 500} M${gardenL + 60},1180 H${ZE.garden + 500}` + Array.from({length: 10}, (_, i) => `M${gardenL + 130 + i * 86},1016 V1180`).join('')} stroke={wood} strokeWidth={18} />
        {/* atap + tetesan */}
        <path d={`M-900,-500 H${ZE.garden + 1400} V96 H-900Z`} fill={mixC(p.nd, wood, 0.35)} {...ln(p, 10)} /><path d={`M-900,96 H${ZE.garden + 1400} V146 H-900Z`} fill={wood} {...ln(p, 8)} />
        {visIdx(c, d, 96).map((i) => { const v = ((f + rand(i) * 44) % 44) / 44, y = 150 + v * v * 1140; return v > 0.94 ? <path key={i} d={`M${i * 96 - 16},1296 l-8,-14 M${i * 96},1294 v-17 M${i * 96 + 16},1296 l8,-14`} stroke="#CFE6FF" strokeWidth={4} strokeLinecap="round" opacity={0.7} /> : <path key={i} d={`M${i * 96},${y} v22`} stroke="#CFE6FF" strokeWidth={6} strokeLinecap="round" opacity={0.6} />; })}
        <Plant x={ZE.door - 452} y={1262} s={1.04} f={f} p={p} kind={2} /><Plant x={ZE.door + 462} y={1256} s={0.94} f={f + 20} p={p} kind={0} /><Plant x={ZE.glass + 500} y={1262} s={1} f={f} p={p} kind={1} /><Plant x={ZE.garden + 380} y={1262} s={0.8} f={f} p={p} kind={0} /><Plant x={ZE.garden - 440} y={1266} s={0.86} f={f + 9} p={p} kind={2} />
        {[[ZE.door - 330, 1400, 150], [ZE.door + 300, 1470, 190], [ZE.glass - 260, 1430, 180], [ZE.glass + 330, 1500, 160], [ZE.garden - 60, 1450, 200], [ZE.garden + 380, 1390, 140]].map(([x, y, r], i) => <Puddle key={i} x={x} y={y} rx={r} f={f} p={p} i={i} />)}
        <Pool x={hx} y={FOOT + 4} c={p.li} o={0.5 * lamp} id={`${u}p`} rx={430} ry={70} />
      </Lyr>
    </g>
  );
};
/** hujan depan: digambar PALING AKHIR di adegan fase E supaya melewati karakter (tipis) */
export const FrontRain: React.FC<{f: number; cam: {x: number}; k?: number}> = ({f, cam, k = 0.5}) => <Rain f={f} cam={cam} n={26 + Math.round(k * 26)} o={0.2 + k * 0.14} w={5} sp={58} seed={33} />;

/* ================= F. HALAMAN DEPAN MENJELANG SUBUH ================= */
export const ZF = {gate: 540, tree: 1900, open: 3260};
export const DawnRays: React.FC<{x: number; y: number; r?: number; c: string; o?: number; rot?: number; id: string; n?: number}> = ({x, y, r = 1500, c, o = 0.5, rot = 0, id, n = 14}) => { let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + (rot * Math.PI) / 180, w = (Math.PI / n) * (0.66 + 0.4 * rand(i * 3)); d += `M0,0 L${(Math.cos(a - w / 2) * r).toFixed(1)},${(Math.sin(a - w / 2) * r).toFixed(1)} L${(Math.cos(a + w / 2) * r).toFixed(1)},${(Math.sin(a + w / 2) * r).toFixed(1)}Z`; } return <g transform={`translate(${x},${y})`}><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={r}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><path d={d} fill={`url(#${id})`} /></g>; };
/** dawn 0..1 = matahari naik di balik bukit */
export const FrontYard: React.FC<PlaceProps & {hx?: number; dawn?: number}> = ({cam, f, p, hx = 540, dawn = 0}) => {
  const u = useUid('pf'), [a, b] = range(cam, 0.16), [e, g] = range(cam, 0.36), [c, d] = range(cam, 1), [q0, q1] = range(cam, 0.78), sx = layerCam(cam, 0.08).x, sy = lerp(1250, 830, io(dawn)), white = mixC('#F4EFE4', p.nr, 0.34), lf = mixC('#5FA37A', p.nr, 0.44), sw = Math.sin(f * 0.035);
  return (
    <g>
      <linearGradient id={`${u}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.s0} /><stop offset="0.34" stopColor={p.s1} /><stop offset="0.6" stopColor={p.s2} /><stop offset="1" stopColor={p.s2} /></linearGradient><rect x={-20} y={-20} width={1120} height={1960} fill={`url(#${u}s)`} />
      <g opacity={1 - dawn * 0.95}><Stars cam={cam} f={f} n={34} y1={560} seed={41} /></g>
      <Lyr cam={cam} d={0.08}><g transform={`translate(${sx},${sy})`}>{dawn > 0 ? <DawnRays x={0} y={0} c="#FFF0B8" o={0.6 * dawn} rot={f * 0.14} id={`${u}r`} r={1500} n={15} /> : null}<circle r={360} fill="#FFE59A" opacity={0.18 + 0.3 * dawn} style={{filter: 'blur(50px)'}} /><circle r={176} fill="#FFF3C6" opacity={clamp(dawn * 2)} /></g></Lyr>
      {/* awan pagi */}
      <Lyr cam={cam} d={0.12}>{Array.from({length: 7}, (_, i) => { const x = sx - 800 + ((rand(i * 3) * 1700 + f * (0.35 + rand(i) * 0.4)) % 1700), y = 210 + rand(i * 5) * 520, s = 0.6 + rand(i * 7) * 0.7; return <g key={i} transform={`translate(${x},${y}) scale(${s})`} opacity={0.62}><path d="M-170,30 q-40,-56 34,-70 q24,-66 100,-40 q70,-40 110,26 q86,0 66,84Z" fill={mixC(p.s1, p.li, 0.3 + dawn * 0.3)} /><path d="M-150,30 q60,-30 140,-16 q80,-24 160,16Z" fill={mixC(p.s2, p.li, 0.5)} opacity={0.7} /></g>; })}</Lyr>
      <Lyr cam={cam} d={0.16}><path d={`M${a - 200},1130 ${visIdx(a, b, 420).map((i) => `Q${i * 420 + 210},${900 + rand(i * 2) * 80} ${i * 420 + 420},${1020 + rand(i) * 40}`).join(' ')} V1240 H${a - 200}Z`} fill={mixC(p.fa, p.s2, 0.24)} /></Lyr>
      {/* rumah tetangga siluet */}
      <Lyr cam={cam} d={0.36}><g>{visIdx(e, g, 360).map((i) => { const x = i * 360 + rand(i) * 60, h = 150 + rand(i * 3) * 60; return <g key={i}><path d={`M${x - 26},${1170 - h} L${x + 120},${1070 - h} L${x + 266},${1170 - h} V1200 H${x - 26}Z`} fill={p.fb} /><rect x={x + 46} y={1196 - h} width={44} height={50} fill={p.wi} opacity={rand(i * 7) > 0.4 ? 0.75 : 0.12} /><rect x={x + 152} y={1196 - h} width={44} height={50} fill={p.wi} opacity={rand(i * 9) > 0.6 ? 0.75 : 0.12} /></g>; })}</g></Lyr>
      <Lyr cam={cam} d={0.78}>
        {/* pagar kayu putih */}
        <path d={visIdx(q0, q1, 82).map((i) => `M${i * 82},1200 V990 l28,-34 l28,34 V1200Z`).join('')} fill={white} {...ln(p, 6)} /><path d={`M${q0 - 200},1040 H${q1 + 200} M${q0 - 200},1140 H${q1 + 200}`} {...lnA(p, 26)} /><path d={`M${q0 - 200},1040 H${q1 + 200} M${q0 - 200},1140 H${q1 + 200}`} stroke={white} strokeWidth={14} />
      </Lyr>
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}g`} x1="0" y1="1170" x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mixC(p.g0, lf, 0.3)} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <path d={`M${c - 300},1190 Q${(c + d) / 2},1168 ${d + 300},1190 V2700 H${c - 300}Z`} fill={`url(#${u}g)`} /><path d={visIdx(c, d, 50).map((i) => { const x = i * 50 + rand(i) * 26, y = 1200 + rand(i * 3) * 360; return `M${x},${y} l-7,-20 M${x},${y} l3,-26 M${x},${y} l13,-17`; }).join('')} stroke={mixC(p.g0, p.li, 0.24)} strokeWidth={5} strokeLinecap="round" />
        {visIdx(c - 300, d + 300, 236).map((i) => <path key={i} transform={`translate(${i * 236},${1306 + (i % 2 ? 8 : 0)})`} d="M-92,0 q8,-34 90,-36 q92,2 96,34 q-6,32 -92,34 q-92,0 -94,-32Z" fill={mixC(p.g0, '#D9CDB8', 0.4)} {...ln(p, 6)} />)}
        <Halo x={hx} y={840} r={620} c={p.gl} o={0.46} id={`${u}h`} />
        {/* sudut 1: tiang gerbang + kotak surat */}
        <g transform={`translate(${ZF.gate},0)`}><path d="M-560,1230 V640 H-400 V1230Z" fill={mixC('#B9745A', p.nr, 0.42)} {...ln(p, 10)} /><path d="M-590,640 H-370 V590 H-590Z" fill={white} {...ln(p, 9)} /><path d={[700, 760, 820, 880, 940, 1000, 1060, 1120, 1180].map((y, k) => `M-556,${y} H-404 M${k % 2 ? -500 : -460},${y - 56} V${y}`).join('')} stroke={mixC(p.nd, '#000000', 0.2)} strokeWidth={5} /><circle cx={-480} cy={540} r={130} fill={p.wi} opacity={0.24 * (1 - dawn * 0.7)} style={{filter: 'blur(18px)'}} /><path d="M-516,590 V520 q0,-30 36,-30 q36,0 36,30 V590Z" fill={mixC(p.wi, '#FFFFFF', 0.3)} {...ln(p, 8)} />
          <path d="M452,1240 V930" {...lnA(p, 34)} /><path d="M452,1240 V930" stroke={mixC('#8A5B3C', p.nr, 0.35)} strokeWidth={19} /><path d="M356,934 V850 q0,-58 58,-58 h86 q58,0 58,58 V934Z" fill={mixC('#E2574C', p.nr, 0.28)} {...ln(p, 10)} /><path d="M356,934 V850 q0,-58 58,-58 q58,0 58,58 V934Z" fill={mixC('#C24138', p.nr, 0.28)} {...ln(p, 8)} /><path d="M556,860 v-70 h36 v28 h-36" fill="#FFD84D" {...ln(p, 7)} /></g>
        {/* sudut 2: pohon besar + ayunan ban tidak dipakai (larangan), hanya semak bunga */}
        <g transform={`translate(${ZF.tree + 420},0)`}><path d="M-60,1230 C-30,1000 -40,820 -76,650 L70,640 C44,820 50,1010 92,1230 Q20,1206 -60,1230Z" fill={mixC('#7A5236', p.nr, 0.4)} {...ln(p, 10)} /><path transform={`rotate(${sw} 0 700)`} d="M-330,640 C-430,560 -390,410 -270,420 C-290,270 -80,230 -20,320 C60,210 260,260 240,400 C370,380 420,560 320,640 C250,740 100,730 40,680 C-60,760 -260,740 -330,640Z" fill={lf} {...ln(p, 10)} /><path transform={`rotate(${sw} 0 700)`} d="M-250,470 q40,-60 100,-40 M-60,350 q50,-50 110,-16 M110,470 q60,-46 120,0 M-160,610 q50,-40 110,-6" stroke={mixC(lf, p.li, 0.4)} strokeWidth={13} fill="none" strokeLinecap="round" /></g>
        {visIdx(c - 200, d + 200, 640, 120).map((i) => <g key={i} transform={`translate(${i * 640 + 120},1216)`}><path d="M-150,10 q-20,-70 40,-84 q16,-54 74,-40 q60,-30 92,22 q70,0 70,60 q10,30 -20,42Z" fill={mixC(lf, '#000000', 0.2)} {...ln(p, 8)} />{[[-90, -34], [-20, -64], [46, -40], [88, -10], [-46, -8]].map(([x, y], k) => <Bloom key={k} x={x} y={y} r={19} c={mixC(['#FFD84D', '#FFB3C4', '#FFF1E4'][k % 3], p.nr, 0.14)} d={mixC(['#E09A28', '#D9607E', '#E9C9B0'][k % 3], p.nr, 0.2)} i={k + i} />)}</g>)}
        <Pool x={hx} y={FOOT + 4} c={p.li} o={0.4 + dawn * 0.2} id={`${u}p`} rx={500} ry={70} />
      </Lyr>
      {/* burung pagi */}
      {dawn > 0.15 ? <g stroke={mixC(p.nd, p.s1, 0.2)} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(dawn * 1.6 - 0.2)}>{[0, 1, 2, 3].map((i) => { const x = ((f * 2.1 + i * 210) % 1500) - 200, y = 470 - i * 34 + Math.sin(f * 0.05 + i) * 18 + (i % 2) * 60, w = 10 + 16 * Math.sin(f * 0.42 + i * 1.6); return <path key={i} d={`M${x - 36},${y - w} Q${x - 14},${y - 12} ${x},${y} Q${x + 14},${y - 12} ${x + 36},${y - w}`} />; })}</g> : null}
      <Dust f={f} cam={cam} c="#FFF1C4" n={20} o={0.4 + dawn * 0.3} seed={51} />
    </g>
  );
};
export const _k2 = {INK, Steam};
