// OVERLAY UI (tidak ikut kamera): baterai progress + petir charge, subtitle 3 kata ala ref-2, teks poin penting 💬, teks fase kiri bawah.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FONT} from '../fonts';
import {FPS_T, TOTAL_FRAMES, WORDS} from '../timeline';
import {KEY_WORDS, KeyPoint, chunkAt, cleanWord, keyPointAt} from '../subtitles';
import {phaseAt} from '../phaseLabels';

const cl = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const eout = (x: number) => 1 - Math.pow(1 - cl(x), 3);

/* ---------- BATERAI PROGRESS (tengah, y ±215-255, lebar ±270): 0% → 100% persis di frame terakhir ---------- */
export const ChargeBolt: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const p = 1 + 0.12 * Math.max(0, Math.sin(f * 0.21));
  return (
    <g transform={`translate(${x},${y}) scale(${s * p})`}>
      <path d="M 3 -16 L -9 2 L -1 2 L -4 16 L 9 -3 L 1 -3 Z" fill="#FFFFFF" stroke="#0B0F17" strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
};
export const batteryPct = (f: number) => Math.round((cl(f / (TOTAL_FRAMES - 1)) * 100));
export const BatteryProgress: React.FC<{f?: number; y?: number}> = ({f: fOverride, y = 235}) => {
  const fr = useCurrentFrame();
  const f = fOverride ?? fr;
  const pct = batteryPct(f), v = cl(f / (TOTAL_FRAMES - 1));
  const col = pct <= 33 ? '#FF4A4A' : pct <= 66 ? '#FFD23F' : '#3FD67A';
  const BW = 172, BH = 40, x0 = 540 - 132;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${x0},${y - BH / 2})`}>
        <rect x={-6} y={-6} width={BW + 104} height={BH + 12} rx={16} fill="#05070B" opacity={0.35} />
        <rect x={0} y={0} width={BW} height={BH} rx={10} fill="#0B0F17" opacity={0.75} stroke="#E8ECF4" strokeWidth={3.5} />
        <rect x={BW + 3} y={BH / 2 - 8} width={7} height={16} rx={2.5} fill="#E8ECF4" />
        <rect x={5} y={5} width={Math.max(0, (BW - 10) * v)} height={BH - 10} rx={6} fill={col} />
        <rect x={5} y={5} width={Math.max(0, (BW - 10) * v)} height={(BH - 10) * 0.38} rx={5} fill="#FFFFFF" opacity={0.22} />
        <ChargeBolt x={BW / 2} y={BH / 2} f={f} />
        <text x={BW + 22} y={BH / 2 + 11} fontFamily={FONT} fontWeight={800} fontSize={30} fill="#FFFFFF" stroke="#05070B" strokeWidth={4} paintOrder="stroke">{pct}%</text>
      </g>
    </svg>
  );
};

/* ---------- SUBTITLE ala ref-2: maks 3 kata, atas tengah (y 280-430), 2 baris hanya bila lebar > 820 px ---------- */
const SUB_SIZE = 66, MAX_W = 820;
let ctx: CanvasRenderingContext2D | null = null;
const measure = (s: string) => {
  if (typeof document === 'undefined') return s.length * SUB_SIZE * 0.6;
  if (!ctx) ctx = document.createElement('canvas').getContext('2d');
  ctx!.font = `800 ${SUB_SIZE}px Poppins`;
  return ctx!.measureText(s).width;
};
const PADX = 18; // ruang kotak teal istilah kunci
export const splitLines = (words: string[], keys: boolean[]) => {
  const wOf = (a: number, b: number) => measure(words.slice(a, b).join(' ')) + keys.slice(a, b).filter(Boolean).length * PADX * 2;
  if (wOf(0, words.length) <= MAX_W || words.length < 2) return [[0, words.length]];
  let best = 1, bw = 1e9;
  for (let i = 1; i < words.length; i++) { const m = Math.max(wOf(0, i), wOf(i, words.length)); if (m < bw) { bw = m; best = i; } }
  return [[0, best], [best, words.length]];
};

export const SubtitleView: React.FC<{f: number}> = ({f}) => {
  const c = chunkAt(f);
  if (!c) return null;
  const t = f / FPS_T;
  const words = c.words.map((i) => cleanWord(WORDS[i].w)).filter((w) => w.length > 0);
  const idx = c.words.filter((i) => cleanWord(WORDS[i].w).length > 0);
  const keys = idx.map((i) => KEY_WORDS.has(i));
  const lines = splitLines(words, keys);
  const appear = eout((f - Math.round(c.s * FPS_T)) / 5);
  const cy = 355, lh = 80;
  // hanya SATU kata aktif: kata terakhir yang sudah mulai diucapkan (dan belum lewat jauh)
  let act = -1;
  idx.forEach((wi, k) => { if (WORDS[wi].s - 0.02 <= t && t < WORDS[wi].e + 0.25) act = k; });
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      {lines.map(([a, b], li) => {
        const y = lines.length === 1 ? cy : cy + (li - 0.5) * lh;
        return (
          <div key={li} style={{position: 'absolute', left: 80, width: 920, top: y - 48, height: 96, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24,
            transform: `translateY(${(1 - appear) * 14}px) scale(${0.94 + 0.06 * appear})`, opacity: appear}}>
            {words.slice(a, b).map((w, k) => {
              const active = act === a + k;
              const key = keys[a + k];
              return (
                <span key={k} style={{position: 'relative', fontFamily: FONT, fontWeight: 800, fontSize: SUB_SIZE, lineHeight: 1, whiteSpace: 'nowrap',
                  color: active ? '#F5FF3B' : '#FFFFFF', padding: key ? `6px ${PADX - 4}px 10px` : 0,
                  textShadow: active ? '0 0 18px rgba(245,255,59,0.85), 0 0 40px rgba(245,255,59,0.45), 0 4px 14px rgba(0,0,0,0.8)' : '0 4px 16px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)',
                  transform: active ? 'scale(1.04)' : 'none', display: 'inline-block'}}>
                  {key && (
                    <span style={{position: 'absolute', inset: 0, border: '3px solid #3FD0C0', background: 'rgba(63,208,192,0.14)', borderRadius: 4}}>
                      <span style={{position: 'absolute', left: -8, top: -8, width: 13, height: 13, borderRadius: 7, background: '#3FD0C0', border: '2px solid #0B0F17'}} />
                      <span style={{position: 'absolute', right: -8, bottom: -8, width: 13, height: 13, borderRadius: 7, background: '#3FD0C0', border: '2px solid #0B0F17'}} />
                    </span>
                  )}
                  <span style={{position: "relative"}}>{w}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

/* ---------- TEKS POIN PENTING 💬: maks 3 kata, 1 baris, 80-90 px, teks navy di kotak mint-cyan + glow tipis, POP 8 frame / COUNT ---------- */
export const KeyPointView: React.FC<{c: KeyPoint; f: number; cx?: number; cy?: number}> = ({c, f, cx = 540, cy = 900}) => {
  const f0 = Math.round(c.s * FPS_T), f1 = Math.round(c.e * FPS_T);
  const k = f - f0;
  const sc = k < 0 ? 0 : k < 5 ? (k / 5) * 1.15 : k < 8 ? 1.15 - ((k - 5) / 3) * 0.15 : 1;
  const out = cl((f1 - f) / 5);
  let text = c.text;
  if (c.count) {
    const p = eout(cl(k / Math.max(8, (f1 - f0) * 0.55)));
    const v = Math.round(c.count.from + (c.count.to - c.count.from) * p);
    const s = c.count.fmt === 'dot' ? v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(v);
    text = c.text.replace(/\d[\d.]*/, s);
  }
  let size = 86;
  const w = measure(text) * (size / SUB_SIZE);
  if (w > 860) size = Math.floor((size * 860) / w); // satu baris: kecilkan HANYA bila tak muat
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: cy - 70, height: 140, display: 'flex', justifyContent: 'center', alignItems: 'center',
      transform: `translateX(${cx - 540}px) scale(${sc * (0.9 + 0.1 * out)})`, opacity: out}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 1, color: '#0E1420', background: '#3EE6D0', padding: '16px 34px 18px',
        borderRadius: 26, whiteSpace: 'nowrap', boxShadow: '0 0 26px rgba(62,230,208,0.55), 0 0 60px rgba(62,230,208,0.25), 0 10px 30px rgba(0,0,0,0.5)', letterSpacing: 1}}>
        {text}
      </div>
    </div>
  );
};

/* ---------- TEKS FASE (kiri bawah x 80, y 1480-1560): pill gelap, slide dari kiri ---------- */
export const PhaseLabelView: React.FC<{f: number}> = ({f}) => {
  const p = phaseAt(f);
  if (!p) return null;
  const a = eout((f - p.from) / 14), o = cl((p.to - f) / 8);
  const [num, rest] = p.text.split(' · ');
  return (
    <div style={{position: 'absolute', left: 80, top: 1490, height: 64, display: 'flex', alignItems: 'center', transform: `translateX(${(1 - a) * -520}px)`, opacity: Math.min(a * 1.4, o)}}>
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 40, lineHeight: 1, color: '#FFFFFF', background: 'rgba(8,11,18,0.62)', border: '2px solid rgba(255,255,255,0.14)',
        padding: '12px 26px 13px', borderRadius: 40, whiteSpace: 'nowrap', backdropFilter: 'blur(6px)'}}>
        {rest ? (<><span style={{color: '#3EE6D0'}}>{num}</span><span style={{opacity: 0.55}}> · </span>{rest}</>) : num}
      </div>
    </div>
  );
};

// overlay lengkap (dipakai Main & still)
export const Overlay: React.FC<{f?: number; keyPos?: (c: KeyPoint) => [number, number]}> = ({f: fo, keyPos}) => {
  const fr = useCurrentFrame();
  const f = fo ?? fr;
  const kp = keyPointAt(f);
  const [cx, cy] = kp && keyPos ? keyPos(kp) : [540, 900];
  return (
    <AbsoluteFill>
      <BatteryProgress f={f} />
      <SubtitleView f={f} />
      {kp && <KeyPointView c={kp} f={f} cx={cx} cy={cy} />}
      <PhaseLabelView f={f} />
    </AbsoluteFill>
  );
};
