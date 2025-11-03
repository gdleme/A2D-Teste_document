export function calculatePercentageIncrease(current: number, previous: number) {
  if (previous === 0) {
    return current === 0 ? 0 : current > 0 ? 100 : -100;
  }

  const percentageIncrease = ((current - previous) / Math.abs(previous)) * 100;

  return Math.max(-100, Math.min(100, percentageIncrease)).toFixed(0);
}
