/*
 * A pot from six numbers. Gives the outline, the drawing and the volume; used for the shelf when the pages are
 * built and for the wheel in the browser. All lengths are centimetres, the foot stands on y = 0, up is negative.
 */
export interface Shape { height: number; foot: number; belly: number; neck: number; lip: number; at: number }
export interface Glaze { id: string; name: string; base: string; pour: string; clay: string }

const tilt = 0.13;
const n = (value: number) => Number(value.toFixed(2));

/* A smooth curve through foot, belly, neck and lip that never overshoots (Fritsch and Carlson). */
export const radius = (shape: Shape) => {
  const at = shape.at / 100;
  const xs = [0, at, Math.max(at + 0.12, 0.86), 1];
  const ys = [shape.foot, shape.belly, shape.neck, shape.lip];
  const slopes = xs.slice(1).map((x, index) => (ys[index + 1]! - ys[index]!) / (x - xs[index]!));
  const tangents = ys.map((_, index) => {
    if (index === 0) return slopes[0]! * 1.6;
    if (index === 3) return slopes[2]! * 1.4;
    const [a, b] = [slopes[index - 1]!, slopes[index]!];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (t: number) => {
    const part = t >= xs[2]! ? 2 : t >= xs[1]! ? 1 : 0;
    const wide = xs[part + 1]! - xs[part]!;
    const s = (t - xs[part]!) / wide;
    const [a, b, c, d] = [2 * s ** 3 - 3 * s ** 2 + 1, s ** 3 - 2 * s ** 2 + s, -2 * s ** 3 + 3 * s ** 2, s ** 3 - s ** 2];
    return Math.max(0.8, a * ys[part]! + b * wide * tangents[part]! + c * ys[part + 1]! + d * wide * tangents[part + 1]!);
  };
};

export const litres = (shape: Shape) => {
  const at = radius(shape);
  const slices = 60;
  let sum = 0;
  for (let index = 0; index < slices; index += 1) sum += Math.PI * Math.max(0, at((index + 0.5) / slices) - 0.5) ** 2 * ((shape.height - 0.7) / slices);
  return sum / 1000;
};
export const widest = (shape: Shape) => Math.max(...Array.from({ length: 41 }, (_, index) => radius(shape)(index / 40)));

export const draw = (shape: Shape, glaze: Glaze, id: string) => {
  const at = radius(shape);
  const { height } = shape;
  const steps = 44;
  const side = Array.from({ length: steps + 1 }, (_, index) => [at(index / steps), -height * (index / steps)] as const);
  const [foot, lip] = [side[0]![0], side[steps]![0]];
  const right = side.map(([x, y]) => `L${n(x)} ${n(y)}`).join('');
  const left = [...side].reverse().map(([x, y]) => `L${n(-x)} ${n(y)}`).join('');
  const outline = `M${n(-foot)} 0A${n(foot)} ${n(foot * tilt)} 0 0 0 ${n(foot)} 0${right}A${n(lip)} ${n(lip * tilt)} 0 0 0 ${n(-lip)} ${-height}${left}z`;
  const reach = widest(shape) + 2;
  const wave = (level: number, deep: number, seed: number) => {
    let path = '';
    const parts = 9;
    for (let index = 0; index < parts; index += 1) {
      const from = -reach + (index * 2 * reach) / parts;
      const to = from + (2 * reach) / parts;
      const drop = deep * (0.35 + 0.65 * Math.abs(Math.sin(seed + index * 2.3)));
      path += `C${n(from + (to - from) * 0.25)} ${n(-level + drop)} ${n(to - (to - from) * 0.25)} ${n(-level + drop)} ${n(to)} ${n(-level)}`;
    }
    return `M${n(-reach)} ${n(-height - 4)}V${n(-level)}${path}V${n(-height - 4)}z`;
  };
  const rings = [0.12, 0.2, 0.29, 0.39, 0.5, 0.6, 0.7, 0.79, 0.93].map((t) => {
    const x = at(t);
    return `<path d="M${n(-x)} ${n(-height * t)}A${n(x)} ${n(x * tilt)} 0 0 0 ${n(x)} ${n(-height * t)}"/>`;
  }).join('');
  const specks = Array.from({ length: 26 }, (_, index) => `<circle cx="${n(Math.sin(index * 12.9) * reach * 0.8)}" cy="${n(-height * (0.1 + ((index * 0.373) % 0.85)))}" r="${n(0.09 + (index % 3) * 0.05)}"/>`).join('');
  return `<defs><clipPath id="${id}-c"><path d="${outline}"/></clipPath><linearGradient id="${id}-s" x1="0" x2="1"><stop offset="0" stop-color="#0a0d1c" stop-opacity=".5"/><stop offset=".16" stop-color="#0a0d1c" stop-opacity=".12"/><stop offset=".32" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#0a0d1c" stop-opacity=".02"/><stop offset="1" stop-color="#0a0d1c" stop-opacity=".58"/></linearGradient></defs>`
    + `<path d="${outline}" fill="${glaze.clay}"/><g clip-path="url(#${id}-c)"><path d="${wave(height * 0.09, Math.min(2, height * 0.05), 1.1)}" fill="${glaze.base}"/><path d="${wave(height * 0.66, height * 0.12, 0.4)}" fill="${glaze.pour}"/><g fill="#1a1410" opacity=".28">${specks}</g><g fill="none" stroke="#0a0d1c" stroke-opacity=".13" stroke-width=".22">${rings}</g><rect x="${n(-widest(shape))}" y="${-height - 3}" width="${n(widest(shape) * 2)}" height="${height + 8}" fill="url(#${id}-s)"/></g>`
    + `<path d="M${n(-at(0.62) * 0.62)} ${n(-height * 0.62)}Q${n(-at(shape.at / 100) * 0.74)} ${n(-height * (shape.at / 100))} ${n(-at(0.22) * 0.66)} ${n(-height * 0.22)}" fill="none" stroke="#fff" stroke-opacity=".42" stroke-width="${n(Math.min(1.1, height * 0.03))}" stroke-linecap="round"/>`
    + `<ellipse cy="${-height}" rx="${n(lip)}" ry="${n(lip * tilt)}" fill="${glaze.pour}"/><ellipse cy="${n(-height + 0.08)}" rx="${n(Math.max(0.4, lip - 0.5))}" ry="${n(Math.max(0.1, (lip - 0.5) * tilt * 0.86))}" fill="#15131c" fill-opacity=".82"/>`;
};

export const toQuery = (shape: Shape, glaze: string) => `?${Object.entries(shape).map(([key, value]) => `${key}=${value}`).join('&')}&glaze=${glaze}`;
export const fromQuery = (query: string, fallback: Shape): Shape => {
  const asked = new URLSearchParams(query);
  return Object.fromEntries(Object.entries(fallback).map(([key, value]) => [key, asked.has(key) && Number(asked.get(key)) > 0 ? Math.min(75, Number(asked.get(key))) : value])) as unknown as Shape;
};
