// DAPUR + RUANG TAMU satu ruang tembus. Dapur z -1.6..1.6 (x ±1.75), ruang tamu z -6.4..-1.75 (x ±2.25). Dinding depan dapur bisa dilepas (rumah boneka).
import React from 'react';
import * as THREE from 'three';
import {G, V3} from '../geo';
import {glow, mat, PAL} from '../mats';
import {Gr, T} from '../T';
import {blotch, ctex, tileTex, wallTex, woodTex, radial} from '../tex';
import {wetFloor} from '../water';
import {NoMirror} from '../Stage';
import {absTex, Blob, Brush, Frame, Ladder, PaintCan, Pendant, Plant, Rain, Sofa, Table, TV} from '../props/items';
import {Beam, brass, DoorFrame, Footing, Hinge, paintWood, Panel, Skirt, Wall, Window} from '../build';
import {Garden, Tuft, Vine} from '../garden';
import {Inst, rng} from '../inst';
import {stone, wood, worn} from '../surface';

export const H = 2.35; // tinggi dinding
export {Wall} from '../build';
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
  const old = wallTex('dapur'), liv = wallTex('tamu'), rk = mat('#ffffff', {sf: wood('rak', '#8C6A52', {seed: 71}), box: 0.7, rough: 0.62, env: 0.5, wx: [0.1, 0.2, 0]}), rk2 = mat('#F4E6D8', {sf: wood('rak', '#8C6A52', {seed: 71}), box: 0.7, rough: 0.62, env: 0.5, wx: [0.14, 0.2, 0]}), wd = mat('#ffffff', {sf: wood('tutup', '#B98A5E', {seed: 73}), box: 0.3, rough: 0.6}), steel = mat('#ffffff', {sf: worn('baja', '#C6CED4', {ro: 0.28, scr: 0.8, seed: 67}), box: 0.3, metal: 0.6, rough: 0.6, env: 1.2}); const rt = rainT ?? t;
  const tk = tileTex('dapur', PAL.tile, [1, 1]), cabS = worn('kabinet', '#5F7590', {ro: 0.5, scr: 0.9, seed: 62}), cab = mat('#ffffff', {sf: cabS, box: 0.6, rough: 0.72, env: 0.6, wx: [0.05, 0.6, 0]}), cab2 = mat('#EAF1FA', {sf: cabS, box: 0.6, rough: 0.72, env: 0.6, wx: [0.08, 0.6, 0]}), top = mat('#ffffff', {sf: stone('meja', '#CFC4AE', {seed: 69, moss: -0.6, size: 0.6}), box: 0.6, rough: 0.34, env: 0.8});
  const jar = (c: string) => mat(c, {rough: 0.35, env: 0.8});
  return (
    <group>
      <NoMirror>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={floorGeo(3.8, 3.42)} material={wetFloor(tk, '#ffffff', {wet, rough: 1, patch: 0.5})} receiveShadow />
        {living ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, -4.1]} geometry={floorGeo(4.8, 4.8)} material={wetFloor(tileTex('tamu', '#8C8A92', [1, 1]), '#ffffff', {wet: 0.62, rough: 0.7, patch: 0.1})} receiveShadow /> : null}
      </NoMirror>
      {/* irisan depan: ubin, adukan, pondasi batu kali, tanah & rumput */}
      <T g={G.box()} s={[3.8, 0.5, 3.3]} p={[0, -0.27, -0.04]} c="#5B5852" cast={false} /><Footing k="dpr" w={3.8} z={1.71} h={0.46} /><Footing k="dprl" w={3.42} z={1.9} yaw={-90} h={0.46} />
      <Garden k="rumah" rect={[-2.45, 2.45, -6.6, 1.78]} seed={11} trees={18} bushes={30} y={GY} clear={[[-3.4, 3.4, 1.7, 10]]} holes={[[2.2, 4.3, -6.6, -1.2]]} />
      {/* dinding belakang dapur dengan ambang pintu lebar */}
      <Wall p={[-1.27, H / 2, -1.67]} s={[1.1, H, 0.14]} tex={old} off={0.18} />
      <Wall p={[1.27, H / 2, -1.67]} s={[1.1, H, 0.14]} tex={freshTex(stain)} />
      <Wall p={[0, 2.13, -1.67]} s={[1.46, H - 1.91, 0.139]} tex={old} cope />
      <DoorFrame p={[0, 0, -1.67]} w={1.40} h={1.88} d={0.15} />
      <Skirt p={[-1.28, 0, -1.6]} L={1.0} /><Skirt p={[1.31, 0, -1.6]} L={1.0} />
      {left ? <><Wall p={[-1.87, H / 2, 0]} s={[0.12, H, 3.42]} tex={old} /><Skirt p={[-1.81, 0, 0.1]} yaw={90} L={3.2} /></> : null}
      {right ? <><Wall p={[1.87, H / 2, 0]} s={[0.12, H, 3.42]} tex={old} off={0.45} /><Skirt p={[1.81, 0, 0]} yaw={-90} L={3.4} /></> : null}
      {front ? <><Wall p={[0, H / 2, 1.76]} s={[3.8, H, 0.12]} tex={old} off={0.6} /><Skirt p={[0, 0, 1.7]} yaw={180} L={3.6} /></> : null}
      {/* sulur & pakis di tembok lembap */}
      <Vine k="vd1" a={[-1.8, 2.44, -1.59]} b={[-0.72, 2.44, -1.59]} n={[0, 0, 1]} seed={3} drop={0.34} /><Vine k="vd2" a={[1.05, 2.44, -1.59]} b={[1.8, 2.44, -1.59]} n={[0, 0, 1]} seed={9} drop={0.30} dens={0.8} />{left ? <Vine k="vd3" a={[-1.8, 2.44, -1.5]} b={[-1.8, 2.44, 1.5]} n={[1, 0, 0]} seed={14} drop={0.5} cast={false} /> : null}{right ? <Vine k="vd4" a={[1.8, 2.44, -1.4]} b={[1.8, 2.44, 1.6]} n={[-1, 0, 0]} seed={19} drop={0.42} dens={0.8} cast={false} /> : null}
      <Tuft k="dp" fern at={[[0.92, 0.0, -1.56], [1.62, 0, -1.55], [-1.76, 0, -0.72], [1.77, 0, -0.35]]} seed={6} />
      {/* jendela + konter di kiri */}
      <Window p={[-1.28, 1.44, -1.585]} w={0.62} h={0.74} t={rt} />
      {counter ? <Gr p={[-1.36, 0, -1.33]}>
        <T g={G.rbox(0.84, 0.07, 0.38, 0.006)} p={[0, 0.035, -0.02]} m={mat('#333C4E', {rough: 0.8})} /><T g={G.rbox(0.88, 0.57, 0.42, 0.010)} p={[0, 0.355, -0.01]} m={cab} />{[-0.215, 0.215].map((x) => <React.Fragment key={x}><T g={G.rbox(0.415, 0.515, 0.020, 0.006)} p={[x, 0.358, 0.208]} m={cab2} /><Panel p={[x, 0.358, 0.218]} w={0.30} h={0.40} m={cab2} /><T g={G.cap(0.0055, 0.10)} p={[x * 0.22, 0.44, 0.245]} m={brass()} />{[-0.045, 0.045].map((y) => <T key={y} g={G.cyl(0.0045, 0.0045, 0.022, 8)} p={[x * 0.22, 0.44 + y, 0.232]} r={[90, 0, 0]} m={brass()} cast={false} />)}{[0.52, 0.20].map((y) => <T key={y} g={G.cyl(0.006, 0.006, 0.06, 10)} p={[x + Math.sign(x) * 0.205, y, 0.218]} m={brass()} cast={false} />)}</React.Fragment>)}
        <T g={G.rbox(0.94, 0.045, 0.5, 0.014)} p={[0, 0.66, 0.01]} m={top} /><T g={G.rbox(0.92, 0.012, 0.47, 0.005)} p={[0, 0.634, 0.01]} m={mat('#8C8778', {rough: 0.8})} cast={false} />
        {/* dinding keramik kecil di balik wastafel: 3 baris ubin satu per satu */}
        <Inst k="keramik" g={G.rbox(0.088, 0.088, 0.012, 0.005, 2)} m={mat('#ffffff', {sf: worn('keramik', '#E4E2D6', {ro: 0.22, scr: 0.2, seed: 63}), box: 0.3, rough: 0.55, env: 1.0, wx: [0.06, 0, 0]})} f={() => { const R = rng(41), O = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 10; i++) { if (i === 8 && j === 2) continue; O.push({p: [-0.42 + i * 0.0925, 0.732 + j * 0.0925, -0.258] as V3, r: [R(-0.02, 0.02), R(-0.02, 0.02), R(-0.012, 0.012)] as V3, c: new THREE.Color((i + j) % 2 ? '#F1EFE6' : '#8FB4B8').multiplyScalar(R(0.84, 1.06))}); } return O; }} />
        {/* bak cuci + keran melengkung */}
        <T g={G.rbox(0.38, 0.014, 0.30, 0.006)} p={[0.16, 0.684, 0.01]} m={steel} /><T g={G.rbox(0.30, 0.008, 0.22, 0.003)} p={[0.16, 0.6895, 0.01]} m={mat('#59636E', {rough: 0.35, metal: 0.4, env: 0.9})} /><T g={G.cyl(0.018, 0.018, 0.004, 18)} p={[0.16, 0.694, 0.01]} m={mat('#2A313B', {rough: 0.5})} cast={false} />
        <T g={keran()} p={[0.16, 0.69, -0.16]} m={steel} /><T g={G.cyl(0.022, 0.026, 0.02, 20)} p={[0.16, 0.70, -0.16]} m={steel} />{[-1, 1].map((k) => <Gr key={k} p={[0.16 + k * 0.065, 0.70, -0.16]}><T g={G.cyl(0.010, 0.012, 0.03, 14)} p={[0, 0.01, 0]} m={steel} /><T g={G.cap(0.005, 0.034)} p={[0, 0.030, 0]} r={[0, 0, 90]} m={steel} /><T g={G.cap(0.005, 0.034)} p={[0, 0.030, 0]} r={[90, 0, 0]} m={steel} /></Gr>)}
        <Plant p={[-0.32, 0.68, -0.02]} s={0.72} t={t} pot="#E9DDC4" />
        {[['#E0AD1A', 0.08], ['#8FB79A', 0.0]].map(([c, x], i) => <Gr key={i} p={[-0.1 + (x as number), 0.683, 0.1 - i * 0.05]}><T g={G.lathe('stoples', [[0, 0], [0.036, 0], [0.04, 0.01], [0.04, 0.075], [0.03, 0.088], [0.03, 0.1], [0, 0.1]])} m={jar(c as string)} /><T g={G.cyl(0.033, 0.033, 0.018, 20)} p={[0, 0.105, 0]} m={wd} /><T g={G.sphere(10)} s={0.008} p={[0, 0.119, 0]} m={wd} cast={false} /></Gr>)}
      </Gr> : null}
      {table ? <><Table p={tableP} w={0.92} d={0.66} h={0.56} /><Blob p={tableP} s={[1.2, 0.95]} a={0.3} /></> : null}
      {/* alat cat Pak Dedi */}
      {ladder ? <><Ladder p={ladder} r={[0, -34, 0]} h={1.42} /><Blob p={[ladder[0], 0, ladder[2]]} s={[0.8, 0.8]} a={0.28} /></> : null}
      <PaintCan p={[1.02, 0, -1.28]} r={[0, 30, 0]} /><PaintCan p={[1.3, 0, -1.4]} r={[0, 200, 0]} open={false} s={0.92} />
      <Brush p={[1.02, 0.19, -1.28]} r={[0, 40, 94]} s={0.9} /><T g={tarp()} p={[1.18, 0.004, -1.24]} r={[0, 6, 0]} m={mat('#E6E1D2', {rough: 0.9, side: THREE.DoubleSide, wx: [0.1, 0.5, 0]})} cast={false} />
      {lamp >= 0 ? <><Pendant p={[0.02, 1.82, 0.1]} drop={0.52} on={lamp} /><Beam p={[0, 2.49, 0.1]} L={4.1} rope={0.02} /></> : null}
      {living ? <group>
        <Wall p={[-2.32, H / 2, -4.1]} s={[0.12, H, 4.72]} tex={liv} /><Skirt p={[-2.26, 0, -4.1]} yaw={90} L={4.6} />
        <Wall p={[2.32, H / 2, -5.45]} s={[0.12, H, 2.02]} tex={liv} /><Wall p={[2.32, H / 2, -2.45]} s={[0.12, H, 1.42]} tex={liv} /><Wall p={[2.32, 2.13, -3.8]} s={[0.119, H - 1.91, 1.3]} tex={liv} cope />
        <Skirt p={[2.26, 0, -5.45]} yaw={-90} L={1.9} /><Skirt p={[2.26, 0, -2.45]} yaw={-90} L={1.35} />
        {back ? <><Wall p={[0, H / 2, -6.46]} s={[4.76, H, 0.12]} tex={liv} off={0.3} /><Skirt p={[0, 0, -6.4]} L={4.5} /></> : null}
        {[-1, 1].map((k) => <Wall key={k} p={[k * 2.1, H / 2, -1.69]} s={[0.5, H, 0.1]} tex={liv} cope={false} />)}
        {back ? <Vine k="vt1" a={[-2.2, 2.42, -6.38]} b={[2.2, 2.42, -6.38]} n={[0, 0, 1]} seed={27} drop={0.3} dens={0.6} /> : <Garden k="depan" rect={[-1.6, 1.6, 0.4, 2.0]} seed={83} trees={9} bushes={14} grass={1800} y={GY} ground={false} holes={[[-2.45, 2.45, -6.6, 1.78]]} />}
        {sofa ? <><Sofa p={[0, 0, -3.35]} r={[0, 180, 0]} w={1.85} /><Blob p={[0, 0, -3.35]} s={[2.4, 1.15]} a={0.34} /></> : null}
        {coffeeTable ? <><Table p={[0, 0, -4.45]} w={0.95} d={0.5} h={0.33} c="#A9744A" /><Blob p={[0, 0, -4.45]} s={[1.2, 0.8]} a={0.3} /></> : null}
        {back ? <TV p={[0, 1.18, -6.33]} on={tv} w={1.6} map={tvMap} /> : null}
        {/* rak TV: laci berbilah, kaki bubut */}
        <Gr p={[0, 0.2, -6.18]}><T g={G.rbox(1.9, 0.30, 0.38, 0.012)} m={rk} /><T g={G.rbox(1.96, 0.028, 0.42, 0.010)} p={[0, 0.158, 0.004]} m={rk} />{[-0.64, 0, 0.64].map((x, q) => <React.Fragment key={x}><T g={G.rbox(0.60, 0.235, 0.016, 0.005)} p={[x, -0.006, 0.192]} m={rk2} />{q === 1 ? <>{Array.from({length: 13}, (_, i) => <T key={i} g={G.rbox(0.018, 0.20, 0.012, 0.005, 1)} p={[x - 0.258 + i * 0.043, -0.006, 0.205]} m={rk} cast={false} />)}</> : <><Panel p={[x, -0.006, 0.20]} w={0.50} h={0.17} m={rk2} /><T g={G.cap(0.006, 0.09)} p={[x, -0.006, 0.232]} r={[0, 0, 90]} m={brass()} /></>}</React.Fragment>)}{[-0.86, 0.86].map((x) => [0.13, -0.13].map((z) => <T key={x + '|' + z} g={G.cyl(0.022, 0.014, 0.05, 14)} p={[x, -0.175, z]} m={rk} />))}</Gr>
        <Plant p={[-1.85, 0, -5.95]} s={1.7} t={t} pot="#D9CDB8" /><Plant p={[1.75, 0, -5.95]} s={1.35} t={t + 2} kind="lidah" pot="#5F7590" />
        <Frame p={[-2.25, 1.5, -4.4]} r={[0, 90, 0]} w={0.42} h={0.52} /><Frame p={[-2.25, 1.62, -3.6]} r={[0, 90, 0]} w={0.26} h={0.32} map={absTex(1)} />
      </group> : null}
      {rain ? <Rain box={[[-3.2, H + 0.05, -2.2], [3.2, H + 2.8, 1.2]]} n={150} t={rt} a={0.55} len={0.26} w={0.005} /> : null}
      <mesh position={[0.02, 0.006, 0.1]} rotation={[-Math.PI / 2, 0, 0]} geometry={G.plane(2.2, 2.2)} material={glow('#FFC774', {map: radial('pool', [[0, 'rgba(255,255,255,0.5)'], [1, 'rgba(255,255,255,0)']]), add: true, alpha: Math.round(12 * Math.max(0, lamp)) / 100, polygonOffset: true})} />
    </group>
  );
};
const GY = -0.5; // muka tanah
// keran leher angsa
const keran = () => G.custom('keran', () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0, 0.11, 0], [0, 0.155, 0.03], [0, 0.155, 0.085], [0, 0.115, 0.11]].map((q) => new THREE.Vector3(...(q as V3)))), 24, 0.0095, 12));
// kain alas cat yang kusut
const tarp = () => G.custom('terpal', () => { const g = new THREE.PlaneGeometry(0.84, 0.56, 40, 28), a = g.getAttribute('position') as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); const e = Math.max(Math.abs(x) / 0.42, Math.abs(y) / 0.28); a.setXYZ(i, x + Math.sin(y * 31) * 0.010 * e, 0.004 + 0.007 * Math.abs(Math.sin(x * 15 + y * 9) + Math.sin(y * 21 - x * 6)) * 0.6, -y + Math.sin(x * 27) * 0.010 * e); } g.computeVertexNormals(); return g; });
// lantai dengan UV dalam meter supaya ubin selalu persegi (1 ubin = .45 m, tekstur 4 ubin)
export const floorGeo = (w: number, d: number) => { const g = G.custom(`flr${w}|${d}`, () => { const q = new THREE.PlaneGeometry(w, d, Math.ceil(w / 0.35), Math.ceil(d / 0.35)); const u = q.getAttribute('uv') as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, ((u.getX(i) - 0.5) * w) / 1.8 + 0.125, ((u.getY(i) - 0.5) * d) / 1.8 + 0.125); return q; }); return g; };
