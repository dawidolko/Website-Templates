/* Where the sun stands: the usual formulas for a place on earth, a day of the year and the hour by the sun. */
const rad = Math.PI / 180;

export interface Sun { height: number; from: number; shadow: { x: number; y: number }; long: number }

export const sun = (north: number, day: number, hour: number): Sun => {
  const tilt = 23.44 * Math.sin(((360 / 365) * (day - 81)) * rad) * rad;
  const turn = (hour - 12) * 15 * rad;
  const lat = north * rad;
  const sine = Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(tilt) * Math.cos(turn);
  const height = Math.asin(sine);
  const from = Math.atan2(-Math.cos(tilt) * Math.sin(turn), Math.cos(lat) * Math.sin(tilt) - Math.sin(lat) * Math.cos(tilt) * Math.cos(turn));
  const long = height > 0.02 ? 1 / Math.tan(height) : 50;
  /* North is up, so a shadow at noon in the northern half falls upwards. */
  return { height: height / rad, from: ((from / rad) + 360) % 360, shadow: { x: -Math.sin(from), y: Math.cos(from) }, long };
};

/* First and last hour with the sun at least four degrees up. */
export const daylight = (north: number, day: number): [number, number] => {
  let first = 12;
  while (first > 0 && sun(north, day, first - 0.05).height > 4) first -= 0.05;
  return [Math.ceil(first * 6) / 6, Math.floor((24 - first) * 6) / 6];
};
export const clock = (hour: number) => {
  const all = Math.round(hour * 60);
  return `${Math.floor(all / 60)}:${String(all % 60).padStart(2, '0')}`;
};
