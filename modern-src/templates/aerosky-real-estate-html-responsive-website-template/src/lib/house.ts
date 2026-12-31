/*
 * The house of Aerosky: how long it takes, what it costs and how it looks at a moment of the year.
 * Everything is in metres and seen from the south-east; draw() gives flat shapes in the order in which they are painted.
 */
export type Roof = 'gable' | 'flat' | 'saw';
export interface House { floors: number; width: number; roof: Roof; wall: string }
export interface Shape { points: string; kind: string }

export const depth = 9;
const tall = 3;
const size = 22;

export const stages = [
  { id: 'ground', name: 'Ground', verb: 'We dig', share: 0.08 },
  { id: 'slab', name: 'Slab', verb: 'We pour the slab', share: 0.12 },
  { id: 'walls', name: 'Walls', verb: 'The walls go up', share: 0.27 },
  { id: 'roof', name: 'Roof', verb: 'The roof goes on', share: 0.18 },
  { id: 'windows', name: 'Windows', verb: 'The wind stays outside', share: 0.12 },
  { id: 'inside', name: 'Inside', verb: 'Pipes, wires, plaster, paint', share: 0.19 },
  { id: 'garden', name: 'Garden', verb: 'We put the ground back', share: 0.04 },
];

export const lengths = ({ floors, roof, width }: House) => [1, 1, 1 + floors, roof === 'saw' ? 2 : 1, 1, width > 11 ? 3 : 2, 1];
export const months = (house: House) => lengths(house).reduce((sum, length) => sum + length, 0);
export const area = ({ floors, width }: House) => Math.round(width * depth * floors * 0.82);
export const price = (house: House) => {
  const roof = { flat: 21000, gable: 27000, saw: 46000 }[house.roof];
  return Math.round((44000 + area(house) * 1480 + roof) / 1000) * 1000;
};

/* How far each stage is after so many months: 0 is not begun, 1 is done. */
export const progress = (house: House, month: number) => {
  let start = 0;
  return lengths(house).map((length) => {
    const done = Math.min(1, Math.max(0, (month - start) / length));
    start += length;
    return done;
  });
};
export const stageAt = (house: House, month: number) => {
  const now = progress(house, month).findIndex((done) => done < 1);
  return now === -1 ? stages.length : now;
};
export const paid = (house: House, month: number) => {
  const done = progress(house, month);
  return Math.round(stages.reduce((sum, stage, index) => sum + (done[index] === 1 ? stage.share : 0), 0) * price(house));
};

export const at = (x: number, y: number, z: number): [number, number] => [(x - y) * 0.866 * size, (x + y) * 0.5 * size - z * size];
const flat = (...corners: [number, number, number][]) => corners.map((corner) => at(...corner).map((value) => value.toFixed(1)).join(',')).join(' ');

export const draw = (house: House, month: number) => {
  const { floors, width: w, roof } = house;
  const d = depth;
  const [ground, slab, walls, top, windows, inside, garden] = progress(house, month);
  const shapes: Shape[] = [];
  const add = (kind: string, ...corners: [number, number, number][]) => shapes.push({ kind, points: flat(...corners) });
  const base = 0.4;
  const h = base + walls * floors * tall;
  const full = base + floors * tall;

  add('plot', [-5, -4, 0], [w + 6, -4, 0], [w + 6, d + 6, 0], [-5, d + 6, 0]);
  add('plot-edge', [-5, d + 6, 0], [w + 6, d + 6, 0], [w + 6, d + 6, -0.8], [-5, d + 6, -0.8]);
  add('plot-side', [w + 6, -4, 0], [w + 6, d + 6, 0], [w + 6, d + 6, -0.8], [w + 6, -4, -0.8]);
  if (ground > 0 && garden < 1) add('soil', [-1.6, -1.6, 0], [w + 1.8, -1.6, 0], [w + 1.8, d + 1.8, 0], [-1.6, d + 1.8, 0]);
  if (garden > 0) {
    add('path', [1.1, d, 0], [3.5, d, 0], [3.5, d + 6 * garden, 0], [1.1, d + 6 * garden, 0]);
    add('path', [w, 1, 0], [w + 3.6 * garden, 1, 0], [w + 3.6 * garden, d - 1, 0], [w, d - 1, 0]);
  }
  if (ground > 0 && slab === 0) {
    const pit = ground * 1.1;
    add('pit', [0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]);
    add('pit-back', [0, 0, 0], [w, 0, 0], [w, 0, -pit], [0, 0, -pit]);
    add('pit-side', [0, 0, 0], [0, d, 0], [0, d, -pit], [0, 0, -pit]);
    const heap = 0.6 + ground * 1.5;
    add('heap', [w + 2.4, 2, 0], [w + 5.2, 2, 0], [w + 5.2, 6, 0], [w + 2.4, 6, 0]);
    add('heap-lit', [w + 2.4, 6, 0], [w + 5.2, 6, 0], [w + 3.8, 4.2, heap], [w + 3.6, 3.8, heap]);
    add('heap-dark', [w + 5.2, 2, 0], [w + 5.2, 6, 0], [w + 3.8, 4.2, heap], [w + 3.6, 3.8, heap]);
  }
  if (slab === 0) return shapes;

  if (walls < 1 || top === 0) {
    const level = base + Math.floor(Math.min(floors - 0.01, walls * floors)) * tall;
    add('slab', [0, 0, base], [w * slab, 0, base], [w * slab, d, base], [0, d, base]);
    if (level > base) add('floor', [0, 0, level], [w, 0, level], [w, d, level], [0, d, level]);
    if (h > level) {
      add('inner-back', [0, 0, level], [w, 0, level], [w, 0, h], [0, 0, h]);
      add('inner-side', [0, 0, level], [0, d, level], [0, d, h], [0, 0, h]);
      add('inner-back', [0, d * 0.55, level], [w * 0.6, d * 0.55, level], [w * 0.6, d * 0.55, h], [0, d * 0.55, h]);
    }
  }
  add('slab-front', [0, d, 0], [w * slab, d, 0], [w * slab, d, base], [0, d, base]);
  add('slab-side', [w * slab, 0, 0], [w * slab, d, 0], [w * slab, d, base], [w * slab, 0, base]);
  if (walls === 0) return shapes;
  add('front', [0, d, base], [w, d, base], [w, d, h], [0, d, h]);
  add('side', [w, 0, base], [w, d, base], [w, d, h], [w, 0, h]);

  const hole = windows > 0 ? 'glass' : 'hole';
  for (let floor = 0; floor < floors; floor += 1) {
    const z = base + floor * tall;
    if (h < z + 2.4) continue;
    const count = Math.round((w - (floor ? 1 : 4)) / 2.7);
    const room = w - (floor ? 1 : 4.2);
    for (let index = 0; index < count; index += 1) {
      const x = (floor ? 0.5 : 4.2) + (room / count) * (index + 0.5);
      const low = floor ? 0.75 : 0.15;
      add(`${hole} pane-${(floor * 3 + index) % 4}`, [x - 0.85, d, z + low], [x + 0.85, d, z + low], [x + 0.85, d, z + 2.4], [x - 0.85, d, z + 2.4]);
    }
    if (floor === 0) add(inside === 1 ? 'door' : hole, [1.4, d, z], [2.7, d, z], [2.7, d, z + 2.3], [1.4, d, z + 2.3]);
    for (const y of floor ? [2, 6.6] : [4.4]) {
      const half = floor ? 0.8 : 2.9;
      add(`${hole} glass-side pane-${(floor + Math.round(y)) % 4}`, [w, y - half, z + (floor ? 0.75 : 0.1)], [w, y + half, z + (floor ? 0.75 : 0.1)], [w, y + half, z + 2.4], [w, y - half, z + 2.4]);
    }
  }
  if (top === 0 && h >= full) add('open', [0, 0, full], [w, 0, full], [w, d, full], [0, d, full]);
  if (top > 0) {
    if (roof === 'flat') {
      add('roof-top', [0, 0, full], [w * top, 0, full], [w * top, d, full], [0, d, full]);
      if (top === 1) {
        add('green', [0.8, 0.8, full], [w - 0.8, 0.8, full], [w - 0.8, d - 0.8, full], [0.8, d - 0.8, full]);
        add('front', [0, d, full], [w, d, full], [w, d, full + 0.5], [0, d, full + 0.5]);
        add('side', [w, 0, full], [w, d, full], [w, d, full + 0.5], [w, 0, full + 0.5]);
      }
    } else if (roof === 'gable') {
      const r = 3.6;
      add('open', [0, 0, full], [w, 0, full], [w, d, full], [0, d, full]);
      add('side', [w, 0, full], [w, d, full], [w, d / 2, full + r]);
      if (top < 1) for (let x = 0.4; x < w; x += 1.6) add('beam', [x, d, full], [x + 0.18, d, full], [x + 0.18, d / 2, full + r], [x, d / 2, full + r]);
      const lap = 0.5;
      const reach = (w + lap * 2) * top - lap;
      const low = full - (r / (d / 2)) * lap;
      add('roof', [-lap, d + lap, low], [reach, d + lap, low], [reach, d / 2, full + r], [-lap, d / 2, full + r]);
      if (top === 1) add('roof-edge', [reach, d + lap, low], [reach, d / 2, full + r], [reach, d / 2, full + r - 0.35], [reach, d + lap, low - 0.35]);
    } else {
      const teeth = Math.round(w / 3.6);
      const step = w / teeth;
      add('open', [0, 0, full], [w, 0, full], [w, d, full], [0, d, full]);
      for (let index = 0; index < Math.ceil(teeth * top); index += 1) {
        const from = index * step;
        const to = from + step;
        add('roof-top', [from, 0, full], [to, 0, full + 2.3], [to, d, full + 2.3], [from, d, full]);
        add('front', [from, d, full], [to, d, full], [to, d, full + 2.3]);
        add(windows > 0 ? 'glass pane-1' : 'hole', [to, 0.3, full + 0.2], [to, d - 0.3, full + 0.2], [to, d - 0.3, full + 2], [to, 0.3, full + 2]);
        add('side frame', [to, 0, full], [to, d, full], [to, d, full + 2.3], [to, 0, full + 2.3], [to, 0.3, full + 2], [to, d - 0.3, full + 2], [to, d - 0.3, full + 0.2], [to, 0.3, full + 0.2], [to, 0.3, full + 2], [to, 0, full + 2.3]);
      }
    }
  }
  return shapes;
};

/* The drawing area that holds every size of house, and the trees and the crane that stand around it. */
export const view = (house: House) => {
  const right = at(house.width + 6, -4, 0)[0] + 20;
  const left = at(-5, depth + 6, 0)[0] - 20;
  const bottom = at(house.width + 6, depth + 6, -0.8)[1] + 12;
  const up = at(0, 0, house.floors * tall + 7)[1] - 20;
  return `${left.toFixed(0)} ${up.toFixed(0)} ${(right - left).toFixed(0)} ${(bottom - up).toFixed(0)}`;
};
export const trees = (house: House): [number, number, number][] => [[-3.6, depth + 3.5, 1], [house.width + 4.4, -2.4, 1.25], [6.5, depth + 4.2, 0.7], [house.width + 4.6, depth + 3.4, 0.9]];
