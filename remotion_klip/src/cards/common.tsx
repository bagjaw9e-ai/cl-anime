// Elemen bersama kartu konten (gaya "screenshot rapi" ala referensi). Semua teks bahasa Indonesia & fiktif.
import React from 'react';
import {FONT, MONO} from '../fonts';
import {K} from '../klipTheme';
import {bout, cl, eout, hash, lin, ramp} from '../anim';

export type CardProps = {t: number; T: number; d: number; w: number; h: number};

/* ---------------- bingkai kartu: masuk slide-up+fade+rotasi, keluar slide/fade cepat, idle float ---------------- */
export type Enter = 'slide' | 'pin' | 'tape' | 'flash' | 'drop' | 'fromBottom' | 'none';
export const CardShell: React.FC<{
  cx?: number; cy?: number; w: number; h: number; tilt?: number; t: number; exit?: number; enter?: Enter;
  zoom?: {s: number; x: number; y: number}; // zoom isi (titik fokus x,y dalam koordinat kartu)
  bg?: string; radius?: number; noShadow?: boolean; children: React.ReactNode; floatAmt?: number; dim?: number; pins?: number;
}> = ({cx = 540, cy = 775, w, h, tilt = -2, t, exit = -1, enter = 'slide', zoom, bg = 'transparent', radius = 22, noShadow, children, floatAmt = 1, dim = 0, pins = 1}) => {
  const ein = enter === 'none' ? 1 : bout(lin(t, 0, enter === 'drop' ? 0.3 : 0.38), 1.2);
  const fade = enter === 'none' ? 1 : ramp(t, 0, 0.18);
  const ex = exit >= 0 ? eout(lin(exit, 0, 0.22)) : 0;
  const dy = enter === 'fromBottom' ? (1 - ein) * 420 : enter === 'drop' ? (1 - ein) * -90 : (1 - ein) * 130;
  const fl = floatAmt * Math.sin(t * 1.5) * 6, fr = floatAmt * Math.sin(t * 1.05 + 1) * 0.5;
  const rot = tilt + (1 - ein) * (enter === 'drop' ? -6 : 5) + fr;
  const sc = (enter === 'drop' ? 1.12 - 0.12 * ein : 0.95 + 0.05 * ein) * (1 - ex * 0.04);
  const op = fade * (1 - ex);
  const z = zoom ?? {s: 1, x: w / 2, y: h / 2};
  const flash = enter === 'flash' ? Math.max(0, 1 - Math.abs(t - 0.12) / 0.18) : 0;
  return (
    <div style={{position: 'absolute', left: cx - w / 2, top: cy - h / 2 + dy + fl - ex * 70, width: w, height: h, opacity: op,
      transform: `rotate(${rot}deg) scale(${sc})`, transformOrigin: '50% 60%'}}>
      {!noShadow && <div style={{position: 'absolute', inset: 0, borderRadius: radius, boxShadow: '0 30px 60px rgba(0,0,0,0.55), 0 8px 18px rgba(0,0,0,0.4)'}} />}
      <div style={{position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', background: bg}}>
        <div style={{position: 'absolute', width: w, height: h, transform: `translate(${w / 2 - z.x * z.s}px, ${h / 2 - z.y * z.s}px) scale(${z.s})`, transformOrigin: '0 0'}}>
          {children}
        </div>
        {dim > 0 && <div style={{position: 'absolute', inset: 0, background: '#000', opacity: dim}} />}
        {flash > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash * 0.85}} />}
      </div>
      {enter === 'pin' && Array.from({length: pins}).map((_, i) => <Pin key={i} x={pins === 1 ? w / 2 : w * (0.18 + 0.64 * i)} y={18} t={t - i * 0.12} />)}
      {enter === 'tape' && <Tape x={w / 2} y={-6} t={t} />}
    </div>
  );
};

export const Pin: React.FC<{x: number; y: number; t: number; color?: string}> = ({x, y, t, color = '#D9363E'}) => {
  const k = bout(lin(t, 0.15, 0.35), 2);
  return (
    <svg width={80} height={80} style={{position: 'absolute', left: x - 40, top: y - 40, overflow: 'visible', opacity: cl(t / 0.15)}}>
      <g transform={`translate(40,40) scale(${0.4 + 0.6 * k}) translate(0,${(1 - k) * -30})`}>
        <ellipse cx={8} cy={16} rx={16} ry={6} fill="#000" opacity={0.35} />
        <circle cx={0} cy={0} r={17} fill={color} />
        <circle cx={-5} cy={-6} r={6} fill="#fff" opacity={0.45} />
      </g>
    </svg>
  );
};
export const Tape: React.FC<{x: number; y: number; t: number; rot?: number}> = ({x, y, t, rot = -4}) => (
  <div style={{position: 'absolute', left: x - 90, top: y - 18, width: 180, height: 46, background: 'rgba(240,232,205,0.78)',
    transform: `rotate(${rot}deg) scaleX(${eout(lin(t, 0.12, 0.3))})`, boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
    clipPath: 'polygon(0 8%, 4% 0, 9% 10%, 14% 0, 100% 0, 96% 12%, 100% 22%, 97% 100%, 0 100%, 3% 80%)'}} />
);

/* ---------------- primitif SVG ---------------- */
export const Txt: React.FC<{x: number; y: number; s?: number; w?: number; c?: string; a?: 'start' | 'middle' | 'end'; ls?: number; mono?: boolean; op?: number; children: React.ReactNode}> = ({
  x, y, s = 28, w = 600, c = K.ink, a = 'start', ls = 0, mono, op = 1, children,
}) => <text x={x} y={y} fontFamily={mono ? MONO : FONT} fontWeight={w} fontSize={s} fill={c} textAnchor={a} letterSpacing={ls} opacity={op}>{children}</text>;

// baris teks "blur" (placeholder isi yang disamarkan)
export const BlurLine: React.FC<{x: number; y: number; w: number; h?: number; c?: string; op?: number}> = ({x, y, w, h = 14, c = '#9AA4B4', op = 0.55}) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={op} />
);
export const SensorBar: React.FC<{x: number; y: number; w: number; h?: number; rot?: number}> = ({x, y, w, h = 20, rot = 0}) => (
  <rect x={x} y={y} width={w} height={h} fill="#050506" transform={`rotate(${rot},${x + w / 2},${y + h / 2})`} />
);
export const Badge18: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-30} y={-17} width={60} height={34} rx={17} fill="#E5484D" stroke="#fff" strokeWidth={3} />
    <text x={0} y={9} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#fff">18+</text>
  </g>
);
// thumbnail konten 18+: gradasi blob abstrak yang di-blur (tidak ada figur), + sensor bar + badge
export const BlurThumb: React.FC<{x: number; y: number; w: number; h: number; seed: number; id: string; badge?: boolean; bar?: boolean}> = ({x, y, w, h, seed, id, badge = true, bar = true}) => (
  <g transform={`translate(${x},${y})`}>
    <defs>
      <filter id={`${id}-b`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={Math.max(6, w * 0.09)} /></filter>
      <clipPath id={`${id}-c`}><rect width={w} height={h} rx={10} /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-c)`}>
      <rect width={w} height={h} fill={['#5A2340', '#4A2A50', '#6A2A3A', '#3E2448'][Math.floor(hash(seed) * 4)]} />
      <g filter={`url(#${id}-b)`}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={w * (0.2 + hash(seed + i * 3.1) * 0.6)} cy={h * (0.2 + hash(seed + i * 5.7) * 0.6)} rx={w * (0.18 + hash(seed + i) * 0.2)} ry={h * (0.16 + hash(seed + i * 2) * 0.2)}
            fill={['#E89A9A', '#D97AA0', '#F2B48E', '#B76AA8'][Math.floor(hash(seed + i * 9) * 4)]} opacity={0.8} />
        ))}
      </g>
      {bar && <SensorBar x={0} y={h * 0.42} w={w} h={Math.max(14, h * 0.16)} />}
    </g>
    {badge && <Badge18 x={w - 30} y={20} s={Math.min(1, w / 160)} />}
  </g>
);

// stempel karet miring: masuk dengan "slam" (besar -> pas) + guncang
export const Stamp: React.FC<{x: number; y: number; text: string; t: number; color?: string; s?: number; rot?: number; w?: number}> = ({x, y, text, t, color = '#D6303A', s = 1, rot = -12, w}) => {
  if (t < 0) return null;
  const k = lin(t, 0, 0.16);
  const sc = 1.9 - 0.9 * eout(k);
  const ww = w ?? text.length * 38 + 70;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${sc * s})`} opacity={cl(k * 3) * 0.92}>
      <rect x={-ww / 2} y={-46} width={ww} height={92} rx={12} fill="none" stroke={color} strokeWidth={9} />
      <rect x={-ww / 2 + 12} y={-34} width={ww - 24} height={68} rx={6} fill="none" stroke={color} strokeWidth={3} />
      <text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} letterSpacing={4} fill={color}>{text}</text>
      {/* tekstur tinta tak rata */}
      {Array.from({length: 14}).map((_, i) => <circle key={i} cx={-ww / 2 + hash(i * 3.3) * ww} cy={-40 + hash(i * 7.7) * 80} r={2 + hash(i) * 4} fill="#fff" opacity={0.35} />)}
    </g>
  );
};

// stabilo kuning menyapu (k 0..1)
export const Highlighter: React.FC<{x: number; y: number; w: number; h: number; k: number; c?: string}> = ({x, y, w, h, k, c = '#FFE45C'}) => (
  <rect x={x} y={y} width={w * eout(k)} height={h} rx={4} fill={c} opacity={0.75} style={{mixBlendMode: 'multiply'}} />
);
// lingkaran spidol merah digambar (k 0..1)
export const MarkerCircle: React.FC<{cx: number; cy: number; rx: number; ry: number; k: number; c?: string; sw?: number; rot?: number}> = ({cx, cy, rx, ry, k, c = '#E5484D', sw = 7, rot = -8}) => {
  const L = Math.PI * (rx + ry) * 1.12;
  return (
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" transform={`rotate(${rot},${cx},${cy})`}
      strokeDasharray={`${L * cl(k)} ${L}`} />
  );
};
// garis outline teal menyala ala referensi (elemen aktif)
export const TealFocus: React.FC<{x: number; y: number; w: number; h: number; k: number; r?: number}> = ({x, y, w, h, k, r = 10}) => k <= 0 ? null : (
  <g opacity={cl(k)}>
    <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx={r} fill="none" stroke={K.teal} strokeWidth={10} opacity={0.25} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill="rgba(46,196,182,0.10)" stroke={K.teal} strokeWidth={3.5} />
  </g>
);

/* jendela browser ala referensi: titik 3 warna + URL bar */
export const BrowserFrame: React.FC<{w: number; h: number; url: string; dark?: boolean; children?: React.ReactNode}> = ({w, h, url, dark = false, children}) => (
  <g>
    <rect width={w} height={h} rx={20} fill={dark ? '#151A22' : '#FFFFFF'} />
    <rect width={w} height={70} rx={20} fill={dark ? '#1E2530' : '#EEF1F5'} />
    <rect y={50} width={w} height={20} fill={dark ? '#1E2530' : '#EEF1F5'} />
    {['#FF5F57', '#FEBC2E', '#28C840'].map((c, i) => <circle key={c} cx={30 + i * 26} cy={35} r={9} fill={c} />)}
    <rect x={120} y={16} width={w - 150} height={38} rx={19} fill={dark ? '#0E1218' : '#FFFFFF'} stroke={dark ? '#2C3542' : '#D9DEE6'} strokeWidth={2} />
    <path d={`M 142 30 a 6 6 0 0 1 12 0 v 4 h -12 Z`} fill="none" stroke={dark ? '#7A8698' : '#8A94A4'} strokeWidth={2.4} transform="translate(0,2)" />
    <rect x={139} y={35} width={18} height={12} rx={2} fill={dark ? '#7A8698' : '#8A94A4'} />
    <text x={168} y={43} fontFamily={MONO} fontSize={22} fill={dark ? '#C9D1DC' : '#2A303A'}>{url}</text>
    <g transform="translate(0,70)">{children}</g>
  </g>
);

/* mockup HP (layar w x h) */
export const PhoneFrame: React.FC<{w: number; h: number; children?: React.ReactNode; id: string; glow?: string}> = ({w, h, children, id, glow}) => (
  <g>
    <defs><clipPath id={`${id}-scr`}><rect x={14} y={14} width={w - 28} height={h - 28} rx={38} /></clipPath>
      {glow && <radialGradient id={`${id}-g`}><stop offset="0" stopColor={glow} stopOpacity={0.45} /><stop offset="1" stopColor={glow} stopOpacity={0} /></radialGradient>}
    </defs>
    {glow && <ellipse cx={w / 2} cy={h / 2} rx={w * 0.95} ry={h * 0.7} fill={`url(#${id}-g)`} />}
    <rect width={w} height={h} rx={50} fill="#0B0C10" stroke="#3E4352" strokeWidth={5} />
    <g clipPath={`url(#${id}-scr)`}>
      <rect x={14} y={14} width={w - 28} height={h - 28} fill="#101218" />
      <g transform="translate(14,14)">{children}</g>
    </g>
    <rect x={w / 2 - 50} y={24} width={100} height={26} rx={13} fill="#000" />
  </g>
);

// avatar kepala bulat sederhana (dipakai di header chat; bukan karakter baru — ikon UI)
export const AvatarHijab: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r} fill="#E9D4DA" />
    <path d={`M ${-r * 0.62} ${r * 0.9} Q ${-r * 0.75} ${-r * 0.8} 0 ${-r * 0.78} Q ${r * 0.75} ${-r * 0.8} ${r * 0.62} ${r * 0.9} Z`} fill="#C98A9B" />
    <ellipse cx={0} cy={r * 0.02} rx={r * 0.38} ry={r * 0.44} fill="#F1C9A5" />
  </g>
);
export const HeartIcon: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#E5484D'}) => (
  <path transform={`translate(${x},${y}) scale(${s})`} d="M 0 6 C -14 -6 -12 -16 -5 -16 C -2 -16 0 -13 0 -11 C 0 -13 2 -16 5 -16 C 12 -16 14 -6 0 6 Z" fill={c} />
);
// centang dua
export const Checks: React.FC<{x: number; y: number; blue?: boolean}> = ({x, y, blue}) => (
  <g transform={`translate(${x},${y})`} stroke={blue ? '#53BDEB' : '#8A96A6'} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 0 0 L 6 6 L 16 -6" /><path d="M 9 4 L 11 6 L 21 -6" />
  </g>
);

// chip label mono kecil ala referensi (kiri bawah)
export const MonoTag: React.FC<{text: string; op?: number}> = ({text, op = 1}) => (
  <div style={{position: 'absolute', left: 80, top: 1122, padding: '8px 14px', background: 'rgba(14,20,32,0.82)', border: '1.5px solid rgba(143,160,180,0.25)',
    borderRadius: 6, fontFamily: MONO, fontSize: 19, letterSpacing: 3, color: K.mono, opacity: op, textTransform: 'uppercase', whiteSpace: 'pre'}}>{text}</div>
);
