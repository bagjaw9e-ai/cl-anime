// 5 TEMPAT OUTDOOR MALAM (BARU): A taman kota, B atap parkiran, C trotoar ruko, D bukit view point, E pantai. Flat gelap bergradasi ala referensi.
// Bidang karakter = kedalaman 1. Kaki berdiri di FOOT[fase]. Elemen latar tanpa outline tebal supaya karakter tetap paling depan.
import React from 'react';
import {INK, OUT, clamp, rand} from '../theme';
import {useUid} from '../illustrations/props';
import {Cone, Dust, Halo, Lyr, Pal, PlaceProps, Pool, Sky, Skyline, Stars, layerCam, mixC, range} from './kit';

export type PhaseId = 'A' | 'B' | 'C' | 'D' | 'E';
export const FOOT: Record<PhaseId, number> = {A: 1290, B: 1290, C: 1214, D: 1284, E: 1290};
const P = (s0: string, s1: string, s2: string, fa: string, fb: string, nr: string, nd: string, g0: string, g1: string, li: string, gl: string, wi: string): Pal => ({s0, s1, s2, fa, fb, nr, nd, g0, g1, li, gl, wi});
/** tone per zoom: tempat tetap, warna/kontras berubah */
export const TONES: Record<PhaseId, Pal[]> = {
  A: [P('#0A1130', '#15235A', '#2A3F86', '#1B2A62', '#131E4B', '#0E1940', '#0A1230', '#1A2A5C', '#0A1130', '#FFE2A6', '#5B7BD8', '#F6D58A'),
    P('#0E1038', '#231F6B', '#47399A', '#2C2672', '#1E1B57', '#17164A', '#100F38', '#292566', '#0E0E34', '#FFD9B0', '#8A6BE0', '#FFC9E0'),
    P('#050D28', '#0B2A5E', '#14609A', '#0F3A72', '#0A2756', '#081E47', '#051434', '#0F3B70', '#050E2B', '#DDF3FF', '#3FA2E6', '#BDEBFF')],
  B: [P('#1B0A24', '#451A48', '#8A3558', '#4B1D47', '#341436', '#2A1130', '#1E0B24', '#4A2344', '#1B0A22', '#FFE7B8', '#D0608A', '#FFD08A'),
    P('#160A2E', '#3A1C66', '#6E3A92', '#3E2068', '#2A164C', '#22123F', '#180C30', '#3F265F', '#160A2B', '#E9DBFF', '#9B63DE', '#E7B8FF'),
    P('#25081C', '#69183F', '#C04A62', '#6B1B40', '#4A1230', '#3A0E28', '#280819', '#5F2340', '#22081A', '#FFD9C8', '#F0668E', '#FFD0A0'),
    P('#0D0A26', '#2A1E5C', '#5A3E8E', '#2F2360', '#1F1848', '#19133A', '#110C2A', '#33285A', '#0E0A24', '#FFF1C9', '#7E78E6', '#FFE08A'),
    P('#2A0A2C', '#7A1F62', '#D55A86', '#7C2262', '#561848', '#43123A', '#2E0B28', '#6A2A56', '#280A26', '#FFE3F0', '#FF77B0', '#FFE0B0')],
  C: [P('#150C08', '#33201A', '#5A3825', '#3A251B', '#2A1A13', '#4A3022', '#33211A', '#4B352A', '#1B110C', '#FFCE86', '#B87638', '#F5BE70'),
    P('#1A0D06', '#4A2A14', '#7E4A20', '#4F2E18', '#38200F', '#5E3A1E', '#412713', '#5C3E26', '#20130A', '#FFDD9C', '#DE9440', '#FFD27A'),
    P('#1C0708', '#4C1514', '#83281E', '#521A17', '#390F0E', '#5E251D', '#411513', '#55251F', '#220A09', '#FFB494', '#E0523E', '#FF9C7A'),
    P('#0F0B0A', '#2A211E', '#4C3C32', '#332822', '#231B17', '#43352C', '#2C221D', '#413730', '#151010', '#FFF0D2', '#A08A70', '#FFE3B0')],
  D: [P('#22130A', '#5A3714', '#B4731F', '#4E3015', '#38210E', '#3A2A10', '#281B0A', '#4F3A14', '#1C1206', '#FFE9A8', '#E8A330', '#FFD774'),
    P('#2C1A08', '#7E4F12', '#E09A28', '#694112', '#4A2D0C', '#4C370F', '#332409', '#66500F', '#241806', '#FFF3C4', '#FFC247', '#FFE79A')],
  E: [P('#051820', '#0B3A44', '#17666C', '#0B3038', '#08242B', '#0A2A33', '#061C23', '#2B4A4C', '#0B1D22', '#E6FFF4', '#2FA39F', '#CFFFEF'),
    P('#04131F', '#0A3150', '#145F86', '#0A2A42', '#071E31', '#08243A', '#051828', '#264459', '#091A28', '#E2F5FF', '#2E8FC4', '#CDEBFF'),
    P('#061A18', '#0E4A3E', '#1C7D62', '#0D3A32', '#092B26', '#0A322B', '#06221D', '#2C5246', '#0B211C', '#EFFFE0', '#3CC08E', '#DFFFD0'),
    P('#050A20', '#0E1D4C', '#1F3F86', '#0E1A42', '#0A1332', '#0B1638', '#070E26', '#2A3860', '#0A1024', '#F3F0FF', '#4A6CD0', '#D8E0FF')],
};

const visIdx = (a: number, b: number, step: number, ph = 0) => { const o = []; for (let i = Math.floor((a - ph) / step); i <= Math.ceil((b - ph) / step); i++) o.push(i); return o; };

/* ================= A. TAMAN KOTA ================= */
const tree = (x: number, y: number, s: number, i: number) => `M${x - 9 * s},${y} V${y - 120 * s} h${18 * s} V${y}Z M${x - 88 * s},${y - 120 * s} a${52 * s},${52 * s} 0 0 1 ${10 * s},${-84 * s} a${60 * s},${(58 + rand(i) * 14) * s} 0 0 1 ${76 * s},${-62 * s} a${62 * s},${60 * s} 0 0 1 ${78 * s},${62 * s} a${50 * s},${50 * s} 0 0 1 ${6 * s},${84 * s}Z`;
export const Park: React.FC<PlaceProps> = ({cam, f, p}) => {
  const u = useUid('pl');
  const [a, b] = range(cam, 0.45), [c, d] = range(cam, 1), [e, g] = range(cam, 0.75);
  const lx = 812, sway = Math.sin(f * 0.02) * 2;
  return (
    <g>
      <Sky p={p} id={`${u}skA`} /><Stars cam={cam} f={f} />
      <Skyline cam={cam} d={0.1} base={1130} h0={320} h1={690} seed={2} slot={118} fill={p.fa} win={p.wi} wo={0.6} />
      <Skyline cam={cam} d={0.2} base={1140} h0={190} h1={500} seed={9} slot={146} fill={p.fb} win={p.wi} wo={0.7} />
      <Lyr cam={cam} d={0.45}><path d={visIdx(a, b, 250).map((i) => tree(i * 250 + rand(i) * 90, 1170, 0.62 + rand(i * 2) * 0.36, i)).join('')} fill={p.nr} /></Lyr>
      <Lyr cam={cam} d={0.75}>
        <path d={`M${e},1190 ${visIdx(e, g, 74).map((i) => `Q${i * 74 + 37},${1092 - rand(i * 3) * 26} ${i * 74 + 74},1128`).join(' ')} V1240 H${e}Z`} fill={p.nd} />
        <path d={visIdx(e, g, 40).map((i) => `M${i * 40},1190 V1092 l0,-10`).join('') + `M${e},1108 H${g} M${e},1172 H${g}`} stroke={mixC(p.nd, p.li, 0.12)} strokeWidth={6} strokeLinecap="round" fill="none" />
      </Lyr>
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}gA`} x1="0" y1="1180" x2="0" y2="1700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <rect x={c - 200} y={1178} width={d - c + 400} height={1400} fill={`url(#${u}gA)`} />
        <path d={visIdx(c, d, 46).map((i) => `M${i * 46 + rand(i) * 20},1190 l-5,-16 M${i * 46 + rand(i) * 20},1190 l4,-20 M${i * 46 + rand(i) * 20},1190 l11,-13`).join('')} stroke={mixC(p.g0, p.li, 0.16)} strokeWidth={4} strokeLinecap="round" />
        {/* jalan setapak paving */}
        <path d={`M${c - 200},1232 H${d + 200} V1392 H${c - 200}Z`} fill={mixC(p.g0, p.li, 0.17)} /><path d={`M${c - 200},1392 h${d - c + 400} v14 h${-(d - c + 400)}Z`} fill={mixC(p.g1, '#000000', 0.25)} />
        <path d={visIdx(c, d, 120).map((i) => `M${i * 120},1232 l-22,80 M${i * 120 + 40},1312 l-24,80`).join('') + `M${c - 200},1312 H${d + 200}`} stroke={mixC(p.g0, '#000000', 0.18)} strokeWidth={5} />
        {/* lampu taman lengkung */}
        <Cone x={lx - 176} y={436} x2={540} y2={1300} w0={40} w1={430} c={p.li} o={0.44} id={`${u}cA`} />
        <path d={`M${lx},1232 V470 q0,-76 -84,-76 h-58 q-34,0 -34,30`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M${lx},1232 V470 q0,-76 -84,-76 h-58 q-34,0 -34,30`} stroke={mixC(p.nd, p.li, 0.24)} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={`M${lx - 30},1236 v-54 q0,-20 30,-20 t30,20 v54Z`} fill={mixC(p.nd, p.li, 0.2)} stroke={INK} strokeWidth={8} />
        <path d={`M${lx - 240},438 q4,-46 64,-46 t64,46Z`} fill={mixC(p.nd, p.li, 0.3)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M${lx - 222},438 q46,34 92,0Z`} fill="#FFF6DC" stroke={INK} strokeWidth={6} />
        <circle cx={lx - 176} cy={446} r={120} fill={p.li} opacity={0.2 + 0.03 * Math.sin(f * 0.5)} style={{filter: 'blur(26px)'}} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={lx - 176 + Math.cos(f * (0.11 + i * 0.03) + i * 2) * (54 + i * 14)} cy={474 + Math.sin(f * (0.17 + i * 0.02) + i) * 30} rx={6} ry={3.4} fill="#FFF1C4" transform={`rotate(${sway * 9} ${lx} 470)`} />)}
        <Halo x={540} y={860} r={600} c={p.gl} o={0.62} id={`${u}hA`} /><Pool x={540} y={1300} c={p.li} o={0.5} id={`${u}pA`} rx={460} />
      </Lyr>
      <Dust f={f} cam={cam} c="#FFF4D8" />
    </g>
  );
};

/* ================= B. ATAP PARKIRAN ================= */
export const Rooftop: React.FC<PlaceProps & {hx?: number; lx?: number}> = ({cam, f, p, hx = 540, lx = 540}) => {
  const u = useUid('pl');
  const [c, d] = range(cam, 1), [e, g] = range(cam, 0.85); const vp = (x: number, k: number) => cam.x + (x - cam.x) * k;
  const mc = layerCam(cam, 0.05);
  return (
    <g>
      <Sky p={p} id={`${u}skB`} /><Stars cam={cam} f={f} seed={8} n={36} />
      <Lyr cam={cam} d={0.05}><g transform={`translate(${mc.x + 236},560)`}><circle r={420} fill={p.li} opacity={0.13} style={{filter: 'blur(50px)'}} /><circle r={238} fill={mixC(p.li, '#FFFFFF', 0.2)} /><circle r={238} fill={p.gl} opacity={0.16} /><g fill={mixC(p.li, p.gl, 0.34)} opacity={0.6}><circle cx={-88} cy={-60} r={44} /><circle cx={58} cy={-116} r={26} /><circle cx={92} cy={40} r={58} /><circle cx={-40} cy={96} r={30} /><circle cx={-138} cy={50} r={18} /></g></g></Lyr>
      <Skyline cam={cam} d={0.12} base={1090} h0={180} h1={520} seed={21} slot={132} fill={p.fa} win={p.wi} wo={0.45} />
      <Skyline cam={cam} d={0.24} base={1100} h0={90} h1={330} seed={34} slot={168} fill={p.fb} win={p.wi} wo={0.8} />
      <Lyr cam={cam} d={0.85}>
        {visIdx(e, g, 1240, 300).map((i) => <g key={i} transform={`translate(${i * 1240 + 300},0)`}>
          <path d="M-60,1050 V930 H60 V1050 M-44,930 V812 q44,-26 88,0 V930Z M-60,980 H60" fill={p.nr} stroke={p.nd} strokeWidth={8} /><path d="M-44,850 q44,18 88,0 M-44,890 q44,18 88,0" stroke={p.nd} strokeWidth={6} fill="none" />
          <path d="M560,1060 V640 M560,680 h-54 M560,720 h70 M560,760 h-40 M506,664 v32 M630,704 v32" stroke={p.nr} strokeWidth={11} strokeLinecap="round" /><circle cx={560} cy={632} r={9} fill={f % 40 < 20 ? '#FF4757' : '#5E1B2E'} />
        </g>)}
        <path d={`M${e - 100},1016 H${g + 100} V1180 H${e - 100}Z`} fill={p.nr} /><path d={`M${e - 100},1016 H${g + 100}`} stroke={mixC(p.nr, p.li, 0.34)} strokeWidth={12} />
        <path d={visIdx(e, g, 300).map((i) => `M${i * 300},1034 V1180`).join('')} stroke={p.nd} strokeWidth={7} />
        <path d={`M${e - 100},948 H${g + 100}` + visIdx(e, g, 150).map((i) => `M${i * 150},948 V1016`).join('')} stroke={mixC(p.nr, p.li, 0.2)} strokeWidth={13} fill="none" />
      </Lyr>
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}gB`} x1="0" y1="1150" x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <rect x={c - 300} y={1150} width={d - c + 600} height={1500} fill={`url(#${u}gB)`} /><rect x={c - 300} y={1150} width={d - c + 600} height={16} fill={p.nd} />
        {/* garis parkir perspektif */}
        <g fill={mixC(p.g0, '#FFFFFF', 0.52)} opacity={0.75}>{visIdx(c - 500, d + 500, 760, 160).map((i) => { const x = i * 760 + 160; return <path key={i} d={`M${vp(x, 1) - 7},1186 h14 L${vp(x, 1.62) + 16},1660 h-32Z`} />; })}</g>
        <path d={visIdx(c - 200, d + 200, 760, 160).map((i) => { const x = vp(i * 760 + 160, 1.42); return `M${x - 92},1520 h70 v24 h-70Z M${x + 22},1520 h70 v24 h-70Z`; }).join('')} fill={STOP} opacity={0.35} />
        <Halo x={hx} y={850} r={620} c={p.gl} o={0.6} id={`${u}hB`} /><Pool x={hx} y={1300} c={p.li} o={0.44} id={`${u}pB`} rx={480} ry={80} />
        {/* lampu sorot tiang */}
        <Cone x={lx - 330} y={418} x2={lx + 10} y2={1300} w0={34} w1={420} c={p.li} o={0.28} id={`${u}cB`} />
        <g transform={`translate(${lx - 420},0)`}><path d="M0,1170 V430" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M0,1170 V430" stroke={mixC(p.nr, p.li, 0.2)} strokeWidth={20} strokeLinecap="round" /><path d="M-26,398 L84,372 l24,52 L-10,454Z" fill={mixC(p.nr, p.li, 0.28)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-2,452 L104,425 l-4,14 L6,464Z" fill="#FFF6DC" stroke={INK} strokeWidth={5} /></g>
      </Lyr>
      <Dust f={f} cam={cam} c="#FFE9F2" seed={23} />
    </g>
  );
};
const STOP = '#FFFFFF';

/* ================= C. TROTOAR RUKO ================= */
export const Shops: React.FC<PlaceProps & {hx?: number; lx?: number}> = ({cam, f, p, hx = 540, lx = 540}) => {
  const u = useUid('pl');
  const [c, d] = range(cam, 1), [e, g] = range(cam, 0.8); const U = 600;
  return (
    <g>
      <Sky p={p} id={`${u}skC`} /><Stars cam={cam} f={f} seed={15} n={22} y1={380} />
      <Skyline cam={cam} d={0.16} base={1000} h0={420} h1={700} seed={52} slot={170} fill={p.fb} win={p.wi} wo={0.3} />
      <Lyr cam={cam} d={0.8}>
        {visIdx(e, g, U).map((i) => { const q = ((i % 4) + 4) % 4, x = i * U, wall = mixC(p.nr, q % 2 ? p.fa : p.nd, 0.35), top = [330, 392, 300, 360][q]; return (
          <g key={i} transform={`translate(${x},0)`}>
            <rect x={0} y={top} width={U} height={1120 - top} fill={wall} /><path d={`M0,${top} H${U} v24 H0Z`} fill={mixC(wall, p.li, 0.16)} /><path d={`M0,${top} V1120`} stroke={p.nd} strokeWidth={10} />
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${62 + k * 172},${top + 62})`}><rect width={128} height={118} rx={6} fill={rand(i * 3 + k) > 0.72 ? mixC(p.wi, p.nr, 0.25) : p.nd} stroke={mixC(wall, '#000000', 0.35)} strokeWidth={8} /><path d="M64,0 V118 M0,46 H128" stroke={mixC(wall, '#000000', 0.35)} strokeWidth={6} /></g>)}
            {/* papan nama polos + tenda belang */}
            <rect x={26} y={600} width={U - 52} height={92} rx={10} fill={mixC([p.gl, '#7C4A3A', '#5B5140', '#8A5A34'][q], p.nr, 0.45)} stroke={p.nd} strokeWidth={8} />
            <path d={`M${70},646 h${[190, 240, 150, 210][q]} M${70 + [230, 280, 190, 250][q]},646 h${[120, 80, 150, 70][q]}`} stroke={mixC(p.li, p.nr, 0.4)} strokeWidth={18} strokeLinecap="round" opacity={0.7} />
            <path d={`M20,706 H${U - 20} l26,62 H-6Z`} fill={mixC(p.nd, p.li, 0.12)} /><path d={[0, 1, 2, 3, 4].map((k) => `M${36 + k * 116},706 h54 l${6 + k},62 h-62Z`).join('')} fill={mixC(p.gl, p.nd, 0.42)} /><path d={`M-6,768 ${Array.from({length: 13}, (_, k) => `q23.5,26 47,0`).join(' ')}`} fill={mixC(p.nd, p.li, 0.12)} />
            {/* rolling door */}
            <rect x={40} y={778} width={U - 80} height={342} fill={mixC(p.nd, '#8C8F97', 0.34)} stroke={p.nd} strokeWidth={10} />
            <path d={Array.from({length: 15}, (_, k) => `M46,${798 + k * 21.5} H${U - 46}`).join('')} stroke={mixC(p.nd, '#000000', 0.12)} strokeWidth={7} /><path d={Array.from({length: 15}, (_, k) => `M46,${791 + k * 21.5} H${U - 46}`).join('')} stroke={mixC(p.nd, '#D9D2C6', 0.42)} strokeWidth={3} opacity={0.7} />
            <rect x={U / 2 - 44} y={1086} width={88} height={18} rx={6} fill={p.nd} />
            {q === 1 || q === 3 ? <g transform={`translate(${q === 1 ? 168 : 420},900) rotate(${Math.sin(f * 0.04 + i) * 2.4 - 3})`}><path d="M-40,-26 L0,-62 L40,-26" stroke={INK} strokeWidth={5} fill="none" /><rect x={-74} y={-28} width={148} height={62} rx={9} fill={mixC('#EFE3CC', p.nr, 0.25)} stroke={INK} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={36} fill="#7A2A22">TUTUP</text></g> : null}
          </g>); })}
      </Lyr>
      <Lyr cam={cam} d={1}>
        {/* trotoar, kanstin, jalan */}
        <linearGradient id={`${u}gC`} x1="0" y1="1300" x2="0" y2="1800" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mixC(p.g1, p.li, 0.12)} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <rect x={c - 300} y={1108} width={d - c + 600} height={122} fill={mixC(p.g0, p.li, 0.14)} /><path d={visIdx(c - 200, d + 200, 130).map((i) => { const k = 1.12; return `M${i * 130},1108 L${cam.x + (i * 130 - cam.x) * k},1228`; }).join('') + `M${c - 300},1160 H${d + 300}`} stroke={mixC(p.g0, '#000000', 0.22)} strokeWidth={5} />
        <rect x={c - 300} y={1226} width={d - c + 600} height={76} fill={mixC(p.g0, '#000000', 0.12)} /><rect x={c - 300} y={1222} width={d - c + 600} height={18} fill={mixC(p.g0, p.li, 0.36)} />
        <path d={visIdx(c - 200, d + 200, 260).map((i) => `M${i * 260},1236 V1302`).join('')} stroke={INK} strokeWidth={5} opacity={0.6} />
        {visIdx(c - 200, d + 200, 520).map((i) => <path key={i} d={`M${i * 520 + 4},1240 h252 v62 h-252Z`} fill="#D9C08A" opacity={0.16} />)}
        <rect x={c - 300} y={1300} width={d - c + 600} height={1400} fill={`url(#${u}gC)`} /><rect x={c - 300} y={1300} width={d - c + 600} height={10} fill="#000" opacity={0.35} />
        <path d={visIdx(c - 300, d + 300, 420, 80).map((i) => `M${i * 420 + 80},1620 h190 l14,22 h-200Z`).join('')} fill={mixC(p.g1, '#FFFFFF', 0.42)} opacity={0.6} />
        {visIdx(c - 300, d + 300, 1100, 300).map((i) => <g key={i}><ellipse cx={i * 1100 + 300} cy={1392} rx={190} ry={22} fill={mixC(p.g1, p.li, 0.3)} opacity={0.55} /><path d={`M${i * 1100 + 200},1388 h120 M${i * 1100 + 260},1398 h100`} stroke={p.li} strokeWidth={4} opacity={0.4} strokeLinecap="round" /></g>)}
        {/* tiang listrik + kabel menjuntai */}
        {visIdx(c - 900, d + 900, 1500, -120).map((i) => { const x = i * 1500 - 120; return <g key={i}><path d={`M${x},1112 V-300`} stroke={INK} strokeWidth={42} /><path d={`M${x},1112 V-300`} stroke={mixC(p.nd, p.li, 0.16)} strokeWidth={26} /><path d={`M${x - 92},330 h184 M${x - 70},420 h140`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M${x - 92},330 h184 M${x - 70},420 h140`} stroke={mixC(p.nd, p.li, 0.2)} strokeWidth={13} strokeLinecap="round" /><path d={`M${x + 28},440 h62 v104 h-62Z`} fill={mixC(p.nd, p.li, 0.18)} stroke={INK} strokeWidth={8} />
          <path d={[[-86, 322, 150], [-30, 322, 190], [40, 322, 128], [88, 322, 210], [-60, 412, 170], [60, 412, 236]].map(([o, y, s]) => `M${x + o},${y} Q${x + 750 + o},${y + s + Math.sin(f * 0.03 + o) * 6} ${x + 1500 + o},${y}`).join('')} stroke={INK} strokeWidth={5.5} fill="none" opacity={0.85} /></g>; })}
        <Halo x={hx} y={800} r={600} c={p.gl} o={0.55} id={`${u}hC`} /><Pool x={hx} y={1222} c={p.li} o={0.52} id={`${u}pC`} rx={440} ry={64} />
        {/* lampu jalan */}
        <Cone x={lx + 246} y={372} x2={hx} y2={1225} w0={44} w1={410} c={p.li} o={0.36} id={`${u}cC`} />
        <path d={`M${lx + 430},1112 V420 q0,-80 -76,-80 h-46`} stroke={INK} strokeWidth={32} fill="none" /><path d={`M${lx + 430},1112 V420 q0,-80 -76,-80 h-46`} stroke={mixC(p.nd, p.li, 0.26)} strokeWidth={17} fill="none" /><path d={`M${lx + 186},366 q6,-46 70,-46 h58 q14,0 14,46Z`} fill={mixC(p.nd, p.li, 0.32)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M${lx + 200},368 h112 q-56,28 -112,0Z`} fill="#FFF3D0" stroke={INK} strokeWidth={5} />
      </Lyr>
      <Dust f={f} cam={cam} c="#FFE0B0" seed={41} n={22} />
    </g>
  );
};

/* ================= D. BUKIT VIEW POINT ================= */
export const Rays: React.FC<{x: number; y: number; n?: number; r?: number; c: string; o?: number; rot?: number; id: string}> = ({x, y, n = 15, r = 1500, c, o = 0.4, rot = 0, id}) => {
  let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + (rot * Math.PI) / 180, w = (Math.PI / n) * (0.72 + 0.3 * rand(i * 3)); d += `M0,0 L${Math.cos(a - w / 2) * r},${Math.sin(a - w / 2) * r} L${Math.cos(a + w / 2) * r},${Math.sin(a + w / 2) * r}Z`; }
  return <g transform={`translate(${x},${y})`}><radialGradient id={id} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.5" stopColor={c} stopOpacity={o * 0.55} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><path d={d} fill={`url(#${id})`} /></g>;
};
export const Hill: React.FC<PlaceProps & {burst?: number; path?: number}> = ({cam, f, p, burst = 1, path = 1}) => {
  const u = useUid('pl');
  const [a, b] = range(cam, 0.18, 300);
  return (
    <g>
      <Sky p={p} id={`${u}skD`} /><Stars cam={cam} f={f} seed={31} n={34} y1={620} c="#FFF2CC" />
      <Lyr cam={cam} d={0.3}><Rays x={540} y={900} c={p.li} o={0.42 * burst} rot={f * 0.12} id={`${u}rD`} /></Lyr>
      <Lyr cam={cam} d={0.12}><path d={`M${a - 300},1010 Q${a + 200},880 ${a + 520},980 T${a + 1100},930 T${b + 300},1000 V1200 H${a - 300}Z`} fill={p.fa} /></Lyr>
      <Skyline cam={cam} d={0.16} base={1080} h0={40} h1={170} seed={77} slot={84} fill={p.fb} win={p.wi} wo={0.9} />
      {/* lautan lampu kota */}
      <Lyr cam={cam} d={0.18}><g>{Array.from({length: 150}, (_, i) => { const y = 1010 + Math.pow(rand(i * 2.7), 1.4) * 170, x = a + rand(i * 5.1) * (b - a); return <circle key={i} cx={x} cy={y} r={2 + rand(i) * 5 * ((y - 950) / 200)} fill={i % 7 === 0 ? '#FF9F6B' : i % 5 === 0 ? '#FFF6DC' : p.wi} opacity={0.35 + 0.5 * (0.5 + 0.5 * Math.sin(f * 0.07 + i))} />; })}</g></Lyr>
      <Lyr cam={cam} d={1}>
        <Halo x={540} y={820} r={640} c={p.gl} o={0.5} id={`${u}hD`} />
        <linearGradient id={`${u}gD`} x1="0" y1="1110" x2="0" y2="1720" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={p.g0} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        {/* pagar kayu view point */}
        <path d={Array.from({length: 17}, (_, i) => `M${-700 + i * 155},1210 V1072`).join('') + 'M-900,1098 H2000 M-900,1150 H2000'} stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d={Array.from({length: 17}, (_, i) => `M${-700 + i * 155},1210 V1072`).join('') + 'M-900,1098 H2000 M-900,1150 H2000'} stroke={mixC(p.nr, p.li, 0.22)} strokeWidth={16} strokeLinecap="round" />
        <path d="M-1100,1300 Q-300,1168 540,1160 T2180,1300 V2600 H-1100Z" fill={`url(#${u}gD)`} /><path d="M-1100,1300 Q-300,1168 540,1160 T2180,1300" stroke={mixC(p.g0, p.li, 0.4)} strokeWidth={9} fill="none" />
        <path d={Array.from({length: 60}, (_, i) => { const x = -700 + rand(i) * 2500, y = 1230 + rand(i * 3) * 420; return `M${x},${y} l-7,-22 M${x},${y} l3,-27 M${x},${y} l13,-19`; }).join('')} stroke={mixC(p.g0, p.li, 0.24)} strokeWidth={5} strokeLinecap="round" />
        {path > 0 ? <PathsD f={f} p={p} glow={path} /> : null}
        {/* tiang lampu hangat */}
        <Cone x={150} y={470} x2={470} y2={1290} w0={40} w1={420} c={p.li} o={0.3} id={`${u}cD`} />
        <path d="M70,1230 V500 q0,-52 52,-52 h28" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M70,1230 V500 q0,-52 52,-52 h28" stroke={mixC(p.nr, p.li, 0.25)} strokeWidth={18} fill="none" strokeLinecap="round" /><path d="M96,478 L116,430 h72 l20,48Z" fill={mixC(p.nr, p.li, 0.3)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M108,480 h88 l-10,36 h-68Z" fill="#FFF3C8" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={152} cy={496} r={96} fill={p.li} opacity={0.32} style={{filter: 'blur(24px)'}} />
      </Lyr>
      <Dust f={f} cam={cam} c="#FFE48A" seed={61} n={38} o={0.8} />
    </g>
  );
};
/** dua jalur setapak: kiri lama & gelap, kanan baru menyala emas */
const PathsD: React.FC<{f: number; p: Pal; glow: number}> = ({f, p, glow}) => {
  const u = useUid('pd');
  const old = 'M330,1420 C300,1352 210,1318 130,1288 C50,1256 20,1226 10,1190 L64,1182 C84,1212 130,1234 220,1262 C350,1300 500,1330 560,1420Z';
  const neu = 'M520,1420 C560,1340 690,1318 800,1290 C890,1264 930,1228 938,1168 L1000,1168 C1014,1246 984,1300 910,1338 C850,1366 806,1388 800,1420Z';
  return (
    <g>
      <defs><linearGradient id={`${u}pfade`} x1="0" y1="1276" x2="0" y2="1344" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id={`${u}pmask`} maskUnits="userSpaceOnUse" x={-200} y={1100} width={1500} height={330}><rect x={-200} y={1100} width={1500} height={330} fill={`url(#${u}pfade)`} /></mask></defs><g mask={`url(#${u}pmask)`}>
      <path d={old} fill={mixC(p.g1, '#000000', 0.35)} stroke={INK} strokeWidth={7} /><path d="M96,1240 l24,-10 M190,1276 l30,-8 M300,1318 l32,-4 M390,1362 l38,2" stroke={mixC(p.g1, p.nr, 0.6)} strokeWidth={12} strokeLinecap="round" />
      <path d={neu} fill="#FFC93C" opacity={0.55 * glow} style={{filter: 'blur(30px)'}} /><path d={neu} fill={mixC('#8A6220', '#FFCB45', glow)} stroke={INK} strokeWidth={7} /><path d="M620,1420 C650,1360 740,1336 830,1312 C920,1284 956,1240 962,1176 L978,1176 C984,1246 954,1290 880,1320 C800,1350 730,1376 716,1420Z" fill="#FFF0A8" opacity={0.6 * glow} />
      {[0, 1, 2, 3].map((i) => { const u = (f * 0.011 + i / 4) % 1, x = u < 0.55 ? 660 + (u / 0.55) * 210 : 870 + Math.sin(((u - 0.55) / 0.45) * 1.57) * 98, y = u < 0.55 ? 1392 - (u / 0.55) * 82 : 1310 - ((u - 0.55) / 0.45) * 126, k = 1 - u * 0.55, a = u < 0.55 ? 62 : 62 - ((u - 0.55) / 0.45) * 62; return <path key={i} transform={`translate(${x},${y}) rotate(${a}) scale(${k})`} d="M-26,13 L0,-11 L26,13" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={glow * Math.sin(u * Math.PI)} />; })}
      </g>
    </g>
  );
};

/* ================= E. PANTAI ================= */
export const Beach: React.FC<PlaceProps & {hx?: number}> = ({cam, f, p, hx = 540}) => {
  const u = useUid('pl');
  const [c, d] = range(cam, 1), [e, g] = range(cam, 0.3); const mq = layerCam(cam, 0.05), tide = Math.sin(f * 0.035), tide2 = Math.sin(f * 0.035 - 0.9);
  const wave = (x0: number, x1: number, y: number, amp: number, ph: number, st = 90) => { let s = `M${x0},${y}`; for (let x = Math.floor(x0 / st) * st; x < x1; x += st) s += ` Q${x + st / 2},${y + Math.sin(x * 0.011 + ph) * amp - amp * 0.8} ${x + st},${y + Math.sin((x + st) * 0.009 + ph * 0.7) * amp * 0.5}`; return s; };
  return (
    <g>
      <Sky p={p} id={`${u}skE`} /><Stars cam={cam} f={f} seed={44} n={60} y1={700} />
      <Lyr cam={cam} d={0.05}><g transform={`translate(${mq.x + 196},560)`}><circle r={330} fill={p.li} opacity={0.16} style={{filter: 'blur(46px)'}} /><circle r={156} fill={mixC(p.li, '#FFFFFF', 0.35)} /><g fill={mixC(p.li, p.gl, 0.3)} opacity={0.55}><circle cx={-52} cy={-34} r={28} /><circle cx={50} cy={28} r={38} /><circle cx={-22} cy={66} r={17} /><circle cx={40} cy={-78} r={16} /></g></g>
        <g fill={mixC(p.s1, p.li, 0.14)} opacity={0.7}><path d="M-60,700 h330 a26,26 0 0 0 0,-52 h-70 a46,46 0 0 0 -92,-10 a34,34 0 0 0 -60,10 h-108 a26,26 0 0 0 0,52Z" transform={`translate(${mq.x - 540 + Math.sin(f * 0.006) * 30},0)`} /><path d="M760,800 h330 a20,20 0 0 0 0,-40 h-90 a34,34 0 0 0 -66,-6 h-174 a22,22 0 0 0 0,46Z" transform={`translate(${mq.x - 540 - Math.sin(f * 0.006) * 24},0)`} /></g></Lyr>
      <Lyr cam={cam} d={0.3}>
        <linearGradient id={`${u}seaE`} x1="0" y1="905" x2="0" y2="1130" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mixC(p.s2, p.li, 0.1)} /><stop offset="1" stopColor={p.fa} /></linearGradient>
        <rect x={e - 200} y={905} width={g - e + 400} height={420} fill={`url(#${u}seaE)`} /><path d={`M${e - 200},905 H${g + 200}`} stroke={mixC(p.s2, p.li, 0.4)} strokeWidth={4} />
        <g transform="translate(-20,0)"><path d="M150,905 l10,-30 h96 l22,30Z" fill={p.nd} /><path d="M196,875 v-34 h26 v34" fill={p.nd} /><circle cx={210} cy={832} r={5} fill="#FFD98A" /></g>
      </Lyr>
      <Lyr cam={cam} d={0.2}>{Array.from({length: 26}, (_, i) => { const y = 916 + i * 8.6, w = (18 + i * 5.4) * (0.6 + 0.4 * Math.sin(f * 0.09 + i * 1.9)), x = CXM(cam) + Math.sin(f * 0.05 + i * 1.1) * (5 + i); return <path key={i} d={`M${x - w},${y} H${x + w}`} stroke={p.li} strokeWidth={5} strokeLinecap="round" opacity={0.62 - i * 0.012} />; })}</Lyr>
      <Lyr cam={cam} d={0.7}>
        <path d={`${wave(c - 400, d + 400, 1050 + tide2 * 10, 13, f * 0.03)} V1300 H${c - 400}Z`} fill={mixC(p.fa, p.gl, 0.3)} /><path d={wave(c - 400, d + 400, 1050 + tide2 * 10, 13, f * 0.03)} stroke={mixC(p.li, p.gl, 0.25)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
      </Lyr>
      <Lyr cam={cam} d={1}>
        <linearGradient id={`${u}gE`} x1="0" y1="1130" x2="0" y2="1760" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={mixC(p.g0, p.li, 0.1)} /><stop offset="1" stopColor={p.g1} /></linearGradient>
        <path d={`${wave(c - 300, d + 300, 1140, 8, 1.7, 160)} V2700 H${c - 300}Z`} fill={`url(#${u}gE)`} />
        {/* pasir basah + buih yang datang pergi */}
        <path d={`${wave(c - 300, d + 300, 1178 + tide * 20, 15, f * 0.02)} V1110 H${c - 300}Z`} fill={mixC(p.fa, p.gl, 0.5)} opacity={0.72} /><path d={wave(c - 300, d + 300, 1178 + tide * 20, 15, f * 0.02)} stroke="#F4FFFC" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.86} /><path d={wave(c - 300, d + 300, 1196 + tide * 24, 12, f * 0.02 + 0.5)} stroke={p.li} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.4} />
        <path d={visIdx(c - 300, d + 300, 210).map((i) => { const x = i * 210 + rand(i) * 70, y = 1262 + rand(i * 2) * 330; return `M${x},${y} q34,-13 68,0 t68,0`; }).join('')} stroke={mixC(p.g0, '#000000', 0.22)} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d={visIdx(c - 300, d + 300, 66).map((i) => `M${i * 66 + rand(i) * 50},${1230 + rand(i * 3) * 400} h.1`).join('')} stroke={mixC(p.g0, p.li, 0.34)} strokeWidth={7} strokeLinecap="round" />
        <Halo x={hx} y={860} r={600} c={p.gl} o={0.5} id={`${u}hE`} /><Pool x={hx} y={1300} c={p.li} o={0.34} id={`${u}pE`} rx={460} ry={78} />
        {visIdx(c - 700, d + 700, 2100, -90).map((i) => <Palm key={i} x={i * 2100 - 90} f={f} p={p} />)}
      </Lyr>
      <Dust f={f} cam={cam} c="#E8FFF8" seed={71} n={24} />
    </g>
  );
};
const CXM = (cam: PlaceProps['cam']) => { const a = layerCam(cam, 0.05), b = layerCam(cam, 0.2); return a.x + 196 + (b.x - a.x); };
const Palm: React.FC<{x: number; f: number; p: Pal}> = ({x, f, p}) => { const s = Math.sin(f * 0.025) * 2.2; const col = p.nd; return (
  <g transform={`translate(${x},1240) rotate(${s * 0.4})`}><path d="M-30,0 C-10,-240 20,-460 96,-690 L122,-682 C64,-450 44,-230 34,0Z" fill={col} /><path d="M-22,-90 l58,8 M-14,-190 l54,10 M-2,-290 l50,12 M14,-390 l46,14 M36,-490 l40,14 M62,-590 l36,14" stroke={mixC(col, p.li, 0.12)} strokeWidth={6} />
    <g transform={`translate(110,-690) rotate(${s})`} fill={col}>{[-168, -140, -100, -62, -24, 8, 38].map((a, i) => <path key={i} transform={`rotate(${a + Math.sin(f * 0.03 + i) * 1.6})`} d="M0,-14 C110,-66 220,-52 318,34 C262,14 214,6 184,16 C158,0 128,2 108,16 C82,2 40,6 0,16Z" />)}<circle cx={-8} cy={26} r={22} /><circle cx={26} cy={30} r={20} /></g></g>); };
export const _cl = clamp; export const _o = OUT;
