import { describe, it, expect } from 'vitest';
import pct from '../../src/data/opl-percentiles.json';
import ratios from '../../src/data/opl-ratios.json';
import ages from '../../src/data/opl-ages.json';
import { liftShares } from '../../src/lib/big3.js';

describe('Big 3 ratio and age data', () => {
  it('comes from the same export as the percentiles', () => {
    expect(ratios.exportDate).toBe(pct.exportDate);
    expect(ages.exportDate).toBe(pct.exportDate);
    expect(ratios.groups.M.all.count + ratios.groups.F.all.count).toBe(pct.lifters);
  });
  it('has rising quartiles, and median shares that add up to about 100%', () => {
    for (const sex of ['M', 'F']) for (const g of Object.values(ratios.groups[sex])) {
      for (const l of ['squat', 'bench', 'deadlift']) expect([...g[l]].sort((a, b) => a - b)).toEqual(g[l]);
      expect(Math.abs(g.squat[1] + g.bench[1] + g.deadlift[1] - 100)).toBeLessThan(1);
    }
  });
  it('hides small age cells and keeps every age group above 100 lifters', () => {
    for (const sex of ['M', 'F']) {
      expect(Object.keys(ages.groups[sex])).toEqual(['14-18', '19-23', '24-39', '40-49', '50-59', '60-69', '70-999']);
      for (const g of Object.values(ages.groups[sex])) expect(g.count).toBeGreaterThan(100);
    }
    expect(ages.groups.M['70-999'].medianTotalByClass['59']).toBeNull();
  });
});

describe('liftShares', () => {
  it('splits a total into percentages and ratios to the squat', () => {
    const r = liftShares(180, 120, 200);
    expect(r.total).toBe(500);
    expect([r.squat, r.bench, r.deadlift]).toEqual([36, 24, 40]);
    expect(r.benchToSquat).toBeCloseTo(0.6667, 4);
    expect(r.deadliftToSquat).toBeCloseTo(1.1111, 4);
  });
  it('rejects missing or zero lifts', () => {
    expect(liftShares(0, 100, 100)).toBeNull();
    expect(liftShares(100, NaN, 100)).toBeNull();
  });
});
