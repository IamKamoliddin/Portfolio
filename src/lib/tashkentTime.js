/** Minutes that `timeZone` is ahead of the visitor's own clock. */
export function minutesAheadOfVisitor(timeZone, now = new Date()) {
  const wallClock = (zone) => new Date(now.toLocaleString('en-US', { timeZone: zone })).getTime();
  return Math.round((wallClock(timeZone) - wallClock(undefined)) / 60000);
}

/** e.g. "4 hours ahead of you", "30 minutes behind you", "on the same time as you". */
export function describeOffset(minutes) {
  if (minutes === 0) return 'on the same time as you';
  const total = Math.abs(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  const unit = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const parts = [hours && unit(hours, 'hour'), rest && unit(rest, 'minute')].filter(Boolean);
  return `${parts.join(' ')} ${minutes > 0 ? 'ahead of' : 'behind'} you`;
}
