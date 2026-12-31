/*
 * What the harbour master changes: berths, new boats, paid bills. It lives in the session of the
 * browser tab: it survives a change of page and is gone when the tab closes.
 */
import { berthed, boats, start, type Boat } from './harbour';

const key = 'small-boat-session';
const fresh = () => ({
  hour: start,
  chosen: 'dipper',
  where: { ...berthed } as Record<string, string>,
  added: [] as Boat[],
  gone: [] as string[],
  paid: ['anna', 'tern'] as string[],
});
export const store = $state(fresh());
export const toasts = $state<{ id: number; text: string; undo?: () => void }[]>([]);
export const all = () => [...boats, ...store.added].filter((boat) => !store.gone.includes(boat.id));

export const save = () => {
  try {
    sessionStorage.setItem(key, JSON.stringify(store));
  } catch {
    /* Storage can be switched off; the changes then last until the page is left. */
  }
};
export const load = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null');
    if (saved) Object.assign(store, saved);
  } catch {
    /* A broken entry is ignored and the sample day stays. */
  }
  const asked = new URLSearchParams(location.search).get('boat');
  if (asked && all().some((boat) => boat.id === asked)) store.chosen = asked;
};

let last = 0;
export const drop = (id: number) => {
  const index = toasts.findIndex((toast) => toast.id === id);
  if (index > -1) toasts.splice(index, 1);
};
export const say = (text: string, undo?: () => void) => {
  const id = (last += 1);
  toasts.push({ id, text, undo });
  if (toasts.length > 2) toasts.shift();
  setTimeout(() => drop(id), 9000);
};
export const change = (text: string, act: () => void) => {
  const before = JSON.stringify(store);
  act();
  save();
  say(text, () => {
    Object.assign(store, JSON.parse(before), { hour: store.hour });
    save();
  });
};
export const again = () => {
  Object.assign(store, fresh());
  save();
  say('The sample day is back.');
};
