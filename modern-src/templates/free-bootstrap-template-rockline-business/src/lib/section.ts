/* A cut through a wall, from the footings to the cope. Every piece knows which part it belongs to. */
import { luck, path, type Point } from './wall';

export const section = () => {
  const next = luck(11);
  const out: string[] = [];
  const add = (part: string, points: Point[], round: number) => out.push(`<path class="stone stone--${Math.floor(next() * 5)}" data-part="${part}" d="${path(points, round)}"/>`);
  const edge = (y: number) => 150 - ((520 - y) / 440) * 62;
  const shake = (by: number) => (next() - 0.5) * by;
  add('foot', [[-178, 566], [-172, 524], [-90, 520], [-6, 524], [-4, 568]], 12);
  add('foot', [[4, 568], [2, 522], [92, 519], [174, 526], [180, 564]], 12);
  const courses = [56, 50, 0, 48, 44, 42, 0, 40, 38, 36];
  let y = 516;
  for (const high of courses) {
    const tall = high || 34;
    const top = y - tall;
    if (!high) {
      add('through', [[-edge(y) - 14, y], [-edge(top) - 16, top + 3], [0, top], [edge(top) + 18, top + 2], [edge(y) + 12, y - 1]], 7);
    } else {
      const [left, right] = [edge(y) * (0.42 + next() * 0.22), edge(y) * (0.42 + next() * 0.22)];
      add('face', [[-edge(y), y - 1], [-edge(top), top + 3], [-edge(top) + left * 0.6, top + 1], [-edge(top) + left, top + 6], [-edge(y) + left + shake(12), y - 2]], 9);
      add('face', [[edge(y), y - 1], [edge(top), top + 3], [edge(top) - right * 0.6, top + 1], [edge(top) - right, top + 6], [edge(y) - right + shake(12), y - 2]], 9);
      const [from, to] = [-edge(y) + left + 5, edge(y) - right - 5];
      const rows = tall > 45 ? 3 : 2;
      for (let row = 0; row < rows; row += 1) {
        for (let x = from + 5 + (row % 2) * 5; x < to - 4; x += 15) {
          const [cx, cy, r] = [x + shake(4), y - (tall / rows) * (row + 0.5), 7.5 + next() * 2];
          add('heart', [[cx - r, cy + r * 0.6], [cx - r * 0.7, cy - r * 0.8], [cx + r * 0.6, cy - r], [cx + r, cy + r * 0.3], [cx + r * 0.2, cy + r]], 3);
        }
      }
    }
    y = top - 3;
  }
  add('cope', [[-edge(y) - 8, y], [-edge(y) + 6, y - 74], [-10, y - 88], [edge(y) - 12, y - 78], [edge(y) + 8, y]], 14);
  return out.join('');
};
