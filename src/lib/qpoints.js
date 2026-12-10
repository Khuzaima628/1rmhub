/**
 * Q-points: compares Olympic weightlifting totals across bodyweights.
 *
 * Source: Huebner, Meltzer, Bjarnason & Perperoglou (2023), "Comparison of Olympic-Style
 * Weightlifting Performances of Elite Athletes: Scaling Models Account for
 * Body Mass", Med Sci Sports Exerc
 * 55(12):2281–2289, PMID 37436931, PMC10662604. Table 1, 0.9 quantile:
 *
 *   f(B)     = β0 + β1·(B/100)^-2 + β2·(B/100)^2      (B = bodyweight, kg)
 *   Q-points = total × Tmax / f(B),  Tmax = f(180) men, f(160) women
 *
 * Checked against the paper: f(81) men = 356.16, Tmax 463.26 (men) and
 * 306.54 (women), and 81 kg lifting 340 kg = 442.24 Q-points.
 *
 * Pure functions only. All weights in KG.
 */

export const QPOINTS_COEFFICIENTS = {
  male: { b0: 416.7, b1: -47.87, b2: 18.93, tmax: 463.26 },
  female: { b0: 266.5, b1: -19.44, b2: 18.61, tmax: 306.54 },
};

/**
 * Lightest bodyweight we score. The curve falls steeply toward zero below the
 * lightest competitors in the study's IWF data, so scores there would be
 * meaningless (our choice, stated on the page).
 */
export const QPOINTS_MIN_BODYWEIGHT = { male: 45, female: 40 };

/** Modelled 90th-percentile total f(B) for a bodyweight (kg) and sex. */
export function qpointsCurve(bodyweightKg, sex) {
  const c = QPOINTS_COEFFICIENTS[sex];
  if (!c) throw new RangeError(`Unknown sex for Q-points: ${sex}`);
  const x = bodyweightKg / 100;
  return c.b0 + c.b1 / (x * x) + c.b2 * x * x;
}

/** Q-points for a weightlifting total (kg) at a bodyweight (kg). Returns { score, factor }. */
export function qpointsScore(totalKg, bodyweightKg, sex) {
  if (!(totalKg > 0)) throw new RangeError('Q-points needs a positive total');
  if (!(bodyweightKg >= QPOINTS_MIN_BODYWEIGHT[sex])) throw new RangeError('Bodyweight below the Q-points range');
  const factor = QPOINTS_COEFFICIENTS[sex].tmax / qpointsCurve(bodyweightKg, sex);
  return { score: totalKg * factor, factor };
}
