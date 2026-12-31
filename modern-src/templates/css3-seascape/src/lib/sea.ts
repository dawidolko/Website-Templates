/* The sea on the start page and everything that follows the slider: words, numbers, the table of boats. */
import { barb, forceOf, scale, speed, units } from './scale';
import { heights, lift, row } from './water';
import { site } from '../site.config';

const canvas = document.querySelector<HTMLCanvasElement>('[data-sea]')!;
const brush = canvas.getContext('2d')!;
const slider = document.querySelector<HTMLInputElement>('#force')!;
const stop = document.querySelector<HTMLButtonElement>('[data-stop]')!;
const say = (name: string, text: string) => document.querySelectorAll(`[data-say="${name}"]`).forEach((place) => (place.textContent = text));
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let running = !calm.matches;
let visible = true;
let force = Number(slider.value);
let time = 40;
let last = 0;
let frame = 0;

const draw = () => {
  const ratio = Math.min(2, devicePixelRatio);
  const { clientWidth: width, clientHeight: height } = canvas;
  if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
  if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
  brush.setTransform(ratio, 0, 0, ratio, 0, 0);
  const style = getComputedStyle(document.documentElement);
  const ink = style.getPropertyValue('--ink');
  const paper = style.getPropertyValue('--paper');
  const horizon = height * (width < 700 ? 0.34 : 0.4);
  brush.fillStyle = paper;
  brush.fillRect(0, 0, width, height);

  /* The sky is ruled. The lines get heavier with the wind, and the sun goes away. */
  brush.fillStyle = ink;
  const heavy = 0.25 + (force / 12) ** 1.5 * 4.6;
  for (let y = horizon - 5; y > 0; y -= 8) {
    const share = 1 - y / horizon;
    brush.beginPath();
    for (let x = 0; x <= width; x += 24) brush.lineTo(x, y);
    for (let x = width; x >= 0; x -= 24) {
      const cloud = Math.sin(x * 0.0042 + y * 0.03 + time * 0.05) + Math.sin(x * 0.0099 - y * 0.018 + 2) * 0.7;
      brush.lineTo(x, y + Math.max(0, heavy * (0.55 + cloud * 0.6) * (0.35 + share)));
    }
    brush.fill();
  }
  if (force < 5) {
    brush.beginPath();
    brush.arc(width * 0.74, horizon * 0.55, Math.min(width, height) * 0.085, 0, 7);
    brush.fillStyle = paper;
    brush.fill();
    brush.lineWidth = 2.5;
    brush.strokeStyle = ink;
    brush.stroke();
  }

  const rows = 15;
  const boatRow = 6;
  for (let index = 0; index < rows; index += 1) {
    const near = index / (rows - 1);
    const base = horizon + (height - horizon) * near ** 1.55 * 0.98 + 2;
    const next = horizon + (height - horizon) * Math.min(1.2, (index + 1) / (rows - 1)) ** 1.55 * 0.98;
    const high = heights[force] * height * (0.05 + near ** 1.25 * 0.72);
    const { cover, cut } = row({ width, base, high, deep: next - base + high * 1.6 + 6, seed: index * 1.7, near, time, force, step: width < 700 ? 5 : 7, lines: 3 + Math.round(near * 3) });
    brush.beginPath();
    cover(brush);
    brush.fillStyle = paper;
    brush.fill();
    brush.beginPath();
    cut(brush);
    brush.fillStyle = ink;
    brush.fill();
    if (index === boatRow && force < 9) boat(width * (width < 700 ? 0.68 : 0.66), base, high, near, index * 1.7, ink, paper, height);
  }

  /* Spray and rain, from a strong gale on. */
  if (force > 7) {
    brush.lineWidth = 1.2;
    brush.strokeStyle = ink;
    brush.beginPath();
    for (let index = 0; index < (force - 7) * 90; index += 1) {
      const x = (Math.sin(index * 91.7) * 0.5 + 0.5) * width * 1.2 - ((time * 340 + index * 13) % (width * 0.2));
      const y = (Math.sin(index * 47.3) * 0.5 + 0.5) * height;
      brush.moveTo(x, y);
      brush.lineTo(x - 26, y + 9);
    }
    brush.stroke();
  }
};

/* A small boat with less and less sail. From force 9 on it is in the harbour. */
const boat = (x: number, base: number, high: number, near: number, seed: number, ink: string, paper: string, height: number) => {
  const spread = (0.35 + near * 1.15) * 1000;
  const at = (place: number) => base - lift(place / spread, time, seed, force) * high;
  const size = height * 0.0021;
  const sail = Math.max(0.3, 1 - Math.max(0, force - 3) * 0.16);
  brush.save();
  brush.translate(x, at(x) + 3);
  brush.rotate(Math.atan2(at(x + 16) - at(x - 16), 32) + force * 0.028);
  brush.scale(size, size);
  brush.fillStyle = ink;
  brush.fill(new Path2D('M-34 -9H36L25 6H-24z'));
  brush.fillRect(-2, -92, 3, 86);
  brush.fillStyle = paper;
  brush.strokeStyle = ink;
  brush.lineWidth = 2.5;
  const main = new Path2D(`M5 -12V${-12 - 74 * sail}Q${34 * sail} ${-40 * sail - 12} ${34 * sail} -14z`);
  const jib = new Path2D(`M-6 -14V${-14 - 62 * sail}L${-32 * sail} -14z`);
  for (const cloth of force > 7 ? [main] : [main, jib]) {
    brush.fill(cloth);
    brush.stroke(cloth);
  }
  brush.restore();
};

const loop = (now: number) => {
  frame = 0;
  if (now - last > 32) {
    time += Math.min(0.08, (now - last) / 1000) * (0.55 + force * 0.06);
    last = now;
    draw();
  }
  start();
};
const start = () => {
  if (running && visible && !frame) frame = requestAnimationFrame(loop);
};

const tell = () => {
  force = Number(slider.value);
  const step = scale[force];
  say('force', String(force));
  say('name', step.name);
  say('sea', step.sea);
  say('land', step.land);
  say('kmh', speed(step, 'kmh'));
  say('knots', speed(step, 'knots'));
  say('waves', step.waves ? `about ${step.waves} m` : 'none');
  slider.setAttribute('aria-valuetext', `Force ${force}, ${step.name}`);
  document.querySelector('[data-barb]')!.setAttribute('d', barb(force));
  document.querySelectorAll<HTMLElement>('[data-col]').forEach((head) => head.toggleAttribute('data-now', Number(head.dataset.col) === force));
  /* The last craft is the bench itself. */
  const out = site.crafts.slice(0, -1).filter((craft) => force >= craft.go[0] && force <= craft.go[1]).map((craft) => craft.name.toLowerCase());
  say('out', out.length ? `At force ${force} we wave to ${out.length > 1 ? `${out.slice(0, -1).join(', ')} and ${out.at(-1)}` : out[0]} from the bench.` : `At force ${force} nobody goes out. ${force > site.crafts.at(-1)!.go[1] ? 'We watch through the window.' : 'We sit on the bench and hold our hats.'}`);
  draw();
};
slider.addEventListener('input', tell);

const speedField = document.querySelector<HTMLInputElement>('#speed')!;
const unitField = document.querySelector<HTMLSelectElement>('#unit')!;
const convert = () => {
  const value = Number(speedField.value);
  const kmh = value * (units.find(([name]) => name === unitField.value)?.[1] ?? 1);
  if (speedField.value === '' || value < 0) return say('converted', 'Write the number from your forecast.');
  const found = forceOf(kmh);
  say('converted', `That is force ${found}, ${scale[found].name.toLowerCase()}.`);
  slider.value = String(found);
  tell();
};
speedField.addEventListener('input', convert);
unitField.addEventListener('change', convert);

const label = () => {
  stop.textContent = running ? 'Hold the sea still' : 'Let the sea move';
};
stop.addEventListener('click', () => {
  running = !running;
  last = performance.now();
  label();
  start();
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  start();
}).observe(canvas);
new ResizeObserver(draw).observe(canvas);
document.addEventListener('lookchange', draw);
label();
tell();
start();
