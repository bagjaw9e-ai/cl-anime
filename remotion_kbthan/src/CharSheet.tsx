// Lembar cek: SheetChar (semua pose; kunci ACT > 100 = pasangan di shot n-100), SheetBg (semua tempat + subjek), SheetIll (ilustrasi). Bukan bagian video.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {ACT} from './characterTrack';
import {FONT} from './fonts';
import {PAL, SHOT_PEAK} from './sheetdata';
import {SHOTS} from './shots';
import {Man} from './components/FlatCharacter';
import {Her} from './components/FlatFemale';
import {BlurredPhone} from './components/BlurredPhone';
import {RimLight} from './components/light';
import {ShotView} from './Main';
import {ILL} from './illustrations/catalog';
export const SheetChar: React.FC = () => { const L = [...SHOTS.filter((s) => s.char && ACT[s.n]).map((s) => s.n), ...Object.keys(ACT).map(Number).filter((n) => n > 100 && SHOTS[n - 101])], cw = 330, ch = 420; return <svg viewBox={`0 0 ${cw * 10} ${ch * Math.ceil(L.length / 10)}`} width="100%" style={{background: '#33241b'}}><defs><RimLight id="rc" color="#FFDFA8" /></defs>{L.map((n, i) => { const s = SHOTS[(n % 100) - 1], a = ACT[n], t = SHOT_PEAK[n] ?? Math.round(s.d * 0.62), e = typeof a.expr === 'function' ? a.expr(t) : a.expr, C = n > 100 ? Her : Man; return <g key={n} transform={`translate(${(i % 10) * cw},${Math.floor(i / 10) * ch})`}><rect x={6} y={6} width={cw - 12} height={ch - 12} rx={20} fill={i % 2 ? '#3f2d22' : '#4a3427'} /><clipPath id={`k${n}`}><rect x={6} y={6} width={cw - 12} height={ch - 12} rx={20} /></clipPath><g clipPath={`url(#k${n})`}><g transform={n === 32 ? 'translate(190,210) scale(.33)' : `translate(${165 - 0.36 * (a.pose(t, s.d).px ?? 0)},372) scale(.36)`}><C slots={(j) => ({B: j.p.B.s === 'hold' && (j.p.B.gw ?? 0) > 30 ? <BlurredPhone t={t} y={-50} w={(j.p.B.gw ?? 50) * 2} h={(j.p.B.gw ?? 50) * 3.6} glow={0} /> : null})} t={t} x={0} y={n === 32 ? 330 : 0} s={1} pose={a.pose(t, s.d)} expr={e} blinks={[]} /></g></g><text x={18} y={36} fontFamily={FONT} fontWeight={800} fontSize={20} fill="#FFD9A0">{n > 100 ? `${n - 100}P` : n}</text><text x={165} y={400} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={13.5} fill="#fff">{a.name}</text></g>; })}</svg>; };
export const SheetBg: React.FC = () => { const n = useCurrentFrame() + 1, s = SHOTS[n - 1]; return <svg viewBox="0 0 1080 1920" width="100%"><ShotView n={n} t={SHOT_PEAK[n] ?? Math.round(s.d * 0.62)} still /><rect x={24} y={1770} width={1032} height={110} rx={30} fill="#000" opacity={0.62} /><text x={540} y={1846} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={62} fill="#fff">{`${n}${s.tilt ? ' ⚡' : ''} ${s.bg}`}</text></svg>; };
/** frame genap = hanya tempat, ganjil = hanya subjek (latar hijau murni) → scripts/check_shots.py */
export const Probe: React.FC = () => { const f = useCurrentFrame(), n = Math.floor(f / 2) + 1, s = SHOTS[n - 1]; return <svg viewBox="0 0 1080 1920" width="100%" style={{background: f % 2 ? '#00ff00' : '#000'}}><ShotView n={n} t={SHOT_PEAK[n] ?? Math.round(s.d * 0.62)} still only={f % 2 ? 'sub' : 'bg'} /></svg>; };
export const SheetIll: React.FC = () => { const cw = 420, ch = 400, c = 7; return <svg viewBox={`0 0 ${cw * c} ${ch * Math.ceil(ILL.length / c)}`} width="100%" style={{background: '#33241b'}}>{ILL.map((q, i) => <g key={i} transform={`translate(${(i % c) * cw},${Math.floor(i / c) * ch})`}><rect x={6} y={6} width={cw - 12} height={ch - 12} rx={24} fill={i % 2 ? '#3f2d22' : '#4a3427'} /><clipPath id={`q${i}`}><rect x={6} y={6} width={cw - 12} height={ch - 12} rx={24} /></clipPath><g clipPath={`url(#q${i})`}><g transform={`translate(${cw / 2},${ch / 2 - 14})`}>{q.el}</g></g><text x={cw / 2} y={ch - 22} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={19} fill="#FFD9A0">{q.name}</text></g>)}</svg>; };
void PAL;
