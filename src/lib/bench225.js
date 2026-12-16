/**
 * 225 lb bench press test (NFL-225 test): 1RM from max reps with 225 lb.
 *
 * Source: Mann, Stoner & Mayhew (2012), J Strength Cond Res 26(10):2623–2631,
 * PMID 22797002: 1RM (kg) = 103.5 + 3.08 × reps with 102.3 kg (225 lb).
 * 289 NCAA Division I football players (202 to fit, 87 to cross-check),
 * standard error of estimate 6.4 kg.
 */
export const BENCH225_INTERCEPT_KG = 103.5;
export const BENCH225_KG_PER_REP = 3.08;
export const BENCH225_SEE_KG = 6.4;
export const BENCH225_MAX_REPS = 50;

/** Estimated bench 1RM in kg from reps with 225 lb, or null for invalid reps. */
export function bench225Max(reps) {
  if (!Number.isInteger(reps) || reps < 1 || reps > BENCH225_MAX_REPS) return null;
  return BENCH225_INTERCEPT_KG + BENCH225_KG_PER_REP * reps;
}
