/*
 * The position of the Moon after Jean Meeus, Astronomical Algorithms, chapters 47 and 48, with the
 * largest terms only. The error of a phase is a few minutes, which is plenty for a calendar.
 */
const DAY = 864e5;
const rad = Math.PI / 180;

/* Angle between the Sun and the Moon in degrees: 0 new, 90 first quarter, 180 full, 270 last quarter. */
export const elongation = (date: Date) => {
  const t = (date.getTime() / DAY + 2440587.5 - 2451545) / 36525;
  const d = 297.8501921 + 445267.1114034 * t - 0.0018819 * t * t;
  const sun = 357.5291092 + 35999.0502909 * t;
  const moon = 134.9633964 + 477198.8675055 * t + 0.0087414 * t * t;
  const angle = d + 6.289 * Math.sin(moon * rad) - 2.1 * Math.sin(sun * rad) + 1.274 * Math.sin((2 * d - moon) * rad) + 0.658 * Math.sin(2 * d * rad) + 0.214 * Math.sin(2 * moon * rad) + 0.11 * Math.sin(d * rad);
  return ((angle % 360) + 360) % 360;
};

export const lit = (date: Date) => Math.round(((1 - Math.cos(elongation(date) * rad)) / 2) * 100);

export const frame = (date: Date) => Math.round(elongation(date) / 12) % 30;

export const phaseName = (date: Date) => {
  const angle = elongation(date);
  const names = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent'];
  const near = Math.round(angle / 90) % 4;
  const off = Math.abs(((angle - near * 90 + 540) % 360) - 180);
  return off < 6.5 ? names[near * 2] : names[Math.floor(angle / 90) * 2 + 1];
};

/* The next moment after `from` when the angle reaches `target`. */
export const next = (target: number, from: Date) => {
  const gap = (date: Date) => ((elongation(date) - target + 540) % 360) - 180;
  let time = from.getTime();
  while (!(gap(new Date(time)) < 0 && gap(new Date(time + DAY / 4)) >= 0 && gap(new Date(time + DAY / 4)) < 90)) time += DAY / 4;
  let low = time;
  let high = time + DAY / 4;
  while (high - low > 6e4) {
    const middle = (low + high) / 2;
    if (gap(new Date(middle)) < 0) low = middle;
    else high = middle;
  }
  return new Date(high);
};

export const evening = (date: Date, hour = 21) => new Date(date.getFullYear(), date.getMonth(), date.getDate(), hour);
export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days, date.getHours(), date.getMinutes());

/* `opening` is a fixed moment, or the first full moon that is at least `wait` days away. */
export const openingDate = (opening: string | { wait: number }, now: Date) =>
  typeof opening === 'string' ? new Date(opening) : evening(next(180, addDays(now, opening.wait)));
