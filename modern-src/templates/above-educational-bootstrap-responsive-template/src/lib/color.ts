/* Contrast of two hex colours as WCAG counts it, and a mix of two colours. */
const parts = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));

const light = (hex: string) => {
  const [red, green, blue] = parts(hex).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

export const contrast = (one: string, two: string) => {
  const [high, low] = [light(one), light(two)].sort((a, b) => b - a);
  return Math.floor(((high + 0.05) / (low + 0.05)) * 10) / 10;
};

export const mix = (from: string, to: string, share: number) =>
  `#${parts(from).map((value, index) => Math.round(value + (parts(to)[index] - value) * share).toString(16).padStart(2, '0')).join('')}`;

export const voice = ([weight, slant, casual, mono]: number[]) =>
  `font-weight:${weight};font-variation-settings:"slnt" ${slant},"CASL" ${casual},"MONO" ${mono},"CRSV" ${slant < 0 ? 1 : 0}`;
