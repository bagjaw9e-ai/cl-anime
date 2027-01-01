// 27 · Macro kepala resleting yang sudah mentok di ujung.
import {React, G, mat, PAL, Gr, T, weave, grain, ease, mix, type ShotFn} from './kit';
export const S27: ShotFn = ({t, u, s}) => {
  const g = Math.max(0, 1 - s / 0.5) * Math.sin(s * 26) * 9; // kepala resleting masih berayun pelan
  const sh = mat(PAL.suitcase, {sf: grain(), ns: 0.22, box: 0.05, rough: 0.36, coat: 0.35, env: 0.75}), TH = mat('#E2C377', {metal: 0.65, rough: 0.26, env: 1.25, coat: 0.3, wx: [0.16, 0.25, 0]}), CR = mat('#D5DAE0', {metal: 0.8, rough: 0.17, env: 1.5, coat: 0.3, wx: [0.05, 0.25, 0]}), y = mix(-0.075, 0, ease(s / 0.75)) * 1;
  return {cam: {p: [mix(0.16, 0.12, u), 0.03, mix(0.62, 0.56, u)], at: [0, -0.012, 0], fov: 34}, light: {key: {p: [-1.4, 2.4, 2.6], c: '#FFF4E4', i: 1.6, at: [0, 0, 0], span: 0.6}, hemi: {sky: '#DCE6EE', ground: '#6D7896', i: 1.0}, amb: 0.16, env: 0.8, pts: [{p: [0.5, 0.3, 0.6], c: '#FFC774', i: 0.35, d: 2}]}, look: {near: 2, far: 7, dof: {d: 0.6, r: 0.5, k: 0.8}}, mirror: null, node: <>
    <T g={G.rbox(0.9, 1.4, 0.3, 0.06, 5)} p={[0, 0, -0.18]} m={sh} />{[-0.3, -0.2, 0.2, 0.3].map((x) => <T key={x} g={G.rbox(0.05, 1.3, 0.04, 0.019, 4)} p={[x, 0, -0.03]} m={sh} />)}
    <T g={G.rbox(0.13, 1.4, 0.02, 0.006)} p={[0, 0, -0.028]} m={mat('#ffffff', {sf: weave('pitares', '#2A4C9C', {n: 40, seed: 31}), box: 0.075, rough: 0.8})} />{[-1, 1].map((k) => <React.Fragment key={k}>{Array.from({length: 40}, (_, i) => <T key={i} g={G.rbox(0.0035, 0.014, 0.0035, 0.0016, 2)} p={[k * 0.052, 0.38 - i * 0.02, -0.0165]} r={[0, 0, k * 8]} m={mat('#8FA6DA', {rough: 0.7})} cast={false} />)}</React.Fragment>)}
    {Array.from({length: 34}, (_, i) => { const Y = 0.1 - i * 0.0185; return Y > y + 0.03 ? <T key={i} g={G.rbox(0.03, 0.0095, 0.012, 0.004, 2)} p={[0, Y, -0.013]} m={mat('#5E6B84', {rough: 0.6})} ol={0} /> : <React.Fragment key={i}><T g={G.rbox(0.034, 0.0085, 0.016, 0.0038, 2)} p={[-0.009, Y, -0.012]} m={TH} ol={2} /><T g={G.rbox(0.034, 0.0085, 0.016, 0.0038, 2)} p={[0.009, Y - 0.009, -0.012]} m={TH} ol={2} /></React.Fragment>; })}
    <T g={G.rbox(0.088, 0.034, 0.03, 0.011, 4)} p={[0, 0.066, -0.006]} m={CR} />
    <Gr p={[0, y, 0]}><T g={G.rbox(0.07, 0.092, 0.03, 0.013, 4)} m={CR} /><T g={G.rbox(0.02, 0.05, 0.018, 0.008, 3)} p={[0, 0.004, 0.018]} m={CR} /><Gr p={[0, -0.012, 0.026]} r={[4, 0, g]}><T g={G.torus(0.016, 0.0055, 30)} p={[0, -0.012, 0]} m={CR} /><T g={G.rbox(0.036, 0.112, 0.01, 0.0048, 3)} p={[0, -0.078, 0]} m={CR} /><T g={G.rbox(0.018, 0.05, 0.012, 0.005, 3)} p={[0, -0.09, 0]} m={mat('#2C4FA5', {rough: 0.5})} /></Gr></Gr>
    <mesh position={[0, 0, -1.4]} geometry={G.plane(6, 4)} material={mat('#AEB9C0', {rough: 0.95})} />
  </>};
};
