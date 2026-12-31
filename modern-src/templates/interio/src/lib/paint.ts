/*
 * Arithmetic with colours: how much light one throws back, which letters can be read on it and what the hour does to it.
 */
export interface Paint { id: string; name: string; hex: string; say: string }

const parts = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
const join = (values: number[]) => `#${values.map((value) => Math.round(Math.min(255, Math.max(0, value))).toString(16).padStart(2, '0')).join('')}`;

/* Relative luminance as in WCAG. In percent it is close to the light reflectance value on a paint tin. */
export const light = (hex: string) => {
  const [r, g, b] = parts(hex).map((value) => (value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const throws = (hex: string) => Math.round(light(hex) * 100);
export const letters = (hex: string) => (light(hex) > 0.179 ? '#000000' : '#ffffff');

export const hours = [
  { id: 'noon', name: 'Noon', tint: '#ffffff', force: 1, say: 'This is how it looks on the tin.' },
  { id: 'morning', name: 'Morning', tint: '#e6f1ff', force: 0.96, say: 'North or morning light takes the warmth out.' },
  { id: 'evening', name: 'Evening', tint: '#ffd3a1', force: 0.9, say: 'For half an hour every colour is related to orange.' },
  { id: 'lamp', name: 'Lamp', tint: '#ffd9a0', force: 0.52, say: 'With one lamp it goes two steps darker. Test it like this.' },
];
export const under = (hex: string, hour: string) => {
  const { tint, force } = hours.find((entry) => entry.id === hour) ?? hours[0];
  const lamp = parts(tint);
  return join(parts(hex).map((value, index) => (value * lamp[index] * force) / 255));
};

const wheel = (hex: string) => {
  const [r, g, b] = parts(hex).map((value) => value / 255);
  const top = Math.max(r, g, b);
  const low = Math.min(r, g, b);
  const span = top - low;
  const turn = !span ? 0 : top === r ? ((g - b) / span + 6) % 6 : top === g ? (b - r) / span + 2 : (r - g) / span + 4;
  return { turn: turn * 60, strong: top ? span / top : 0 };
};
export const family = (hex: string) => {
  const { turn, strong } = wheel(hex);
  return strong < 0.2 ? 'quiet' : turn < 75 || turn > 290 ? 'warm' : 'cool';
};
const apart = (one: number, two: number) => Math.abs(((one - two + 540) % 360) - 180);

/* A quiet partner that is lighter or darker, and an accent from the other side of the wheel. */
export const partners = (paint: Paint, all: Paint[]) => {
  const own = light(paint.hex);
  const others = all.filter((entry) => entry.id !== paint.id);
  const quiet = [...others].sort((one, two) => (wheel(one.hex).strong - Math.abs(light(one.hex) - own)) - (wheel(two.hex).strong - Math.abs(light(two.hex) - own)))[0];
  const accent = others.filter((entry) => entry.id !== quiet.id && wheel(entry.hex).strong > 0.45).sort((one, two) => apart(wheel(two.hex).turn, wheel(paint.hex).turn) - apart(wheel(one.hex).turn, wheel(paint.hex).turn))[0];
  return { quiet, accent };
};
