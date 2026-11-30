// Pose & ekspresi PRESENTER per waktu lagu (detik), mengikuti storyboard. Pose ganti di awal scene (beat) + mikro-beat di scene panjang.
import {Expression, PoseName} from './components/Character';

export type PKey = [number, PoseName, Expression];
export const PRESENTER_TRACK: PKey[] = [
  // BAIT 1
  [0.0, 'hands_on_cheeks_shocked', 'shocked'],
  [2.23, 'facepalm', 'guilty'],
  [4.23, 'pointing_at_card', 'serious'],
  [7.03, 'hand_on_heart_sad', 'sad'],
  [9.43, 'shrug', 'confused'],
  [11.83, 'shrug', 'cold'],
  [13.03, 'magnifier_look', 'serious'],
  [15.83, 'hand_on_heart_sad', 'sad'],
  [17.43, 'hands_together_please', 'sad'],
  [19.43, 'arms_crossed_X', 'angry'],
  [22.63, 'stop_hand', 'serious'],
  // BAIT 2 (tema medis)
  [38.63, 'nodding_serious', 'serious'],
  [41.83, 'pointing_at_card', 'serious'],
  [43.03, 'thumbs_down', 'angry'],
  [45.03, 'magnifier_look', 'serious'],
  [48.63, 'finger_up_idea', 'curious'],
  [51.43, 'hand_on_heart_sad', 'sad'],
  [54.63, 'hands_together_please', 'sad'],
  [56.23, 'shrug', 'confused'],
  [58.23, 'facepalm', 'guilty'],
  [61.03, 'hands_on_cheeks_shocked', 'shocked'],
  // INTERLUDE (muncul dari gelap) + BRIDGE (tempo tegang)
  [86.63, 'nodding_serious', 'serious'],
  [88.23, 'hands_on_cheeks_shocked', 'shocked'],
  [91.83, 'facepalm', 'guilty'],
  [93.63, 'pointing_at_card', 'serious'],
  [96.63, 'magnifier_look', 'serious'],
  [98.63, 'arms_crossed_X', 'cold'],
  [100.62, 'arms_crossed_X', 'angry'],
  [101.14, 'arms_crossed_X', 'sad'],
];
// keyframe dalam FRAME untuk prop pose/expression rig Character
export const poseKF = () => PRESENTER_TRACK.map(([t, p]) => [Math.round(t * 30), p] as [number, PoseName]);
export const exprKF = () => PRESENTER_TRACK.map(([t, , e]) => [Math.round(t * 30), e] as [number, Expression]);

// presenter tampil di section ini (masuk dari bawah di awal, turun keluar sebelum transisi ke reff)
export const PRESENTER_WINDOWS: Array<[number, number]> = [[0, 25.83], [38.63, 64.23], [86.63, 102.63]];
