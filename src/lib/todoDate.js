export function getRemainingDays(targetDate) {
  const now = new Date();
  const [year, month, day] = targetDate.split('-').map(Number);

  const start = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const end = Date.UTC(year, month - 1, day);

  return Math.round((end - start) / (1000 * 60 * 60 * 24));
}

export function calculateDDay(targetDate) {
  const days = getRemainingDays(targetDate);

  if (days === 0) {
    return 'D-day';
  } else if (days > 0) {
    return `D-${days}`;
  } else {
    return `D+${Math.abs(days)}`;
  }
}
