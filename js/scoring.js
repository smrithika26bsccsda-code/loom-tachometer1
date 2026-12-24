export const ScoreValues = {
  SAFE_RPM_PER_SEC: 10,
  CYCLE_COMPLETE: 100,
  FLYWHEEL_BALANCED: 50,
  EMP_MANAGED: 75,
  THREAD_COLLISION: -50,
  REDLINE_VIOLATION: -100,
  MACHINE_OVERLOAD: -75,
  LEVEL_COMPLETE_BONUS: 250
};

export function calculateStars(stability, score, levelId = 1) {
  const highThreshold = 400 + levelId * 120;
  if (stability >= 80 && score >= highThreshold) return 3;
  if (stability >= 50) return 2;
  return 1;
}

export function getPerformanceRating(stars, stability) {
  if (stars === 3 && stability >= 90) return 'Master Operator';
  if (stars === 3) return 'Expert Engineer';
  if (stars === 2) return 'Skilled Technician';
  return 'Apprentice Operator';
}

export function clampScore(score) {
  return Math.max(0, Math.round(score));
}
