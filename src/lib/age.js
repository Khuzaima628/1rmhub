/**
 * Age coefficients for powerlifting (age-adjusted totals and points).
 *
 * Table copied from the OpenPowerlifting project (crates/coefficients/src/
 * mcculloch.rs), which documents where each range comes from:
 *   14–22  Foster coefficients (juniors)
 *   23–40  1.00 (no adjustment)
 *   41–80  McCulloch coefficients (masters), corrected by OpenPowerlifting
 *          against the WPC Glossbrenner masters table
 *   81–90  USAPL age coefficients
 * OpenPowerlifting's values below 14 and above 90 are labelled as guesses, so
 * we leave them out and the calculator doesn't score those ages.
 *
 * OpenPowerlifting's "McCulloch points" are DOTS × age coefficient.
 * Pure functions only.
 */

export const AGE_MIN = 14;
export const AGE_MAX = 90;

// Index 0 = age 14.
const COEFFICIENTS = [
  1.23, 1.18, 1.13, 1.08, 1.06, 1.04, 1.03, 1.02, 1.01, // 14–22 (Foster)
  1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, // 23–40
  1.010, 1.020, 1.031, 1.043, 1.055, 1.068, 1.082, 1.097, 1.113, 1.130, // 41–50 (McCulloch)
  1.147, 1.165, 1.184, 1.204, 1.225, 1.246, 1.268, 1.291, 1.315, 1.340, // 51–60
  1.366, 1.393, 1.421, 1.450, 1.480, 1.511, 1.543, 1.576, 1.610, 1.645, // 61–70
  1.681, 1.718, 1.756, 1.795, 1.835, 1.876, 1.918, 1.961, 2.005, 2.050, // 71–80
  2.096, 2.143, 2.190, 2.238, 2.287, 2.337, 2.388, 2.440, 2.494, 2.549, // 81–90 (USAPL)
];

/** Which published table an age's coefficient comes from. */
export function ageSource(age) {
  if (age <= 22) return 'Foster';
  if (age <= 40) return 'none';
  if (age <= 80) return 'McCulloch';
  return 'USAPL';
}

/** Age coefficient for a whole-number age 14–90, or null outside that range. */
export function ageCoefficient(age) {
  if (!Number.isInteger(age) || age < AGE_MIN || age > AGE_MAX) return null;
  return COEFFICIENTS[age - AGE_MIN];
}
