import { describe, it, expect } from 'vitest';
import dots from '../../src/data/opl-dots.json';
import pct from '../../src/data/opl-percentiles.json';

describe('DOTS percentiles from OpenPowerlifting', () => {
  it('comes from the same export as the lift percentiles', () => {
    expect(dots.exportDate).toBe(pct.exportDate);
    expect(dots.groups.M.count + dots.groups.F.count).toBe(pct.lifters);
  });
  it('has 99 rising percentiles per sex in a plausible range', () => {
    for (const sex of ['M', 'F']) {
      const v = dots.groups[sex].dots;
      expect(v).toHaveLength(99);
      for (let i = 1; i < v.length; i++) expect(v[i]).toBeGreaterThanOrEqual(v[i - 1]);
      expect(v[49]).toBeGreaterThan(200);
      expect(v[49]).toBeLessThan(500);
      expect(dots.groups[sex].count).toBeGreaterThan(1000);
    }
  });
});
