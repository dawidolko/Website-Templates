/*
 * Moves the dot on the line while the text is read. Every heading has a kilometre; between two
 * headings the dot moves with the page.
 */
const bar = document.querySelector<HTMLElement>('[data-follow]')!;
const prose = document.querySelector<HTMLElement>('[data-prose]')!;
const { line, stops, points }: { line: [number, number][]; stops: number[]; points: [number, number][] } = JSON.parse(bar.dataset.follow!);
const dot = bar.querySelector<HTMLElement>('[data-dot]')!;
const done = bar.querySelector<SVGPathElement>('[data-done]')!;
const headings = [...prose.querySelectorAll<HTMLElement>('h2')];
const end = line.at(-1)![0];

const between = (table: [number, number][], at: number) => {
  const index = Math.max(1, table.findIndex(([x]) => x >= at));
  const [[x0, y0], [x1, y1]] = [table[index - 1], table[index]];
  return y0 + ((at - x0) / (x1 - x0 || 1)) * (y1 - y0);
};

let waiting = false;
const move = () => {
  waiting = false;
  const eye = innerHeight * 0.42;
  const box = prose.getBoundingClientRect();
  const marks: [number, number][] = [[box.top, 0], ...headings.map((heading, index): [number, number] => [heading.getBoundingClientRect().top, stops[index]]), [box.bottom, end]];
  const km = eye <= marks[0][0] ? 0 : eye >= marks.at(-1)![0] ? end : between(marks, eye);
  const x = (km / end) * 100;
  dot.style.left = `${x}%`;
  dot.style.top = `${between(points, x)}%`;
  done.style.clipPath = `inset(-10% ${100 - x}% -10% 0)`;
  bar.querySelector('[data-km]')!.textContent = `${km.toFixed(1)} km`;
  bar.querySelector('[data-height]')!.textContent = `${Math.round(between(line, km))} m`;
};
const ask = () => {
  if (!waiting) requestAnimationFrame(move);
  waiting = true;
};
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
move();

document.querySelector('[data-print]')!.addEventListener('click', () => print());

export {};
