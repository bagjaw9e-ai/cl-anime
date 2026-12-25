// PROPERTI BARU yang dipegang/ditempel/ditindihkan ke karakter. Origin = titik pegang / pusat benda. Konten dewasa SELALU buram + bar sensor + lencana 18+, tanpa gambar orang.
import React from 'react';
import {staticFile} from 'remotion';
import {C, INK, OUT, STK, clamp, eo, io, lerp, popS, rand} from '../theme';
import {ComicBurst, S, StickerLabel, Txt, useUid} from './base';

/* ---------- layar buram: gumpalan warna bergerak + kisi tirai + bar sensor bulat + lencana kotak 18+ ---------- */
const PAL = [['#FF7DB0', '#7A4BC4', '#FFB08A'], ['#C86BE0', '#FF6F8F', '#6A6BE0'], ['#FF9A6B', '#D34F9A', '#8A5AD6'], ['#F26FA8', '#5E7BE6', '#FFC58A']];
export const Tag18: React.FC<{x?: number; y?: number; s?: number; rot?: number}> = ({x = 0, y = 0, s = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-40} y={-28} width={80} height={56} rx={15} fill="#FF3F62" stroke={INK} strokeWidth={7} /><path d="M-26,-17 H12" stroke="#fff" strokeWidth={5} opacity={0.45} strokeLinecap="round" /><Txt y={1} size={35} fill="#fff" w={900}>18+</Txt></g>
);
export const BlurScreen: React.FC<{w: number; h: number; f?: number; seed?: number; bar?: boolean; badge?: boolean; rx?: number}> = ({w, h, f = 0, seed = 0, bar = true, badge = true, rx}) => {
  const id = useUid('bs'), p = PAL[Math.abs(Math.floor(seed)) % 4], m = Math.min(w, h), r = rx ?? m * 0.08, u = m / 200, bw = w * 0.86, bh = Math.max(26, m * 0.2);
  return (
    <g>
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={p[1]} />
        <g style={{filter: `blur(${(m * 0.13).toFixed(1)}px)`}}>
          {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(rand(seed * 5 + i) - 0.5) * w * 0.8 + Math.sin(f * 0.05 + i * 2) * w * 0.12} cy={(rand(seed * 9 + i * 3) - 0.5) * h * 0.8 + Math.cos(f * 0.043 + i) * h * 0.09} rx={w * 0.36} ry={h * 0.24} fill={p[i % 3]} opacity={0.95} />)}
          <ellipse cx={Math.sin(f * 0.07) * w * 0.1} cy={h * 0.05} rx={w * 0.2} ry={h * 0.2} fill="#FFE3D2" opacity={0.75} />
        </g>
        <g stroke="#fff" strokeWidth={2.4 * u} opacity={0.16}>{Array.from({length: Math.ceil(h / (16 * u))}, (_, i) => <path key={i} d={`M${-w / 2},${-h / 2 + i * 16 * u + ((f * 0.5) % (16 * u))} H${w / 2}`} />)}</g>
      </g>
      {bar ? <g transform="rotate(-4)"><rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh * 0.3} fill="#0B0B12" /><Txt size={bh * 0.6} fill="#fff" w={900}>SENSOR</Txt></g> : null}
      {badge ? <Tag18 y={h * 0.31} s={u * 0.98} rot={5} /> : null}
    </g>
  );
};

/* ---------- HP suami: bingkai putih gading, cahaya pink ---------- */
export const HusbandPhone: React.FC<{w?: number; h?: number; f?: number; seed?: number; swipe?: number; on?: number; glow?: string; children?: React.ReactNode; buzz?: number}> = ({w = 150, h = 270, f = 0, seed = 0, swipe = 0, on = 1, glow = '#FF7DB0', children, buzz = 0}) => {
  const id = useUid('hp'), sw = w - 24, sh = h - 28, i = Math.floor(swipe), q = io(swipe - i), bz = buzz ? Math.sin(f * 2.4) * 3.2 * buzz : 0;
  return (
    <g transform={`translate(${bz},0) rotate(${bz * 0.7})`}>
      {on > 0 ? <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={w * 0.24} fill={glow} opacity={0.42 * on} style={{filter: 'blur(17px)'}} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.17} fill="#CFC6DB" {...S} /><rect x={-w / 2 + 5} y={-h / 2 + 4} width={w - 13} height={h - 14} rx={w * 0.14} fill="#F4EFFA" />
      <clipPath id={id}><rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.1} /></clipPath>
      <rect x={-sw / 2} y={-sh / 2} width={sw} height={sh} rx={w * 0.1} fill="#11121E" stroke={INK} strokeWidth={5} />
      <g clipPath={`url(#${id})`} opacity={on}>{children ?? [0, 1].map((n) => <g key={n} transform={`translate(0,${(n - q) * sh})`}><BlurScreen w={sw} h={sh} f={f} seed={seed + i + n} rx={2} /></g>)}</g>
      <circle cy={-h / 2 + 24} r={w * 0.035 + 2} fill={INK} />
      <path d={`M${-sw / 2 + 12},${-sh / 2 + sh * 0.3} L${-sw / 2 + sw * 0.34},${-sh / 2 + 8}`} stroke="#fff" strokeWidth={w * 0.05} strokeLinecap="round" opacity={0.28} />
    </g>
  );
};

/* ---------- kue pengantin 3 tingkat + meja bertaplak ---------- */
export const WeddingCake: React.FC<{s?: number; f?: number; cut?: number}> = ({s = 1, f = 0, cut = 0}) => {
  const tier = (y: number, w: number, h: number, c: string) => (
    <g key={y}><path d={`M${-w / 2},${y - h} H${w / 2} V${y} Q0,${y + 16} ${-w / 2},${y}Z`} fill="#FFFDF6" {...S} /><path d={`M${w * 0.2},${y - h + 5} H${w / 2 - 6} V${y - 3} Q${w * 0.35},${y + 5} ${w * 0.2},${y + 7}Z`} fill="#E9DCC6" />
      <path d={`M${-w / 2},${y - h} ${Array.from({length: Math.round(w / 34)}, (_, i) => { const n = Math.round(w / 34), a = w / n; return `q${a / 2},${22 + (i % 2) * 9} ${a},0`; }).join(' ')}Z`} fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><ellipse cy={y - h} rx={w / 2} ry={13} fill={c} stroke={INK} strokeWidth={6} /></g>
  );
  return (
    <g transform={`scale(${s})`}>
      <ellipse cy={8} rx={176} ry={20} fill="#D9B45A" {...S} />{tier(0, 290, 96, '#FFC3D6')}{tier(-96, 206, 86, '#FFE2A6')}{tier(-182, 124, 74, '#FFC3D6')}
      {[-100, -34, 34, 100].map((x) => <circle key={x} cx={x} cy={-30} r={9} fill="#FF7D9E" stroke={INK} strokeWidth={4.5} />)}{[-62, 0, 62].map((x) => <circle key={x} cx={x} cy={-124} r={8} fill="#FF7D9E" stroke={INK} strokeWidth={4.5} />)}
      <g transform={`translate(0,-282) scale(${1 + 0.05 * Math.sin(f * 0.18)})`}><path d="M0,22 C-34,2 -26,-28 -8,-22 C-3,-20 0,-15 0,-11 C0,-15 3,-20 8,-22 C26,-28 34,2 0,22Z" fill="#FF5D78" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>
      {cut > 0 ? <path d={`M66,-92 L74,${lerp(-92, 6, cut)}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /> : null}
    </g>
  );
};
export const CakeKnife: React.FC = () => <g><path d="M-9,18 C-15,90 -15,150 0,196 C15,150 13,90 9,18Z" fill="#DCE6F2" {...S} /><path d="M-2,30 C-6,90 -6,140 0,176" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" /><rect x={-13} y={-50} width={26} height={76} rx={11} fill={C.gold} {...S} /><path d="M-13,6 q-18,14 -26,40 M13,6 q18,14 22,36" stroke="#FFF6E6" strokeWidth={11} fill="none" strokeLinecap="round" /></g>;

/* ---------- kartu identitas: kolom STATUS dicap dari LAJANG jadi MENIKAH (st = progres cap 0..1) ---------- */
export const StatusIdCard: React.FC<{s?: number; st?: number}> = ({s = 1, st = 1}) => {
  const k = st <= 0 ? 0 : st < 0.45 ? lerp(2.2, 0.94, eo(st / 0.45)) : lerp(0.94, 1, io((st - 0.45) / 0.55));
  return (
    <g transform={`scale(${s})`}>
      <rect x={-205 + 7} y={-132 + 11} width={410} height={264} rx={24} fill={INK} opacity={0.65} /><rect x={-205} y={-132} width={410} height={264} rx={24} fill="#EAF4F4" {...S} strokeWidth={OUT + 1} />
      <path d="M-200,-78 V-108 q0,-19 19,-19 H181 q19,0 19,19 V-78Z" fill="#4FB3B8" /><path d="M-205,-78 H205" stroke={INK} strokeWidth={6} /><Txt y={-102} size={29} w={900}>KARTU IDENTITAS</Txt>
      <rect x={-184} y={-56} width={112} height={140} rx={13} fill="#FFB36B" stroke={INK} strokeWidth={6} /><path d="M-176,80 C-172,36 -150,30 -128,30 C-106,30 -84,36 -80,80Z" fill={C.navy} stroke={INK} strokeWidth={5} /><ellipse cx={-128} cy={2} rx={30} ry={33} fill={C.skin} stroke={INK} strokeWidth={5} /><path d="M-162,2 C-166,-44 -96,-52 -94,2 C-104,-12 -118,-16 -132,-14 C-146,-12 -154,-8 -162,2Z" fill={C.hair} stroke={INK} strokeWidth={4} /><path d="M-140,6 v3 M-117,6 v3 M-136,19 q8,6 16,0" stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d="M-50,-40 H150 M-50,-14 H96" stroke="#B4CACC" strokeWidth={13} strokeLinecap="round" />
      <Txt x={-52} y={24} size={26} anchor="start" fill="#41636A">STATUS</Txt><rect x={-54} y={44} width={236} height={62} rx={12} fill="#fff" stroke={INK} strokeWidth={5} /><Txt x={64} y={76} size={38} w={900} fill={st > 0.4 ? '#A9B4B8' : '#111'}>LAJANG</Txt>
      {st > 0.4 ? <path d="M-14,76 H142" stroke="#FF3B47" strokeWidth={8} strokeLinecap="round" /> : null}
      {k > 0 ? <g transform={`translate(66,70) rotate(-9) scale(${k})`} opacity={clamp(st * 4)}><rect x={-124} y={-37} width={248} height={74} rx={12} fill="#FFE9EC" stroke="#E23B4A" strokeWidth={9} /><Txt y={1} size={45} w={900} fill="#E23B4A">MENIKAH</Txt></g> : null}
    </g>
  );
};

/* ---------- laptop tampak 3/4: away 0 = layar ke penonton, 1 = diputar menjauh (kelihatan punggung) ---------- */
export const BlurLaptop: React.FC<{s?: number; f?: number; away?: number; scroll?: number}> = ({s = 1, f = 0, away = 0, scroll = 0}) => {
  const th = away * 2.45, cx = Math.cos(th), front = cx > 0, sk = lerp(-7, 9, away), w = 330, h = 226;
  return (
    <g transform={`scale(${s})`}>
      {front ? <ellipse cx={0} cy={-120} rx={230 * Math.max(0.3, cx)} ry={150} fill="#FF7DB0" opacity={0.3 * cx} style={{filter: 'blur(26px)'}} /> : null}
      <path d={`M${-178 + away * 30},0 L${178 - away * 10},0 L${206 - away * 40},34 L${-206 + away * 40},34Z`} fill="#8E95AE" {...S} /><path d={`M${-206 + away * 40},34 H${206 - away * 40} v13 q0,6 -8,6 H${-198 + away * 40} q-8,0 -8,-6Z`} fill="#5F6580" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M-120,14 H120" stroke="#5F6580" strokeWidth={10} strokeDasharray="16 9" />
      <g transform={`translate(0,-4) scale(${Math.max(0.16, Math.abs(cx))},1) skewY(${sk})`}>
        <rect x={-w / 2} y={-h - 8} width={w} height={h + 8} rx={17} fill={front ? '#3E4460' : '#A9B0C8'} {...S} strokeWidth={OUT + 1} />
        {front ? <g transform={`translate(0,${-h / 2 - 5})`}><BlurScreen w={w - 32} h={h - 24} f={f + scroll * 40} seed={1 + Math.floor(scroll)} rx={8} /></g> : <g><path d={`M${-w / 2 + 14},${-h + 14} H${w / 2 - 60}`} stroke="#D7DCEA" strokeWidth={8} strokeLinecap="round" /><circle cy={-h / 2} r={24} fill="#8E95AE" stroke={INK} strokeWidth={6} /></g>}
      </g>
    </g>
  );
};

/* ---------- stiker BERAT: label tebal 3D ---------- */
export const HeavySticker: React.FC<{text: string; size?: number; color?: string; t?: number}> = ({text, size = 92, color = STK.ungu, t = 99}) => {
  const w = text.length * size * 0.74 + size * 0.9, h = size * 1.7, d = 34;
  return t < 0 ? null : (
    <g><path d={`M${-w / 2},${-h / 2} l${d},${-d * 0.8} H${w / 2 + d} V${h / 2 - d * 0.8} l${-d},${d * 0.8}Z`} fill="#7A5CC0" {...S} strokeWidth={OUT + 1} /><path d={`M${w / 2},${-h / 2} l${d},${-d * 0.8}`} stroke={INK} strokeWidth={7} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={color} {...S} strokeWidth={OUT + 1} /><path d={`M${-w / 2 + 22},${-h / 2 + 19} H${w / 2 - 70}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><Txt y={3} size={size} w={900}>{text}</Txt>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <circle key={`${a}${b}`} cx={a * (w / 2 - 19)} cy={b * (h / 2 - 19)} r={7} fill="#5A3F9A" stroke={INK} strokeWidth={4} />)}</g>
  );
};

/* ---------- folder bercahaya RAHASIA (isi menyembul: buram + 18+) ---------- */
export const SecretFolder: React.FC<{s?: number; f?: number; open?: number}> = ({s = 1, f = 0, open = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={220} ry={176} fill="#FF7DB0" opacity={0.42 + 0.1 * Math.sin(f * 0.15)} style={{filter: 'blur(28px)'}} />
    <path d="M-168,-96 q0,-18 18,-18 H-62 l26,28 H150 q18,0 18,18 V104 H-168Z" fill="#D98A3E" {...S} strokeWidth={OUT + 1} />
    <g transform={`translate(6,${lerp(-10, -64, open)}) rotate(4)`}><rect x={-122} y={-86} width={244} height={170} rx={12} fill="#fff" {...S} /><BlurScreen w={218} h={146} f={f} seed={2} rx={8} badge={false} /></g><g transform={`translate(112,${lerp(-60, -136, open)})`}><Tag18 s={0.96} rot={8} /></g>
    <path d="M-184,-24 q-2,-16 16,-16 H168 q18,0 16,16 L166,92 q-3,18 -20,18 H-146 q-17,0 -20,-18Z" fill="#FFB95E" {...S} strokeWidth={OUT + 1} /><path d="M-160,-22 H120" stroke="#FFE2AE" strokeWidth={8} strokeLinecap="round" />
    <StickerLabel text="RAHASIA" y={38} size={52} color={STK.merah} rot={-3} />
  </g>
);

/* ---------- payung tertutup (dipegang di gagang, ujung di lantai) ---------- */
export const ClosedUmbrella: React.FC<{f?: number}> = ({f = 0}) => (
  <g>
    <path d="M0,-66 V20" stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d="M0,-66 C0,-112 46,-112 46,-76" stroke={INK} strokeWidth={28} strokeLinecap="round" fill="none" /><path d="M0,-66 V20" stroke="#9A6A3C" strokeWidth={9} strokeLinecap="round" /><path d="M0,-66 C0,-112 46,-112 46,-76" stroke="#C98F4A" strokeWidth={13} strokeLinecap="round" fill="none" />
    <path d="M-17,20 H17 C38,66 40,120 24,176 L6,268 H-6 L-24,176 C-40,120 -38,66 -17,20Z" fill="#B63A52" {...S} strokeWidth={OUT + 1} /><path d="M-8,26 C-22,84 -16,150 -4,250 M10,26 C24,84 18,150 4,250" stroke="#8A2540" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M-24,60 C-28,96 -26,130 -18,166" stroke="#E8788C" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M-31,122 Q0,136 31,122" stroke={INK} strokeWidth={15} fill="none" /><path d="M-31,122 Q0,136 31,122" stroke="#FFD98A" strokeWidth={6} fill="none" /><path d="M0,268 V300" stroke={INK} strokeWidth={15} strokeLinecap="round" /><path d="M0,272 V297" stroke="#D7DCEA" strokeWidth={5} strokeLinecap="round" />
    {[0, 1].map((i) => { const u = ((f + i * 25) % 50) / 50; return <path key={i} transform={`translate(${i ? 12 : -10},${220 + u * 74})`} opacity={1 - u} d="M0,-9 C6,0 6,5 3,8 C1,10 -1,10 -3,8 C-6,5 -6,0 0,-9Z" fill="#A9E4FF" stroke={INK} strokeWidth={3} />; })}
  </g>
);

/* ---------- hati menyala yang retak (crack 0..1) ---------- */
export const CrackedHeart: React.FC<{s?: number; f?: number; crack?: number; glow?: number}> = ({s = 1, f = 0, crack = 1, glow = 1}) => {
  const p = 'M0,74 C-112,6 -88,-86 -30,-72 C-12,-68 0,-52 0,-38 C0,-52 12,-68 30,-72 C88,-86 112,6 0,74Z', id = useUid('ch'), z = 'L-10,-22 L14,-2 L-12,18 L8,40 L0,74', g = crack * 7;
  return (
    <g transform={`scale(${s * (1 + 0.045 * Math.sin(f * 0.24))})`}>
      <ellipse rx={150} ry={130} fill="#FF4F78" opacity={0.55 * glow} style={{filter: 'blur(30px)'}} />
      <clipPath id={`${id}l`}><path d={`M0,-90 V-38 ${z} V120 H-140 V-120 H0Z`} /></clipPath><clipPath id={`${id}r`}><path d={`M0,-90 V-38 ${z} V120 H140 V-120 H0Z`} /></clipPath>
      {(['l', 'r'] as const).map((q) => <g key={q} transform={`translate(${q === 'l' ? -g : g},${crack * 2}) rotate(${(q === 'l' ? -1 : 1) * crack * 5})`}><g clipPath={`url(#${id}${q})`}><path d={p} fill={q === 'l' ? '#FF6F8C' : '#E8456A'} {...S} strokeWidth={OUT + 1} /></g><path d={`M0,-38 ${z}`} stroke={INK} strokeWidth={6 * clamp(crack * 3)} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>)}
      <path d="M-66,-22 C-66,-44 -52,-54 -38,-52" stroke="#FFD0D8" strokeWidth={11} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- kartu definisi ala widget: BETRAYAL TRAUMA ---------- */
export const DefinitionCard: React.FC<{s?: number; f?: number; line?: number}> = ({s = 1, f = 0, line = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-190 + 7} y={-190 + 11} width={380} height={380} rx={30} fill={INK} opacity={0.65} /><rect x={-190} y={-190} width={380} height={380} rx={30} fill="#FBF6FF" {...S} strokeWidth={OUT + 1} />
    <path d="M-185,-62 V-160 q0,-25 25,-25 H160 q25,0 25,25 V-62Z" fill={STK.ungu} /><path d="M-190,-62 H190" stroke={INK} strokeWidth={7} /><Txt y={-146} size={49} w={900}>BETRAYAL</Txt><Txt y={-95} size={49} w={900}>TRAUMA</Txt>
    <g transform="translate(0,22)"><CrackedHeart s={0.78} f={f} crack={1} glow={0.6} /></g>
    <g opacity={clamp(line * 2)} transform={`translate(0,${(1 - eo(line)) * 16})`}><Txt y={118} size={33}>dikhianati</Txt><Txt y={156} size={33}>orang terdekat</Txt></g>
  </g>
);

/* ---------- spidol merah ---------- */
export const RedMarker: React.FC = () => <g><rect x={-15} y={-58} width={30} height={120} rx={10} fill="#E23B4A" {...S} /><path d="M-7,-40 V40" stroke="#FF9AA4" strokeWidth={6} strokeLinecap="round" /><path d="M-15,-58 L-9,-78 H9 L15,-58Z" fill="#F4EFE4" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d="M-7,-78 L-4,-94 H6 L7,-78Z" fill="#FF3B47" stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>;

/* ---------- HP bersih: profil PMO SAVIOR + tombol LINK DI BIO (logo = assets/pmo_savior.png, gambar CTA terkunci) ---------- */
export const CleanPhone: React.FC<{w?: number; h?: number; f?: number; press?: number}> = ({w = 260, h = 460, f = 0, press = 0}) => {
  const u = w / 260, pulse = 0.5 + 0.5 * Math.sin(f * 0.16);
  return (
    <g>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={64 * u} fill="#FFD25E" opacity={0.5} style={{filter: 'blur(24px)'}} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={42 * u} fill="#CFC6DB" {...S} strokeWidth={OUT + 1} /><rect x={-w / 2 + 6} y={-h / 2 + 5} width={w - 16} height={h - 16} rx={36 * u} fill="#F4EFFA" />
      <g transform={`scale(${u})`}>
        <rect x={-115} y={-214} width={230} height={428} rx={26} fill="#FFFDF6" stroke={INK} strokeWidth={5} /><circle cy={-198} r={6} fill={INK} />
        <rect x={-100} y={-178} width={200} height={150} rx={20} fill="#0B0B12" stroke={INK} strokeWidth={6} /><svg x={-95} y={-168} width={190} height={130} viewBox="248 330 505 343" preserveAspectRatio="xMidYMid meet"><image href={staticFile('pmo_savior.png')} width={1000} height={1000} /></svg>
        <Txt y={8} size={29} w={900}>PMO SAVIOR</Txt><path d="M-74,40 H74 M-52,62 H52" stroke="#D9D0C0" strokeWidth={11} strokeLinecap="round" />
        {[-68, 0, 68].map((x) => <rect key={x} x={x - 27} y={84} width={54} height={30} rx={10} fill="#EFE7D8" stroke={INK} strokeWidth={4.5} />)}
        <g transform={`translate(0,164) scale(${1 + 0.035 * pulse - press * 0.07})`}><rect x={-102} y={-32} width={204} height={64} rx={32} fill="#FFC53D" opacity={0.35 + 0.4 * pulse} style={{filter: 'blur(10px)'}} /><rect x={-100} y={-28} width={200} height={58} rx={29} fill="#FFC53D" stroke={INK} strokeWidth={6} /><path d="M-72,-15 H40" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" /><Txt y={2} size={28} w={900}>LINK DI BIO</Txt></g>
      </g>
    </g>
  );
};
/** kilau kecil komik untuk aksen gerak */
export const Glint: React.FC<{t: number; s?: number; c?: string}> = ({t, s = 1, c = '#fff'}) => { const k = popS(t, 8) * s * clamp((26 - t) / 8); return k <= 0 ? null : <path transform={`scale(${k}) rotate(${t * 3})`} d="M0,-34 L8,-8 L34,0 L8,8 L0,34 L-8,8 L-34,0 L-8,-8Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />; };
export const _burst = ComicBurst;
