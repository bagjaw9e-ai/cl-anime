// TEMPAT video "suami pengecut" — tempat NYATA flat sederhana tapi jelas (ala adegan rumah/halte di referensi), dirender di layer
// latar (blur tipis + dim ringan dari ShotDef). Warna diambil dari `tone` -> tiap zoom tone bergeser halus, tempat tetap sama.
// Koordinat dunia: lantai (kaki karakter) FLOOR_Y = 1250, area pusat x 0..1080. Atas & bawah layar digelapkan overlay strip (Main).
import React from 'react';
import {FLOOR_Y, Tone, mix, rand} from '../theme';
import {useSid} from './Phone';
import {GlossFloor, Wall} from './PlacesNikah';

const F = FLOOR_Y;
export const TONES = {
  // HOOK (4 tempat beda)
  hkRoom: {top: '#08060C', mid: '#2A1222', floor: '#0E0810', furn: '#30182A', furnHi: '#7A4A6A', glow: '#FF4FA8', accent: '#FF7AC0'},
  hkRoomZ: {top: '#120612', mid: '#48143A', floor: '#16081A', furn: '#46183C', furnHi: '#B05A90', glow: '#FF5AB8', accent: '#FF8AD0'},
  hkStreet: {top: '#050912', mid: '#1C2A44', floor: '#0C1018', furn: '#242E40', furnHi: '#6A7A96', glow: '#9FB8FF', accent: '#FFD27A'},
  hkStreetW: {top: '#070A16', mid: '#26304E', floor: '#0E121C', furn: '#2A3450', furnHi: '#7C8CB0', glow: '#B89FFF', accent: '#FF7AC0'},
  hkHall: {top: '#100C0A', mid: '#3A2C22', floor: '#140E0A', furn: '#4A3628', furnHi: '#B89068', glow: '#FFC98A', accent: '#FFD9A0'},
  hkHallZ: {top: '#140A08', mid: '#4A2A1C', floor: '#180C08', furn: '#5A3424', furnHi: '#D0905C', glow: '#FFAE6A', accent: '#FFC080'},
  hkBath: {top: '#050F12', mid: '#1C4048', floor: '#081418', furn: '#2A5258', furnHi: '#9FD0D4', glow: '#CFF4FF', accent: '#8FE0F0'},
  hkBathZ: {top: '#06101A', mid: '#1E3656', floor: '#08101C', furn: '#26405E', furnHi: '#8FB0E0', glow: '#B8D8FF', accent: '#9FC4FF'},
  // ONE SHOT + BAGIAN 1: potongan rumah malam (navy -> ungu -> merah gelap selama zoom; lalu malam / subuh / kamar mandi)
  dhNavy: {top: '#070B14', mid: '#1A2236', floor: '#0B0F18', furn: '#2A3248', furnHi: '#8A96B4', glow: '#FFD9A0', accent: '#FFC56A'},
  dhPurple: {top: '#0C0716', mid: '#2C1C48', floor: '#120A1C', furn: '#382A58', furnHi: '#A890D8', glow: '#D9A8FF', accent: '#C9A0FF'},
  dhRed: {top: '#12050A', mid: '#3E0E1E', floor: '#14060A', furn: '#46162A', furnHi: '#C05A6A', glow: '#FF4A6A', accent: '#FF5A7A'},
  b1Night: {top: '#080A14', mid: '#202640', floor: '#0C0E18', furn: '#2E3450', furnHi: '#9AA2C4', glow: '#FFD08A', accent: '#FFC56A'},
  b1Warm: {top: '#120C0A', mid: '#3A2A22', floor: '#160E0A', furn: '#4A3828', furnHi: '#D8B088', glow: '#FFC870', accent: '#FFD27A'},
  b1Blue: {top: '#060A16', mid: '#16244A', floor: '#080C1A', furn: '#1E2C56', furnHi: '#7A94D0', glow: '#8FB0FF', accent: '#A8C4FF'},
  b1Dawn: {top: '#0E1428', mid: '#3A4870', floor: '#121628', furn: '#3A4468', furnHi: '#B8C4E8', glow: '#CFE0FF', accent: '#FFC8A0'},
  b1Bath: {top: '#061014', mid: '#1C3A44', floor: '#08121A', furn: '#24464E', furnHi: '#A8D8E0', glow: '#DFF8FF', accent: '#8FE0F0'},
  b1Void: {top: '#05060A', mid: '#14161E', floor: '#06070A', furn: '#1C1E26', furnHi: '#5A5E6A', glow: '#C8CCD8', accent: '#9AA0B0'},
  // BAGIAN 2: ruang konsultasi dokter / klinik (hijau-teal klinik -> biru dingin -> merah redup saat panel layar)
  clinic: {top: '#081214', mid: '#22403E', floor: '#0C1616', furn: '#2E504C', furnHi: '#A8D4CC', glow: '#E6FFF6', accent: '#7FE0CC'},
  clinicBoard: {top: '#0A1418', mid: '#2A4650', floor: '#0E181C', furn: '#345660', furnHi: '#B8DCE4', glow: '#F0FCFF', accent: '#8FD8F0'},
  clinicDeep: {top: '#060A14', mid: '#18243C', floor: '#080C16', furn: '#22304C', furnHi: '#8AA0C8', glow: '#B8CCFF', accent: '#9FB8FF'},
  clinicRed: {top: '#10070C', mid: '#36182A', floor: '#12080E', furn: '#40202E', furnHi: '#C07A90', glow: '#FF8AB0', accent: '#FF6A98'},
  clinicWarm: {top: '#120E0A', mid: '#3A3024', floor: '#140F0A', furn: '#4A3C2C', furnHi: '#D8BC90', glow: '#FFDCA0', accent: '#FFC56A'},
  // BAGIAN 3: ruang makan + ruang keluarga malam (hangat -> dingin biru -> merah -> redup)
  famWarm: {top: '#140C08', mid: '#40281A', floor: '#180E08', furn: '#54341E', furnHi: '#E0A870', glow: '#FFC070', accent: '#FFD27A'},
  famCold: {top: '#060C16', mid: '#18304A', floor: '#08101A', furn: '#1E3650', furnHi: '#8AB4D8', glow: '#BFE0FF', accent: '#9FD0FF'},
  famRed: {top: '#12060A', mid: '#3C1418', floor: '#14070A', furn: '#481C20', furnHi: '#D06A5A', glow: '#FF6A4A', accent: '#FF5A4A'},
  famDim: {top: '#0A0A10', mid: '#24222E', floor: '#0C0C12', furn: '#2E2C38', furnHi: '#8A8698', glow: '#C8B8A0', accent: '#B0A090'},
  famBrain: {top: '#0A0810', mid: '#2A1E30', floor: '#0C0A12', furn: '#342840', furnHi: '#A890B8', glow: '#E0B8FF', accent: '#FF9AC0'},
  // CTA: rumah tampak depan menjelang subuh (navy-ungu -> hangat saat lampu nyala)
  ctaDawn: {top: '#070B1A', mid: '#2A2C50', floor: '#0A0C16', furn: '#2C3046', furnHi: '#8A90B0', glow: '#FFD27A', accent: '#FFC56A'},
  ctaWarm: {top: '#0E0C1C', mid: '#4A3A58', floor: '#100C14', furn: '#3A3448', furnHi: '#C0A8B8', glow: '#FFD48A', accent: '#FFD27A'},
  ctaGold: {top: '#121024', mid: '#5A4460', floor: '#140F16', furn: '#463A50', furnHi: '#E0C0B0', glow: '#FFE0A0', accent: '#FFE27A'},
} satisfies Record<string, Tone>;
export type ToneName = keyof typeof TONES;

/* ---------------- helper kecil ---------------- */
const R: React.FC<{x: number; y: number; w: number; h: number; c: string; rx?: number; op?: number; s?: string; sw?: number}> = ({x, y, w, h, c, rx = 4, op = 1, s, sw = 0}) => (
  <rect x={x} y={y} width={w} height={h} rx={rx} fill={c} opacity={op} stroke={s} strokeWidth={sw} />
);
// jendela malam: langit gelap + bintang/bulan, kusen; dawn 0..1 = langit makin terang (biru subuh -> jingga)
export const NightWindow: React.FC<{x: number; y: number; w: number; h: number; tone: Tone; dawn?: number; curtain?: string; t?: number}> = ({x, y, w, h, tone, dawn = 0, curtain, t = 0}) => {
  const id = useSid('nw');
  const top = mix('#060A18', '#4A6AA8', dawn), bot = mix('#14203C', '#F0B890', dawn);
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top} /><stop offset="1" stopColor={bot} /></linearGradient></defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {dawn < 0.7 && Array.from({length: 7}).map((_, i) => <circle key={i} cx={x + 20 + rand(i * 3 + x) * (w - 40)} cy={y + 16 + rand(i * 7 + y) * h * 0.6} r={2.2} fill="#FFFFFF" opacity={(0.4 + 0.4 * Math.sin(t * 0.1 + i)) * (1 - dawn / 0.7)} />)}
      <circle cx={x + w * 0.72} cy={y + h * 0.28} r={Math.min(w, h) * 0.1} fill="#F4F0E0" opacity={0.85 * (1 - dawn)} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={mix(tone.furn, tone.furnHi, 0.5)} strokeWidth={12} />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={mix(tone.furn, tone.furnHi, 0.5)} strokeWidth={8} />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={mix(tone.furn, tone.furnHi, 0.5)} strokeWidth={8} />
      {curtain && [0, 1].map((k) => <path key={k} d={k ? `M ${x + w + 10} ${y - 20} Q ${x + w - 30} ${y + h * 0.5} ${x + w + 14} ${y + h + 40} L ${x + w + 70} ${y + h + 40} L ${x + w + 70} ${y - 20} Z` : `M ${x - 10} ${y - 20} Q ${x + 30} ${y + h * 0.5} ${x - 14} ${y + h + 40} L ${x - 70} ${y + h + 40} L ${x - 70} ${y - 20} Z`} fill={curtain} />)}
    </g>
  );
};
// pintu kayu tampak depan (dipakai di latar)
const Door: React.FC<{x: number; w?: number; h?: number; tone: Tone; c?: string}> = ({x, w = 220, h = 470, tone, c}) => {
  const d = c ?? mix(tone.furn, '#7A5238', 0.55);
  return (
    <g>
      <R x={x - w / 2 - 16} y={F - h - 16} w={w + 32} h={h + 16} c={mix(d, '#000000', 0.25)} rx={2} />
      <R x={x - w / 2} y={F - h} w={w} h={h} c={d} rx={2} />
      <R x={x - w / 2 + 26} y={F - h + 30} w={w - 52} h={h * 0.36} c={mix(d, '#000000', 0.18)} rx={4} />
      <R x={x - w / 2 + 26} y={F - h * 0.5} w={w - 52} h={h * 0.4} c={mix(d, '#000000', 0.18)} rx={4} />
      <circle cx={x + w / 2 - 30} cy={F - h * 0.48} r={10} fill="#D9B46A" />
    </g>
  );
};

/* ================= HOOK 1: KAMAR GELAP (kasur, jendela tirai, nakas, lampu mati) ================= */
export const PlaceDarkBedroom: React.FC<{tone: Tone; t: number}> = ({tone, t}) => (
  <g>
    <Wall tone={tone} gx={560} gy={950} gr={560} gop={0.45} />
    <NightWindow x={780} y={560} w={300} h={330} tone={tone} t={t} curtain={mix(tone.furn, '#1A0A14', 0.4)} />
    {/* poster & rak */}
    <R x={120} y={600} w={150} h={200} c={mix(tone.furn, tone.furnHi, 0.18)} rx={6} />
    <R x={-120} y={760} w={180} h={14} c={tone.furn} />
    {/* kasur (kepala kasur di kiri) */}
    <R x={-180} y={830} w={60} h={420} c={mix(tone.furn, '#000000', 0.2)} rx={14} />
    <R x={-130} y={1080} w={880} h={170} c={tone.furn} rx={16} />
    <R x={-120} y={1050} w={860} h={56} c={mix(tone.furn, tone.furnHi, 0.4)} rx={22} />
    <ellipse cx={-30} cy={1040} rx={86} ry={30} fill={mix(tone.furnHi, '#FFFFFF', 0.25)} opacity={0.8} />
    {/* nakas + lampu mati + gelas */}
    <R x={790} y={1060} w={150} h={190} c={mix(tone.furn, tone.furnHi, 0.12)} rx={8} />
    <path d="M 830 1060 L 840 960 L 890 960 L 900 1060 Z" fill={mix(tone.furn, tone.furnHi, 0.3)} />
    <R x={857} y={990} w={16} h={70} c={mix(tone.furn, tone.furnHi, 0.25)} />
    <GlossFloor tone={tone} kind="wood" t={t} lights={[{x: 540, c: tone.glow, w: 300, op: 0.22}, {x: 930, c: '#9FB8FF', w: 200, op: 0.12}]} />
  </g>
);

/* ================= HOOK 2: DERETAN RUMAH KOMPLEKS MALAM (puluhan jendela; tiap jendela siluet suami + glow HP) ================= */
// jendela kompleks: posisi [x, y] dunia (urutan nyala = urutan array)
const HOUSES = [-420, -60, 300, 660, 1020, 1380];
export const COMPLEX_WINDOWS: Array<[number, number]> = (() => {
  const w: Array<[number, number]> = [];
  HOUSES.forEach((hx, i) => {
    const two = i % 2 === 0;
    [[-90, 1080], [90, 1080]].forEach(([dx, y]) => w.push([hx + dx, y]));
    if (two) [[-90, 840], [90, 840]].forEach(([dx, y]) => w.push([hx + dx, y]));
    else w.push([hx, 880]);
  });
  // urutan nyala acak tapi tetap (deterministik)
  return w.map((p, i) => ({p, k: rand(i * 4.7 + 2)})).sort((a, b) => a.k - b.k).map((o) => o.p);
})();
export const PlaceComplex: React.FC<{tone: Tone; t: number; lit?: number}> = ({tone, t, lit = 0}) => {
  const id = useSid('cx');
  const n = COMPLEX_WINDOWS.length;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="200" x2="0" y2={F} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.top} /><stop offset="1" stopColor={tone.mid} /></linearGradient></defs>
      <rect x={-1200} y={-400} width={3600} height={F + 400} fill={`url(#${id})`} />
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={-800 + rand(i * 3.3) * 2700} cy={250 + rand(i * 5.1) * 420} r={1.5 + rand(i) * 1.8} fill="#FFFFFF" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 0.05 + i))} />)}
      <circle cx={880} cy={430} r={46} fill="#F2EEDC" opacity={0.9} />
      <circle cx={880} cy={430} r={110} fill="#F2EEDC" opacity={0.08} />
      {/* pepohonan siluet di belakang */}
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={-700 + i * 260} cy={820 + (i % 3) * 20} r={110 + (i % 2) * 40} fill={mix(tone.top, tone.mid, 0.5)} />)}
      {/* rumah-rumah */}
      {HOUSES.map((hx, i) => {
        const two = i % 2 === 0, top = two ? 720 : 800, wc = mix(tone.furn, tone.furnHi, 0.08 + (i % 3) * 0.06);
        return (
          <g key={i}>
            <R x={hx - 170} y={top} w={340} h={F - top} c={wc} rx={2} s={mix(wc, '#000000', 0.4)} sw={4} />
            <path d={`M ${hx - 200} ${top + 4} L ${hx} ${top - 150} L ${hx + 200} ${top + 4} Z`} fill={mix(tone.furn, '#3A2420', 0.5)} stroke={mix(wc, '#000000', 0.5)} strokeWidth={5} />
            <R x={hx - 30} y={F - 150} w={60} h={150} c={mix(wc, '#000000', 0.35)} rx={2} />
            <R x={hx - 190} y={F - 40} w={380} h={40} c={mix(tone.floor, tone.furn, 0.4)} />
          </g>
        );
      })}
      {/* jendela (mati -> nyala pink/biru HP, siluet suami menunduk) */}
      {COMPLEX_WINDOWS.map(([x, y], i) => {
        const on = Math.max(0, Math.min(1, lit * n - i));
        const c = i % 3 === 0 ? '#7AA8FF' : '#FF5AB8';
        return (
          <g key={i}>
            <R x={x - 46} y={y - 56} w={92} h={112} c={mix('#0C0F18', '#1A1A28', 0.5)} s={mix(tone.furn, '#000000', 0.5)} sw={5} rx={2} />
            {on > 0 && (
              <g opacity={on}>
                <R x={x - 46} y={y - 56} w={92} h={112} c={mix('#2A1030', c, 0.35)} rx={2} />
                <ellipse cx={x + 8} cy={y + 10} rx={44} ry={40} fill={c} opacity={0.35 + 0.1 * Math.sin(t * 0.3 + i)} />
                <circle cx={x - 4} cy={y - 10} r={15} fill="#0A0A12" />
                <path d={`M ${x - 30} ${y + 56} Q ${x - 28} ${y + 10} ${x - 4} ${y + 8} Q ${x + 22} ${y + 10} ${x + 24} ${y + 56} Z`} fill="#0A0A12" />
                <R x={x + 10} y={y + 10} w={12} h={20} c={mix(c, '#FFFFFF', 0.5)} rx={2} />
              </g>
            )}
            <line x1={x} y1={y - 56} x2={x} y2={y + 56} stroke={mix(tone.furn, '#000000', 0.5)} strokeWidth={4} />
          </g>
        );
      })}
      {/* jalan + lampu jalan */}
      <rect x={-1200} y={F} width={3600} height={600} fill={tone.floor} />
      <rect x={-1200} y={F + 60} width={3600} height={8} fill={tone.furnHi} opacity={0.12} />
      {[120, 840].map((x) => <g key={x}><R x={x - 6} y={760} w={12} h={490} c={mix(tone.furn, '#000000', 0.3)} /><R x={x - 6} y={760} w={60} h={10} c={mix(tone.furn, '#000000', 0.3)} />
        <ellipse cx={x + 54} cy={776} rx={18} ry={10} fill={tone.accent} /><ellipse cx={x + 54} cy={900} rx={110} ry={160} fill={tone.accent} opacity={0.06} /></g>)}
    </g>
  );
};

/* ================= HOOK 3: LORONG RUMAH (dinding lambris, bingkai foto keluarga, lampu plafon, karpet panjang) ================= */
export const PlaceHallway: React.FC<{tone: Tone; t: number}> = ({tone, t}) => (
  <g>
    <Wall tone={tone} gx={360} gy={800} gr={700} gop={0.4} />
    {/* lambris bawah */}
    <R x={-900} y={1000} w={2900} h={250} c={mix(tone.furn, tone.furnHi, 0.1)} rx={0} />
    <R x={-900} y={996} w={2900} h={10} c={mix(tone.furn, tone.furnHi, 0.35)} rx={0} />
    {Array.from({length: 18}).map((_, i) => <R key={i} x={-880 + i * 170} y={1030} w={140} h={190} c={mix(tone.furn, '#000000', 0.12)} rx={4} />)}
    {/* bingkai foto keluarga */}
    {[[80, 700, 150, 120], [280, 660, 110, 150], [420, 720, 160, 110]].map(([x, y, w, h], i) => (
      <g key={i}><R x={x} y={y} w={w} h={h} c={mix(tone.furn, '#2A1A10', 0.5)} rx={3} /><R x={x + 10} y={y + 10} w={w - 20} h={h - 20} c={mix(tone.glow, tone.mid, 0.6)} rx={2} />
        <circle cx={x + w * 0.4} cy={y + h * 0.45} r={h * 0.12} fill={mix(tone.furn, tone.mid, 0.4)} /><circle cx={x + w * 0.62} cy={y + h * 0.48} r={h * 0.1} fill={mix(tone.furn, tone.mid, 0.4)} /></g>
    ))}
    {/* lampu plafon */}
    <R x={330} y={420} w={8} h={120} c={tone.furn} />
    <path d="M 290 540 L 380 540 L 360 580 L 310 580 Z" fill={mix(tone.furn, tone.furnHi, 0.4)} />
    <ellipse cx={335} cy={600} rx={200} ry={120} fill={tone.glow} opacity={0.12} />
    {/* pintu kamar jauh di kiri */}
    <Door x={-360} tone={tone} />
    <GlossFloor tone={tone} kind="wood" t={t} lights={[{x: 335, c: tone.glow, w: 260, op: 0.2}]} />
    {/* karpet panjang */}
    <path d={`M -500 ${F + 20} L 1500 ${F + 20} L 1700 ${F + 200} L -700 ${F + 200} Z`} fill={mix('#6A2A2A', tone.furn, 0.5)} opacity={0.7} />
  </g>
);
// pintu yang dipakai ngumpet (di DEPAN suami): daun pintu terbuka menghadap kamera, tepi kiri = garis intip
export const HideDoor: React.FC<{tone: Tone; w?: number; h?: number}> = ({tone, w = 300, h = 520}) => {
  const d = mix(tone.furn, '#8A5E40', 0.6);
  return (
    <g>
      <R x={0} y={-h} w={w} h={h} c={d} rx={2} />
      <R x={-10} y={-h} w={16} h={h} c={mix(d, '#000000', 0.35)} rx={2} />
      <R x={34} y={-h + 34} w={w - 68} h={h * 0.36} c={mix(d, '#000000', 0.16)} rx={4} />
      <R x={34} y={-h * 0.5} w={w - 68} h={h * 0.4} c={mix(d, '#000000', 0.16)} rx={4} />
      <circle cx={40} cy={-h * 0.48} r={11} fill="#D9B46A" />
      <R x={w - 6} y={-h - 20} w={30} h={h + 20} c={mix(tone.furn, '#000000', 0.3)} rx={2} />
    </g>
  );
};

/* ================= HOOK 4: CERMIN KAMAR MANDI (dinding keramik, cermin besar + lampu bar, wastafel) ================= */
export const PlaceBathMirror: React.FC<{tone: Tone; t: number}> = ({tone, t}) => (
  <g>
    <Wall tone={tone} gx={540} gy={720} gr={620} gop={0.5} />
    {/* keramik */}
    {Array.from({length: 16}).map((_, i) => <line key={i} x1={-700 + i * 120} y1={300} x2={-700 + i * 120} y2={F} stroke={tone.furnHi} strokeWidth={2} opacity={0.12} />)}
    {Array.from({length: 9}).map((_, i) => <line key={`h${i}`} x1={-900} y1={360 + i * 110} x2={2000} y2={360 + i * 110} stroke={tone.furnHi} strokeWidth={2} opacity={0.12} />)}
    {/* cermin besar */}
    <R x={250} y={520} w={580} h={420} c={mix(tone.mid, tone.glow, 0.22)} rx={18} s={mix(tone.furnHi, '#FFFFFF', 0.3)} sw={10} />
    <path d="M 300 560 L 380 560 L 300 660 Z M 700 900 L 790 790 L 790 900 Z" fill="#FFFFFF" opacity={0.12} />
    {/* lampu bar di atas cermin */}
    <R x={330} y={480} w={420} h={22} c="#F4FAFF" rx={11} />
    <ellipse cx={540} cy={520} rx={360} ry={90} fill={tone.glow} opacity={0.18} />
    {/* rak handuk */}
    <R x={-80} y={760} w={150} h={10} c={tone.furnHi} op={0.6} />
    <R x={-60} y={770} w={110} h={200} c={mix('#D8E4E8', tone.furn, 0.35)} rx={8} />
    <GlossFloor tone={tone} kind="ceramic" t={t} lights={[{x: 540, c: tone.glow, w: 420, op: 0.2}]} />
  </g>
);
// wastafel di DEPAN suami (layer depan): meja wastafel + mangkuk + keran; namaTag jatuh masuk mangkuk (scene)
export const SinkFront: React.FC<{tone: Tone; t: number}> = ({tone}) => (
  <g>
    <R x={-330} y={-250} w={660} h={44} c={mix('#E8EEF2', tone.furnHi, 0.3)} rx={10} />
    <path d="M -180 -210 L 180 -210 L 150 -130 L -150 -130 Z" fill={mix('#F4F8FA', tone.glow, 0.2)} stroke={mix('#9FB0BA', tone.furn, 0.3)} strokeWidth={4} />
    <ellipse cx={0} cy={-226} rx={150} ry={16} fill={mix('#B8C8D0', tone.furn, 0.3)} />
    <R x={-14} y={-300} w={28} h={56} c="#C8D2DA" rx={8} />
    <path d="M -14 -296 Q 30 -320 50 -292" stroke="#C8D2DA" strokeWidth={14} fill="none" strokeLinecap="round" />
    <R x={-300} y={-206} w={600} h={206} c={mix(tone.furn, '#000000', 0.25)} rx={6} />
    <R x={-280} y={-186} w={270} h={170} c={mix(tone.furn, tone.furnHi, 0.1)} rx={6} />
    <R x={10} y={-186} w={270} h={170} c={mix(tone.furn, tone.furnHi, 0.1)} rx={6} />
  </g>
);

/* ================= ONE SHOT + BAGIAN 1: POTONGAN RUMAH (dollhouse): KIRI kamar mandi, KANAN kamar tidur ================= */
// x kamar mandi -230..360, pintu kamar mandi (partisi) 360..440, kamar tidur 440..1320; plafon y 640, atap puncak y 360
export const DH = {bathL: -230, doorX: 400, bedL: 440, bedR: 1320, ceil: 640, toilet: 40, sink: 250, bed: 980, clock: 560, window: 800, bag: 560};
export const PlaceDollhouse: React.FC<{tone: Tone; t: number; bathLight?: number; bedLight?: number; dawn?: number; fan?: number}> = ({tone, t, bathLight = 1, bedLight = 1, dawn = 0, fan = 1}) => {
  const id = useSid('dh');
  const wallOut = mix(tone.furn, '#3A3040', 0.3), roof = mix('#5A3A30', tone.furn, 0.45);
  const bathW = mix('#C8D8E0', tone.mid, 0.55), bedW = mix('#C89A70', tone.mid, 0.6);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2={F} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={tone.top} /><stop offset="1" stopColor={mix(tone.mid, '#F0B890', dawn * 0.4)} /></linearGradient>
        <radialGradient id={`${id}b`} cx="90" cy="700" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#E8F6FF" stopOpacity={0.5 * bathLight} /><stop offset="1" stopColor="#E8F6FF" stopOpacity={0} /></radialGradient>
        <radialGradient id={`${id}r`} cx="1180" cy="1000" r="700" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#FFC870" stopOpacity={0.42 * bedLight} /><stop offset="1" stopColor="#FFC870" stopOpacity={0} /></radialGradient>
      </defs>
      {/* langit malam di luar rumah */}
      <rect x={-1400} y={-600} width={4000} height={F + 600} fill={`url(#${id}s)`} />
      {Array.from({length: 30}).map((_, i) => <circle key={i} cx={-900 + rand(i * 2.7) * 2900} cy={-200 + rand(i * 6.1) * 700} r={1.8 + rand(i) * 1.6} fill="#FFFFFF" opacity={(0.3 + 0.3 * Math.sin(t * 0.06 + i)) * (1 - dawn)} />)}
      {/* atap + dinding luar (potongan) */}
      <path d={`M -330 ${DH.ceil} L 545 360 L 1420 ${DH.ceil} Z`} fill={roof} stroke={mix(roof, '#000000', 0.4)} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M -250 ${DH.ceil - 8} L 545 400 L 1340 ${DH.ceil - 8} Z`} fill={mix(tone.top, tone.furn, 0.4)} />
      <R x={-270} y={DH.ceil} w={1610} h={F - DH.ceil} c={wallOut} rx={0} />
      {/* kamar mandi: keramik putih dingin */}
      <R x={DH.bathL} y={DH.ceil + 20} w={DH.doorX - 40 - DH.bathL} h={F - DH.ceil - 20} c={bathW} rx={0} />
      {Array.from({length: 6}).map((_, i) => <line key={i} x1={DH.bathL} y1={DH.ceil + 120 + i * 90} x2={DH.doorX - 40} y2={DH.ceil + 120 + i * 90} stroke="#FFFFFF" strokeWidth={2} opacity={0.18} />)}
      {Array.from({length: 7}).map((_, i) => <line key={`v${i}`} x1={DH.bathL + 80 + i * 90} y1={DH.ceil + 20} x2={DH.bathL + 80 + i * 90} y2={F} stroke="#FFFFFF" strokeWidth={2} opacity={0.14} />)}
      <rect x={DH.bathL} y={DH.ceil} width={DH.doorX - 40 - DH.bathL} height={F - DH.ceil} fill={`url(#${id}b)`} />
      {/* lampu kamar mandi putih + kipas exhaust */}
      <R x={40} y={DH.ceil + 20} w={110} h={14} c="#F4FAFF" rx={6} op={0.4 + 0.6 * bathLight} />
      <g transform={`translate(${-130},${DH.ceil + 110})`}>
        <circle r={46} fill={mix(bathW, '#000000', 0.25)} stroke="#E8F0F4" strokeWidth={5} />
        <g transform={`rotate(${t * 24 * fan})`}>{[0, 120, 240].map((r) => <ellipse key={r} cx={0} cy={-20} rx={10} ry={20} fill="#E8F0F4" opacity={0.8} transform={`rotate(${r})`} />)}</g>
        <circle r={7} fill="#B8C4CC" />
      </g>
      {/* wastafel kecil + cermin */}
      <R x={DH.sink - 60} y={DH.ceil + 140} w={120} h={150} c={mix(bathW, tone.glow, 0.2)} rx={10} s="#E8F0F4" sw={5} />
      <path d={`M ${DH.sink - 80} ${F - 300} L ${DH.sink + 80} ${F - 300} L ${DH.sink + 60} ${F - 250} L ${DH.sink - 60} ${F - 250} Z`} fill="#F2F6F8" />
      <R x={DH.sink - 12} y={F - 250} w={24} h={250} c="#D6DEE4" />
      {/* kamar tidur: dinding hangat */}
      <R x={DH.bedL} y={DH.ceil + 20} w={DH.bedR - DH.bedL} h={F - DH.ceil - 20} c={bedW} rx={0} />
      <rect x={DH.bedL} y={DH.ceil} width={DH.bedR - DH.bedL} height={F - DH.ceil} fill={`url(#${id}r)`} />
      <NightWindow x={DH.window - 110} y={DH.ceil + 90} w={220} h={220} tone={tone} dawn={dawn} t={t} curtain={mix('#8A5A6A', tone.furn, 0.4)} />
      {/* lampu tidur di nakas kanan */}
      <R x={1220} y={1060} w={90} h={190} c={mix('#6A4A36', tone.furn, 0.4)} rx={6} />
      <path d="M 1236 1060 L 1246 990 L 1286 990 L 1296 1060 Z" fill={mix('#FFE2A8', tone.furn, 0.2)} opacity={0.5 + 0.5 * bedLight} />
      <circle cx={1266} cy={1010} r={120} fill="#FFC870" opacity={0.14 * bedLight} />
      {/* partisi + kusen pintu kamar mandi */}
      <R x={DH.doorX - 40} y={DH.ceil + 20} w={80} h={F - DH.ceil - 20} c={mix(wallOut, '#000000', 0.15)} rx={0} />
      {/* lantai: keramik di kamar mandi, kayu di kamar tidur */}
      <R x={-270} y={F} w={1610} h={30} c={mix(wallOut, '#000000', 0.35)} rx={0} />
      <R x={-1400} y={F + 30} w={4000} h={700} c={tone.floor} rx={0} />
      <line x1={-1400} y1={F + 30} x2={2600} y2={F + 30} stroke={tone.furnHi} strokeWidth={2} opacity={0.15} />
    </g>
  );
};

/* ================= BAGIAN 2: RUANG KONSULTASI DOKTER (meja dokter, papan diagram, lampu periksa, ranjang periksa) ================= */
export const CL = {board: 330, desk: 640, patient: 820, lamp: 1220, bedX: 1500, cabinet: -200};
export const PlaceClinic: React.FC<{tone: Tone; t: number}> = ({tone, t}) => (
  <g>
    <Wall tone={tone} gx={480} gy={820} gr={760} gop={0.38} />
    {/* garis dinding bawah (lambris klinik) */}
    <R x={-900} y={1060} w={3000} h={190} c={mix(tone.furn, tone.furnHi, 0.15)} rx={0} />
    <R x={-900} y={1056} w={3000} h={8} c={tone.furnHi} op={0.3} rx={0} />
    {/* jendela kerai */}
    <R x={720} y={540} w={300} h={320} c={mix(tone.mid, tone.glow, 0.25)} rx={4} />
    {Array.from({length: 11}).map((_, i) => <R key={i} x={720} y={548 + i * 29} w={300} h={16} c={mix(tone.furnHi, tone.mid, 0.4)} rx={2} />)}
    <R x={712} y={532} w={316} h={336} c="none" s={mix(tone.furn, tone.furnHi, 0.5)} sw={10} rx={4} />
    {/* sertifikat & jam */}
    <R x={1100} y={600} w={120} h={90} c={mix(tone.furnHi, '#FFFFFF', 0.3)} rx={4} op={0.7} />
    <circle cx={580} cy={600} r={44} fill={mix(tone.furnHi, '#FFFFFF', 0.4)} stroke={tone.furn} strokeWidth={6} opacity={0.8} />
    {/* lemari obat kiri */}
    <R x={CL.cabinet - 140} y={700} w={280} h={550} c={mix(tone.furn, tone.furnHi, 0.25)} rx={6} />
    {[0, 1, 2].map((r) => <g key={r}><R x={CL.cabinet - 125} y={730 + r * 150} w={250} h={10} c={tone.furn} />
      {Array.from({length: 5}).map((_, i) => <R key={i} x={CL.cabinet - 115 + i * 48} y={680 + r * 150} w={32} h={50 - (i % 2) * 12} c={['#E8F0F0', '#9FD0E0', '#F0C0A0'][(i + r) % 3]} rx={6} op={0.8} />)}</g>)}
    {/* lampu periksa (stand) */}
    <g transform={`translate(${CL.lamp},${F})`}>
      <R x={-6} y={-560} w={12} h={560} c={mix(tone.furn, '#9AA4AC', 0.5)} />
      <ellipse cx={0} cy={-4} rx={70} ry={12} fill={mix(tone.furn, '#000000', 0.3)} />
      <path d="M 0 -560 Q 80 -620 160 -580" stroke={mix(tone.furn, '#9AA4AC', 0.5)} strokeWidth={12} fill="none" />
      <ellipse cx={170} cy={-560} rx={70} ry={40} fill={mix('#DDE4E8', tone.furn, 0.3)} />
      <ellipse cx={170} cy={-540} rx={56} ry={20} fill="#FFFFFF" opacity={0.7 + 0.2 * Math.sin(t * 0.05)} />
      <ellipse cx={170} cy={-380} rx={140} ry={240} fill={tone.glow} opacity={0.08} />
    </g>
    {/* ranjang periksa kanan */}
    <R x={CL.bedX - 220} y={1040} w={440} h={60} c={mix('#E8F0F0', tone.furn, 0.4)} rx={14} />
    <R x={CL.bedX - 220} y={1100} w={440} h={20} c={mix(tone.furn, '#000000', 0.3)} rx={4} />
    {[-200, 190].map((x) => <R key={x} x={CL.bedX + x} y={1120} w={14} h={130} c={mix(tone.furn, '#9AA4AC', 0.4)} />)}
    {/* tanaman */}
    <g transform="translate(1040,1250)"><path d="M -40 0 L -50 -90 L 50 -90 L 40 0 Z" fill={mix('#8A5A3A', tone.furn, 0.4)} />
      {Array.from({length: 7}).map((_, i) => <ellipse key={i} cx={Math.cos(i) * 50} cy={-150 - (i % 3) * 40} rx={24} ry={60} fill={mix('#3E7A5A', tone.furn, 0.4)} transform={`rotate(${-40 + i * 13},${Math.cos(i) * 50},${-150 - (i % 3) * 40})`} />)}</g>
    <GlossFloor tone={tone} kind="ceramic" t={t} lights={[{x: 480, c: tone.glow, w: 380, op: 0.18}, {x: 1390, c: '#FFFFFF', w: 180, op: 0.14}]} />
  </g>
);
// meja dokter (layer depan, tajam): meja kayu + laptop + map + stetoskop kecil
export const DoctorDesk: React.FC<{tone: Tone; w?: number}> = ({tone, w = 520}) => {
  const top = mix('#C8A880', tone.furnHi, 0.35), body = mix('#7A5A40', tone.furn, 0.45);
  return (
    <g>
      <R x={-w / 2} y={-290} w={w} h={26} c={top} rx={6} />
      <R x={-w / 2 + 20} y={-264} w={w - 40} h={264} c={body} rx={4} />
      <R x={-w / 2 + 40} y={-240} w={w * 0.36} h={110} c={mix(body, '#000000', 0.15)} rx={4} />
      <circle cx={-w / 2 + 40 + w * 0.18} cy={-185} r={8} fill={top} />
      <path d={`M ${w * 0.04} -290 L ${w * 0.08} -380 L ${w * 0.34} -380 L ${w * 0.3} -290 Z`} fill="#2A2E38" />
      <path d={`M ${w * 0.08} -372 L ${w * 0.32} -372 L ${w * 0.29} -298 L ${w * 0.06} -298 Z`} fill={mix('#9FD8F0', tone.glow, 0.3)} opacity={0.75} />
      <R x={-w * 0.36} y={-306} w={110} h={16} c="#E8E2D2" rx={3} />
      <R x={-w * 0.34} y={-318} w={100} h={14} c="#7FB0D8" rx={3} />
    </g>
  );
};
export const PatientChair: React.FC<{tone: Tone}> = ({tone}) => {
  const c = mix('#3A4A58', tone.furn, 0.4);
  return (
    <g>
      <R x={-80} y={-150} w={160} h={22} c={mix(c, '#FFFFFF', 0.15)} rx={8} />
      <R x={-70} y={-128} w={12} h={128} c={c} /><R x={58} y={-128} w={12} h={128} c={c} />
      <R x={-80} y={-380} w={20} h={240} c={c} rx={6} /><R x={60} y={-380} w={20} h={240} c={c} rx={6} />
      <R x={-80} y={-380} w={160} h={90} c={mix(c, '#FFFFFF', 0.1)} rx={10} />
    </g>
  );
};

/* ================= BAGIAN 3: RUANG MAKAN + RUANG KELUARGA MALAM ================= */
// ruang makan x -260..640 (meja di 200), ruang keluarga x 700..1800 (sofa 1250, TV 1250 di dinding belakang)
export const FAM = {table: 200, lamp: 200, sofa: 1250, tv: 1250, clock: 760, window: 1650, shelf: -380};
export const PlaceFamily: React.FC<{tone: Tone; t: number; tv?: number}> = ({tone, t, tv = 1}) => {
  const wall = mix(tone.mid, tone.furn, 0.2);
  return (
    <g>
      <Wall tone={tone} gx={FAM.lamp} gy={880} gr={760} gop={0.42} />
      {/* wallpaper bergaris di ruang makan */}
      {Array.from({length: 10}).map((_, i) => <R key={i} x={-300 + i * 96} y={300} w={40} h={F - 300} c={mix(wall, tone.furnHi, 0.06)} rx={0} />)}
      {/* lemari pajangan */}
      <R x={FAM.shelf - 130} y={700} w={260} h={550} c={mix(tone.furn, tone.furnHi, 0.15)} rx={6} />
      {[0, 1, 2].map((r) => <g key={r}><R x={FAM.shelf - 115} y={730 + r * 150} w={230} h={120} c={mix(tone.furn, '#000000', 0.2)} rx={4} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={FAM.shelf - 70 + i * 70} cy={820 + r * 150} rx={22} ry={30} fill={mix(tone.furnHi, '#FFFFFF', 0.2)} opacity={0.6} />)}</g>)}
      {/* lampu gantung meja makan */}
      <R x={FAM.lamp - 4} y={300} w={8} h={300} c={tone.furn} />
      <path d={`M ${FAM.lamp - 110} 680 Q ${FAM.lamp} 560 ${FAM.lamp + 110} 680 Z`} fill={mix(tone.furn, tone.furnHi, 0.45)} />
      <ellipse cx={FAM.lamp} cy={684} rx={100} ry={12} fill={tone.glow} opacity={0.9} />
      <path d={`M ${FAM.lamp - 100} 690 L ${FAM.lamp - 380} ${F} L ${FAM.lamp + 380} ${F} L ${FAM.lamp + 100} 690 Z`} fill={tone.glow} opacity={0.07} />
      {/* sekat ruang + bingkai keluarga */}
      <R x={600} y={500} w={40} h={F - 500} c={mix(tone.furn, '#000000', 0.2)} rx={0} />
      <R x={660} y={300} w={1300} h={F - 300} c={mix(wall, tone.top, 0.25)} rx={0} />
      <circle cx={FAM.clock} cy={640} r={50} fill={mix(tone.furnHi, '#FFFFFF', 0.4)} stroke={tone.furn} strokeWidth={7} />
      <line x1={FAM.clock} y1={640} x2={FAM.clock} y2={606} stroke="#2A2A30" strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 0.5},${FAM.clock},640)`} />
      <line x1={FAM.clock} y1={640} x2={FAM.clock + 22} y2={640} stroke="#2A2A30" strokeWidth={6} strokeLinecap="round" />
      <NightWindow x={FAM.window - 120} y={560} w={240} h={300} tone={tone} t={t} curtain={mix('#6A4A50', tone.furn, 0.4)} />
      {/* TV + rak TV */}
      <R x={FAM.tv - 210} y={640} w={420} h={250} c="#0E1016" rx={10} s={mix(tone.furn, '#000000', 0.3)} sw={8} />
      <R x={FAM.tv - 196} y={654} w={392} h={222} c={mix('#2A3A5A', '#8AB0FF', 0.25 + 0.12 * Math.sin(t * 0.21) * tv)} rx={4} op={0.3 + 0.6 * tv} />
      <ellipse cx={FAM.tv} cy={770} rx={360} ry={220} fill="#8AB0FF" opacity={0.06 * tv} />
      <R x={FAM.tv - 260} y={1110} w={520} h={140} c={mix(tone.furn, tone.furnHi, 0.1)} rx={6} />
      <GlossFloor tone={tone} kind="wood" t={t} lights={[{x: FAM.lamp, c: tone.glow, w: 420, op: 0.22}, {x: FAM.tv, c: '#8AB0FF', w: 300, op: 0.1 * tv}]} />
    </g>
  );
};
// meja makan (layer depan): taplak, piring, gelas, mangkuk lauk; kursi ujung kiri ber-label (scene)
export const DiningTable: React.FC<{tone: Tone; w?: number; t?: number; spoon?: number}> = ({tone, w = 760, t = 0, spoon = 0}) => {
  const wood = mix('#8A5A3A', tone.furn, 0.4), cloth = mix('#F2E8D8', tone.furnHi, 0.25);
  return (
    <g>
      <R x={-w / 2} y={-250} w={w} h={24} c={wood} rx={8} />
      <path d={`M ${-w / 2 + 30} -236 L ${w / 2 - 30} -236 L ${w / 2 - 50} -150 L ${-w / 2 + 50} -150 Z`} fill={cloth} opacity={0.92} />
      {[-w / 2 + 40, w / 2 - 56].map((x) => <R key={x} x={x} y={-230} w={16} h={230} c={mix(wood, '#000000', 0.25)} />)}
      {[-0.3, 0, 0.3].map((k, i) => <g key={i}><ellipse cx={k * w} cy={-256} rx={58} ry={13} fill="#FFFFFF" /><ellipse cx={k * w} cy={-258} rx={38} ry={8} fill={['#E8B060', '#D8D0B8', '#C87A50'][i]} /></g>)}
      <ellipse cx={-0.15 * w} cy={-266} rx={44} ry={18} fill={mix('#E8E0D0', tone.furnHi, 0.2)} />
      {[0.42, -0.44].map((k, i) => <R key={i} x={k * w - 12} y={-300} w={24} h={44} c="#DDEFFF" rx={4} op={0.7} />)}
      {spoon > 0 && <g transform={`translate(${0.18 * w + spoon * 40},${-290 + spoon * spoon * 40}) rotate(${spoon * 140})`}><R x={-3} y={-30} w={6} h={40} c="#C8CCD4" rx={3} /><ellipse cx={0} cy={-34} rx={9} ry={13} fill="#C8CCD4" /></g>}
    </g>
  );
};
export const DiningChair: React.FC<{tone: Tone; back?: boolean}> = ({tone, back = true}) => {
  const c = mix('#6A4430', tone.furn, 0.45);
  return (
    <g>
      {back && <R x={-70} y={-420} w={140} h={200} c={mix(c, '#000000', 0.1)} rx={12} />}
      <R x={-74} y={-160} w={148} h={22} c={mix(c, '#FFFFFF', 0.1)} rx={6} />
      <R x={-66} y={-140} w={12} h={140} c={c} /><R x={54} y={-140} w={12} h={140} c={c} />
    </g>
  );
};

/* ================= CTA: RUMAH TAMPAK DEPAN MENJELANG SUBUH (ala "RUMAH BARU IBU" di referensi) ================= */
// jendela rumah: [x, y, w, h] dunia (urutan nyala = urutan array)
export const HOUSE_WIN: Array<[number, number, number, number]> = [[300, 975, 190, 160], [780, 980, 150, 130], [540, 700, 130, 110], [960, 990, 110, 110]];
export const HF = {door: 540, bin: 1110, lamp: -40};
export const PlaceHouseFront: React.FC<{tone: Tone; t: number; lights?: number[]; dawn?: number}> = ({tone, t, lights = [0, 0, 0, 0], dawn = 0.3}) => {
  const id = useSid('hf');
  const wallC = mix('#4A4E5E', tone.furn, 0.4), roof = mix('#7A4A36', tone.furn, 0.35), edge = '#141820';
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="200" x2="0" y2={F} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={tone.top} /><stop offset="0.65" stopColor={tone.mid} /><stop offset="1" stopColor={mix(tone.mid, '#E89A70', 0.25 + dawn * 0.35)} />
      </linearGradient></defs>
      <rect x={-1300} y={-500} width={3700} height={F + 500} fill={`url(#${id})`} />
      {Array.from({length: 26}).map((_, i) => <circle key={i} cx={-700 + rand(i * 3.7) * 2500} cy={150 + rand(i * 2.9) * 500} r={1.6 + rand(i) * 1.4} fill="#FFFFFF" opacity={(0.25 + 0.3 * Math.sin(t * 0.06 + i)) * (1 - dawn * 0.6)} />)}
      {/* pohon siluet kiri-kanan */}
      {[-260, -120, 1300, 1440].map((x, i) => <g key={i}><R x={x - 10} y={980} w={20} h={270} c={mix(tone.top, '#000000', 0.2)} /><circle cx={x} cy={940} r={130 - (i % 2) * 20} fill={mix(tone.top, tone.mid, 0.3)} /><circle cx={x + 60} cy={880} r={90} fill={mix(tone.top, tone.mid, 0.35)} /></g>)}
      {/* rumah: dinding + atap pelana + outline tebal ala referensi */}
      <R x={160} y={860} w={920} h={390} c={wallC} rx={0} s={edge} sw={8} />
      <path d="M 100 870 L 620 560 L 1140 870" fill={mix(wallC, '#000000', 0.08)} stroke={roof} strokeWidth={34} strokeLinejoin="round" />
      <path d="M 100 870 L 620 560 L 1140 870" fill="none" stroke={edge} strokeWidth={6} strokeLinejoin="round" />
      {/* pintu */}
      <R x={HF.door - 70} y={1010} w={140} h={240} c={mix('#6A4430', tone.furn, 0.35)} rx={2} s={edge} sw={6} />
      <circle cx={HF.door + 45} cy={1130} r={8} fill="#D9B46A" />
      <R x={HF.door - 110} y={1240} w={220} h={14} c={mix(wallC, '#FFFFFF', 0.1)} rx={2} />
      {/* jendela: mati -> nyala kuning hangat + halo */}
      {HOUSE_WIN.map(([x, y, w, h], i) => {
        const on = lights[i] ?? 0;
        return (
          <g key={i}>
            {on > 0 && <ellipse cx={x} cy={y} rx={w * 1.6} ry={h * 1.6} fill="#FFC64A" opacity={0.22 * on} />}
            <R x={x - w / 2} y={y - h / 2} w={w} h={h} c={mix('#1A1E2A', '#FFD23A', on)} rx={2} s={edge} sw={6} />
            {on > 0 && <R x={x - w / 2 + 6} y={y - h / 2 + 6} w={w - 12} h={h * 0.35} c="#FFF2B0" rx={2} op={0.5 * on} />}
            <line x1={x} y1={y - h / 2} x2={x} y2={y + h / 2} stroke={edge} strokeWidth={5} />
          </g>
        );
      })}
      {/* pagar rendah */}
      {Array.from({length: 22}).map((_, i) => { const x = -300 + i * 90; return x > 380 && x < 700 ? null : <R key={i} x={x} y={1150} w={14} h={100} c={mix(tone.furn, '#000000', 0.2)} rx={3} />; })}
      <R x={-300} y={1170} w={680} h={10} c={mix(tone.furn, '#000000', 0.2)} rx={0} /><R x={700} y={1170} w={1300} h={10} c={mix(tone.furn, '#000000', 0.2)} rx={0} />
      {/* lampu jalan kiri */}
      <R x={HF.lamp - 7} y={700} w={14} h={550} c={mix(tone.furn, '#000000', 0.3)} />
      <path d={`M ${HF.lamp} 700 Q ${HF.lamp + 40} 670 ${HF.lamp + 80} 700`} stroke={mix(tone.furn, '#000000', 0.3)} strokeWidth={10} fill="none" />
      <ellipse cx={HF.lamp + 80} cy={712} rx={20} ry={11} fill={tone.accent} opacity={0.5 + 0.5 * (1 - dawn)} />
      {/* jalan */}
      <rect x={-1300} y={F} width={3700} height={700} fill={tone.floor} />
      <rect x={-1300} y={F} width={3700} height={6} fill={tone.furnHi} opacity={0.18} />
    </g>
  );
};
