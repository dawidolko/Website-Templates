/*
 * Draws the land of a trip: hills as contour lines, woods, water, paths and rocks. The same seed
 * always gives the same sheet, so the picture made at build time and the one in the browser agree.
 * A sheet is 800 by 560; the land goes on far beyond it, so it can fill a wider frame.
 */
type Point = [number, number];

const [left, top, step, columns, rows] = [-920, -564, 24, 105, 71];

const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const text = ([x, y]: Point) => `${x.toFixed(0)} ${y.toFixed(0)}`;
const closed = (points: Point[]) => `M${text(middle(points[points.length - 1]!, points[0]!))}${points.map((point, index) => `Q${text(point)} ${text(middle(point, points[(index + 1) % points.length]!))}`).join('')}Z`;
const open = (points: Point[]) => `M${text(points[0]!)}${points.slice(1, -1).map((point, index) => `Q${text(point)} ${text(middle(point, points[index + 2]!))}`).join('')}L${text(points[points.length - 1]!)}`;

const blob = (x: number, y: number, size: number, shape: number[], stretch: number) =>
  closed(
    shape.map((reach, index) => {
      const angle = (index / shape.length) * Math.PI * 2;
      return [x + Math.cos(angle) * size * reach * stretch, y + Math.sin(angle) * size * reach];
    }),
  );

/** The line of one height through a grid of heights (marching squares), joined into long curves. */
const contour = (height: number[][], level: number) => {
  const points = new Map<number, Point>();
  const links = new Map<number, number[]>();
  const cross = (x: number, y: number, down: number) => {
    const [a, b] = [height[y]![x]!, height[y + down]![x + 1 - down]!];
    if (a > level === b > level) return -1;
    const id = (y * columns + x) * 2 + down;
    const part = (level - a) / (b - a);
    points.set(id, [left + (x + (down ? 0 : part)) * step, top + (y + (down ? part : 0)) * step]);
    return id;
  };
  for (let y = 0; y < rows - 1; y += 1) {
    for (let x = 0; x < columns - 1; x += 1) {
      const edges = [cross(x, y, 0), cross(x + 1, y, 1), cross(x, y + 1, 0), cross(x, y, 1)].filter((id) => id >= 0);
      for (let pair = 0; pair + 1 < edges.length; pair += 2) {
        const [a, b] = [edges[pair]!, edges[pair + 1]!];
        links.set(a, [...(links.get(a) ?? []), b]);
        links.set(b, [...(links.get(b) ?? []), a]);
      }
    }
  }
  const seen = new Set<number>();
  const follow = (start: number) => {
    const line = [start];
    seen.add(start);
    for (let next = links.get(start)?.find((id) => !seen.has(id)); next !== undefined; next = links.get(next)?.find((id) => !seen.has(id))) {
      seen.add(next);
      line.push(next);
    }
    return line.map((id) => points.get(id)!);
  };
  const lines: string[] = [];
  for (const [id, near] of links) if (near.length === 1 && !seen.has(id)) lines.push(open(follow(id)));
  for (const id of links.keys()) if (!seen.has(id)) lines.push(closed(follow(id)));
  return lines.join('');
};

export const land = (seed: number) => {
  const next = random(seed * 7919);
  const shape = (corners: number, rough: number) => Array.from({ length: corners }, () => 1 - rough / 2 + next() * rough);
  const [wide, high] = [columns * step, rows * step];
  const lake = { x: 160 + next() * 480, y: 140 + next() * 280, size: 46 + next() * 30 };
  const hills = Array.from({ length: 33 }, (_, index) => ({ x: left + ((index * 0.382 + next() * 0.12) % 1) * wide, y: top + next() * high, reach: 80 + next() * 130, tall: 0.45 + next() * 0.75, lean: 0.6 + next() * 0.9 }));
  const height = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, column) => {
      const [x, y] = [left + column * step, top + row * step];
      return hills.reduce((sum, hill) => sum + hill.tall * Math.exp(-(((x - hill.x) * hill.lean) ** 2 + (y - hill.y) ** 2) / (2 * hill.reach ** 2)), 0) - 0.5 * Math.exp(-(((x - lake.x) / 1.9) ** 2 + (y - lake.y) ** 2) / (2 * (lake.size * 1.5) ** 2));
    }),
  );
  const levels = Array.from({ length: 16 }, (_, index) => contour(height, 0.14 + index * 0.115));
  const place = (): Point => [left + next() * wide, top + next() * high];
  const patches = (count: number, size: number, corners: number, rough: number) => Array.from({ length: count }, () => blob(...place(), size + next() * size, shape(corners, rough), 1.35)).join('');
  const [from, to] = [left + next() * wide, lake.x];
  const across = () => (lake.y - 220 + next() * 440).toFixed(0);
  return {
    contours: levels.filter((_, index) => index % 4 !== 2).join(''),
    index: levels.filter((_, index) => index % 4 === 2).join(''),
    woods: patches(22, 85, 12, 0.7),
    thick: patches(21, 30, 9, 0.8),
    water: blob(lake.x, lake.y, lake.size, shape(10, 0.7), 1.9),
    river: `M${from.toFixed(0)} ${top}C${from.toFixed(0)} -160 ${(to - 240 + next() * 480).toFixed(0)} -40 ${to.toFixed(0)} ${lake.y.toFixed(0)}S${(to + 200).toFixed(0)} 680 ${(to - 80).toFixed(0)} 1120`,
    paths: Array.from({ length: 3 }, () => `M${left} ${across()}C-100 ${across()} 200 ${across()} 420 ${across()}S1000 ${across()} 1600 ${across()}`).join(''),
    rocks: Array.from({ length: 104 }, place).filter(([x, y]) => Math.hypot((x - lake.x) / 2.4, y - lake.y) > lake.size * 1.4).map((point) => `M${text(point)}l4 7h-8z`).join(''),
  };
};

/** The straight line between two controls, cut so that it does not run into the circles. */
export const leg = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const [dx, dy] = [((b.x - a.x) / length) * 24, ((b.y - a.y) / length) * 24];
  return `M${(a.x + dx).toFixed(1)} ${(a.y + dy).toFixed(1)}L${(b.x - dx).toFixed(1)} ${(b.y - dy).toFixed(1)}`;
};
