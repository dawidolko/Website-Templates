/* The score: five effects, twelve minutes. It draws the sky, plays it and adds up price and distance. */
import { burst, effects, minute, type Effect, type Picture } from './sparks';

const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
interface Kind { id: Effect; name: string; price: number; far: number; loud: number }
const data: { effects: Kind[]; fixed: number; shows: { name: string; score: string[] }[] } = JSON.parse(one('[data-show]').dataset.show!);
const cells = all<HTMLButtonElement>('[data-cell]');
const canvas = one<HTMLCanvasElement>('[data-sky]');
const pen = canvas.getContext('2d')!;
const play = one<HTMLButtonElement>('[data-play]');
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
let frame = 0;

const colours = () => { const style = getComputedStyle(document.documentElement); return ['--s1', '--s2', '--s3', '--s4'].map((name) => style.getPropertyValue(name).trim()); };
const fit = (target: HTMLCanvasElement, brush: CanvasRenderingContext2D): Picture => {
  const { clientWidth: wide, clientHeight: high } = target;
  const sharp = Math.min(2, devicePixelRatio || 1);
  if (target.width !== Math.round(wide * sharp) || target.height !== Math.round(high * sharp)) {
    target.width = Math.round(wide * sharp);
    target.height = Math.round(high * sharp);
  }
  brush.setTransform(sharp, 0, 0, sharp, 0, 0);
  brush.clearRect(0, 0, wide, high);
  return { wide, high, ground: high, colours: colours() };
};
const score = () => cells.filter((cell) => cell.getAttribute('aria-pressed') === 'true').map((cell) => ({ effect: effects[Number(cell.dataset.row)]!, at: Number(cell.dataset.cell) }));
const still = () => {
  const picture = fit(canvas, pen);
  for (const { effect, at } of score()) minute(pen, picture, effect, at, 1, true);
};
const stop = () => {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = 'Play it';
  one('[data-score]').style.removeProperty('--now');
  still();
};
const start = () => {
  const list = score();
  const begin = performance.now();
  const beat = 720;
  play.textContent = 'Stop';
  const step = (time: number) => {
    const now = Math.max(0, (time - begin) / beat);
    const picture = fit(canvas, pen);
    for (const { effect, at } of list) {
      const own = (now - at) / 3.2;
      if (own > 0 && own < 1) minute(pen, picture, effect, at, own, false);
    }
    one('[data-score]').style.setProperty('--now', String(Math.min(12, now)));
    if (now > 15) stop();
    else frame = requestAnimationFrame(step);
  };
  frame = requestAnimationFrame(step);
};
const count = () => {
  const list = score();
  const kinds = data.effects.filter((kind) => list.some(({ effect }) => effect === kind.id));
  const price = list.reduce((sum, { effect }) => sum + data.effects.find((kind) => kind.id === effect)!.price, list.length ? data.fixed : 0);
  const far = Math.max(0, ...kinds.map((kind) => kind.far));
  const loud = Math.max(0, ...kinds.map((kind) => kind.loud));
  one('[data-price]').textContent = `€${price.toLocaleString('en-GB')}`;
  one('[data-far]').textContent = `${far} m`;
  one('[data-loud]').textContent = !list.length ? 'silent' : ['a hiss', 'a hiss', 'loud', 'very loud'][loud]!;
  if (!note.value || note.value === wrote) {
    wrote = list.length ? `${list.length} effects: ${kinds.map((kind) => `${list.filter(({ effect }) => effect === kind.id).length} ${kind.name.toLowerCase()}`).join(', ')}. About €${price}, ${far} m of empty ground.` : '';
    note.value = wrote;
  }
  if (frame) stop();
  else still();
};
const load = (lines: string[]) => {
  for (const cell of cells) cell.setAttribute('aria-pressed', String(lines[Number(cell.dataset.row)]?.[Number(cell.dataset.cell)] === 'x'));
  count();
};
for (const cell of cells) cell.addEventListener('click', () => { cell.setAttribute('aria-pressed', String(cell.getAttribute('aria-pressed') !== 'true')); count(); });
play.addEventListener('click', () => (frame ? stop() : start()));
one('[data-clear]').addEventListener('click', () => load([]));
all('[data-load]').forEach((button) => button.addEventListener('click', () => {
  load(data.shows[Number(button.dataset.load)]!.score);
  one('[data-say]').textContent = `${data.shows[Number(button.dataset.load)]!.name} is in the score now.`;
  one('#compose').scrollIntoView();
  play.focus({ preventScroll: true });
}));

const small = () => {
  for (const target of all<HTMLCanvasElement>('[data-small]')) {
    const picture = fit(target, target.getContext('2d')!);
    const brush = target.getContext('2d')!;
    const lines = target.dataset.small!.split('|');
    if (lines.length === 1) {
      /* One effect alone fills its picture. */
      const effect = lines[0] as Effect;
      const [tall, size] = { peony: [0.6, 1.05], willow: [0.74, 0.95], ring: [0.55, 0.95], comet: [0.72, 1.1], fountain: [0, 1.7] }[effect] as [number, number];
      const unit = Math.min(picture.wide, picture.high);
      burst(brush, { effect, x: picture.wide / 2, ground: picture.high, tall: picture.high * tall, size: unit * size, seed: 31 + effects.indexOf(effect) * 5, colours: picture.colours }, 1, true);
    }
    else lines.forEach((line, row) => [...line].forEach((sign, at) => { if (sign === 'x') minute(brush, picture, effects[row]!, at, 1, true); }));
  }
};
const paint = () => { if (!frame) still(); small(); };
addEventListener('resize', paint);
new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette', 'data-theme'] });
load(data.shows[0]!.score);
small();
