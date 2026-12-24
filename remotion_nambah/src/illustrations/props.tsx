// Properti flat BARU yang dipegang/ditangkap/diketuk karakter (semua ber-outline tinta tebal). Origin = titik pegang / pusat benda.
import React, {useId} from 'react';
import {FONT, MONO, textW} from '../fonts';
import {C, INK, OUT, STK, clamp, eo, io, lerp, popS, rand} from '../theme';
import {censor} from '../utils/censor';

export const useUid = (p: string) => p + useId().replace(/[^a-zA-Z0-9]/g, '');
const S = {stroke: INK, strokeWidth: OUT, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/* ---------- teks tebal ber-outline ---------- */
export const Txt: React.FC<{x?: number; y?: number; size: number; fill?: string; w?: number; anchor?: 'middle' | 'start' | 'end'; ink?: number; mono?: boolean; children: string}> = ({x = 0, y = 0, size, fill = '#111', w = 800, anchor = 'middle', ink = 0, mono, children}) => (
  <text x={x} y={y + size * 0.35} textAnchor={anchor} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={size} fill={fill} stroke={ink ? INK : undefined} strokeWidth={ink || undefined} paintOrder="stroke fill" strokeLinejoin="round">{censor(children)}</text>
);

/* ---------- stiker label ala referensi: kotak rounded berwarna, outline gelap tebal, bayangan keras, miring ---------- */
export const stickerW = (text: string, size: number) => textW(censor(text), size, 800) + size * 0.95;
export const StickerLabel: React.FC<{text: string; x?: number; y?: number; size?: number; color?: string; rot?: number; t?: number; strike?: number; fill?: string; o?: number}> = ({text, x = 0, y = 0, size = 44, color = STK.biru, rot = -3, t = 99, strike = 0, fill = '#111', o = 1}) => {
  const w = stickerW(text, size), h = size * 1.62, k = popS(t), wob = t < 14 ? Math.sin(t * 1.1) * 4 * (1 - t / 14) : 0;
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot + wob}) scale(${k})`} opacity={o}>
      <rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={size * 0.24} fill={INK} opacity={0.75} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={size * 0.24} fill={color} stroke={INK} strokeWidth={Math.max(6, size * 0.13)} />
      <path d={`M${-w / 2 + size * 0.36},${-h / 2 + size * 0.2} H${w / 2 - size * 0.9}`} stroke="#fff" strokeWidth={size * 0.1} strokeLinecap="round" opacity={0.55} />
      <Txt size={size} fill={fill}>{text}</Txt>
      {strike > 0 ? <g strokeLinecap="round" fill="none">{[[-1, 1], [1, -1]].map(([a], i) => {
        const p = clamp(strike * 2 - i), x0 = -w * 0.46, y0 = a * h * 0.5;
        return p > 0 ? <g key={i}><path d={`M${x0},${y0} L${x0 + w * 0.92 * p},${y0 - 2 * y0 * p}`} stroke={INK} strokeWidth={size * 0.36} /><path d={`M${x0},${y0} L${x0 + w * 0.92 * p},${y0 - 2 * y0 * p}`} stroke="#FF3B47" strokeWidth={size * 0.2} /></g> : null;
      })}</g> : null}
    </g>
  );
};

/* ---------- ledakan komik ---------- */
export const ComicBurst: React.FC<{x?: number; y?: number; r?: number; color?: string; text?: string; size?: number; t?: number; rot?: number}> = ({x = 0, y = 0, r = 90, color = STK.kuning, text, size = 44, t = 99, rot = -6}) => {
  const n = 13, k = popS(t); let d = '';
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, q = i % 2 ? 0.72 : 1 + (rand(i * 3.1) - 0.5) * 0.22; d += `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.35 * q).toFixed(1)},${(Math.sin(a) * r * q).toFixed(1)}`; }
  return k <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}><path d={d + 'Z'} fill={INK} transform="translate(5,8)" opacity={0.7} /><path d={d + 'Z'} fill={color} {...S} />{text ? <Txt size={size}>{text}</Txt> : null}</g>;
};

/* ---------- lencana 18+ & layar sensor (mozaik blur, tanpa gambar orang) ---------- */
export const Badge18: React.FC<{x?: number; y?: number; r?: number}> = ({x = 0, y = 0, r = 26}) => (
  <g transform={`translate(${x},${y})`}><circle r={r} fill="#FF4757" stroke={INK} strokeWidth={r * 0.24} /><circle r={r * 0.78} fill="none" stroke="#fff" strokeWidth={r * 0.1} /><Txt size={r * 0.82} fill="#fff" w={900}>18+</Txt></g>
);
const HUE = [['#E88FA8', '#B667A6', '#F2B79F', '#7A5AA8'], ['#7FA6E8', '#9A7BD6', '#E7A3C4', '#5C6CC0'], ['#F0A56B', '#D86F7E', '#F3D08C', '#A65C8E'], ['#79C7B8', '#5E8FCB', '#C9A3E0', '#4F6FA8']];
export const Mosaic: React.FC<{w: number; h: number; seed?: number; id: string; n?: number; bar?: boolean; badge?: boolean; play?: boolean; f?: number}> = ({w, h, seed = 0, id, n = 5, bar = true, badge = true, play = true, f = 0}) => {
  const cs = w / n, m = Math.ceil(h / cs), pal = HUE[Math.abs(Math.floor(seed)) % 4], cells = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) cells.push(<rect key={`${i}-${k}`} x={-w / 2 + i * cs - 0.6} y={-h / 2 + k * cs - 0.6} width={cs + 1.2} height={cs + 1.2} fill={pal[Math.floor(rand(seed * 17 + i * 3.7 + k * 9.1 + Math.floor(f / 9) * 0.013) * 4)]} opacity={0.75 + 0.25 * rand(i + k * 5 + seed)} />);
  return (
    <g>
      <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.05} /></clipPath>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={pal[1]} />
        <g style={{filter: `blur(${(cs * 0.2).toFixed(1)}px)`}}>{cells}</g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fff" opacity={0.1} />
        {bar ? <g transform="rotate(-8)"><rect x={-w * 0.7} y={-h * 0.085} width={w * 1.4} height={h * 0.17} fill="#0B0B12" /><Txt size={Math.min(h * 0.105, w * 0.17)} fill="#fff" w={800}>SENSOR</Txt></g> : null}
        {play ? <g transform={`translate(${-w * 0.3},${h * 0.38})`}><path d={`M${-w * 0.05},${-w * 0.07} L${w * 0.08},0 L${-w * 0.05},${w * 0.07}Z`} fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /><path d={`M${w * 0.16},0 H${w * 0.52}`} stroke="#fff" strokeWidth={w * 0.045} strokeLinecap="round" opacity={0.6} /><path d={`M${w * 0.16},0 h${w * 0.36 * ((f % 60) / 60)}`} stroke="#FF4757" strokeWidth={w * 0.045} strokeLinecap="round" /></g> : null}
      </g>
      {badge ? <Badge18 x={w * 0.33} y={-h / 2 + w * 0.2} r={w * 0.14} /> : null}
    </g>
  );
};

/* ---------- HP sensor: konten geser ke video berikutnya (swipe 0..n) ---------- */
export const CensorPhone: React.FC<{w?: number; h?: number; swipe?: number; f?: number; on?: number; plus?: number; glow?: string; clean?: React.ReactNode; back?: boolean}> = ({w = 150, h = 280, swipe = 0, f = 0, on = 1, plus = -1, glow = '#FF8FB1', clean, back}) => {
  const id = useUid('ph'), sw = w - 22, sh = h - 26, i = Math.floor(swipe), q = swipe - i;
  return (
    <g>
      {on > 0 ? <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={w * 0.22} fill={glow} opacity={0.3 * on} style={{filter: 'blur(16px)'}} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#3A3F58" {...S} />
      {back ? <g><rect x={-w / 2 + 9} y={-h / 2 + 9} width={w * 0.42} height={w * 0.42} rx={w * 0.1} fill="#2A2E44" stroke={INK} strokeWidth={5} />{[[0.2, 0.2], [0.32, 0.32]].map(([a, b], n) => <circle key={n} cx={-w / 2 + w * a} cy={-h / 2 + w * b} r={w * 0.055} fill="#11131E" stroke="#59608A" strokeWidth={3} />)}</g> : (
        <g>
          <clipPath id={id}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.09} /></clipPath>
          <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.09} fill="#0C0D16" />
          <g clipPath={`url(#${id})`} opacity={on}>
            {clean ?? [0, 1].map((n) => <g key={n} transform={`translate(0,${(n - io(q)) * sh})`}><Mosaic w={sw} h={sh} seed={i + n} id={`${id}m${n}`} f={f} /></g>)}
          </g>
          <rect x={-w * 0.13} y={-h / 2 + 15} width={w * 0.26} height={8} rx={4} fill={INK} />
        </g>
      )}
      <path d={`M${-w / 2 + 6},${-h / 2 + 34} v${h * 0.24}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.35} />
      {plus >= 0 ? <g transform={`translate(${w * 0.62},${-h * 0.42 - eo(plus / 26) * 60})`} opacity={clamp((34 - plus) / 8)}><g transform={`scale(${popS(plus)})`}><circle r={33} fill={STK.kuning} {...S} /><Txt size={31} w={900}>+1</Txt></g></g> : null}
    </g>
  );
};

/* ---------- model otak bermata, jendela roda gigi berputar ---------- */
const gear = (r: number, n: number) => { let d = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, w = Math.PI / n; [[r, -w * 0.55], [r * 1.26, -w * 0.34], [r * 1.26, w * 0.34], [r, w * 0.55]].forEach(([q, o], m) => { d += `${i || m ? 'L' : 'M'}${(Math.cos(a + o) * q).toFixed(1)},${(Math.sin(a + o) * q).toFixed(1)}`; }); } return d + 'Z'; };
export const GearBrain: React.FC<{s?: number; f: number; mood?: 'grin' | 'wink' | 'sweat'; run?: number; glow?: number}> = ({s = 1, f, mood = 'grin', run = 1, glow = 1}) => {
  const id = useUid('gb');
  const B = 'M-128,38 C-160,14 -156,-34 -122,-48 C-126,-88 -84,-116 -50,-102 C-30,-130 24,-134 44,-106 C84,-120 126,-92 122,-54 C158,-38 160,16 126,36 C122,70 84,84 58,70 C40,92 -8,92 -24,72 C-56,92 -116,78 -128,38Z';
  const g = (x: number, y: number, r: number, n: number, c: string, d: number) => <g transform={`translate(${x},${y}) rotate(${f * d * run})`}><path d={gear(r, n)} fill={c} stroke={INK} strokeWidth={5.5} strokeLinejoin="round" /><circle r={r * 0.38} fill="#2A1B3D" stroke={INK} strokeWidth={5} /></g>;
  return (
    <g transform={`scale(${s})`}>
      {glow ? <ellipse cy={-16} rx={176} ry={130} fill="#FFB7D5" opacity={0.3 * glow} style={{filter: 'blur(26px)'}} /> : null}
      <path d="M-10,76 C-6,104 -2,116 -14,132 H36 C30,112 34,96 36,76Z" fill="#E68DB0" {...S} />
      <path d={B} fill="#D97BA6" {...S} strokeWidth={OUT + 1} />
      <clipPath id={id}><path d={B} /></clipPath>
      <g clipPath={`url(#${id})`}><path d={B} fill="#F6A5C6" transform="translate(6,-9) scale(.97)" /></g>
      <path d="M-104,-38 q22,-10 36,8 M-82,-84 q24,2 24,24 M-14,-104 q-8,24 14,30 M58,-94 q-20,16 -4,36 M108,-46 q-24,-2 -28,18 M126,16 q-22,2 -30,-14 M-126,8 q18,10 32,-2 M-60,68 q2,-18 20,-20 M62,62 q-6,-16 -24,-14" fill="none" stroke="#C2608F" strokeWidth={7} strokeLinecap="round" />
      {/* jendela potongan: roda gigi */}
      <path d="M-62,-66 C-30,-92 40,-92 66,-62 C78,-46 70,-26 50,-22 C20,-14 -26,-14 -48,-22 C-72,-30 -78,-52 -62,-66Z" fill="#2A1B3D" {...S} />
      <clipPath id={`${id}w`}><path d="M-62,-66 C-30,-92 40,-92 66,-62 C78,-46 70,-26 50,-22 C20,-14 -26,-14 -48,-22 C-72,-30 -78,-52 -62,-66Z" /></clipPath>
      <g clipPath={`url(#${id}w)`}>{g(-30, -46, 22, 9, STK.kuning, 2.2)}{g(14, -58, 17, 7, '#7FE0D2', -2.83)}{g(50, -40, 19, 8, STK.oranye, 2.55)}</g>
      {/* mata + cengiran */}
      {[-1, 1].map((q) => <g key={q} transform={`translate(${q * 40},16)`}><ellipse rx={18} ry={21 * ((f + 20) % 90 < 4 ? 0.12 : 1)} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={3 * Math.sin(f * 0.05)} cy={2} r={8.5} fill={INK} opacity={(f + 20) % 90 < 4 ? 0 : 1} /></g>)}
      {mood === 'sweat' ? <path d="M-20,52 q10,-10 20,0 t20,0" {...S} strokeWidth={6} fill="none" /> : <path d="M-32,44 Q0,54 32,44 Q28,72 0,73 Q-28,72 -32,44Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      {mood !== 'sweat' ? <path d="M-12,49 V70 M12,49 V70" stroke={INK} strokeWidth={3} /> : null}
      <ellipse cx={-74} cy={34} rx={13} ry={8} fill="#E5548B" opacity={0.6} /><ellipse cx={76} cy={34} rx={13} ry={8} fill="#E5548B" opacity={0.6} />
    </g>
  );
};

/* ---------- badge dopamin: molekul di segi-8 pink bercahaya ---------- */
export const DopamineBadge: React.FC<{s?: number; f: number; label?: boolean; strikeLabel?: React.ReactNode}> = ({s = 1, f, label = true}) => {
  let oct = ''; for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + 0.314; oct += `${i ? 'L' : 'M'}${(Math.cos(a) * 118).toFixed(1)},${(Math.sin(a) * 118).toFixed(1)}`; }
  const atoms: [number, number, string, string, number][] = [[-62, -50, '#FF5D78', 'O', 17], [-84, 8, '#FF5D78', 'O', 17], [70, 44, '#7FC8FF', 'N', 19]];
  const hex = [0, 1, 2, 3, 4, 5].map((i) => [-22 + Math.cos(i * 1.0472 + 0.5236) * 36, -4 + Math.sin(i * 1.0472 + 0.5236) * 36]);
  return (
    <g transform={`scale(${s * (1 + 0.025 * Math.sin(f * 0.2))})`}>
      <circle r={165} fill="#FF7DB0" opacity={0.42} style={{filter: 'blur(26px)'}} />
      <path d={oct + 'Z'} fill="#E84F8F" {...S} strokeWidth={OUT + 1} /><path d={oct + 'Z'} fill="#FF8FBC" transform="translate(4,-5) scale(.88)" /><path d={oct + 'Z'} fill="none" stroke="#FFD3E4" strokeWidth={5} transform="scale(.8)" strokeDasharray="16 12" strokeLinejoin="round" />
      <g stroke={INK} strokeWidth={19} strokeLinecap="round" fill="none"><path d={`M${hex.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z M-53,-22 L-62,-50 M-53,14 L-84,8 M9,14 L34,30 L48,12 L70,44`} /></g>
      <g stroke="#FFF6DC" strokeWidth={8} strokeLinecap="round" fill="none"><path d={`M${hex.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}Z M-53,-22 L-62,-50 M-53,14 L-84,8 M9,14 L34,30 L48,12 L70,44`} /><circle cx={-22} cy={-4} r={17} strokeWidth={5} /></g>
      {atoms.map(([x, y, c, l, r]) => <g key={`${x}`} transform={`translate(${x},${y})`}><circle r={r} fill={c} stroke={INK} strokeWidth={6} /><Txt size={r * 1.15} fill="#fff" w={900}>{l}</Txt></g>)}
      {label ? <StickerLabel text="DOPAMIN" y={92} size={42} color={STK.putih} rot={-3} /> : null}
    </g>
  );
};

/* ---------- panel dua meteran: INGIN penuh berkedip vs PUAS kosong ---------- */
export const TwinGauge: React.FC<{f: number; want?: number; sat?: number; tap?: number; w?: number}> = ({f, want = 1, sat = 0.04, tap = 0, w = 640}) => {
  const G: React.FC<{x: number; v: number; c: string; name: string; hot?: boolean; jig?: number}> = ({x, v, c, name, hot, jig = 0}) => {
    const R = 112, a = (q: number) => Math.PI * (1 + q), pt = (q: number, r: number) => `${(Math.cos(a(q)) * r).toFixed(1)},${(Math.sin(a(q)) * r).toFixed(1)}`;
    const nd = a(clamp(v + (hot ? Math.sin(f * 0.9) * 0.02 : 0) + jig));
    return (
      <g transform={`translate(${x},52)`}>
        <path d={`M${pt(0, R)} A${R},${R} 0 0 1 ${pt(1, R)}`} fill="none" stroke={INK} strokeWidth={52} strokeLinecap="round" />
        <path d={`M${pt(0, R)} A${R},${R} 0 0 1 ${pt(1, R)}`} fill="none" stroke="#454B6B" strokeWidth={36} strokeLinecap="round" />
        <path d={`M${pt(0, R)} A${R},${R} 0 0 1 ${pt(clamp(v), R)}`} fill="none" stroke={c} strokeWidth={36} strokeLinecap="round" opacity={hot ? 0.72 + 0.28 * Math.sin(f * 0.5) : 1} />
        {[0, 0.25, 0.5, 0.75, 1].map((q) => <path key={q} d={`M${pt(q, 78)} L${pt(q, 66)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
        <path d={`M${(Math.cos(nd + 1.57) * 11).toFixed(1)},${(Math.sin(nd + 1.57) * 11).toFixed(1)} L${(Math.cos(nd) * 88).toFixed(1)},${(Math.sin(nd) * 88).toFixed(1)} L${(Math.cos(nd - 1.57) * 11).toFixed(1)},${(Math.sin(nd - 1.57) * 11).toFixed(1)}Z`} fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle r={15} fill={C.cream} stroke={INK} strokeWidth={6} />
        <StickerLabel text={name} y={62} size={40} color={hot ? STK.pink : STK.biru} rot={hot ? -2 : 2} />
      </g>
    );
  };
  const h = 296;
  return (
    <g>
      <rect x={-w / 2 + 6} y={-h / 2 + 12} width={w} height={h} rx={40} fill={INK} opacity={0.7} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill="#2C3150" {...S} strokeWidth={OUT + 1} /><rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} rx={28} fill="none" stroke="#454C74" strokeWidth={5} />
      <path d={`M0,${-h / 2 + 34} V${h / 2 - 34}`} stroke="#454C74" strokeWidth={6} strokeLinecap="round" strokeDasharray="4 18" />
      <G x={-w / 4 + 4} v={want} c="#FF5D8F" name="INGIN" hot /><G x={w / 4 - 4} v={sat} c="#7FC8FF" name="PUAS" jig={tap * 0.05} />
      <circle cx={-26} cy={-h / 2 + 42} r={11} fill={f % 14 < 7 ? '#FF4757' : '#5A2433'} stroke={INK} strokeWidth={5} /><circle cx={26} cy={-h / 2 + 42} r={11} fill="#39405F" stroke={INK} strokeWidth={5} />
    </g>
  );
};

/* ---------- kaca pembesar besar ala lingkaran putih referensi (isi lensa = children, dibesarkan oleh scene) ---------- */
export const BigLens: React.FC<{r?: number; ang?: number; children?: React.ReactNode; tint?: string}> = ({r = 118, ang = 48, children, tint = '#BFE3FF'}) => {
  const id = useUid('ln');
  return (
    <g>
      <g transform={`rotate(${ang})`}><path d={`M0,${r + 6} V${r + 118}`} stroke={INK} strokeWidth={48} strokeLinecap="round" /><path d={`M0,${r + 10} V${r + 32}`} stroke="#E9E6DC" strokeWidth={26} /><path d={`M0,${r + 46} V${r + 116}`} stroke="#C96A3D" strokeWidth={31} strokeLinecap="round" /><path d={`M-7,${r + 50} V${r + 108}`} stroke="#EE9560" strokeWidth={7} strokeLinecap="round" /></g>
      <clipPath id={id}><circle r={r} /></clipPath>
      <g clipPath={`url(#${id})`}><circle r={r} fill="#1A2038" />{children}<circle r={r} fill={tint} opacity={0.13} /><path d={`M${-r * 0.7},${-r * 0.2} L${-r * 0.1},${-r * 0.86} L${r * 0.12},${-r * 0.8} L${-r * 0.6},${r * 0.06}Z`} fill="#fff" opacity={0.26} /></g>
      <circle r={r} fill="none" stroke={INK} strokeWidth={30} /><circle r={r} fill="none" stroke="#fff" strokeWidth={15} /><circle r={r - 13} fill="none" stroke="#B9C4E0" strokeWidth={4} />
    </g>
  );
};

/* ---------- kartu ronde ---------- */
export const RoundCard: React.FC<{n: number; flip?: number; w?: number; h?: number}> = ({n, flip = 1, w = 330, h = 236}) => {
  const col = [STK.hijau, STK.oranye, STK.merah][clamp(n, 1, 3) - 1];
  return (
    <g>
      {[2, 1].map((i) => <rect key={i} x={-w / 2 + i * 7} y={-h / 2 - i * 8} width={w} height={h} rx={22} fill="#D9D3C4" {...S} strokeWidth={6} />)}
      <g transform={`scale(${Math.max(0.03, Math.abs(flip))},1)`}>
        <rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={22} fill={INK} opacity={0.7} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#FFFDF6" {...S} strokeWidth={OUT + 1} />
        <path d={`M${-w / 2 + 6},${-h / 2 + 62} V${-h / 2 + 24} q0,-18 18,-18 H${w / 2 - 24} q18,0 18,18 V${-h / 2 + 62}Z`} fill={col} /><path d={`M${-w / 2},${-h / 2 + 62} H${w / 2}`} stroke={INK} strokeWidth={6} />
        <Txt y={-h / 2 + 35} size={40} w={900}>RONDE</Txt><Txt y={34} size={148} w={900} fill={col} ink={16}>{String(n)}</Txt>
      </g>
    </g>
  );
};

/* ---------- stik game KENDALI ---------- */
export const GamePad: React.FC<{s?: number; f?: number; press?: number}> = ({s = 1, press = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M-34,-52 q-6,-34 14,-44" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M-92,-54 C-60,-66 60,-66 92,-54 C126,-42 142,34 126,66 C114,88 88,80 70,46 C62,32 -62,32 -70,46 C-88,80 -114,88 -126,66 C-142,34 -126,-42 -92,-54Z" fill="#C9C4B6" {...S} strokeWidth={OUT + 1} />
    <path d="M-88,-48 C-58,-59 58,-59 88,-48 C116,-38 132,28 118,58 C108,72 90,66 76,38 C66,20 -66,20 -76,38 C-90,66 -108,72 -118,58 C-132,28 -116,-38 -88,-48Z" fill={C.cream} transform="translate(2,-3) scale(.97)" />
    <path d="M-78,-32 h20 v16 h16 v20 h-16 v16 h-20 v-16 h-16 v-20 h16Z" fill="#454B6B" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={56} cy={-20} r={12} fill={STK.merah} stroke={INK} strokeWidth={5} /><circle cx={82} cy={-4 + press * 3} r={12} fill={STK.biru} stroke={INK} strokeWidth={5} /><circle cx={56} cy={12} r={12} fill={STK.hijau} stroke={INK} strokeWidth={5} />
    <path d="M-12,-26 h24" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <StickerLabel text="KENDALI" y={-104} size={36} color={STK.hijau} rot={-3} />
  </g>
);

/* ---------- kotak tisu ---------- */
export const TissuePack: React.FC<{s?: number; fill?: number; f?: number}> = ({s = 1, fill = 1, f = 0}) => (
  <g transform={`scale(${s})`}>
    {fill > 0.05 ? <g transform={`translate(0,-66) scale(1,${0.55 + 0.45 * fill}) rotate(${Math.sin(f * 0.06) * 2})`}><path d="M-46,6 C-58,-40 -28,-54 -20,-88 C-6,-70 8,-74 22,-94 C28,-62 56,-46 44,6Z" fill="#fff" {...S} /><path d="M-14,-66 C-18,-40 -26,-22 -22,2 M20,-70 C18,-44 26,-20 20,2" stroke="#C6D2E6" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null}
    <path d="M-104,-62 L-84,-84 H84 L104,-62Z" fill="#8FD0F2" {...S} /><ellipse cy={-72} rx={52} ry={8} fill={fill > 0.05 ? '#fff' : '#22304E'} stroke={INK} strokeWidth={5} />
    <rect x={-104} y={-62} width={208} height={112} rx={10} fill="#5AA9DE" {...S} /><path d="M-98,-56 H98 V-30 C60,-6 20,-34 -20,-14 C-54,2 -80,-12 -98,-4Z" fill="#8FD0F2" />
    <rect x={-60} y={-22} width={120} height={48} rx={12} fill="#fff" stroke={INK} strokeWidth={6} /><Txt y={2} size={34} w={900} fill="#2D6CA8">TISU</Txt>
  </g>
);

/* ---------- kartu carousel sensor ---------- */
export const CensorCard: React.FC<{label: string; w?: number; h?: number; seed?: number; color?: string; newT?: number; f?: number; top?: boolean}> = ({label, top, w = 250, h = 340, seed = 0, color = STK.pink, newT = 99, f = 0}) => {
  const id = useUid('cc');
  return (
    <g>
      <rect x={-w / 2 + 5} y={-h / 2 + 9} width={w} height={h} rx={24} fill={INK} opacity={0.65} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill="#FFFDF6" {...S} strokeWidth={OUT + 1} />
      <g transform={`translate(0,${(top ? 1 : -1) * h * 0.07})`}><Mosaic w={w - 34} h={h - 92} seed={seed} id={id} f={f} play={false} /></g>
      <StickerLabel text={label} y={top ? -h / 2 + 32 : h / 2 - 34} size={w * 0.145} color={color} rot={-2} />
      {newT >= 0 ? <g transform={`translate(${top ? w / 2 - 12 : -w / 2 + 14},${top ? h / 2 - 26 : -h / 2 + 8})`}><ComicBurst r={42} color={STK.kuning} text="NEW" size={30} t={newT} rot={-14} /></g> : null}
    </g>
  );
};
export const _ei = lerp;
