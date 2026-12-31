/* The family sum: what the people cost together, and where the numbers are kept between pages. */
import { freeFrom, people } from '../site.config';

const key = 'medplus-people';

export type Count = Record<string, number>;

export const first: Count = { adult: 2, child: 1, senior: 0 };

export const total = (count: Count) =>
  people.reduce((sum, person) => sum + person.price * (person.id === 'child' ? Math.min(count.child, freeFrom - 1) : count[person.id]), 0);

export const heads = (count: Count) => people.reduce((sum, person) => sum + count[person.id], 0);

export const words = (count: Count) =>
  people
    .filter((person) => count[person.id])
    .map((person) => `${count[person.id]} ${count[person.id] === 1 ? person.one : person.many}`)
    .join(' + ') || 'Nobody yet';

export const load = (): Count => {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (kept && people.every((person) => Number.isInteger(kept[person.id]) && kept[person.id] >= 0 && kept[person.id] < 7)) return kept;
  } catch {
    /* A broken or blocked store means the sample family. */
  }
  return { ...first };
};

export const save = (count: Count) => {
  try {
    localStorage.setItem(key, JSON.stringify(count));
  } catch {
    /* The sum then lasts until the page is left. */
  }
};
