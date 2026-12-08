// Meet attempt planner.
// Source: Travis, Zourdos & Bazyler (2021), Weight Selection Attempts of Elite
// Classic Powerlifters, Percept Mot Skills 128(1):507–521, PMID 33095691.
// 109 lifters who made all nine attempts at IPF Classic Worlds 2012–2019:
// openers were ~91% of the third attempt, then ~+5% (A1→A2) and ~+3% (A2→A3).
// These are typical averages of elite lifters, not rules; they don't multiply
// out exactly (0.91 × 1.05 × 1.03 ≈ 0.98), so the second attempt is placed
// with the +5% jump and the third is the lifter's own goal.
import { loadableDown } from './onerepmax.js';

export const OPENER_FRACTION = 0.91;
export const SECOND_JUMP = 0.05;

const round3 = (v) => Math.round(v * 1000) / 1000;

/**
 * Plan three attempts from the expected third attempt (goal), loadable in
 * steps of `step` (2.5 kg or 5 lb). Returns null for an unusable goal.
 */
export function meetAttempts(goal, step) {
  if (!(goal > 0) || !(step > 0)) return null;
  const third = loadableDown(goal, step);
  if (third < 3 * step) return null;
  const first = loadableDown(OPENER_FRACTION * goal, step);
  const raw2 = round3(Math.round((first * (1 + SECOND_JUMP)) / step) * step);
  const second = Math.min(third - step, Math.max(first + step, raw2));
  const pct = (w) => (w / third) * 100;
  return {
    attempts: [first, second, third].map((weight, i) => ({ attempt: i + 1, weight, pctOfThird: pct(weight) })),
    jumps: [((second - first) / first) * 100, ((third - second) / second) * 100],
  };
}
