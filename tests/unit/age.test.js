import { describe, it, expect } from 'vitest';
import { ageCoefficient, ageSource, AGE_MIN, AGE_MAX } from '../../src/lib/age.js';

describe('age coefficients (OpenPowerlifting mcculloch.rs)', () => {
  it('matches the source table at checkpoints', () => {
    expect(ageCoefficient(14)).toBe(1.23);
    expect(ageCoefficient(22)).toBe(1.01);
    expect(ageCoefficient(23)).toBe(1);
    expect(ageCoefficient(40)).toBe(1);
    expect(ageCoefficient(41)).toBe(1.01);
    expect(ageCoefficient(50)).toBe(1.13);
    expect(ageCoefficient(60)).toBe(1.34);
    expect(ageCoefficient(80)).toBe(2.05);
    expect(ageCoefficient(81)).toBe(2.096);
    expect(ageCoefficient(90)).toBe(2.549);
  });
  it('has one value per age and rises with age after 40', () => {
    for (let a = AGE_MIN; a <= AGE_MAX; a++) expect(ageCoefficient(a)).toBeGreaterThan(0);
    for (let a = 41; a <= AGE_MAX; a++) expect(ageCoefficient(a)).toBeGreaterThan(ageCoefficient(a - 1));
  });
  it('rejects ages outside 14–90 and non-whole ages', () => {
    for (const a of [13, 91, 0, -1, 45.5, NaN]) expect(ageCoefficient(a)).toBeNull();
  });
  it('names the source table', () => {
    expect([ageSource(16), ageSource(30), ageSource(55), ageSource(85)]).toEqual(['Foster', 'none', 'McCulloch', 'USAPL']);
  });
});
