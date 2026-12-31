/*
 * Loads a van the way movers do: the big things first, from the cab to the doors, nothing in the air.
 * Every thing tries the corners that the others left and takes the one nearest to the cab.
 */
import { things, volume, type Load, type Thing } from './things';

export interface Van { long: number; wide: number; high: number }
export interface Placed { key: string; thing: Thing; x: number; y: number; z: number; l: number; w: number; h: number }
const near = 0.001;
const meets = (a: Placed, x: number, y: number, z: number, l: number, w: number, h: number) =>
  a.x < x + l - near && x < a.x + a.l - near && a.y < y + w - near && y < a.y + a.w - near && a.z < z + h - near && z < a.z + a.h - near;

export const pack = (load: Load, van: Van): { placed: Placed[]; left: number } => {
  const list = things.flatMap((thing) => Array.from({ length: load[thing.id] ?? 0 }, (_, index) => ({ key: `${thing.id}-${index}`, thing })));
  list.sort((a, b) => Number(a.thing.kind === 'box') - Number(b.thing.kind === 'box') || Number(a.thing.id === 'plant') - Number(b.thing.id === 'plant') || b.thing.size[2] - a.thing.size[2] || volume(b.thing.size) - volume(a.thing.size));
  const placed: Placed[] = [];
  let left = 0;
  let corners: [number, number, number][] = [[0, 0, 0]];
  for (const { key, thing } of list) {
    const [long, wide, h] = thing.size;
    let best: { score: number; x: number; y: number; z: number; l: number; w: number } | undefined;
    for (const [x, y, z] of corners) {
      for (const [l, w] of [[wide, long], [long, wide]] as const) {
        if (x + l > van.long + near || y + w > van.wide + near || z + h > van.high + near) continue;
        const score = (x + l) * 10 + z * 2 + y;
        if (best && score >= best.score) continue;
        if (placed.some((other) => meets(other, x, y, z, l, w, h))) continue;
        if (z > near) {
          const under = placed.filter((other) => Math.abs(other.z + other.h - z) < near && other.thing.id !== 'plant');
          const held = under.reduce((area, other) => area + Math.max(0, Math.min(x + l, other.x + other.l) - Math.max(x, other.x)) * Math.max(0, Math.min(y + w, other.y + other.w) - Math.max(y, other.y)), 0);
          if (held < l * w * 0.7) continue;
        }
        best = { score, x, y, z, l, w };
      }
    }
    if (!best) {
      left += 1;
      continue;
    }
    const { x, y, z, l, w } = best;
    placed.push({ key, thing, x, y, z, l, w, h });
    corners.push([x + l, y, z], [x, y + w, z], [x, y, z + h], [x + l, 0, 0], [0, y + w, 0]);
    corners = corners.filter(([a, b, c], index) => corners.findIndex(([d, e, f]) => Math.abs(a - d) < near && Math.abs(b - e) < near && Math.abs(c - f) < near) === index && !placed.some((other) => a > other.x - near && a < other.x + other.l - near && b > other.y - near && b < other.y + other.w - near && c > other.z - near && c < other.z + other.h - near));
  }
  return { placed, left };
};

/* The order for drawing: whatever stands behind, further left or below comes first. */
export const ordered = (placed: Placed[]) => {
  const behind = (a: Placed, b: Placed) => a.x + a.l <= b.x + near || a.y + a.w <= b.y + near || a.z + a.h <= b.z + near;
  const done = new Set<Placed>();
  const out: Placed[] = [];
  const visit = (one: Placed, way: Set<Placed>) => {
    if (done.has(one) || way.has(one)) return;
    way.add(one);
    for (const other of placed) if (other !== one && behind(other, one) && !behind(one, other)) visit(other, way);
    done.add(one);
    out.push(one);
  };
  for (const one of placed) visit(one, new Set());
  return out;
};
