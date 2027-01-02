export {PAL} from './theme';
/** frame lokal paling mewakili tiap shot (untuk lembar cek) */
export const SHOT_PEAK: Record<number, number> = {1: 50, 2: 48, 3: 62, 4: 9, 5: 62, 6: 60, 7: 26, 8: 20, 9: 74, 10: 24, 11: 22, 12: 34, 13: 64, 14: 22, 15: 72, 16: 48, 17: 56, 18: 26, 19: 50, 20: 14, 21: 74, 22: 12, 23: 40, 24: 24, 25: 15, 26: 62};
for (const n of Object.keys(SHOT_PEAK).map(Number)) { SHOT_PEAK[n + 100] = SHOT_PEAK[n]; SHOT_PEAK[n + 200] = SHOT_PEAK[n]; }
