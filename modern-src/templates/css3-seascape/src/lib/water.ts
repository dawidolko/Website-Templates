/*
 * The shape of the water. `lift` gives the height of a wave row at a place and a time, `ribbons` turns a row into lines
 * that swell and thin like the cuts of a woodcut. The canvas on the start page and the small pictures in the log share it.
 */
export const heights = [0.004, 0.012, 0.028, 0.055, 0.085, 0.125, 0.17, 0.215, 0.26, 0.31, 0.36, 0.41, 0.47];

const crest = (value: number, sharp: number) => 2 * ((value + 1) / 2) ** sharp - 1;

export const lift = (x: number, time: number, row: number, force: number) => {
  const sharp = 1 + Math.min(1.5, force * 0.2);
  const long = 1 - force * 0.045;
  const a = crest(Math.sin(x * 5.2 * long + time * 1.1 + row * 2.1), sharp);
  const b = crest(Math.sin(x * 9.7 * long + time * 1.6 + row * 4.7), sharp);
  const c = Math.sin(x * 2.3 * long + time * 0.7 + row * 1.3);
  const d = Math.sin(x * 23 + time * 2.6 + row * 3.1);
  return a * 0.55 + b * 0.27 + c * 0.3 + d * (force > 2 ? 0.05 : 0.16);
};

export interface Pen { moveTo(x: number, y: number): void; lineTo(x: number, y: number): void; closePath(): void }

/** Draws one row: `cover` hides what is behind it, `cut` draws the lines. All sizes are in pixels. */
export const row = (options: { width: number; base: number; high: number; deep: number; seed: number; near: number; time: number; force: number; step: number; lines: number }) => {
  const { width, base, high, deep, seed, near, time, force, step, lines } = options;
  const points: { x: number; y: number; h: number; slope: number }[] = [];
  const spread = (0.35 + near * 1.15) * 1000;
  for (let x = -step; x <= width + step; x += step) {
    const h = lift(x / spread, time, seed, force);
    const next = lift((x + 4) / spread, time, seed, force);
    points.push({ x, y: base - h * high, h, slope: ((next - h) * high) / 4 });
  }
  const cover = (pen: Pen) => {
    points.forEach(({ x, y }, index) => (index ? pen.lineTo(x, y) : pen.moveTo(x, y)));
    pen.lineTo(width + step, base + deep);
    pen.lineTo(-step, base + deep);
    pen.closePath();
  };
  const cut = (pen: Pen) => {
    const thick = 0.7 + near * 2.7;
    for (let line = 0; line < lines; line += 1) {
      const share = line / lines;
      const down = share * deep;
      const width = (point: (typeof points)[number]) => {
        const foam = Math.max(0, (point.h - (1.12 - force * 0.085)) * (force > 2 ? 3.6 : 0)) * (1.25 - share);
        const side = 1 + Math.max(-0.75, Math.min(1.5, point.slope * 2.4));
        const streak = force > 6 ? 0.55 + 0.55 * Math.sin(point.x * 0.021 + line * 2.4 + seed * 5) : 1;
        return Math.max(0, thick * side * (1 - foam) * (line ? 0.95 - share * 0.35 : 1) * (line ? Math.max(0, streak) : 1));
      };
      const flat = (point: (typeof points)[number]) => point.y + down * (1 + Math.max(-0.35, point.h * 0.32));
      points.forEach((point, index) => (index ? pen.lineTo(point.x, flat(point)) : pen.moveTo(point.x, flat(point))));
      for (let index = points.length - 1; index >= 0; index -= 1) pen.lineTo(points[index].x, flat(points[index]) + width(points[index]));
      pen.closePath();
    }
  };
  return { cover, cut };
};

/** The same water as an SVG path, for the pictures in the log. */
export const picture = (force: number, seed: number, width = 260, height = 110) => {
  const layers: { cover: string; cut: string }[] = [];
  for (let index = 0; index < 5; index += 1) {
    const near = index / 4;
    const write = (draw: (pen: Pen) => void) => {
      let path = '';
      draw({ moveTo: (x, y) => (path += `M${x.toFixed(1)} ${y.toFixed(1)}`), lineTo: (x, y) => (path += `L${x.toFixed(1)} ${y.toFixed(1)}`), closePath: () => (path += 'z') });
      return path;
    };
    const { cover, cut } = row({ width, base: height * (0.42 + near * 0.36), high: heights[force] * height * (0.4 + near * 0.55), deep: height * 0.32, seed: seed + index, near: 0.05 + near * 0.12, time: seed, force, step: 5, lines: 4 });
    layers.push({ cover: write(cover), cut: write(cut) });
  }
  return layers;
};
