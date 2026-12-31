/*
 * Draws fireworks on a canvas. Every star flies on its own path from a seed, so the same minute always
 * looks the same: as a long exposure when nothing moves, and as a short film when the show plays.
 */
export const effects = ['peony', 'willow', 'ring', 'comet', 'fountain'] as const;
export type Effect = (typeof effects)[number];

const luck = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
interface Burst { effect: Effect; x: number; ground: number; tall: number; size: number; seed: number; colours: string[] }

/* now runs from 0, the fuse, to 1, dark again. still draws the whole way at once. */
export const burst = (pen: CanvasRenderingContext2D, { effect, x, ground, tall, size, seed, colours }: Burst, now: number, still = false) => {
  const next = luck(seed);
  const colour = effect === 'willow' ? colours[1]! : effect === 'fountain' ? '#ffffff' : colours[Math.floor(next() * 4)]!;
  const second = colours[Math.floor(next() * 4)]!;
  const rise = effect === 'fountain' ? 0 : effect === 'comet' ? 0.7 : 0.28;
  const top = ground - tall;
  const bend = (next() - 0.5) * size * 0.5;
  pen.lineCap = 'round';
  const trail = (point: (t: number) => [number, number], from: number, to: number, tone: string, wide: number, strength: number) => {
    if (to <= from) return;
    const steps = 9;
    for (let step = 0; step < steps; step += 1) {
      const [a, b] = [from + ((to - from) * step) / steps, from + ((to - from) * (step + 1)) / steps];
      pen.globalAlpha = Math.max(0, strength * ((step + 1) / steps) ** 1.4);
      pen.strokeStyle = tone;
      pen.lineWidth = wide * (0.5 + (0.5 * (step + 1)) / steps);
      pen.beginPath();
      pen.moveTo(...point(a));
      pen.lineTo(...point(b));
      pen.stroke();
    }
  };
  if (rise) {
    const up = Math.min(1, now / rise);
    const way = (t: number): [number, number] => [x + bend * (1 - t) ** 2, ground - tall * (1 - (1 - t) ** 2)];
    if (still || now < rise + 0.12) trail(way, still ? 0 : Math.max(0, up - 0.35), up, effect === 'comet' ? colour : '#ffffff', effect === 'comet' ? size * 0.035 : 1.4, still ? (effect === 'comet' ? 1 : 0.35) : Math.min(1, (rise + 0.12 - now) / 0.12));
    if (effect === 'comet' && (still || up > 0.95)) for (let ray = 0; ray < 7; ray += 1) { const angle = next() * Math.PI * 2; const far = size * 0.13; trail((t) => [x + Math.cos(angle) * far * t, top + Math.sin(angle) * far * t + far * 0.5 * t * t], 0.1, 1, second, 1.6, still ? 0.9 : 1 - now); }
  }
  if (effect === 'comet' || now < rise) return;
  const time = still ? 0.72 : (now - rise) / (1 - rise);
  const fade = still ? 1 : time < 0.55 ? 1 : Math.max(0, (1 - time) / 0.45);
  const from = still ? 0.05 : Math.max(0, time - (effect === 'willow' ? 0.5 : 0.22));
  const count = effect === 'peony' ? 54 : effect === 'willow' ? 34 : effect === 'ring' ? 30 : 46;
  const turn = next() * 0.9 - 0.45;
  for (let star = 0; star < count; star += 1) {
    const [a, b] = [next(), next()];
    let fly: (t: number) => [number, number];
    if (effect === 'ring') {
      const angle = (star / count) * Math.PI * 2;
      const [cx, cy] = [Math.cos(angle) * size * 0.46, Math.sin(angle) * size * 0.17];
      fly = (t) => { const way = 1 - (1 - t) ** 2.6; return [x + (cx * Math.cos(turn) - cy * Math.sin(turn)) * way, top + (cx * Math.sin(turn) + cy * Math.cos(turn)) * way + size * 0.05 * t * t]; };
    } else if (effect === 'fountain') {
      const angle = -Math.PI / 2 + (a - 0.5) * 0.9;
      const far = size * (0.35 + b * 0.35);
      fly = (t) => [x + Math.cos(angle) * far * t, ground + Math.sin(angle) * far * (2 * t - 1.25 * t * t)];
    } else {
      const angle = (star / count) * Math.PI * 2 + a * 0.2;
      const far = size * (effect === 'willow' ? 0.26 + b * 0.2 : 0.2 + Math.sqrt(b) * 0.3);
      const fall = size * (effect === 'willow' ? 0.75 : 0.07);
      fly = (t) => { const way = 1 - (1 - t) ** 2.4; return [x + Math.cos(angle) * far * way, top + Math.sin(angle) * far * way + fall * t * t]; };
    }
    const tone = effect === 'peony' && star % 3 === 0 ? second : colour;
    trail(fly, from, time, tone, size * (effect === 'fountain' ? 0.006 : 0.0085) + 0.5, fade * (0.6 + b * 0.4));
    if (effect === 'peony' || effect === 'ring') {
      const [px, py] = fly(time);
      pen.globalAlpha = fade;
      pen.fillStyle = '#ffffff';
      pen.beginPath();
      pen.arc(px, py, size * 0.0065 + 0.6, 0, Math.PI * 2);
      pen.fill();
    }
  }
  pen.globalAlpha = 1;
};

/* Heights and sizes of the effects as a share of the picture. */
const plan: Record<Effect, [number, number]> = { peony: [0.72, 0.5], willow: [0.8, 0.5], ring: [0.6, 0.42], comet: [0.46, 0.4], fountain: [0, 0.42] };
export interface Picture { wide: number; high: number; ground: number; colours: string[] }
export const minute = (pen: CanvasRenderingContext2D, { wide, high, ground, colours }: Picture, effect: Effect, at: number, now: number, still: boolean) => {
  const seed = at * 17 + effects.indexOf(effect) * 131 + 7;
  const next = luck(seed);
  const [tall, size] = plan[effect];
  const unit = Math.min(high, wide * 0.62);
  burst(pen, { effect, x: wide * ((at + 0.5) / 12) + (next() - 0.5) * wide * 0.03, ground, tall: unit * (tall + (next() - 0.5) * 0.14) + (high - unit) * 0.35 * tall, size: unit * size, seed, colours }, now, still);
};
