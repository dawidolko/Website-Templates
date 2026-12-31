/*
 * The typesetter: chooses how long each story may be, so that together they last as many minutes as the reader has,
 * and then places them column by column, always where the page is shortest.
 */
import { site } from '../site.config';

const page = document.querySelector<HTMLElement>('[data-page]')!;
const slider = document.querySelector<HTMLInputElement>('#minutes')!;
const boxes = [...document.querySelectorAll<HTMLInputElement>('[name="topic"]')];
const stories = [...page.querySelectorAll<HTMLElement>('[data-story]')];
const say = (name: string, text: string) => document.querySelectorAll(`[data-say="${name}"]`).forEach((place) => (place.textContent = text));
const size = (story: HTMLElement, level: string) => Number(story.dataset[level]);
const key = 'extent-time';

const choose = () => {
  const wanted = new Set(boxes.filter((box) => box.checked).map((box) => box.value));
  const inside = stories.filter((story) => wanted.has(story.dataset.topic!));
  const budget = Number(slider.value) * site.pace;
  let used = inside.reduce((sum, story) => sum + size(story, 'line'), 0);
  for (const story of stories) {
    story.hidden = !inside.includes(story);
    story.dataset.level = 'line';
  }
  const longer = (level: 'brief' | 'full', share: number) => {
    for (const story of inside) {
      const more = size(story, level) - size(story, story.dataset.level!);
      if (more <= 0 || used + more > budget * share + 12) continue;
      story.dataset.level = level;
      used += more;
    }
  };
  longer('brief', Number(slider.value) <= 1 ? 1 : 0.5);
  longer('full', 1);
  longer('brief', 1);
  stories.forEach((story) => story.removeAttribute('data-lead'));
  inside.find((story) => story.dataset.level === 'full')?.setAttribute('data-lead', '');

  const count = (level: string) => inside.filter((story) => story.dataset.level === level).length;
  const parts = [[count('full'), 'whole'], [count('brief'), 'short'], [count('line'), 'as a headline']].filter(([number]) => number).map(([number, name]) => `${number} ${name}`);
  say('minutes', slider.value);
  say('unit', slider.value === '1' ? 'minute' : 'minutes');
  say('sum', inside.length ? `${parts.join(', ')}. ${used} words, about ${Math.max(1, Math.round(used / site.pace))} min.` : 'Every topic is switched off. That is also a way to read the news.');
  slider.setAttribute('aria-valuetext', `${slider.value} minutes`);
};

/** How many columns a story may take, best first. */
const choices = (story: HTMLElement, columns: number) => {
  if (columns === 1) return [1];
  const level = story.dataset.level!;
  if (story.hasAttribute('data-lead')) return columns === 6 ? [3, 4] : [2];
  if (level === 'full') return columns === 6 ? [2, 3] : [2];
  return columns === 6 && level === 'brief' ? [1, 2] : [1];
};

type Spot = { column: number; top: number; wide: number; high: number };

const pack = (wide: number[], high: number[][], columns: number) => {
  const tops = Array(columns).fill(0) as number[];
  const spots: Spot[] = wide.map((width, index) => {
    let column = 0;
    let top = Infinity;
    for (let start = 0; start + width <= columns; start += 1) {
      const reach = Math.max(...tops.slice(start, start + width));
      if (reach < top) [column, top] = [start, reach];
    }
    for (let next = column; next < column + width; next += 1) tops[next] = top + high[index][width];
    return { column, top, wide: width, high: high[index][width] };
  });
  const filled = spots.reduce((sum, spot) => sum + spot.wide * spot.high, 0);
  return { spots, waste: Math.max(...tops, 0) * columns - filled };
};

/** Tries a few hundred ways to share the columns and keeps the one with the smallest white hole. */
const place = () => {
  const width = page.clientWidth;
  const columns = width > 1020 ? 6 : width > 640 ? 4 : width > 440 ? 2 : 1;
  const shown = stories.filter((story) => !story.hidden);
  page.style.setProperty('--columns', String(columns));
  page.setAttribute('data-set', '');
  const allowed = shown.map((story) => choices(story, columns));
  const high = shown.map(() => [] as number[]);
  for (const wide of [1, 2, 3, 4].filter((number) => number <= columns)) {
    shown.forEach((story) => {
      story.style.gridRow = 'auto';
      story.style.gridColumn = `1 / span ${wide}`;
    });
    shown.forEach((story, index) => (high[index][wide] = Math.ceil((story.firstElementChild as HTMLElement).getBoundingClientRect().height) + 28));
  }
  let best = pack(allowed.map(([first]) => first), high, columns);
  let chance = 7;
  for (let turn = 0; columns === 6 && turn < 500; turn += 1) {
    const wide = allowed.map((options) => {
      chance = (chance * 16807) % 2147483647;
      return options[chance % 10 < 6 ? 0 : options.length - 1];
    });
    const other = pack(wide, high, columns);
    if (other.waste < best.waste) best = other;
  }
  shown.forEach((story, index) => {
    const spot = best.spots[index];
    story.style.gridColumn = `${spot.column + 1} / span ${spot.wide}`;
    story.style.gridRow = `${spot.top + 1} / span ${spot.high}`;
    story.toggleAttribute('data-first', spot.column === 0);
  });
};

const set = () => {
  choose();
  place();
  try {
    sessionStorage.setItem(key, JSON.stringify({ minutes: slider.value, off: boxes.filter((box) => !box.checked).map((box) => box.value) }));
  } catch {
    /* Without storage the page starts with the usual time again. */
  }
};

try {
  const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null');
  if (saved) {
    slider.value = saved.minutes;
    boxes.forEach((box) => (box.checked = !saved.off.includes(box.value)));
  }
} catch {
  /* The same here. */
}
slider.addEventListener('input', set);
boxes.forEach((box) => box.addEventListener('change', set));
document.querySelectorAll<HTMLButtonElement>('[data-time]').forEach((button) => button.addEventListener('click', () => {
  slider.value = button.dataset.time!;
  set();
}));
let last = 0;
new ResizeObserver(() => {
  if (page.clientWidth !== last) place();
  last = page.clientWidth;
}).observe(page);
document.fonts.ready.then(place);
addEventListener('load', place);
set();
