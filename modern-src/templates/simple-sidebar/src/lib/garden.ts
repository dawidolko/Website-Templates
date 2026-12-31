/*
 * The cabinet and the garden year: opens a drawer, moves all dates with the last frost, says what to do in a week
 * and keeps up to five packets in the box.
 */
import { site } from '../site.config';
import { seeds, type Seed, type Span } from './seeds';

interface Job { span: Span; doing: string; list: 'under' | 'out' | 'move' }

const day = 86400000;
const find = <T extends HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const frostField = find<HTMLInputElement>('#frost');
const weekField = find<HTMLInputElement>('#week');
const key = 'seed-library';
const now = new Date();
const parse = (text: string) => new Date(`${text}T12:00:00`);
const write = (date: Date) => date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/* From autumn on people plan the next year. */
const year = now.getMonth() > 8 ? now.getFullYear() + 1 : now.getFullYear();
const first = new Date(year, 0, 1, 12);
let frost = parse(`${year}-${site.frost}`);
let box: string[] = [];

try {
  const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
  if (/^\d\d-\d\d$/.test(saved?.frost)) frost = parse(`${year}-${saved.frost}`);
  if (Array.isArray(saved?.box)) box = saved.box.filter((id: string) => seeds.some((seed) => seed.id === id)).slice(0, site.most);
} catch {
  /* Without storage the page starts with an empty box. */
}
const save = () => {
  try {
    localStorage.setItem(key, JSON.stringify({ frost: iso(frost).slice(5), box }));
  } catch {
    /* The box then lasts until the page is left. */
  }
};

const at = (week: number) => new Date(frost.getTime() + week * 7 * day);
const place = (date: Date) => Math.max(0, Math.min(1, (date.getTime() - first.getTime()) / (365 * day)));
const jobs = (seed: Seed) => {
  const list: Job[] = [];
  if (seed.under) list.push({ span: seed.under, doing: 'Sow on the window sill', list: 'under' });
  if (seed.out) list.push({ span: seed.out, doing: 'Sow outside', list: 'out' });
  if (seed.move) list.push({ span: seed.move, doing: 'Plant out', list: 'move' });
  return list;
};
const words = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0] ?? '');

const week = () => {
  const monday = new Date(first.getTime() + Number(weekField.value) * 7 * day);
  const inside = (span: Span) => monday.getTime() >= at(span[0]).getTime() - 3 * day && monday <= at(span[1]);
  const heads: [Job['list'], string][] = [['under', 'On the window sill:'], ['out', 'Straight into the ground:'], ['move', 'Plant out:']];
  const lines = heads
    .map(([list, title]) => ({ title, names: seeds.filter((seed) => jobs(seed).some((job) => job.list === list && inside(job.span))).map((seed) => seed.name.toLowerCase()) }))
    .filter(({ names }) => names.length);
  find('[data-week-of]').textContent = write(monday);
  weekField.setAttribute('aria-valuetext', `Week of ${write(monday)}`);
  const list = find('[data-now]');
  if (lines.length) {
    list.replaceChildren(...lines.map(({ title, names }) => {
      const item = document.createElement('p');
      const head = document.createElement('b');
      head.textContent = title;
      item.append(head, ` ${words(names)}`);
      return item;
    }));
  } else {
    const next = seeds.flatMap((seed) => jobs(seed).map((job) => ({ seed, start: at(job.span[0]) }))).filter(({ start }) => start > monday).sort((a, b) => a.start.getTime() - b.start.getTime())[0];
    const item = document.createElement('p');
    item.textContent = next ? `Nothing to sow yet. The first is ${next.seed.name.toLowerCase()}, from ${write(next.start)}. Sharpen the spade.` : 'Nothing to sow any more. Pick, dry, and put the seeds in a paper bag.';
    list.replaceChildren(item);
  }
  document.documentElement.style.setProperty('--week', String(place(monday)));
};

const dates = () => {
  for (const seed of seeds) {
    for (const bar of all(`[data-bars="${seed.id}"] [data-span]`)) {
      const [from, to] = bar.dataset.span!.split(' ').map(Number);
      bar.style.setProperty('--from', String(place(at(from))));
      bar.style.setProperty('--to', String(place(at(to))));
    }
    const rows = [...jobs(seed), { span: seed.pick, doing: seed.drawer === 'flowers' ? 'In flower' : 'Pick' }];
    find(`[data-dates="${seed.id}"]`).replaceChildren(...rows.map(({ span, doing }) => {
      const row = document.createElement('div');
      const [name, when] = [document.createElement('dt'), document.createElement('dd')];
      name.textContent = doing;
      when.textContent = `${write(at(span[0]))} to ${write(at(span[1]))}`;
      row.append(name, when);
      return row;
    }));
  }
  document.documentElement.style.setProperty('--frost', String(place(frost)));
};

const plan = () => {
  for (const button of all<HTMLButtonElement>('[data-take]')) {
    const inside = box.includes(button.dataset.take!);
    button.textContent = inside ? 'Put it back' : box.length >= site.most ? 'Your box is full' : 'Take this packet';
    button.toggleAttribute('data-in', inside);
    button.disabled = !inside && box.length >= site.most;
  }
  for (const count of all('[data-count]')) count.textContent = `${box.length} of ${site.most}`;
  const steps = box.flatMap((id) => {
    const seed = seeds.find((item) => item.id === id)!;
    return jobs(seed).map((job) => ({ name: seed.name, doing: job.doing, start: at(job.span[0]) }));
  }).sort((a, b) => a.start.getTime() - b.start.getTime());
  find('[data-plan]').replaceChildren(...steps.map((step) => {
    const item = document.createElement('li');
    const [when, what] = [document.createElement('b'), document.createElement('span')];
    when.textContent = write(step.start);
    what.textContent = `${step.name}: ${step.doing.toLowerCase()}`;
    item.append(when, what);
    return item;
  }));
  find('[data-empty]').hidden = box.length > 0;
  find<HTMLInputElement>('#packets').value = words(box.map((id) => seeds.find((seed) => seed.id === id)!.name));
};

const choose = (id: string) => {
  const seed = seeds.find((item) => item.id === id)!;
  for (const button of all(`[data-drawer="${seed.drawer}"] [data-packet]`)) button.setAttribute('aria-pressed', String(button.dataset.packet === id));
  for (const card of all(`[data-drawer="${seed.drawer}"] [data-card]`)) card.hidden = card.dataset.card !== id;
};

const open = (id: string, move = false) => {
  const drawer = site.drawers.find((item) => item.id === id) ?? site.drawers[0];
  for (const section of all('[data-drawer]')) section.hidden = section.dataset.drawer !== drawer.id;
  for (const link of all('[data-open]')) {
    if (link.dataset.open === drawer.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (move) {
    find(`[data-drawer="${drawer.id}"] h2`).focus({ preventScroll: true });
    find('[data-inside]').scrollIntoView({ block: 'start' });
  }
};

for (const link of all('[data-open]')) link.addEventListener('click', (event) => {
  event.preventDefault();
  history.replaceState(null, '', `#${link.dataset.open}`);
  open(link.dataset.open!, true);
});
for (const button of all('[data-packet]')) button.addEventListener('click', () => choose(button.dataset.packet!));
for (const button of all('[data-take]')) button.addEventListener('click', () => {
  const id = button.dataset.take!;
  box = box.includes(id) ? box.filter((item) => item !== id) : [...box, id];
  save();
  plan();
});
frostField.addEventListener('change', () => {
  const date = parse(frostField.value);
  if (Number.isNaN(date.getTime())) return;
  frost = new Date(year, date.getMonth(), date.getDate(), 12);
  frostField.value = iso(frost);
  save();
  dates();
  week();
  plan();
});
weekField.addEventListener('input', week);
const fold = find<HTMLButtonElement>('[data-fold]');
fold.addEventListener('click', () => {
  const small = document.documentElement.toggleAttribute('data-small');
  fold.setAttribute('aria-expanded', String(!small));
});

frostField.min = `${year}-01-01`;
frostField.max = `${year}-12-31`;
frostField.value = iso(frost);
weekField.value = String(now.getFullYear() === year ? Math.min(51, Math.floor((now.getTime() - first.getTime()) / (7 * day))) : 0);
for (const { id } of site.drawers) choose(seeds.find((seed) => seed.drawer === id)!.id);
open(location.hash.slice(1), site.drawers.some(({ id }) => `#${id}` === location.hash));
dates();
week();
plan();
