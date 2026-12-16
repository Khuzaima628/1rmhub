import { describe, it, expect } from 'vitest';
import { bench225Max } from '../../src/lib/bench225.js';

describe('225 lb bench test (Mann, Stoner & Mayhew 2012)', () => {
  it('follows 1RM (kg) = 103.5 + 3.08 × reps', () => {
    expect(bench225Max(1)).toBeCloseTo(106.58, 6);
    expect(bench225Max(10)).toBeCloseTo(134.3, 6);
    expect(bench225Max(20)).toBeCloseTo(165.1, 6);
  });
  it('rejects zero, fractions and impossible reps', () => {
    for (const r of [0, -1, 2.5, 51, NaN]) expect(bench225Max(r)).toBeNull();
  });
});
