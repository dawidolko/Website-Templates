/*
 * A made-up town of a few blocks, in metres. It knows which spot lies in the shadow of which house,
 * and finds the way through it that is either short or shady.
 */
import type { Sun } from './sun';

export type Point = [number, number];
interface House { shape: Point[]; tall: number }

const lean = ([x, y]: Point): Point => [x + (y - 280) * 0.13, y - (x - 180) * 0.09];
const box = (x: number, y: number, w: number, h: number, tall: number): House => ({ shape: ([[x, y], [x + w, y], [x + w, y + h], [x, y + h]] as Point[]).map(lean), tall });
export const houses: House[] = [
  box(-40, 10, 58, 62, 12), box(40, -10, 44, 78, 16), box(88, 6, 40, 62, 10), box(150, -20, 80, 40, 14), box(150, 26, 34, 42, 20), box(190, 26, 40, 42, 9), box(252, -10, 74, 76, 15), box(350, 0, 80, 70, 11),
  box(-60, 94, 78, 80, 14), box(40, 92, 88, 30, 18), box(40, 128, 40, 46, 11), box(88, 128, 40, 46, 14), box(150, 92, 32, 82, 12), box(188, 92, 42, 38, 22), box(188, 136, 42, 38, 10), box(252, 90, 34, 84, 17), box(292, 90, 34, 40, 9), box(292, 136, 34, 38, 13), box(350, 92, 90, 82, 16),
  box(-60, 196, 78, 88, 10), box(40, 196, 34, 88, 15), box(80, 196, 48, 34, 12), box(80, 238, 48, 46, 19), box(252, 196, 74, 36, 14), box(252, 238, 30, 46, 11), box(288, 238, 38, 46, 21), box(350, 196, 90, 88, 12),
  box(-60, 306, 78, 82, 16), box(40, 306, 88, 36, 11), box(40, 348, 52, 40, 17), box(98, 348, 30, 40, 9), box(150, 306, 80, 30, 13), box(150, 342, 36, 46, 18), box(192, 342, 38, 46, 10), box(252, 306, 34, 82, 20), box(292, 306, 34, 82, 12), box(350, 306, 90, 82, 14),
  box(-60, 410, 78, 80, 11), box(40, 410, 44, 80, 14), box(90, 410, 38, 80, 18), box(150, 410, 80, 36, 10), box(150, 452, 80, 38, 15), box(252, 410, 74, 34, 16), box(252, 450, 40, 40, 9), box(298, 450, 28, 40, 13), box(350, 410, 90, 80, 12),
  box(-60, 512, 78, 90, 14), box(40, 512, 88, 90, 12), box(150, 512, 80, 90, 16), box(252, 512, 74, 90, 11), box(350, 512, 90, 90, 15),
  /* The church in the square and its tower. */
  box(152, 198, 34, 20, 13), box(186, 200, 14, 15, 40),
];
export const trees: { at: Point; wide: number }[] = [[206, 276], [219, 264], [226, 248], [212, 254]].map((at) => ({ at: lean(at as Point), wide: 8 }));

const across = [28, 139, 241, 338];
const down = [81, 184, 295, 399, 501];
const corner = (column: number, row: number): Point => lean([across[column]!, down[row]!]);
export const station: Point = corner(0, 4);
export const library: Point = corner(3, 0);
export const spots: { name: string; at: Point }[] = [
  { name: 'Bench by the church', at: lean([174, 224]) },
  { name: 'Playground in the square', at: lean([218, 236]) },
  { name: 'Tables of the corner café', at: lean([248, 262]) },
  { name: 'Bus stop, line 12', at: lean([134, 366]) },
  { name: 'Library steps', at: lean([318, 81]) },
];

const inside = ([x, y]: Point, shape: Point[]) => {
  let within = false;
  shape.forEach(([ax, ay], index) => {
    const [bx, by] = shape[(index + shape.length - 1) % shape.length]!;
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) within = !within;
  });
  return within;
};
const hull = (points: Point[]) => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Point[]) => {
    const chain: Point[] = [];
    for (const point of list) {
      while (chain.length > 1) {
        const [a, b] = [chain.at(-2)!, chain.at(-1)!];
        if ((b[0] - a[0]) * (point[1] - a[1]) - (b[1] - a[1]) * (point[0] - a[0]) > 0) break;
        chain.pop();
      }
      chain.push(point);
    }
    return chain.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
};

/* The ground a house keeps dark: its floor and its floor moved along the shadow. */
export const shadows = (now: Sun) =>
  houses.map(({ shape, tall }) => {
    const far = Math.min(tall * now.long, 220);
    return hull([...shape, ...shape.map(([x, y]): Point => [x + now.shadow.x * far, y + now.shadow.y * far])]);
  });
export const shaded = (point: Point, dark: Point[][]) => dark.some((shape) => inside(point, shape)) || trees.some(({ at, wide }) => Math.hypot(point[0] - at[0], point[1] - at[1]) < wide);

export interface Way { points: Point[]; metres: number; shade: number }
export const way = (dark: Point[][], care: number): Way => {
  const id = (column: number, row: number) => row * 4 + column;
  const edges: { a: number; b: number; from: Point; to: Point; metres: number; shade: number }[] = [];
  const add = (c1: number, r1: number, c2: number, r2: number) => {
    const [from, to] = [corner(c1, r1), corner(c2, r2)];
    const metres = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const side: Point = [(-(to[1] - from[1]) / metres) * 6.5, ((to[0] - from[0]) / metres) * 6.5];
    const best = [1, -1].map((turn) => {
      const [a, b] = [from, to].map(([x, y]): Point => [x + side[0] * turn, y + side[1] * turn]) as [Point, Point];
      const parts = Array.from({ length: 12 }, (_, index) => (index + 0.5) / 12);
      return { a, b, shade: parts.filter((part) => shaded([a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part], dark)).length / 12 };
    }).sort((one, two) => two.shade - one.shade)[0]!;
    edges.push({ a: id(c1, r1), b: id(c2, r2), from: best.a, to: best.b, metres, shade: best.shade });
  };
  for (let row = 0; row < down.length; row += 1) for (let column = 0; column < 4; column += 1) {
    if (column < 3) add(column, row, column + 1, row);
    if (row < down.length - 1) add(column, row, column, row + 1);
  }
  /* The square has no kerbs: one may cross it from corner to corner. */
  add(1, 2, 2, 1);
  const cost = new Map<number, number>([[id(0, 4), 0]]);
  const back = new Map<number, { from: number; edge: (typeof edges)[number] }>();
  const open = new Set([id(0, 4)]);
  while (open.size) {
    const here = [...open].sort((a, b) => cost.get(a)! - cost.get(b)!)[0]!;
    open.delete(here);
    for (const edge of edges) {
      if (edge.a !== here && edge.b !== here) continue;
      const next = edge.a === here ? edge.b : edge.a;
      const price = cost.get(here)! + edge.metres * (1 + care * (1 - edge.shade));
      if (price < (cost.get(next) ?? Infinity) - 0.001) {
        cost.set(next, price);
        back.set(next, { from: here, edge });
        open.add(next);
      }
    }
  }
  const points: Point[] = [library];
  let metres = 0;
  let shade = 0;
  for (let here = id(3, 0); back.has(here); here = back.get(here)!.from) {
    const { edge } = back.get(here)!;
    points.push(...(edge.b === here ? [edge.to, edge.from] : [edge.from, edge.to]));
    metres += edge.metres;
    shade += edge.metres * edge.shade;
  }
  points.push(station);
  return { points: points.reverse(), metres, shade: shade / metres };
};
export const path = (points: Point[], close = false) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${close ? 'Z' : ''}`;
