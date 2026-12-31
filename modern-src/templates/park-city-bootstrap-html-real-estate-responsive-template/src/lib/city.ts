/*
 * The town: a grid of corners, moved a little so that it looks grown, a river with three bridges and six parks.
 * One side of a block is about 160 metres. All walking times are counted along the streets, at 80 metres a minute.
 */
export type Spot = [number, number];
export const cols = 12;
export const rows = 9;
const minute = 0.02;

const noise = (a: number, b: number) => {
  const value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return value - Math.floor(value);
};
export const at = ([c, r]: Spot): [number, number] => {
  const edge = c === 0 || r === 0 || c === cols || r === rows;
  return [c * 100 + (edge ? 0 : (noise(c, r) - 0.5) * 34), r * 100 + (edge ? 0 : (noise(r + 9, c + 4) - 0.5) * 34)];
};

export const river: [number, number][] = [[770, -40], [750, 60], [745, 160], [655, 250], [645, 350], [555, 440], [550, 550], [540, 650], [452, 740], [440, 850], [430, 960]];
const bridges = ['7,1-8,1', '6,3-7,3', '5,6-6,6'];

export const parks = [
  { id: 'blossom', name: 'Blossom Garden', cells: [[1, 1], [2, 1], [1, 2], [2, 2], [3, 2]] as Spot[], text: 'Four hundred cherry trees and one plum that nobody dares to remove.', things: ['Playground with sand', 'Two table tennis tables', 'A tap with drinking water'] },
  { id: 'meadow', name: 'Long Meadow', cells: [[9, 2], [10, 2], [9, 3], [10, 3], [9, 4]] as Spot[], text: 'Mown twice a year. In between it belongs to the hares and to people with blankets.', things: ['Dogs without a lead', 'Kite hill, eleven metres high', 'No lamps, bring one'] },
  { id: 'river', name: 'River Walk', cells: [[6, 5], [6, 6]] as Spot[], text: 'Stone steps go down into the water. On the third one you may sit with your feet in it.', things: ['Boats to rent from May', 'Fishing on the south end', 'Steps with a rail'] },
  { id: 'orchard', name: 'Old Orchard', cells: [[2, 6], [2, 7], [3, 6]] as Spot[], text: 'Apples for everybody. The rule is one bag each and a hand with the ladder.', things: ['Harvest day in September', 'Bee boxes', 'Benches in the shade'] },
  { id: 'lime', name: 'Lime Square', cells: [[3, 4]] as Spot[], text: 'Eight lime trees and a chess table of stone. The game never seems to end.', things: ['Chess', 'Market on Saturday', 'A fountain, off in winter'] },
  { id: 'depot', name: 'Tram Depot Gardens', cells: [[9, 7], [10, 7], [10, 6]] as Spot[], text: 'Where trams once slept, tomatoes now grow. You can ask for a bed of two by three metres.', things: ['Allotments', 'Skate bowl', 'Open air cinema in July'] },
];
export const places = [
  { id: 'station', name: 'Station', at: [8, 5] as Spot },
  { id: 'school', name: 'School', at: [4, 2] as Spot },
  { id: 'market', name: 'Market hall', at: [4, 6] as Spot },
  { id: 'pool', name: 'Swimming hall', at: [11, 6] as Spot },
  { id: 'offices', name: 'Offices', at: [11, 1] as Spot },
  { id: 'clinic', name: 'Clinic', at: [1, 5] as Spot },
];

const name = ([c, r]: Spot) => `${c},${r}`;
const fromRiver = (x: number, y: number) => Math.min(...river.slice(1).map(([bx, by], index) => {
  const [ax, ay] = river[index];
  const part = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
  return Math.hypot(x - ax - part * (bx - ax), y - ay - part * (by - ay));
}));
export const wet = 36;

const ways = new Map<string, [string, number][]>();
const connect = (one: Spot, two: Spot) => {
  const [ax, ay] = at(one);
  const [bx, by] = at(two);
  const dry = [0, 0.25, 0.5, 0.75, 1].every((part) => fromRiver(ax + (bx - ax) * part, ay + (by - ay) * part) > wet);
  if (!dry && !bridges.includes(`${name(one)}-${name(two)}`)) return;
  const time = Math.hypot(ax - bx, ay - by) * minute;
  for (const [from, to] of [[one, two], [two, one]]) ways.set(name(from), [...(ways.get(name(from)) ?? []), [name(to), time]]);
};
for (let r = 0; r <= rows; r += 1) for (let c = 0; c <= cols; c += 1) {
  if (c < cols) connect([c, r], [c + 1, r]);
  if (r < rows) connect([c, r], [c, r + 1]);
}

/* Minutes from a corner to every other one, and the corner before it on the way (Dijkstra). */
const walked = new Map<string, { time: Map<string, number>; back: Map<string, string> }>();
export const walk = (from: Spot) => {
  const start = name(from);
  const known = walked.get(start);
  if (known) return known;
  const time = new Map([[start, 0]]);
  const back = new Map<string, string>();
  const open = new Set([start]);
  while (open.size) {
    const here = [...open].reduce((best, entry) => (time.get(entry)! < time.get(best)! ? entry : best));
    open.delete(here);
    for (const [next, cost] of ways.get(here) ?? []) {
      const sum = time.get(here)! + cost;
      if (sum < (time.get(next) ?? Infinity)) {
        time.set(next, sum);
        back.set(next, here);
        open.add(next);
      }
    }
  }
  const result = { time, back };
  walked.set(start, result);
  return result;
};
const gates = (cells: Spot[]) => cells.flatMap(([c, r]) => [[c, r], [c + 1, r], [c, r + 1], [c + 1, r + 1]] as Spot[]);
export const toPlace = (from: Spot, to: Spot) => Math.max(1, Math.round(walk(from).time.get(name(to)) ?? 99));
export const nearest = (from: Spot) => {
  const { time } = walk(from);
  return parks
    .map((park) => gates(park.cells).map((gate) => ({ park, gate, minutes: Math.max(1, Math.round(time.get(name(gate)) ?? 99)) })).reduce((best, entry) => ((time.get(name(entry.gate)) ?? 99) < (time.get(name(best.gate)) ?? 99) ? entry : best)))
    .sort((one, two) => (time.get(name(one.gate)) ?? 99) - (time.get(name(two.gate)) ?? 99));
};
export const route = (from: Spot, to: Spot) => {
  const { back } = walk(from);
  const steps = [name(to)];
  while (back.has(steps[0])) steps.unshift(back.get(steps[0])!);
  return `M${steps.map((step) => at(step.split(',').map(Number) as Spot).map((value) => value.toFixed(0)).join(' ')).join('L')}`;
};

const corners = ([c, r]: Spot) => ([[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]] as Spot[]).map(at);
const shrink = (points: [number, number][], part: number) => {
  const [mx, my] = [0, 1].map((axis) => points.reduce((sum, point) => sum + point[axis], 0) / points.length);
  return points.map(([x, y]) => `${(x + (mx - x) * part).toFixed(0)},${(y + (my - y) * part).toFixed(0)}`).join(' ');
};
const green = new Set(parks.flatMap((park) => park.cells.map(name)));
export const blocks = Array.from({ length: cols * rows }, (_, index) => [index % cols, Math.floor(index / cols)] as Spot)
  .filter((cell) => !green.has(name(cell)) && fromRiver(cell[0] * 100 + 50, cell[1] * 100 + 50) > 34)
  .map((cell) => ({ points: shrink(corners(cell), 0.27), kind: Math.floor(noise(cell[0] + 3, cell[1] + 7) * 3) }));
export const lawns = parks.map((park) => ({ id: park.id, name: park.name, cells: park.cells.map((cell) => shrink(corners(cell), 0)), middle: park.cells.map((cell) => [cell[0] * 100 + 50, cell[1] * 100 + 50]).reduce(([x, y], [a, b]) => [x + a / park.cells.length, y + b / park.cells.length], [0, 0]) }));
export const trees = parks.flatMap((park) => park.cells.flatMap(([c, r]) => Array.from({ length: 9 }, (_, index) => {
  const [a, b] = [noise(c * 9 + index, r * 5), noise(r * 9 + index, c * 7)];
  return { x: Math.round(c * 100 + 14 + (index % 3) * 34 + a * 14 - 5), y: Math.round(r * 100 + 14 + Math.floor(index / 3) * 34 + b * 14 - 5), size: Math.round(9 + a * 8), kind: Math.floor(b * 3) };
})));
export const spans = bridges.map((bridge) => bridge.split('-').map((end) => at(end.split(',').map(Number) as Spot)));
export const stream = river.slice(1).reduce((path, point, index) => {
  const before = river[index];
  const half = (before[1] + point[1]) / 2;
  return `${path}C${before[0]} ${half} ${point[0]} ${half} ${point[0]} ${point[1]}`;
}, `M${river[0][0]} ${river[0][1]}`);
