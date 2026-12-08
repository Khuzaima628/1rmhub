import { describe, it, expect } from 'vitest';
import { meetAttempts } from '../../src/lib/attempts.js';

describe('meetAttempts (Travis, Zourdos & Bazyler 2021)', () => {
  it('opens at ~91% of the third and adds ~5% for the second (200 kg goal)', () => {
    const p = meetAttempts(200, 2.5);
    // 0.91 × 200 = 182 → 180 loadable; 180 × 1.05 = 189 → 190
    expect(p.attempts.map((a) => a.weight)).toEqual([180, 190, 200]);
    expect(p.attempts[0].pctOfThird).toBeCloseTo(90, 5);
    expect(p.jumps[0]).toBeCloseTo((10 / 180) * 100, 5);
  });
  it('works in lb with 5 lb steps', () => {
    expect(meetAttempts(405, 5).attempts.map((a) => a.weight)).toEqual([365, 385, 405]);
  });
  it('rounds the goal down to a loadable weight', () => {
    expect(meetAttempts(201, 2.5).attempts[2].weight).toBe(200);
  });
  it('keeps the attempts strictly rising for small goals', () => {
    const w = meetAttempts(30, 2.5).attempts.map((a) => a.weight);
    expect(w[0]).toBeLessThan(w[1]);
    expect(w[1]).toBeLessThan(w[2]);
  });
  it('rejects unusable input', () => {
    expect(meetAttempts(0, 2.5)).toBeNull();
    expect(meetAttempts(-5, 2.5)).toBeNull();
    expect(meetAttempts(5, 2.5)).toBeNull();
    expect(meetAttempts(NaN, 2.5)).toBeNull();
  });
});
