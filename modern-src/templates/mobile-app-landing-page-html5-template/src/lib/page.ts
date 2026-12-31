/*
 * One sun for the whole page: it moves the shadow of the headline and of every raised thing, the town
 * in the phone, the two ways through it, the hours of the benches and the house with its shadow.
 */
import { clock, daylight, sun } from './sun';
import { path, shaded, shadows, spots, way, type Way } from './town';

const root = document.documentElement;
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const time = one<HTMLInputElement>('#time');
const picked = (name: string) => Number(one<HTMLInputElement>(`input[name="${name}"]:checked`).value);
const minutes = (found: Way) => Math.round(found.metres / 78);

/* Hours of shade at every bench; only the day and the place change them. */
let bars: { dark: boolean; from: number; to: number }[][] = [];
const measure = () => {
  const [first, last] = daylight(picked('place'), picked('day'));
  time.min = String(first);
  time.max = String(last);
  const steps = Array.from({ length: Math.round((last - first) * 6) }, (_, index) => first + index / 6);
  const grounds = steps.map((hour) => shadows(sun(picked('place'), picked('day'), hour)));
  bars = spots.map(({ at }) => {
    const parts: { dark: boolean; from: number; to: number }[] = [];
    steps.forEach((hour, index) => {
      const dark = shaded(at, grounds[index]!);
      const before = parts.at(-1);
      if (before && before.dark === dark) before.to = hour + 1 / 6;
      else parts.push({ dark, from: hour, to: hour + 1 / 6 });
    });
    return parts;
  });
  all('[data-bar]').forEach((bar, index) => {
    bar.replaceChildren(...bars[index]!.map(({ dark, from, to }) => {
      const part = document.createElement('i');
      part.className = dark ? 'dark' : '';
      part.style.flexGrow = String(to - from);
      return part;
    }));
  });
  one('[data-first]').textContent = clock(first);
  one('[data-last]').textContent = clock(last);
};

const draw = () => {
  const hour = Number(time.value);
  const now = sun(picked('place'), picked('day'), hour);
  const long = Math.min(now.long, 3.4);
  root.style.setProperty('--sx', (now.shadow.x * long).toFixed(3));
  root.style.setProperty('--sy', (now.shadow.y * long).toFixed(3));
  const cast = one('[data-cast]');
  const reach = Math.min(now.long, 3.4) * parseFloat(getComputedStyle(cast).fontSize) * 0.16;
  const steps = Math.ceil(reach / 1.5);
  cast.style.textShadow = Array.from({ length: steps }, (_, index) => `${((now.shadow.x * reach * (index + 1)) / steps).toFixed(1)}px ${((now.shadow.y * reach * (index + 1)) / steps).toFixed(1)}px 0 var(--shade)`).join(',');
  all('[data-clock]').forEach((place) => (place.textContent = clock(hour)));
  time.setAttribute('aria-valuetext', `${clock(hour)}, the sun is ${Math.round(now.height)} degrees high`);
  one('[data-high]').textContent = `${Math.round(now.height)}°`;

  const dark = shadows(now);
  one('[data-dark]').setAttribute('d', dark.map((shape) => path(shape, true)).join(''));
  const ways = { short: way(dark, 0), shady: way(dark, 3) };
  const wanted = one<HTMLInputElement>('input[name="way"]:checked').value as keyof typeof ways;
  for (const name of ['short', 'shady'] as const) {
    one(`[data-${name}]`).textContent = `${minutes(ways[name])} min, ${Math.round(ways[name].shade * 100)} % shade`;
  }
  one('[data-way]').setAttribute('d', path(ways[wanted].points));
  one('[data-other]').setAttribute('d', path(ways[wanted === 'short' ? 'shady' : 'short'].points));
  const more = Math.round(ways.shady.metres - ways.short.metres);
  one('[data-advice]').textContent = more < 5 ? 'Right now the short way is the shady one as well.' : `${more} metres more, and ${Math.round((ways.shady.shade - ways.short.shade) * 100)} of 100 steps less in the sun.`;

  all('[data-spot]').forEach((row, index) => {
    const part = bars[index]!.find(({ from, to }) => hour >= from && hour < to) ?? bars[index]!.at(-1)!;
    row.dataset.now = part.dark ? 'shade' : 'sun';
    const ends = part === bars[index]!.at(-1);
    row.querySelector('[data-state]')!.textContent = part.dark ? (ends ? 'Shade until the evening' : `Shade until ${clock(part.to)}`) : ends ? 'Sun until the evening' : `Sun until ${clock(part.to)}`;
  });
  const share = (hour - Number(time.min)) / (Number(time.max) - Number(time.min));
  root.style.setProperty('--at', share.toFixed(4));

  /* The house from the side: twelve metres high, one metre is nine units. */
  const metres = 12 * now.long;
  one('[data-long]').textContent = metres > 99 ? 'more than 99 m' : `${metres.toFixed(1)} m`;
  const end = 250 + Math.min(metres, 80) * 9;
  one('[data-ray]').setAttribute('d', `M250 62L${end.toFixed(1)} 170`);
  one('[data-ground]').setAttribute('d', `M250 170H${end.toFixed(1)}`);
  const up = (now.height * Math.PI) / 180;
  one('[data-sun]').setAttribute('transform', `translate(${(250 - Math.cos(up) * 170).toFixed(1)} ${Math.max(20, 62 - Math.sin(up) * 60).toFixed(1)})`);
};

time.addEventListener('input', draw);
all<HTMLInputElement>('input[name="way"]').forEach((input) => input.addEventListener('change', draw));
all<HTMLInputElement>('input[name="day"], input[name="place"]').forEach((input) => input.addEventListener('change', () => { measure(); draw(); }));
addEventListener('resize', draw);
measure();
draw();
document.fonts.ready.then(draw);

/* Once, on the first visit, the sun walks an hour by itself, so that everybody sees it can move. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const goal = Number(time.value);
  const begin = performance.now();
  let stop = false;
  for (const kind of ['pointerdown', 'keydown'] as const) addEventListener(kind, () => (stop = true), { once: true });
  const walk = (moment: number) => {
    if (stop) return;
    const share = Math.min(1, (moment - begin) / 1800);
    time.value = String(goal - 3 * (1 - share) ** 3);
    draw();
    if (share < 1) requestAnimationFrame(walk);
  };
  requestAnimationFrame(walk);
}
