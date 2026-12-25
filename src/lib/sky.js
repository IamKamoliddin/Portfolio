/** The next time of day the sky button shows, in order. */
export const PHASES = ['dawn', 'day', 'dusk', 'night'];

const RAD = Math.PI / 180;

/** The spot on Earth where the sun is straight overhead, in degrees. */
export function sunOverhead(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const day = Math.floor((date - start) / 86400000);
  const b = ((2 * Math.PI) / 365) * (day - 81);
  const equationOfTime = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const hours = date.getUTCHours() + date.getUTCMinutes() / 60 + equationOfTime / 60;
  return {
    latitude: -23.44 * Math.cos(((2 * Math.PI) / 365) * (day + 10)),
    longitude: (12 - hours) * 15,
  };
}

/** Time of day at a place, from the sun's real height above the horizon. */
export function skyPhase({ latitude, longitude }, date = new Date()) {
  const sun = sunOverhead(date);
  const tilt = sun.latitude * RAD;
  // How far the sun is past noon there, from -180 (midnight) to 180 degrees.
  const past = ((((longitude - sun.longitude + 180) % 360) + 360) % 360) - 180;
  const lat = latitude * RAD;
  const height =
    Math.asin(Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(tilt) * Math.cos(past * RAD)) / RAD;
  // From civil twilight until the sun is well clear of the horizon.
  if (height < -6) return 'night';
  if (height < 6) return past < 0 ? 'dawn' : 'dusk';
  return 'day';
}
