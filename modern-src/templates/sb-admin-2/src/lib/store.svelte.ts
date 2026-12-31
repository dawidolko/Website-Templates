/*
 * What a visitor changes in the panel: stock counts, order states and messages. It is kept in the
 * session of the browser tab, so it survives a change of page and is gone when the tab closes.
 */
import { orders, products, type Status } from './data';

const key = 'stockroom-session';
const fresh = () => ({
  stock: Object.fromEntries(products.map((product) => [product.sku, product.stock])) as Record<string, number>,
  status: Object.fromEntries(orders.map((order) => [order.id, order.status])) as Record<string, Status>,
  ordered: [] as string[],
});

export const store = $state(fresh());
export const toasts = $state<{ id: number; text: string; undo?: () => void }[]>([]);

const save = () => {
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
    /* A broken entry is ignored and the sample data stays. */
  }
};

export const reset = () => {
  Object.assign(store, fresh());
  save();
  say('The sample data is back.');
};

let last = 0;
export const drop = (id: number) => {
  const index = toasts.findIndex((toast) => toast.id === id);
  if (index > -1) toasts.splice(index, 1);
};
export const say = (text: string, undo?: () => void) => {
  const id = (last += 1);
  toasts.push({ id, text, undo });
  if (toasts.length > 3) toasts.shift();
  setTimeout(() => drop(id), 9000);
};

export const setStatus = (ids: string[], status: Status, text: string) => {
  const before = ids.map((id) => [id, store.status[id]!] as const);
  for (const id of ids) store.status[id] = status;
  save();
  say(text, () => {
    for (const [id, value] of before) store.status[id] = value;
    save();
  });
};

export const setStock = (sku: string, value: number) => {
  store.stock[sku] = Math.min(999, Math.max(0, Math.round(value) || 0));
  save();
};

export const reorder = (sku: string, name: string) => {
  store.ordered.push(sku);
  save();
  say(`${name} is on the shopping list.`, () => {
    store.ordered.splice(store.ordered.indexOf(sku), 1);
    save();
  });
};

export const level = (sku: string, min: number) => (store.stock[sku] === 0 ? 'out' : store.stock[sku]! < min ? 'low' : 'fine');
