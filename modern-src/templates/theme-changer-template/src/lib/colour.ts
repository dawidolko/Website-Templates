/*
 * Colour sums. A sheet gets an ink of its own hue and a second ink from the other side of the colour circle, both
 * moved lighter or darker in OKLCH until they can be read. The contrast is the one of WCAG 2.2.
 */
type Three = [number, number, number];

const channel = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)) as Three;
const luminance = (hex: string) => {
  const [r, g, b] = channel(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (one: string, two: string) => {
  const [low, high] = [luminance(one), luminance(two)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

export const toLch = (hex: string) => {
  const [r, g, b] = channel(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const c = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, c: Math.hypot(a, c), h: (Math.atan2(c, a) * 180) / Math.PI };
};

const mix = (l: number, c: number, h: number): Three => {
  const [a, b] = [c * Math.cos((h * Math.PI) / 180), c * Math.sin((h * Math.PI) / 180)];
  const [x, y, z] = [(l + 0.3963377774 * a + 0.2158037573 * b) ** 3, (l - 0.1055613458 * a - 0.0638541728 * b) ** 3, (l - 0.0894841775 * a - 1.291485548 * b) ** 3];
  return [4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z, -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z, -0.0041960863 * x - 0.7034186147 * y + 1.7076147010 * z];
};

/** Less and less colour until the screen can show it. */
export const toHex = (l: number, c: number, h: number) => {
  let chroma = c;
  while (chroma > 0.002 && mix(l, chroma, h).some((value) => value < -0.0005 || value > 1.0005)) chroma *= 0.94;
  return `#${mix(l, chroma, h).map((value) => {
    const safe = Math.min(1, Math.max(0, value));
    return Math.round((safe <= 0.0031308 ? safe * 12.92 : 1.055 * safe ** (1 / 2.4) - 0.055) * 255).toString(16).padStart(2, '0');
  }).join('')}`;
};

const reach = (sheet: string, goal: number, c: number, h: number, dark: boolean) => {
  for (let step = 0; step <= 60; step += 1) {
    const l = dark ? 0.72 - step * 0.011 : 0.5 + step * 0.0083;
    const hex = toHex(l, c, h);
    if (contrast(hex, sheet) >= goal) return hex;
  }
  return dark ? '#000000' : '#ffffff';
};

export const inksFor = (sheet: string) => {
  const { l, c, h } = toLch(sheet);
  const dark = contrast('#000000', sheet) > contrast('#ffffff', sheet);
  const tint = Math.min(0.09, 0.02 + c * 0.45);
  const best = contrast(dark ? '#000000' : '#ffffff', sheet);
  const ink = reach(sheet, Math.min(11, best * 0.9), tint, h, dark);
  const other = c < 0.03 ? 28 : h + 170;
  const brand = reach(sheet, Math.min(5.2, best * 0.85), 0.19, other, dark);
  return {
    bg: sheet,
    surface: toHex(Math.min(0.99, l + (l > 0.9 ? 0.06 : 0.045)), c * 0.7, h),
    ink,
    muted: reach(sheet, Math.min(5.6, best * 0.85), tint, h, dark),
    line: toHex(l + (dark ? -0.13 : 0.16), c, h),
    shade: toHex(Math.max(0.05, l * 0.36), Math.min(c, 0.07), h),
    brand,
    'on-brand': contrast('#ffffff', brand) > contrast('#000000', brand) ? '#ffffff' : '#0b0b0b',
    error: ink,
  };
};
