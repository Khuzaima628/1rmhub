/**
 * Rep max chart from one set (repMaxesFromSet): every formula inverted the same
 * way the 1RM calculator runs it forwards.
 */
import { describe, it, expect } from 'vitest';
import { repMaxesFromSet, estimateAll, FORMULAS, MAX_REPS } from '../../src/lib/onerepmax.js';

describe('repMaxesFromSet', () => {
  it('returns one row per rep count, 1 to 12 by default', () => {
    expect(repMaxesFromSet(100, 5).map((r) => r.reps)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(repMaxesFromSet(100, 5, 10)).toHaveLength(10);
  });

  it('row 1 is the same 1RM the main calculator shows (estimateAll)', () => {
    for (const [w, r] of [[100, 5], [225, 3], [80, 10], [140, 1]]) {
      const est = estimateAll(w, r);
      const row = repMaxesFromSet(w, r)[0];
      expect(row.average).toBeCloseTo(est.average, 9);
      expect(row.min).toBeCloseTo(est.min, 9);
      expect(row.max).toBeCloseTo(est.max, 9);
    }
  });

  it("every formula gives back the set itself at the set's own rep count", () => {
    for (const r of [1, 2, 3, 5, 8, 10, 12]) {
      const row = repMaxesFromSet(100, r)[r - 1];
      for (const f of FORMULAS) expect(row.byFormula[f.id]).toBe(100);
      expect(row.average).toBe(100);
    }
  });

  it('Epley: 100 × 5 → 1RM 116.67, 3RM 106.06, 10RM 87.5', () => {
    const rows = repMaxesFromSet(100, 5);
    expect(rows[0].byFormula.epley).toBeCloseTo(116.6667, 3);
    expect(rows[2].byFormula.epley).toBeCloseTo(116.6667 / 1.1, 3);
    expect(rows[9].byFormula.epley).toBeCloseTo(87.5, 3);
  });

  it('Brzycki: 100 × 5 → 3RM = 100 × (37 − 3)/(37 − 5) = 106.25 (the 1RM cancels out)', () => {
    expect(repMaxesFromSet(100, 5)[2].byFormula.brzycki).toBeCloseTo(106.25, 9);
  });

  it('a heavier rep max for fewer reps: averages fall as reps rise', () => {
    const avg = repMaxesFromSet(200, 4).map((r) => r.average);
    for (let i = 1; i < avg.length; i += 1) expect(avg[i]).toBeLessThan(avg[i - 1]);
  });

  it('min ≤ average ≤ max on every row, and scales with the weight', () => {
    const a = repMaxesFromSet(100, 6);
    const b = repMaxesFromSet(250, 6);
    a.forEach((row, i) => {
      expect(row.min).toBeLessThanOrEqual(row.average);
      expect(row.average).toBeLessThanOrEqual(row.max);
      expect(b[i].average).toBeCloseTo(row.average * 2.5, 9);
    });
  });

  it('rejects input the calculator would never pass', () => {
    for (const [w, r] of [[0, 5], [-10, 5], [NaN, 5], [100, 0], [100, 2.5], [100, MAX_REPS + 1]]) {
      expect(() => repMaxesFromSet(w, r)).toThrow(RangeError);
    }
  });
});
