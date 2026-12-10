import { describe, it, expect } from 'vitest';
import { qpointsCurve, qpointsScore, QPOINTS_COEFFICIENTS } from '../../src/lib/qpoints.js';

describe('Q-points (Huebner et al. 2023, Table 1, 0.9 quantile)', () => {
  it('reproduces the paper: f(81) men = 356.16 and 81 kg × 340 kg = 442.24', () => {
    expect(qpointsCurve(81, 'male')).toBeCloseTo(356.16, 2);
    expect(qpointsScore(340, 81, 'male').score).toBeCloseTo(442.24, 2);
  });
  it('Tmax is the curve at 180 kg (men) and 160 kg (women)', () => {
    expect(qpointsCurve(180, 'male')).toBeCloseTo(QPOINTS_COEFFICIENTS.male.tmax, 1);
    expect(qpointsCurve(160, 'female')).toBeCloseTo(QPOINTS_COEFFICIENTS.female.tmax, 1);
  });
  it('lighter lifters get a factor above 1 at the reference bodyweight it is 1', () => {
    expect(qpointsScore(100, 180, 'male').factor).toBeCloseTo(1, 3);
    expect(qpointsScore(100, 61, 'male').factor).toBeGreaterThan(1);
    expect(qpointsScore(100, 59, 'female').factor).toBeGreaterThan(1);
  });
  it('rejects bad input', () => {
    expect(() => qpointsScore(0, 81, 'male')).toThrow(RangeError);
    expect(() => qpointsScore(100, 30, 'male')).toThrow(RangeError);
    expect(() => qpointsCurve(81, 'x')).toThrow(RangeError);
  });
});
