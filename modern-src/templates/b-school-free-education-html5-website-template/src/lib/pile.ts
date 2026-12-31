/* The pile: which books are on it, whether two of them want the same hour, and where it is kept. */
import { books, type Book } from '../site.config';

const key = 'bschool-pile';

export const load = (): string[] => {
  try {
    const kept = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(kept) ? kept.filter((id) => books.some((book) => book.id === id)) : [];
  } catch {
    return [];
  }
};

export const save = (ids: string[]) => {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    /* The pile then lasts until the page is left. */
  }
};

export const bookOf = (id: string) => books.find((book) => book.id === id)!;
export const credits = (ids: string[]) => ids.reduce((sum, id) => sum + bookOf(id).credits, 0);

export const meet = (one: Book, two: Book) => one.times.some(([day, hour]) => two.times.some(([other, start]) => day === other && Math.abs(hour - start) < 2));

export const clashes = (ids: string[]) => {
  const chosen = ids.map(bookOf);
  return chosen.flatMap((one, index) => chosen.slice(index + 1).filter((two) => meet(one, two)).map((two) => [one, two]));
};
