// DAPUR + RUANG TAMU satu ruang tembus. Dapur z -1.6..1.6 (x ±1.75), ruang tamu z -6.4..-1.75 (x ±2.25). Dinding depan dapur bisa dilepas (rumah boneka).
import React from 'react';
import * as THREE from 'three';
import {G, V3} from '../geo';
import {glow, mat, PAL} from '../mats';
import {Gr, T} from '../T';
import {blotch, ctex, tileTex, wallTex, woodTex, radial} from '../tex';
import {wetFloor} from '../water';
import {NoMirror} from '../Stage';
import {absTex, Blob, Brush, Frame, Ladder, PaintCan, Pendant, Plant, Rain, Sofa, Table, TV, Window} from '../props/items';

export const H = 2.35; // tinggi dinding
const CUT = '#59637D';
// kotak dinding: sisi depan/belakang bertekstur cat, irisan atas warna gelap
export const Wall: React.FC<{p: V3; s: V3; tex: THREE.Texture; cut?: string; cast?: boolean}> = ({p, s, tex, cut = CUT, cast = true}) => {
  const m = mat('#ffffff', {map: tex, rough: 0.86, env: 0.35}), k = mat(cut, {rough: 0.8});
  return <mesh position={p} geometry={G.boxS(s)} scale={s} material={[m, m, k, k, m, m]} castShadow={cast} receiveShadow />;
};
// tembok yang baru dicat Pak Dedi: putih, tepi sapuan rol belum rata, noda rembes di bawah (stain 0..1)
export const freshTex = (stain: number) => ctex('fresh' + stain.toFixed(2), 1024, 1536, (c, w, h) => {
  c.fillStyle = '#AEBBC1'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = 40 + (i * 37) % (w - 90), y0 = 60 + ((i * 71) % 150); c.fillStyle = i % 3 ? '#F1F2F0' : '#E9ECEB'; c.fillRect(x - 40, y0, 130, h - y0); }
  c.fillStyle = '#F1F2F0'; c.fillRect(60, 210, w - 120, h - 210);
  for (let i = 0; i < 90; i++) { c.fillStyle = i % 2 ? 'rgba(200,210,214,0.11)' : 'rgba(255,255,255,0.25)'; const x = (i * 131) % w, y = (i * 211) % h; c.fillRect(x, y, 16 + (i % 5) * 10, 150 + (i % 7) * 40); }
  if (stain > 0) { // noda lembap: tepi kecokelatan bergerigi, tengah abu basah mengilap, lelehan ke lantai
    const cx = w * 0.47, cy = h * 0.72, R0 = 400 * (0.55 + 0.45 * stain);
    const shape = (R: number, sd: number) => { c.beginPath(); for (let i = 0; i <= 90; i++) { const an = (i / 90) * Math.PI * 2; const n = 1 + 0.13 * Math.sin(an * 3 + sd) + 0.08 * Math.sin(an * 7 + sd * 2) + 0.05 * Math.sin(an * 17 + sd * 3); const dy = Math.sin(an) > 0 ? 1.35 : 0.92; const X = cx + Math.cos(an) * R * n, Y = cy + Math.sin(an) * R * n * dy; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.closePath(); };
    const al = (k: number) => k * stain; c.save(); c.filter = 'blur(9px)'; shape(R0 * 1.12, 1); c.fillStyle = `rgba(196,170,122,${al(0.42)})`; c.fill(); c.filter = 'blur(4px)'; shape(R0, 1); c.fillStyle = `rgba(150,140,116,${al(0.5)})`; c.fill(); shape(R0 * 0.9, 1.1); c.fillStyle = `rgba(148,166,172,${al(0.85)})`; c.fill(); shape(R0 * 0.62, 2); c.fillStyle = `rgba(108,130,142,${al(0.62)})`; c.fill(); c.restore();
    blotch(c, cx - 30, cy + 40, R0 * 0.55, '#5E7683', 0.28 * stain, 19, 12);
    for (let i = 0; i < 13; i++) { const x = cx - R0 * 0.8 + ((i * 61) % 100) / 100 * R0 * 1.6, y = cy + R0 * (0.35 + ((i * 29) % 50) / 100), L = 170 + (i % 4) * 90, W2 = 9 + (i % 3) * 6; const g2 = c.createLinearGradient(0, y, 0, y + L); g2.addColorStop(0, `rgba(104,128,140,0)`); g2.addColorStop(0.25, `rgba(104,128,140,${al(0.7)})`); g2.addColorStop(1, `rgba(104,128,140,${al(0.35)})`); c.fillStyle = g2; c.beginPath(); c.ellipse(x, y + L / 2, W2, L / 2, 0, 0, 7); c.fill(); }
    c.strokeStyle = `rgba(92,80,62,${al(0.75)})`; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); [[0.36, 0.60], [0.40, 0.64], [0.385, 0.69], [0.45, 0.73], [0.43, 0.79], [0.50, 0.84], [0.48, 0.91]].forEach(([x, y], i) => (i ? c.lineTo(w * x, h * y) : c.moveTo(w * x, h * y))); c.moveTo(w * 0.45, h * 0.73); c.lineTo(w * 0.53, h * 0.70); c.lineTo(w * 0.56, h * 0.66); c.stroke();
  }
  const g = c.createLinearGradient(0, h, 0, h * 0.8); g.addColorStop(0, 'rgba(46,56,80,0.30)'); g.addColorStop(1, 'rgba(46,56,80,0)'); c.fillStyle = g; c.fillRect(0, h * 0.8, w, h * 0.2);
});
export type HouseProps = {t: number; rainT?: number; front?: boolean; left?: boolean; right?: boolean; tv?: number; lamp?: number; table?: boolean; ladder?: V3 | null; stain?: number; wet?: number; back?: boolean; sofa?: boolean; coffeeTable?: boolean; living?: boolean; rain?: boolean; counter?: boolean; tableP?: V3; tvMap?: THREE.Texture};
export const House: React.FC<HouseProps> = ({t, rainT, front = false, left = true, right = true, tv = 0, lamp = 1, table = true, ladder = [1.42, 0, -1.02], stain = 0.35, wet = 0.8, back = true, sofa = true, coffeeTable = true, living = true, rain = true, counter = true, tableP = [-1.18, 0, 0.02], tvMap}) => {
  const old = wallTex('dapur', '#AEBBC1', {brush: 0.07, grime: 0.10, seed: 4}), liv = wallTex('tamu', '#C3CBC8', {brush: 0.05, seed: 12}), trim = mat('#E6DFD0', {rough: 0.6}); const rt = rainT ?? t;
  const tk = tileTex('dapur', PAL.tile, [1, 1]), cab = mat('#5F7590', {rough: 0.55, env: 0.6}), top = mat('#DCCFB6', {rough: 0.35, env: 0.8});
  return (
    <group>
      <NoMirror>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={floorGeo(3.8, 3.42)} material={wetFloor(tk, '#ffffff', {wet, rough: 1, patch: 0.5})} receiveShadow />
        {living ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, -4.1]} geometry={floorGeo(4.8, 4.8)} material={wetFloor(tileTex('tamu', '#7F8698', [1, 1]), '#ffffff', {wet: 0.62, rough: 0.7, patch: 0.1})} receiveShadow /> : null}
      </NoMirror>
      <T g={G.box()} s={[3.8, 1.6, 3.42]} p={[0, -0.82, 0]} c="#414B66" cast={false} />
      {/* dinding belakang dapur dengan ambang pintu lebar */}
      <Wall p={[-1.27, H / 2, -1.67]} s={[1.1, H, 0.14]} tex={old} />
      <Wall p={[1.27, H / 2, -1.67]} s={[1.1, H, 0.14]} tex={freshTex(stain)} />
      <Wall p={[0, 2.13, -1.67]} s={[1.46, H - 1.91, 0.139]} tex={old} />
      {[-1, 1].map((k) => <T key={k} g={G.rbox(0.07, 1.94, 0.19, 0.012)} p={[k * 0.735, 0.97, -1.67]} m={trim} />)}<T g={G.rbox(1.54, 0.075, 0.19, 0.012)} p={[0, 1.93, -1.67]} m={trim} />
      {left ? <Wall p={[-1.87, H / 2, 0]} s={[0.12, H, 3.42]} tex={old} /> : null}
      {right ? <Wall p={[1.87, H / 2, 0]} s={[0.12, H, 3.42]} tex={old} /> : null}
      {front ? <Wall p={[0, H / 2, 1.76]} s={[3.8, H, 0.12]} tex={old} /> : null}
      {/* jendela + konter di kiri */}
      <Window p={[-1.28, 1.44, -1.585]} w={0.62} h={0.74} t={rt} />
      {counter ? <Gr p={[-1.36, 0, -1.33]}>
        <T g={G.rbox(0.88, 0.62, 0.44, 0.015)} p={[0, 0.33, 0]} m={cab} />{[-0.22, 0.22].map((x) => <React.Fragment key={x}><T g={G.rbox(0.39, 0.5, 0.02, 0.01)} p={[x, 0.33, 0.226]} m={mat('#6D85A2', {rough: 0.5, env: 0.6})} /><T g={G.rbox(0.09, 0.016, 0.022, 0.007)} p={[x * 0.55, 0.52, 0.246]} m={mat('#E0C16A', {metal: 0.5, rough: 0.3, env: 1})} /></React.Fragment>)}
        <T g={G.rbox(0.94, 0.045, 0.5, 0.014)} p={[0, 0.66, 0.01]} m={top} /><T g={G.rbox(0.36, 0.02, 0.28, 0.009)} p={[0.16, 0.683, 0]} m={mat('#AEB8BF', {metal: 0.5, rough: 0.3, env: 1})} /><T g={G.torus(0.06, 0.011, 20, Math.PI)} p={[0.16, 0.8, -0.1]} r={[0, 90, 0]} m={mat('#C9D0D5', {metal: 0.7, rough: 0.2, env: 1.2})} /><T g={G.cyl(0.011, 0.011, 0.12)} p={[0.16, 0.74, -0.16]} m={mat('#C9D0D5', {metal: 0.7, rough: 0.2, env: 1.2})} />
        <Plant p={[-0.32, 0.68, -0.02]} s={0.72} t={t} pot="#E9DDC4" />
        {[['#E0AD1A', 0.08], ['#8FB79A', 0.0]].map(([c, x], i) => <T key={i} g={G.lathe('stoples', [[0, 0], [0.036, 0], [0.04, 0.01], [0.04, 0.075], [0.03, 0.088], [0.03, 0.1], [0, 0.1]])} p={[-0.1 + (x as number), 0.683, 0.1 - i * 0.05]} m={mat(c as string, {rough: 0.35})} />)}
      </Gr> : null}
      {table ? <><Table p={tableP} w={0.92} d={0.66} h={0.56} /><Blob p={tableP} s={[1.2, 0.95]} a={0.4} /></> : null}
      {/* alat cat Pak Dedi */}
      {ladder ? <><Ladder p={ladder} r={[0, -34, 0]} h={1.42} /><Blob p={[ladder[0], 0, ladder[2]]} s={[0.8, 0.8]} a={0.35} /></> : null}
      <PaintCan p={[1.02, 0, -1.28]} r={[0, 30, 0]} /><PaintCan p={[1.3, 0, -1.4]} r={[0, 200, 0]} open={false} s={0.92} />
      <Brush p={[1.02, 0.19, -1.28]} r={[0, 40, 94]} s={0.9} /><T g={G.plane(0.8, 0.52)} p={[1.18, 0.004, -1.24]} r={[-90, 0, 6]} m={mat('#E8E4D8', {rough: 0.9})} cast={false} />
      {lamp >= 0 ? <Pendant p={[0.02, 1.82, 0.1]} drop={0.9} on={lamp} /> : null}
      {living ? <group>
        <Wall p={[-2.32, H / 2, -4.1]} s={[0.12, H, 4.72]} tex={liv} />
        <Wall p={[2.32, H / 2, -5.45]} s={[0.12, H, 2.02]} tex={liv} /><Wall p={[2.32, H / 2, -2.45]} s={[0.12, H, 1.42]} tex={liv} /><Wall p={[2.32, 2.13, -3.8]} s={[0.119, H - 1.91, 1.3]} tex={liv} />
        {back ? <Wall p={[0, H / 2, -6.46]} s={[4.76, H, 0.12]} tex={liv} /> : null}
        {[-1, 1].map((k) => <Wall key={k} p={[k * 2.1, H / 2, -1.69]} s={[0.5, H, 0.1]} tex={liv} />)}
        {sofa ? <><Sofa p={[0, 0, -3.35]} r={[0, 180, 0]} w={1.85} /><Blob p={[0, 0, -3.35]} s={[2.4, 1.15]} a={0.45} /></> : null}
        {coffeeTable ? <><Table p={[0, 0, -4.45]} w={0.95} d={0.5} h={0.33} c="#A9744A" /><Blob p={[0, 0, -4.45]} s={[1.2, 0.8]} a={0.4} /></> : null}
        {back ? <TV p={[0, 1.18, -6.33]} on={tv} w={1.6} map={tvMap} /> : null}
        <T g={G.rbox(1.9, 0.34, 0.4, 0.02)} p={[0, 0.2, -6.18]} m={mat('#ffffff', {map: woodTex('rak', '#8C6A52'), rough: 0.55})} />
        <Plant p={[-1.85, 0, -5.95]} s={1.7} t={t} pot="#D9CDB8" /><Plant p={[1.75, 0, -5.95]} s={1.35} t={t + 2} kind="lidah" pot="#5F7590" />
        <Frame p={[-2.25, 1.5, -4.4]} r={[0, 90, 0]} w={0.42} h={0.52} /><Frame p={[-2.25, 1.62, -3.6]} r={[0, 90, 0]} w={0.26} h={0.32} map={absTex(1)} />
      </group> : null}
      {rain ? <Rain box={[[-3.2, H + 0.05, -2.2], [3.2, H + 2.8, 1.2]]} n={150} t={rt} a={0.55} len={0.26} w={0.005} /> : null}
      <mesh position={[0.02, 0.006, 0.1]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(2.2, 2.2)} material={glow('#FFC774', {map: radial('pool', [[0, 'rgba(255,255,255,0.5)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: Math.round(16 * Math.max(0, lamp)) / 100, polygonOffset: true})} />
    </group>
  );
};
// lantai dengan UV dalam meter supaya ubin selalu persegi (1 ubin = .45 m, tekstur 4 ubin)
export const floorGeo = (w: number, d: number) => { const g = G.custom(`flr${w}|${d}`, () => { const q = new THREE.PlaneGeometry(w, d, Math.ceil(w / 0.35), Math.ceil(d / 0.35)); const u = q.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, ((u.getX(i) - 0.5) * w) / 1.8 + 0.125, ((u.getY(i) - 0.5) * d) / 1.8 + 0.125); return q; }); return g; };
