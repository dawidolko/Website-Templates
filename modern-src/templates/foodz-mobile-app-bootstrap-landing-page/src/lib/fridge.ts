/* Things leave the shelf for the table, and the note on the door says what they become. */
import { cook, foods } from './food';

const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const items = [...document.querySelectorAll<HTMLButtonElement>('[data-food]')];
const note = one('[data-note]');
let choice = 0;

const name = (id: string) => foods.find((food) => food.id === id)!.name;
const join = (words: string[]) => (words.length > 1 ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}` : (words[0] ?? ''));
const taken = () => items.filter((item) => item.getAttribute('aria-pressed') === 'true').map((item) => item.dataset.food!);
const set = (ids: string[]) => {
  for (const item of items) item.setAttribute('aria-pressed', String(ids.includes(item.dataset.food!)));
  choice = 0;
  show();
};

const show = () => {
  const table = taken();
  const found = cook(table);
  note.toggleAttribute('data-empty', !found.length);
  one('[data-table]').textContent = table.length ? `On the table: ${join(table.map(name))}.` : 'Nothing is on the table yet.';
  if (!found.length) {
    one('[data-dish]').textContent = 'Take something out';
    return;
  }
  const { dish, missing } = found[Math.min(choice, found.length - 1)]!;
  one('[data-dish]').textContent = dish.name;
  one('[data-time]').textContent = `${dish.minutes} minutes`;
  one('[data-steps]').replaceChildren(...dish.steps.map((step) => Object.assign(document.createElement('li'), { textContent: step })));
  const more = one<HTMLButtonElement>('[data-more]');
  more.hidden = !missing.length;
  more.textContent = `Also take out ${join(missing.map(name))}`;
  more.onclick = () => {
    const wanted = dish.name;
    for (const item of items) if (missing.includes(item.dataset.food!)) item.setAttribute('aria-pressed', 'true');
    choice = Math.max(0, cook(taken()).findIndex((next) => next.dish.name === wanted));
    show();
  };
  one('[data-others]').replaceChildren(
    ...found.slice(0, 4).flatMap((other, index) => {
      if (index === choice) return [];
      const button = Object.assign(document.createElement('button'), { type: 'button', textContent: other.dish.name, onclick: () => { choice = index; show(); } });
      const row = document.createElement('li');
      row.append(button);
      return [row];
    }),
  );
};

for (const item of items) {
  item.addEventListener('click', () => {
    item.setAttribute('aria-pressed', String(item.getAttribute('aria-pressed') !== 'true'));
    choice = 0;
    show();
  });
}
one('[data-first]').addEventListener('click', () => set([...foods].sort((a, b) => a.days - b.days).slice(0, 4).map((food) => food.id)));
one('[data-back]').addEventListener('click', () => set([]));
show();
