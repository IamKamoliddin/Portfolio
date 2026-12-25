/** The next time of day the sky button shows, in order. */
export const PHASES = ['dawn', 'day', 'dusk', 'night'];

const RAD = Math.PI / 180;

/** Time of day at a place, from the sun's real height above the horizon. */
export function skyPhase({ latitude, longitude }, date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((date - start) / 86400000);
  const b = ((2 * Math.PI) / 365) * (day - 81);
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const tilt = -23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10)) * RAD;
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + longitude / 15 + equationOfTime / 60;
  const solar = ((hours % 24) + 24) % 24;
  const angle = (solar - 12) * 15 * RAD;
  const lat = latitude * RAD;
  const height =
    Math.asin(Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(tilt) * Math.cos(angle)) / RAD;
  // From civil twilight until the sun is well clear of the horizon.
  if (height < -6) return 'night';
  if (height < 6) return solar < 12 ? 'dawn' : 'dusk';
  return 'day';
}
