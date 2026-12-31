/*
 * Builds dry stone walls as SVG. Courses run between wavy lines, every joint leans a little and no two
 * stones are the same; the same seed always gives the same wall.
 */
export type Point = [number, number];
export interface Stone { points: Point[]; round: number; tone: number; course: number }
export interface Plan { width: number; height: number; courses: number; wide: [number, number]; round: number; seed: number; ground?: (x: number) => number; cope?: boolean; from?: number }

export const luck = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const path = (points: Point[], round: number) => {
  const parts = points.map((point, index) => {
    const before = points.at(index - 1)!;
    const after = points[(index + 1) % points.length]!;
    const cut = ([x, y]: Point): string => {
      const far = Math.hypot(x - point[0], y - point[1]) || 1;
      const by = Math.min(round, far * 0.45) / far;
      return `${(point[0] + (x - point[0]) * by).toFixed(1)} ${(point[1] + (y - point[1]) * by).toFixed(1)}`;
    };
    return `${index ? 'L' : 'M'}${cut(before)}Q${point[0].toFixed(1)} ${point[1].toFixed(1)} ${cut(after)}`;
  });
  return `${parts.join('')}Z`;
};

export const build = ({ width, height, courses, wide, round, seed, ground = () => 0, cope = true, from = 0 }: Plan) => {
  const next = luck(seed);
  const body = cope ? height * 0.86 : height;
  /* Big stones lie at the bottom, so the courses get lower towards the top. */
  const shares = Array.from({ length: courses }, (_, index) => 1.35 - (0.6 * index) / courses + next() * 0.2);
  const all = shares.reduce((sum, share) => sum + share, 0);
  let sum = 0;
  const lines = [0, ...shares.map((share) => (sum += share) / all)].map((level, index) => {
    const [a, b, c] = [next() * 7, next() * 7, 0.7 + next() * 0.6];
    const wave = index && index < courses ? (body / courses) * 0.17 : 0;
    return (x: number) => ground(x) - body * level + (Math.sin((x / 47) * c + a) + Math.sin((x / 19) * c + b) * 0.6) * wave;
  });
  const stones: Stone[] = [];
  const gap = 1.3;
  for (let course = 0; course < courses; course += 1) {
    const [low, high] = [lines[course]!, lines[course + 1]!];
    const size = 1.25 - (0.45 * course) / courses;
    let x = from;
    let lean = 0;
    while (x < width - 1) {
      let long = (wide[0] + next() * (wide[1] - wide[0])) * size;
      if (width - x - long < wide[0] * 0.7) long = width - x;
      const end = x + long;
      const tilt = end >= width - 1 ? 0 : (next() - 0.5) * Math.min(14, (body / courses) * 0.4);
      const half = x + long * (0.4 + next() * 0.2);
      stones.push({
        points: [[x + gap - lean, low(x) - gap], [x + gap + lean, high(x) + gap], [half, high(half) + gap], [end - gap + tilt, high(end) + gap], [end - gap - tilt, low(end) - gap], [half, low(half) - gap]],
        round: round * (0.7 + next() * 0.6),
        tone: Math.floor(next() * 5),
        course,
      });
      lean = tilt;
      x = end;
    }
  }
  const slabs: Stone[] = [];
  if (cope) {
    const top = lines[courses]!;
    for (let x = from; x < width - 4; ) {
      const thick = height * (0.055 + next() * 0.05);
      const tall = height * (0.125 + next() * 0.05);
      const tilt = (next() - 0.3) * height * 0.04;
      const end = Math.min(width, x + thick);
      slabs.push({ points: [[x + 0.8, top(x) + 3], [x + 0.8 + tilt, top(x) - tall], [end - 0.8 + tilt, top(end) - tall * (0.92 + next() * 0.12)], [end - 0.8, top(end) + 3]], round: 3, tone: Math.floor(next() * 5), course: courses });
      x = end;
    }
  }
  const steps = Array.from({ length: Math.ceil((width - from) / 40) + 1 }, (_, index) => Math.min(width, from + index * 40));
  const back = `M${steps.map((x) => `${x.toFixed(0)} ${(ground(x) + 2).toFixed(1)}`).join('L')}L${[...steps].reverse().map((x) => `${x.toFixed(0)} ${(ground(x) - body + 1).toFixed(1)}`).join('L')}Z`;
  return { stones, slabs, back };
};

export const paint = (stones: Stone[]) =>
  [0, 1, 2, 3, 4].map((tone) => `<path class="stone stone--${tone}" d="${stones.filter((stone) => stone.tone === tone).map((stone) => path(stone.points, stone.round)).join('')}"/>`).join('');
