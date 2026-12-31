/* The geometry of the bridge: where the deck and the cable run and which piece hangs where. */
export const width = 1600;
export const towers = [400, 1200];
export const deck = (x: number) => 402 - 26 * Math.sin((Math.PI * x) / width);

export const cable = (x: number) => {
  const [left, right] = towers;
  if (x < left) return 392 - ((x / left) ** 1.35) * 300;
  if (x > right) return cable(width - x);
  const half = (right - left) / 2;
  return 92 + 236 * (1 - ((x - left - half) / half) ** 2);
};

export const line = (at: (x: number) => number, step = 20) =>
  Array.from({ length: width / step + 1 }, (_, index) => `${index ? 'L' : 'M'}${index * step} ${at(index * step).toFixed(1)}`).join('');

/* Pieces are numbered in the order they are hung: odd ones from the west bank, even ones from the east. */
export const place = (piece: number, pieces: number) => (piece % 2 ? (piece - 1) / 2 : pieces - piece / 2);
