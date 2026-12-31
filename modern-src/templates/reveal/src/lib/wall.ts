/*
 * The wall: one canvas per coat, the paint of today on top. A scrape takes the paint off every coat
 * above the chosen year. All scrapes are kept in a list, so the wall can be drawn again in another size.
 */
import { site } from '../site.config';
import { paint } from './patterns';

interface Scrape { x: number; y: number; r: number; to: number; seed: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const css = getComputedStyle(document.documentElement);
const colour = (name: string) => css.getPropertyValue(`--${name}`).trim();

const wall = one('[data-wall]');
const sheets = all<HTMLCanvasElement>('[data-wall] canvas').reverse();
const years = all<HTMLInputElement>('[name="year"]');
const depth = () => Number(years.find((year) => year.checked)!.value);
let mine: Scrape[] = [];
let [wide, high, scale] = [0, 0, 1];

/* An uneven round shape, a little different for every seed. */
const chip = (c: CanvasRenderingContext2D, x: number, y: number, r: number, seed: number) => {
  c.beginPath();
  const points = r > 60 ? 90 : 16;
  for (let index = 0; index < points; index++) {
    const a = (index / points) * Math.PI * 2;
    const off = 1 + 0.09 * Math.sin(a * 3 + seed) + 0.06 * Math.sin(a * 5 + seed * 2.3) + 0.035 * Math.sin(a * 13 + seed * 5) + 0.02 * Math.sin(a * 29 + seed);
    c.lineTo(x + Math.cos(a) * r * off, y + Math.sin(a) * r * off);
  }
  c.closePath();
};
const take = ({ x, y, r, to, seed }: Scrape) => {
  for (let coat = 0; coat < to; coat++) {
    const c = sheets[coat]!.getContext('2d')!;
    const size = r + (to - coat) * Math.min(3, r * 0.05);
    c.globalCompositeOperation = 'source-atop';
    c.fillStyle = colour('rim');
    chip(c, x, y, size + 2.5, seed);
    c.fill();
    c.globalCompositeOperation = 'destination-out';
    chip(c, x, y, size, seed);
    c.fill();
  }
};
/* What is open when you come in: a crater with a ring of every coat, and a staircase of samples. */
const first = (): Scrape[] => {
  const phone = wide < 700;
  const size = phone ? wide * 0.36 : Math.min(high * 0.41, wide * 0.24);
  const [x, y] = phone ? [wide * 0.56, high * 0.62] : [wide * 0.7, high * 0.52];
  return [1, 2, 3, 4, 5].map((to) => ({ x: x + to * 5, y: y - to * 3, r: size * (1.16 - to * 0.165), to, seed: 2 + to * 0.35 }));
};
const stairs = () => {
  const phone = wide < 700;
  const side = phone ? wide * 0.135 : Math.min(108, wide * 0.075);
  const [left, top] = phone ? [wide * 0.07, high * 0.06] : [Math.max(wide * 0.05, wide / 2 - 688), high * 0.16];
  for (let to = 1; to <= 5; to++) {
    const [x, y] = [left + (to - 1) * side * 1.16, top + (phone ? 0 : (to - 1) * side * 0.42)];
    for (let coat = 0; coat < to; coat++) {
      const c = sheets[coat]!.getContext('2d')!;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = colour('rim');
      const edge = (to - coat) * 1.4;
      c.fillRect(x - edge - 1.5, y - edge - 1.5, side + 2 * edge + 3, side + 2 * edge + 3);
      c.clearRect(x - edge, y - edge, side + 2 * edge, side + 2 * edge);
    }
    const c = sheets[0]!.getContext('2d')!;
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = colour('muted');
    c.font = `500 ${phone ? 13 : 17}px "Hanken Grotesk", sans-serif`;
    c.fillText(site.layers[to - 1]!.year, x, y + side + (phone ? 22 : 28));
  }
};
const draw = () => {
  const box = wall.getBoundingClientRect();
  [wide, high, scale] = [box.width, box.height, Math.min(devicePixelRatio || 1, 2)];
  sheets.forEach((sheet, coat) => {
    sheet.width = Math.round(wide * scale);
    sheet.height = Math.round(high * scale);
    const c = sheet.getContext('2d')!;
    c.scale(scale, scale);
    paint(c, coat, wide, high, colour);
  });
  first().forEach(take);
  stairs();
  mine.forEach(take);
};

const tell = () => {
  const layer = site.layers[depth() - 1]!;
  one('[data-layer]').textContent = layer.text;
};
let last: { x: number; y: number } | undefined;
const scrape = (event: PointerEvent) => {
  const box = wall.getBoundingClientRect();
  const to = { x: event.clientX - box.left, y: event.clientY - box.top };
  const from = last ?? to;
  const steps = Math.max(1, Math.round(Math.hypot(to.x - from.x, to.y - from.y) / 9));
  for (let step = 1; step <= steps; step++) {
    const piece = { x: from.x + ((to.x - from.x) * step) / steps, y: from.y + ((to.y - from.y) * step) / steps, r: wide < 700 ? 20 : 27, to: depth(), seed: Math.random() * 6 };
    take(piece);
    mine.push(piece);
  }
  last = to;
};
wall.addEventListener('pointerdown', (event) => {
  if (event.button) return;
  last = undefined;
  wall.setPointerCapture(event.pointerId);
  scrape(event);
});
wall.addEventListener('pointermove', (event) => { if (wall.hasPointerCapture(event.pointerId)) scrape(event); });

/* The way without a pointer: every press opens another patch. */
const places = [[0.3, 0.8], [0.45, 0.3], [0.14, 0.8], [0.93, 0.24], [0.4, 0.82], [0.92, 0.82]];
let patch = 0;
one('[data-patch]').addEventListener('click', () => {
  const [x, y] = places[patch++ % places.length]!;
  const piece = { x: x! * wide, y: y! * high, r: Math.min(76, wide * 0.13), to: depth(), seed: patch };
  take(piece);
  mine.push(piece);
  one('[data-told]').textContent = `Patch ${patch} is open down to ${site.layers[depth() - 1]!.year}.`;
});
one('[data-over]').addEventListener('click', () => {
  mine = [];
  patch = 0;
  draw();
  one('[data-told]').textContent = 'Your patches are painted over.';
});
years.forEach((year) => year.addEventListener('input', tell));

/* The strips of old wall between the parts of the page. */
const strips = () => all<HTMLCanvasElement>('[data-strip]').forEach((strip) => {
  const box = strip.getBoundingClientRect();
  const by = Math.min(devicePixelRatio || 1, 2);
  strip.width = Math.round(box.width * by);
  strip.height = Math.round(box.height * by);
  const c = strip.getContext('2d')!;
  c.scale(by, by);
  paint(c, Number(strip.dataset.strip), box.width, box.height, colour);
});
const everything = () => { draw(); strips(); };
let before = 0;
new ResizeObserver(() => {
  if (Math.abs(wall.clientWidth - before) < 1) return;
  before = wall.clientWidth;
  everything();
}).observe(wall);
document.addEventListener('lookchange', everything);
document.fonts?.ready.then(everything);
tell();
