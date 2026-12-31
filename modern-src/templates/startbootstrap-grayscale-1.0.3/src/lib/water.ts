/*
 * What water does to light. Each metre takes away the same share of what is left, a large share of
 * red and a small one of blue. The camera (and the eye) then turns the brightness up again.
 */
export type Loss = [number, number, number];

const left = (loss: Loss, depth: number) => loss.map((share) => Math.exp(-share * depth)) as Loss;
/* The eye adapts, but not completely: deep down it stays darker. */
const adapt = (light: Loss, depth: number) => 1 / Math.max(...light) / (1 + depth * 0.012);

const linear = (value: number) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
const coded = (value: number) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055);

/* The matrix for feColorMatrix in linear light. A little of every channel spills over, as in haze. */
export const matrix = (loss: Loss, depth: number) => {
  const light = left(loss, depth);
  const gain = adapt(light, depth);
  const haze = Math.min(0.55, depth / 60);
  const lum = [0.2126, 0.7152, 0.0722];
  return `${[0, 1, 2].map((row) => `${[0, 1, 2].map((col) => (light[row]! * gain * ((row === col ? 1 - haze : 0) + haze * lum[col]!)).toFixed(4)).join(' ')} 0 0`).join(' ')} 0 0 0 1 0`;
};

export const sink = (hex: string, loss: Loss, depth: number) => {
  const light = left(loss, depth);
  const gain = adapt(light, depth);
  const parts = [1, 3, 5].map((at, i) => coded(Math.min(1, linear(parseInt(hex.slice(at, at + 2), 16) / 255) * light[i]! * gain)));
  return `#${parts.map((part) => Math.round(part * 255).toString(16).padStart(2, '0')).join('')}`;
};

/* How much of itself a colour has lost, from 0 (as in the shop) to 1 (black). */
export const lost = (hex: string, loss: Loss, depth: number) => {
  const read = (value: string) => [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16));
  const [own, deep] = [read(hex), read(sink(hex, loss, depth))];
  return Math.hypot(...own.map((value, i) => value - deep[i]!)) / Math.max(1, Math.hypot(...own));
};

/* How far a colour is from a grey card of the same brightness that hangs next to it at the same depth. */
export const apart = (hex: string, loss: Loss, depth: number) => {
  const read = (value: string) => [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16));
  const own = [1, 3, 5].map((at) => linear(parseInt(hex.slice(at, at + 2), 16) / 255));
  const light = left(loss, depth);
  const weight = [0.2126, 0.7152, 0.0722].map((share, i) => share * light[i]!);
  const grey = own.reduce((sum, value, i) => sum + value * weight[i]!, 0) / weight.reduce((sum, value) => sum + value, 0);
  const card = `#${Array(3).fill(Math.round(coded(Math.min(1, grey)) * 255).toString(16).padStart(2, '0')).join('')}`;
  const [a, b] = [read(sink(hex, loss, depth)), read(sink(card, loss, depth))];
  return Math.hypot(...a.map((value, i) => value - b[i]!));
};
