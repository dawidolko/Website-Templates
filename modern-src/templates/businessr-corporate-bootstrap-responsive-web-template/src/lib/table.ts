/* The cutting table: reads the fields, lays the net on the mat, folds it and writes the numbers. */
import { site } from '../site.config';
import { boardFor, boxWeight, price, roomWeight, sheet, TAB } from './box';

const form = document.querySelector<HTMLFormElement>('[data-cut]')!;
const stage = document.querySelector<HTMLElement>('[data-stage]')!;
const net = document.querySelector<HTMLElement>('[data-net]')!;
const fold = document.querySelector<HTMLInputElement>('#fold')!;
const say = (name: string, text: string) => document.querySelectorAll(`[data-say="${name}"]`).forEach((place) => (place.textContent = text));
const number = (value: number, digits = 0) => value.toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let shown = 0;
let frame = 0;

const read = () => {
  const value = (name: string) => {
    const field = form.elements.namedItem(name) as HTMLInputElement;
    return Math.min(Number(field.max), Math.max(Number(field.min), Number(field.value) || Number(field.min)));
  };
  return { size: { l: value('l'), w: value('w'), h: value('h') }, kg: value('kg'), chosen: new FormData(form).get('board') as string };
};

const lay = () => {
  const { size: { l, w, h } } = read();
  const { across, down } = sheet({ l, w, h });
  const t = shown;
  const walls = Math.min(1, t / 0.6);
  const flaps = Math.max(0, (t - 0.6) / 0.4);
  const { width, height } = stage.getBoundingClientRect();
  const flat = Math.min((width * 0.94) / across, (height * 0.9) / down);
  const up = Math.min((width * 0.8) / (l * 0.85 + w * 0.53), (height * 0.72) / (h * 0.91 + (l * 0.53 + w * 0.85) * 0.42), flat * 2.6);
  const mix = (a: number, b: number) => a + (b - a) * t;
  const styles: Record<string, string> = {
    '--u': String(mix(flat, up)), '--l': String(l), '--w': String(w), '--h': String(h),
    '--turn': `${walls * 90}deg`, '--flap': `${flaps * 90}deg`,
    '--rx': `${mix(0, -24)}deg`, '--ry': `${mix(0, -34)}deg`,
    '--cx': String(mix(across / 2 - TAB, l / 2)), '--cy': String(h / 2), '--cz': String(mix(0, w / 2)),
    '--shade': `${t * 100}%`,
    '--letter': String(Math.min((l * 1.55) / Math.max(3, (net.dataset.print ?? 'Yours').length), h * 0.62)),
  };
  for (const [name, value] of Object.entries(styles)) net.style.setProperty(name, value);
  stage.style.setProperty('--square', `${50 * flat}px`);
  stage.toggleAttribute('data-folded', t > 0.08);
};

const move = () => {
  cancelAnimationFrame(frame);
  const goal = Number(fold.value) / 100;
  if (calm.matches) shown = goal;
  const gap = goal - shown;
  shown = Math.abs(gap) < 0.004 ? goal : shown + gap * 0.16;
  lay();
  if (shown !== goal) frame = requestAnimationFrame(move);
};

const count = () => {
  const { size, kg, chosen } = read();
  const board = site.boards.find(({ id }) => id === chosen) ?? boardFor(kg, size, site.boards);
  const { across, down, area } = sheet(size);
  const heavy = kg + boxWeight(size, board);
  const room = roomWeight(size);
  say('sheet', `${number(across / 10)} × ${number(down / 10)} cm`);
  say('area', `${number(area, 2)} m²`);
  say('board', `${board.name}, ${board.mm} mm`);
  say('post', `${number(Math.max(heavy, room), 1)} kg`);
  say('why', room > heavy + 0.05 ? `It weighs ${number(heavy, 1)} kg, but it takes the room of ${number(room, 1)} kg.` : 'It is as heavy as it looks. No air in it.');
  for (const pieces of [1, 25, 100, 500]) say(`p${pieces}`, `€${number(price(size, board, pieces), 2)}`);
  say('size', `${size.l} × ${size.w} × ${size.h} mm in ${board.name}`);
  const wish = document.querySelector<HTMLInputElement>('#size');
  if (wish && !wish.dataset.own) wish.value = `${size.l} × ${size.w} × ${size.h} mm, ${board.name}`;
  net.querySelectorAll('[data-print-here]').forEach((place) => (place.textContent = net.dataset.print || 'Yours'));
  move();
};

const load = (id: string) => {
  const thing = site.things.find((item) => item.id === id);
  if (!thing) return;
  const values: Record<string, number> = { l: thing.size[0], w: thing.size[1], h: thing.size[2], kg: thing.kg };
  for (const [name, value] of Object.entries(values)) {
    form.querySelectorAll<HTMLInputElement>(`[name="${name}"], [data-for="${name}"]`).forEach((field) => (field.value = String(value)));
  }
  net.dataset.print = thing.print;
  form.querySelectorAll<HTMLInputElement>('[name="thing"]').forEach((radio) => (radio.checked = radio.value === id));
  count();
};

form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('input', (event) => {
  const field = event.target as HTMLInputElement;
  if (field.name === 'thing') return load(field.value);
  const name = field.dataset.for ?? field.name;
  if (['l', 'w', 'h'].includes(name)) {
    form.querySelectorAll<HTMLInputElement>(`[name="${name}"], [data-for="${name}"]`).forEach((twin) => twin !== field && (twin.value = field.value));
    net.dataset.print = 'Yours';
    form.querySelectorAll<HTMLInputElement>('[name="thing"]').forEach((radio) => (radio.checked = false));
  }
  count();
});
form.addEventListener('focusout', (event) => {
  const field = event.target as HTMLInputElement;
  if (field.type !== 'number') return;
  const { size, kg } = read();
  field.value = String({ ...size, kg }[field.name as 'l' | 'w' | 'h' | 'kg'] ?? field.value);
  count();
});
fold.addEventListener('input', move);
document.querySelector('[data-fold]')!.addEventListener('click', () => {
  fold.value = Number(fold.value) > 50 ? '0' : '100';
  move();
});
document.querySelectorAll<HTMLElement>('[data-load]').forEach((button) =>
  button.addEventListener('click', () => {
    load(button.dataset.load!);
    fold.value = '100';
    move();
    document.querySelector('#cut')!.scrollIntoView({ block: 'start' });
    document.querySelector<HTMLElement>('#cut-title')!.focus({ preventScroll: true });
  }),
);
document.querySelector('#size')?.addEventListener('input', (event) => ((event.target as HTMLElement).dataset.own = 'yes'));
new ResizeObserver(lay).observe(stage);
count();
