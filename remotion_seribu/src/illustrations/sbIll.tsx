// ILUSTRASI BARU video "seribu adegan" — semua literal sesuai narasi, gaya gelap + objek dibahas paling terang (glow sumber cahayanya sendiri).
// 18+ HANYA SensorCard (blur + sensor bar + badge 18+). Tanpa orang selain karakter pria: orang lain = bayangan / suara / benda.
import React from 'react';
import {useSid} from '../components/Phone';
import {ScanBrain, ScanFilm} from '../components/ScanFilm';
import {LED_ON, LedDigits as LedDigitsLite} from '../components/Led';

const F = 'Poppins';
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (x: number) => { const c = cl(x); return c * c * (3 - 2 * c); };
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const eob = (x: number) => { const c = cl(x), s = 1.6; return 1 + (s + 1) * Math.pow(c - 1, 3) + s * Math.pow(c - 1, 2); }; // ease-out-back

/* ======================= 18+ : kartu layar blur + sensor bar + badge (desain BARU: bingkai neon koral, badge bulat) ======================= */
export const SensorCard: React.FC<{w: number; h: number; t: number; seed?: number; badge?: number; label?: string; glow?: number}> = ({w, h, t, seed = 1, badge = 1, label, glow = 1}) => {
  const id = useSid('sc');
  const pal = ['#C2456E', '#E07A5F', '#8E3B8A', '#F2A07B', '#A23B5E'];
  const bs = Math.max(0.5, Math.min(w, h) / 120);
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(w, h) * 0.08} /></clipPath>
        <filter id={`${id}f`} x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={Math.max(5, w * 0.09)} /></filter>
      </defs>
      {glow > 0 && [1.35, 1.15].map((k, i) => <rect key={i} x={(-w / 2) * k} y={(-h / 2) * k} width={w * k} height={h * k} rx={Math.min(w, h) * 0.14} fill="#FF6B7A" opacity={glow * (0.07 + i * 0.06)} />)}
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#5A2440" />
        <g filter={`url(#${id}f)`}>
          {Array.from({length: 5}).map((_, i) => (
            <ellipse key={i} cx={(rnd(seed + i) - 0.5) * w * 0.8 + Math.sin(t * 0.05 + i) * w * 0.06} cy={(rnd(seed * 3 + i) - 0.5) * h * 0.8 + Math.cos(t * 0.04 + i) * h * 0.05}
              rx={w * (0.22 + rnd(i + seed) * 0.16)} ry={h * (0.16 + rnd(i * 2 + seed) * 0.12)} fill={pal[(i + seed) % pal.length]} />
          ))}
        </g>
        <rect x={-w / 2} y={-h * 0.09} width={w} height={h * 0.18} fill="#050507" />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(w, h) * 0.08} fill="none" stroke="#FF8A7A" strokeWidth={Math.max(1.5, w * 0.02)} opacity={0.85} />
      {badge > 0 && (
        <g transform={`translate(${w / 2 - 20 * bs},${-h / 2 + 20 * bs}) scale(${bs * badge})`}>
          <circle r={17} fill="#E8202E" stroke="#FFFFFF" strokeWidth={2.6} />
          <text y={5.5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={14} fill="#FFFFFF">18+</text>
        </g>
      )}
      {label && (
        <g transform={`translate(0,${h / 2 + 24 * bs})`}>
          <rect x={-label.length * 9 * bs - 14 * bs} y={-15 * bs} width={label.length * 18 * bs + 28 * bs} height={30 * bs} rx={6 * bs} fill="#0B0D14" stroke="#FFFFFF" strokeWidth={2} />
          <text y={7 * bs} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={19 * bs} letterSpacing={3 * bs} fill="#FFFFFF">{label}</text>
        </g>
      )}
    </g>
  );
};

/* ---------- tumpukan layar-layar kecil di atas kepala: n = jumlah yang sudah muncul (0..14), pecah = 0..1 (jadi debu cahaya) ---------- */
const STACK = Array.from({length: 16}).map((_, i) => {
  const a = rnd(i * 3.3) * Math.PI * 2, r = 40 + Math.sqrt((i + 1) / 16) * 250;
  return {x: Math.cos(a) * r * 1.15, y: Math.sin(a) * r * 0.46 - i * 3, w: 92 + rnd(i * 7.1) * 60, rot: (rnd(i * 5.5) - 0.5) * 22, seed: i + 2};
});
export const ScreenStack: React.FC<{n: number; t: number; shatter?: number}> = ({n, t, shatter = 0}) => (
  <g>
    {STACK.map((c, i) => {
      const k = cl(n - i);
      if (k <= 0) return null;
      const pop = eob(k), sh = ss(shatter * 1.6 - (i % 5) * 0.12);
      const fx = Math.sin(t * 0.04 + i) * 6, fy = Math.cos(t * 0.035 + i * 1.7) * 8;
      return (
        <g key={i} transform={`translate(${c.x + fx},${c.y + fy - sh * 40}) rotate(${c.rot}) scale(${pop * (1 - sh * 0.6)})`} opacity={1 - sh}>
          <SensorCard w={c.w} h={c.w * 0.62} t={t} seed={c.seed} badge={0.85} glow={0.8} />
        </g>
      );
    })}
  </g>
);

/* ---------- debu cahaya: partikel dari posisi layar yang pecah, naik pelan & pudar (k 0..1) ---------- */
export const LightDust: React.FC<{k: number; t: number; n?: number}> = ({k, t, n = 70}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const c = STACK[i % STACK.length];
      const d = ss(k * 1.3 - rnd(i * 2.2) * 0.3);
      if (d <= 0 || d >= 1) return null;
      const x = c.x + (rnd(i * 4.4) - 0.5) * c.w + (rnd(i * 9.1) - 0.5) * 220 * d;
      const y = c.y + (rnd(i * 6.6) - 0.5) * 50 - d * (120 + rnd(i) * 200);
      const r = 1.8 + rnd(i * 1.9) * 3.4;
      return <g key={i} opacity={Math.sin(d * Math.PI) * (0.6 + 0.4 * Math.sin(t * 0.3 + i))}>
        <circle cx={x} cy={y} r={r * 3} fill="#FF9AA0" opacity={0.25} />
        <circle cx={x} cy={y} r={r} fill={i % 3 ? '#FFD9C8' : '#FF8A8A'} />
      </g>;
    })}
  </g>
);

/* ---------- bayangan panjang orang lewat di aspal (orangnya DI LUAR FRAME), k 0..1 = posisi kiri → kanan ---------- */
export const PasserbyShadow: React.FC<{k: number; t: number; len?: number}> = ({k, t, len = 420}) => {
  const id = useSid('pbs');
  const step = Math.sin(t * 0.55) * 22;
  return (
    <g transform={`translate(${-500 + k * 1600},0) skewX(-48) scale(1,0.55)`} opacity={0.8 * Math.sin(cl(k) * Math.PI)} filter={`url(#${id})`}>
      <defs><filter id={id} x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation={7} /></filter></defs>
      <ellipse cx={0} cy={-len * 0.5} rx={62} ry={len * 0.42} fill="#000000" />
      <circle cx={0} cy={-len * 0.98} r={40} fill="#000000" />
      <path d={`M -18 -6 L ${-30 + step} ${len * 0.16} M 18 -6 L ${28 - step} ${len * 0.16}`} stroke="#000000" strokeWidth={30} strokeLinecap="round" transform={`translate(0,${-len * 0.12})`} />
    </g>
  );
};

/* ======================= isi PAPAN REKLAME DIGITAL (layar w x h, pusat 0,0) ======================= */
const ScreenFrame: React.FC<{w: number; h: number; children: React.ReactNode; bg?: string; scan?: boolean}> = ({w, h, children, bg = '#0A1222', scan = true}) => {
  const id = useSid('scr');
  return (
    <g>
      <defs><clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} /></clipPath></defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={bg} />
        {children}
        {scan && Array.from({length: Math.floor(h / 6)}).map((_, i) => <rect key={i} x={-w / 2} y={-h / 2 + i * 6} width={w} height={2} fill="#000" opacity={0.12} />)}
      </g>
    </g>
  );
};

// halaman RESEARCH: judul kecil, grafik garis naik, batang, baris teks
export const ResearchPage: React.FC<{w: number; h: number; t: number; k?: number}> = ({w, h, t, k = 1}) => {
  const gx = -w * 0.42, gy = h * 0.2, gw = w * 0.5, gh = h * 0.42;
  const pts = Array.from({length: 9}).map((_, i) => [gx + (gw * i) / 8, gy - gh * (0.12 + 0.86 * Math.pow(i / 8, 1.6)) + Math.sin(i * 2.1) * 8]);
  const dl = 900;
  return (
    <ScreenFrame w={w} h={h} bg="#EEF2F8">
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.16} fill="#1E2A44" />
      <text x={-w / 2 + 34} y={-h / 2 + h * 0.105} fontFamily={F} fontWeight={800} fontSize={h * 0.07} letterSpacing={6} fill="#FFFFFF">RESEARCH</text>
      {[0, 1, 2].map((i) => <circle key={i} cx={w / 2 - 40 - i * 30} cy={-h / 2 + h * 0.08} r={8} fill="#5A6A8C" />)}
      <rect x={gx - 10} y={gy - gh - 20} width={gw + 30} height={gh + 40} rx={8} fill="#FFFFFF" stroke="#C9D2E2" strokeWidth={3} />
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={gx} x2={gx + gw} y1={gy - gh * f} y2={gy - gh * f} stroke="#DCE3EE" strokeWidth={2} />)}
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#E0402E" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round"
        strokeDasharray={dl} strokeDashoffset={dl * (1 - ss(k))} />
      {[0, 1, 2, 3].map((i) => {
        const bh2 = gh * (0.25 + i * 0.2) * ss(k * 1.4 - i * 0.12);
        return <rect key={i} x={w * 0.16 + i * w * 0.07} y={gy - bh2} width={w * 0.045} height={bh2} rx={4} fill={i === 3 ? '#E0402E' : '#3D5A8A'} />;
      })}
      {[0, 1, 2].map((i) => <rect key={i} x={w * 0.14} y={-h * 0.28 + i * h * 0.07} width={w * (0.3 - i * 0.05)} height={h * 0.032} rx={6} fill="#9AA8C0" />)}
      <rect x={-w / 2 + 30} y={h / 2 - h * 0.12} width={w * 0.6} height={h * 0.03} rx={6} fill="#B8C3D6" />
      <rect x={-w / 2} y={h / 2 - 12} width={w * ((t * 0.004) % 1)} height={12} fill="#E0402E" opacity={0.7} />
    </ScreenFrame>
  );
};

// aplikasi streaming GENERIK (tanpa merek): bar atas ikon play polos, deretan thumbnail blur + sensor
export const StreamApp: React.FC<{w: number; h: number; t: number; k?: number}> = ({w, h, t, k = 1}) => {
  const tw = w * 0.27, th = tw * 0.62;
  return (
    <ScreenFrame w={w} h={h} bg="#0B0B10">
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.15} fill="#15151C" />
      <g transform={`translate(${-w / 2 + 50},${-h / 2 + h * 0.075})`}>
        <rect x={-22} y={-22} width={44} height={44} rx={10} fill="#3A3F52" />
        <path d="M -7 -11 L 12 0 L -7 11 Z" fill="#E6E9F2" />
      </g>
      {[0, 1, 2].map((i) => <rect key={i} x={-w / 2 + 100 + i * 90} y={-h / 2 + h * 0.06} width={70} height={h * 0.03} rx={6} fill="#4A4F62" />)}
      <circle cx={w / 2 - 44} cy={-h / 2 + h * 0.075} r={16} fill="#4A4F62" />
      {[0, 1].map((row) => (
        <g key={row}>
          <rect x={-w / 2 + 30} y={-h / 2 + h * (0.22 + row * 0.39)} width={w * 0.18} height={h * 0.035} rx={6} fill="#5A6074" />
          {[0, 1, 2].map((c) => {
            const idx = row * 3 + c, kk = eob(cl(k * 4 - idx * 0.4));
            const x = -w / 2 + 30 + tw / 2 + c * (tw + w * 0.04) - ((t * 0.3) % 10) * row;
            return (
              <g key={c} transform={`translate(${x},${-h / 2 + h * (0.29 + row * 0.39) + th / 2}) scale(${kk})`}>
                <SensorCard w={tw} h={th} t={t} seed={idx + 4} glow={0.4} />
                <rect x={-tw / 2} y={th / 2 + 8} width={tw * (0.3 + rnd(idx) * 0.5)} height={8} rx={4} fill="#E0402E" />
              </g>
            );
          })}
        </g>
      ))}
    </ScreenFrame>
  );
};

// scan otak samping di layar: area menggelap (dmg) + retak (crack)
export const ScanPanel: React.FC<{w: number; h: number; t: number; dmg: number; crack: number}> = ({w, h, t, dmg, crack}) => (
  <ScreenFrame w={w} h={h} bg="#06101E">
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-w / 2} x2={w / 2} y1={-h / 2 + (i + 1) * h / 9} y2={-h / 2 + (i + 1) * h / 9} stroke="#14304E" strokeWidth={2} />)}
    {Array.from({length: 12}).map((_, i) => <line key={i} y1={-h / 2} y2={h / 2} x1={-w / 2 + (i + 1) * w / 13} x2={-w / 2 + (i + 1) * w / 13} stroke="#14304E" strokeWidth={2} />)}
    <g transform={`translate(0,${-h * 0.02})`}><ScanBrain dmg={dmg} crack={crack} t={t} s={(h * 0.78) / 150} /></g>
    <text x={-w / 2 + 30} y={-h / 2 + 50} fontFamily={F} fontWeight={800} fontSize={h * 0.06} letterSpacing={4} fill="#8FC1FF">MRI · SAGITAL</text>
    {dmg > 0.3 && <text x={w / 2 - 30} y={h / 2 - 30} textAnchor="end" fontFamily={F} fontWeight={800} fontSize={h * 0.06} letterSpacing={3} fill="#FF5A4A" opacity={ss((dmg - 0.3) * 3)}>RUSAK</text>}
  </ScreenFrame>
);

// dua scan berdampingan PMO = KOKAIN (pola area gelap sama)
export const TwoScansPanel: React.FC<{w: number; h: number; t: number; k: number}> = ({w, h, t, k}) => (
  <ScreenFrame w={w} h={h} bg="#06101E">
    <g transform={`translate(${-w * 0.25},0) scale(${eob(cl(k * 2))})`}><ScanFilm w={w * 0.4} h={h * 0.86} label="PMO" dmg={0.88} t={t} glow={0.5} /></g>
    <g transform={`translate(${w * 0.25},0) scale(${eob(cl(k * 2 - 0.4))})`}><ScanFilm w={w * 0.4} h={h * 0.86} label="KOKAIN" dmg={0.88} t={t} glow={0.5} /></g>
    <g opacity={ss(k * 2 - 1)}>
      <rect x={-34} y={-30} width={68} height={16} rx={6} fill="#FF5A4A" />
      <rect x={-34} y={8} width={68} height={16} rx={6} fill="#FF5A4A" />
    </g>
  </ScreenFrame>
);

/* ======================= FASE 2 (JPO) ======================= */
// garis-garis cahaya kendaraan (merah lampu belakang ke kiri, putih-kuning lampu depan ke kanan)
export const LightStreaks: React.FC<{w: number; y: number; t: number; h?: number; n?: number}> = ({w, y, t, h = 150, n = 22}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const red = i % 2 === 0, lane = rnd(i * 3.7), sp = 9 + rnd(i * 1.3) * 12;
      const len = 180 + rnd(i * 5.1) * 380;
      const per = w + len + 400;
      const x = red ? w + 200 - ((t * sp + rnd(i) * per) % per) : -200 - len + ((t * sp + rnd(i) * per) % per);
      const yy = y + (red ? lane * h * 0.45 : h * 0.55 + lane * h * 0.45);
      const c = red ? '#FF3A2E' : '#FFF0C8';
      return (
        <g key={i}>
          <rect x={x} y={yy - 7} width={len} height={14} rx={7} fill={c} opacity={0.18} />
          <rect x={x} y={yy - 2} width={len} height={4} rx={2} fill={c} opacity={0.9} />
        </g>
      );
    })}
  </g>
);

// bubble komentar bercahaya (tanpa nama/akun asli): avatar polos + baris teks abu (+ "!!!" merah bila marah)
export const CommentBubble: React.FC<{w?: number; seed?: number; angry?: boolean; t?: number; text?: string; fs?: number}> = ({w = 260, seed = 1, angry, t = 0, text, fs = 0.32}) => {
  const h = w * 0.36;
  return (
    <g>
      <rect x={-w / 2 - 10} y={-h / 2 - 10} width={w + 20} height={h + 20} rx={h * 0.5} fill={angry ? '#FF5A4A' : '#8FC1FF'} opacity={0.14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.32} fill="#F2F5FA" stroke={angry ? '#FF5A4A' : '#BFD6F2'} strokeWidth={3} />
      <path d={`M ${-w * 0.3} ${h / 2 - 2} l -14 22 l 34 -22 Z`} fill="#F2F5FA" />
      <circle cx={-w / 2 + h * 0.5} cy={0} r={h * 0.3} fill="#9AA6BC" />
      <circle cx={-w / 2 + h * 0.5} cy={-h * 0.08} r={h * 0.11} fill="#C9D2E2" />
      {text ? (
        <text x={-w / 2 + h * 0.95} y={h * fs * 0.38} fontFamily={F} fontWeight={800} fontSize={h * fs} fill="#1A2030">{text}</text>
      ) : (
        <g>
          <rect x={-w / 2 + h * 0.95} y={-h * 0.22} width={w * (0.4 + rnd(seed) * 0.2)} height={h * 0.15} rx={5} fill="#7A869C" />
          <rect x={-w / 2 + h * 0.95} y={h * 0.06} width={w * (0.25 + rnd(seed * 2) * 0.25)} height={h * 0.15} rx={5} fill="#A9B3C6" />
          {angry && Array.from({length: 3}).map((_, i) => <rect key={i} x={w / 2 - h * 0.85 + i * h * 0.17} y={-h * 0.24} width={h * 0.09} height={h * 0.34} rx={3} fill="#FF3B3B" />)}
        </g>
      )}
    </g>
  );
};

// bubble besar berisi scan otak retak ("adiksi pornografi bisa menyebabkan kerusakan otak")
export const BigScanBubble: React.FC<{w?: number; t: number; crack: number}> = ({w = 620, t, crack}) => {
  const h = w * 0.62;
  return (
    <g>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={60} fill="#8FC1FF" opacity={0.12} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={46} fill="#0B1424" stroke="#BFD6F2" strokeWidth={5} />
      <path d={`M ${-w * 0.18} ${h / 2 - 3} l -30 56 l 80 -56 Z`} fill="#0B1424" stroke="#BFD6F2" strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w * 0.18 - 8} y={h / 2 - 8} width={70} height={12} fill="#0B1424" />
      <g transform={`translate(0,${-h * 0.02})`}><ScanBrain dmg={0.5 + crack * 0.4} crack={crack} t={t} s={(h * 0.74) / 150} /></g>
    </g>
  );
};

// cap emoji jempol + bubble "nggak apa apa" (dicap berulang ke bubble-bubble)
export const ThumbStamp: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={46} fill="#FFC93C" stroke="#7A4A0A" strokeWidth={4} />
    <path d="M -16 -2 L -16 26 L -26 26 L -26 -2 Z" fill="#B87A1A" />
    <path d="M -12 -2 Q -4 -10 0 -26 Q 4 -36 12 -30 Q 16 -24 10 -8 L 24 -8 Q 32 -6 30 4 L 26 22 Q 24 28 16 28 L -12 26 Z" fill="#FFE7A0" stroke="#7A4A0A" strokeWidth={3} strokeLinejoin="round" />
  </g>
);
export const OkBubble: React.FC<{w?: number}> = ({w = 400}) => (
  <g>
    <CommentBubble w={w} text="nggak apa apa" fs={0.27} />
  </g>
);

// layar besar centang hijau "TIDAK ADA KERUSAKAN" yang pelan-pelan ke-glitch (g 0..1)
export const CheckScreen: React.FC<{w: number; h: number; t: number; g: number}> = ({w, h, t, g}) => {
  const id = useSid('chk');
  const jit = (s: number) => (rnd(Math.floor(t / 2) * 1.7 + s) - 0.5);
  const slices = g > 0.05 ? [0.14, 0.4, 0.92].map((y, i) => ({y, dx: jit(i) * 120 * g, on: rnd(Math.floor(t / 3) + i * 9) < g * 0.7})) : [];
  const flick = g > 0.6 && rnd(Math.floor(t / 2) * 3.1) < (g - 0.6) * 0.8 ? 0.35 : 1;
  const content = (col: string, dx: number) => (
    <g transform={`translate(${dx},0)`}>
      <circle cx={0} cy={-h * 0.12} r={h * 0.2} fill="none" stroke={col} strokeWidth={h * 0.04} />
      <path d={`M ${-h * 0.09} ${-h * 0.12} L ${-h * 0.02} ${-h * 0.05} L ${h * 0.11} ${-h * 0.2}`} fill="none" stroke={col} strokeWidth={h * 0.05} strokeLinecap="round" strokeLinejoin="round" />
      <text y={h * 0.28} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.095} letterSpacing={3} fill={col}>TIDAK ADA KERUSAKAN</text>
    </g>
  );
  return (
    <g opacity={flick}>
      <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} rx={30} fill="#3DDC84" opacity={0.08} />
      <ScreenFrame w={w} h={h} bg="#06140C">
        <defs><clipPath id={`${id}a`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath></defs>
        {g > 0.1 && <g opacity={0.6 * g}>{content('#FF3B5C', -10 * g)}{content('#3BC9FF', 10 * g)}</g>}
        {content('#3DDC84', 0)}
        {slices.filter((s) => s.on).map((s, i) => (
          <g key={i}>
            <rect x={-w / 2} y={-h / 2 + s.y * h} width={w} height={h * 0.06} fill="#06140C" />
            <g transform={`translate(${s.dx},0)`} clipPath={`url(#${id}a)`}>
              <rect x={-w / 2} y={-h / 2 + s.y * h} width={w} height={h * 0.06} fill="#3DDC84" opacity={0.5} />
            </g>
          </g>
        ))}
        {g > 0.3 && Array.from({length: 6}).map((_, i) => rnd(Math.floor(t / 2) + i * 4.4) < g * 0.6 &&
          <rect key={i} x={(rnd(i + Math.floor(t / 2)) - 0.5) * w} y={(rnd(i * 2 + Math.floor(t / 2)) - 0.5) * h} width={40 + rnd(i) * 120} height={6} fill="#FFFFFF" opacity={0.6} />)}
      </ScreenFrame>
    </g>
  );
};

/* ======================= FASE 3 (kompleks perumahan) ======================= */
const HEART = 'M 0 30 C -40 4 -54 -18 -40 -36 C -28 -50 -8 -46 0 -30 C 8 -46 28 -50 40 -36 C 54 -18 40 4 0 30 Z';
// hati bercahaya yang retak (crack 0..1: garis retak menjalar, 1 = terbelah)
export const CrackedHeart: React.FC<{crack: number; s?: number; t?: number}> = ({crack, s = 1, t = 0}) => {
  const sp = ss(crack * 1.6 - 0.6) * 10;
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * sp},${sp * 0.3}) rotate(${side * sp * 1.2})`}>
      <clipPath id={`hc${side}`}><path d={side < 0 ? 'M -60 -60 L 2 -60 L -6 -26 L 6 -8 L -4 8 L 4 32 L -60 60 Z' : 'M 60 -60 L 2 -60 L -6 -26 L 6 -8 L -4 8 L 4 32 L 60 60 Z'} /></clipPath>
      <g clipPath={`url(#hc${side})`}>
        <path d={HEART} fill="#FF4F6A" />
        <path d="M -30 -30 Q -22 -40 -12 -34" stroke="#FFD0D8" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
  return (
    <g transform={`scale(${s})`}>
      <ellipse rx={80} ry={74} fill="#FF4F6A" opacity={0.16 + 0.04 * Math.sin(t * 0.2)} />
      {half(-1)}{half(1)}
      {crack > 0 && <path d="M 2 -30 L -6 -26 L 6 -8 L -4 8 L 4 32" stroke="#2A0A12" strokeWidth={3} fill="none" strokeDasharray={90} strokeDashoffset={90 * (1 - cl(crack * 1.7))} />}
    </g>
  );
};

// bubble suara bergerigi (suara dari jendela, orangnya TIDAK kelihatan)
export const JaggedVoice: React.FC<{w?: number; t: number; k?: number}> = ({w = 300, t, k = 1}) => {
  const h = w * 0.6, n = 18;
  const pts = Array.from({length: n}).map((_, i) => {
    const a = (i / n) * Math.PI * 2, r = i % 2 ? 0.78 : 1 + Math.sin(t * 0.3 + i) * 0.04;
    return `${Math.cos(a) * w * 0.5 * r},${Math.sin(a) * h * 0.5 * r}`;
  }).join(' ');
  return (
    <g transform={`scale(${eob(k)})`}>
      <polygon points={pts} fill="#FFFFFF" opacity={0.1} transform="scale(1.12)" />
      <polygon points={pts} fill="#F4F2EE" stroke="#FFE0C2" strokeWidth={4} strokeLinejoin="round" />
      <polygon points={`${-w * 0.2},${h * 0.36} ${-w * 0.36},${h * 0.62} ${-w * 0.06},${h * 0.4}`} fill="#F4F2EE" />
      {Array.from({length: 9}).map((_, i) => {
        const a = Math.abs(Math.sin(t * 0.5 + i * 1.3)) * h * 0.22 + h * 0.05;
        return <rect key={i} x={-w * 0.27 + i * w * 0.065} y={-a} width={w * 0.035} height={a * 2} rx={4} fill="#5A3A4A" />;
      })}
    </g>
  );
};

// HP 18+ tergeletak menyala di lantai teras (tampak miring dari atas), getar
export const Phone18Floor: React.FC<{t: number; s?: number; vib?: number}> = ({t, s = 1, vib = 1}) => {
  const v = vib * Math.sin(t * 2.4) * 2.2;
  return (
    <g transform={`translate(${v},0) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={46} fill="#FF6B7A" opacity={0.22} />
      <g transform="skewX(-28) scale(1,0.55)">
        <rect x={-62} y={-118} width={124} height={236} rx={18} fill="#0C0D12" stroke="#2C3040" strokeWidth={4} />
        <g transform="translate(0,0)"><SensorCard w={108} h={210} t={t} seed={9} glow={0} /></g>
      </g>
      {vib > 0 && [0, 1].map((i) => (
        <path key={i} d={`M ${-120 - i * 18} ${-10} q -10 12 0 24 M ${120 + i * 18} ${-10} q 10 12 0 24`} stroke="#FFC2CA" strokeWidth={4} fill="none" strokeLinecap="round"
          opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 0.5 + i))} />
      ))}
    </g>
  );
};

// sepeda kecil roda empat (2 roda bantu) — fallen 0..1 = rebah ke samping; dx = digeser oleh tendangan
export const KidBike: React.FC<{fallen?: number; s?: number; spin?: number}> = ({fallen = 0, s = 1, spin = 0}) => {
  const wheel = (x: number, y: number, r: number, key: string) => (
    <g key={key} transform={`translate(${x},${y})`}>
      <circle r={r} fill="none" stroke="#14161C" strokeWidth={r * 0.28} />
      <circle r={r} fill="none" stroke="#3A4052" strokeWidth={3} />
      {[0, 60, 120].map((a) => <line key={a} x1={0} y1={0} x2={0} y2={-r} stroke="#8A90A0" strokeWidth={2} transform={`rotate(${a + spin})`} />)}
      {[0, 60, 120].map((a) => <line key={a + 1} x1={0} y1={0} x2={0} y2={r} stroke="#8A90A0" strokeWidth={2} transform={`rotate(${a + spin})`} />)}
      <circle r={r * 0.15} fill="#C9CED8" />
    </g>
  );
  return (
    <g transform={`scale(${s}) translate(0,${fallen * 30}) rotate(${-fallen * 10}) scale(1,${1 - fallen * 0.42}) skewX(${-fallen * 18})`}>
      {wheel(-80, -46, 46, 'b')}{wheel(80, -46, 46, 'f')}
      {wheel(-128, -18, 18, 'tl')}
      <path d="M -128 -18 L -80 -46" stroke="#9AA0AE" strokeWidth={5} />
      <path d="M -80 -46 L -20 -110 L 50 -110 L 80 -46 M -20 -110 L 0 -46 L -80 -46 M 50 -110 L 0 -46" stroke="#E2453C" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M 50 -110 L 44 -140 M 30 -146 L 62 -136" stroke="#2A2E38" strokeWidth={8} strokeLinecap="round" />
      <rect x={-46} y={-126} width={50} height={14} rx={7} fill="#2A2E38" />
      <circle cx={0} cy={-46} r={12} fill="#2A2E38" />
      <path d="M -60 -96 L 30 -96" stroke="#FFD166" strokeWidth={3} opacity={0.6} />
    </g>
  );
};

// mainan berserakan: bola, mobil-mobilan, balok huruf, bebek karet
export const ScatteredToys: React.FC<{t?: number}> = ({t = 0}) => (
  <g>
    <g transform="translate(-220,-30)"><circle r={30} fill="#3A7BD5" /><path d="M -30 0 Q 0 -14 30 0 M 0 -30 Q 12 0 0 30" stroke="#FFD166" strokeWidth={5} fill="none" /></g>
    <g transform="translate(-60,-14) rotate(-10)">
      <rect x={-46} y={-26} width={92} height={26} rx={8} fill="#2FBF6A" /><rect x={-24} y={-46} width={50} height={24} rx={7} fill="#2FBF6A" />
      <rect x={-18} y={-42} width={18} height={14} rx={3} fill="#BFE9FF" opacity={0.7} />
      <circle cx={-28} cy={2} r={11} fill="#14161C" /><circle cx={28} cy={2} r={11} fill="#14161C" />
    </g>
    {[[90, -22, '#FFC93C', 'A', 8], [134, -18, '#FF6B6B', 'B', -14], [112, -60, '#8E6BFF', 'C', 4]].map(([x, y, c, l, r], i) => (
      <g key={i} transform={`translate(${x},${y}) rotate(${r as number})`}>
        <rect x={-21} y={-21} width={42} height={42} rx={6} fill={c as string} />
        <text y={10} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={28} fill="#FFFFFF">{l}</text>
      </g>
    ))}
    <g transform={`translate(240,-22) rotate(${Math.sin(t * 0.05) * 3})`}>
      <ellipse cx={0} cy={0} rx={30} ry={20} fill="#FFD166" /><circle cx={20} cy={-22} r={15} fill="#FFD166" /><path d="M 32 -22 L 46 -18 L 32 -14 Z" fill="#FF8A3A" />
    </g>
  </g>
);

// jendela kamar mandi kecil (kaca buram, lampu nyala) — isi bayangan disuplai lewat children (dipotong jendela)
export const BathWindow: React.FC<{w?: number; h?: number; lit?: number; t?: number; children?: React.ReactNode}> = ({w = 300, h = 200, lit = 1, t = 0, children}) => {
  const id = useSid('bw');
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
        <filter id={`${id}f`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={9} /></filter>
      </defs>
      {lit > 0 && <rect x={-w / 2 - 70} y={-h / 2 - 60} width={w + 140} height={h + 120} rx={60} fill="#FFE3A8" opacity={0.12 * lit} />}
      <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={6} fill="#2B2420" />
      <g clipPath={`url(#${id}c)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={lit > 0 ? '#F6E2B0' : '#1A1A20'} opacity={0.35 + 0.65 * lit} />
        <g filter={`url(#${id}f)`} opacity={0.85}>{children}</g>
        {Array.from({length: 10}).map((_, i) => <line key={i} x1={-w / 2} x2={w / 2} y1={-h / 2 + i * h / 10 + ((t * 0.2) % (h / 10))} y2={-h / 2 + i * h / 10 + ((t * 0.2) % (h / 10))} stroke="#FFFFFF" strokeWidth={2} opacity={0.08} />)}
      </g>
      <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#2B2420" strokeWidth={10} />
      {/* kipas exhaust kecil di atas */}
      <g transform={`translate(${w / 2 + 70},${-h / 2 + 10})`}>
        <rect x={-34} y={-34} width={68} height={68} rx={6} fill="#3A322C" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={-26} x2={26} y1={-22 + i * 15} y2={-22 + i * 15} stroke="#1A1614" strokeWidth={6} />)}
      </g>
    </g>
  );
};

/* ======================= FASE 4 (apotek) ======================= */
// papan salib hijau apotek (neon plus), blink 0..1 kedipan
export const PharmacyCross: React.FC<{s?: number; t: number; blink?: number}> = ({s = 1, t, blink = 1}) => {
  const fl = blink > 0 ? (rnd(Math.floor(t / 3)) < 0.18 * blink ? 0.35 : 1) : 1;
  const P = 'M -30 -90 L 30 -90 L 30 -30 L 90 -30 L 90 30 L 30 30 L 30 90 L -30 90 L -30 30 L -90 30 L -90 -30 L -30 -30 Z';
  return (
    <g transform={`scale(${s})`}>
      <rect x={-120} y={-120} width={240} height={240} rx={30} fill="#0B1610" stroke="#24352A" strokeWidth={6} />
      <g opacity={fl}>
        <ellipse rx={230} ry={230} fill="#2FE07A" opacity={0.12} />
        <path d={P} fill="none" stroke="#2FE07A" strokeWidth={26} opacity={0.3} strokeLinejoin="round" />
        <path d={P} fill="#2FE07A" />
        <path d={P} fill="#C8FFD8" transform="scale(0.62)" opacity={0.75} />
      </g>
      <g opacity={1 - fl}><path d={P} fill="#123A22" /></g>
    </g>
  );
};

// counter LED "20 TAHUN" (tempel di kaca) — wrapper kecil supaya ilustrasi sheet seragam
export const LedYears: React.FC<{v: number; h?: number}> = ({v, h = 120}) => {
  const n = Math.round(v);
  return (
    <g>
      <rect x={-h * 1.6} y={-h * 0.85} width={h * 3.2} height={h * 1.7} rx={h * 0.2} fill="#0A090B" stroke="#3A363C" strokeWidth={4} />
      <g transform={`translate(${-h * 0.62},0)`}><LedDigitsLite text={String(n).padStart(2, ' ')} h={h} /></g>
      <text x={h * 0.78} y={h * 0.16} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={h * 0.36} letterSpacing={3} fill={LED_ON}>TAHUN</text>
    </g>
  );
};
