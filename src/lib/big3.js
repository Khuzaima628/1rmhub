/**
 * How a powerlifting total splits between squat, bench press and deadlift.
 * Unit-free. Returns each lift's share of the total in %, plus the bench and
 * deadlift relative to the squat, or null unless all three lifts are positive.
 */
export function liftShares(squat, bench, deadlift) {
  if (![squat, bench, deadlift].every((v) => Number.isFinite(v) && v > 0)) return null;
  const total = squat + bench + deadlift;
  return {
    total,
    squat: (squat / total) * 100,
    bench: (bench / total) * 100,
    deadlift: (deadlift / total) * 100,
    benchToSquat: bench / squat,
    deadliftToSquat: deadlift / squat,
  };
}
