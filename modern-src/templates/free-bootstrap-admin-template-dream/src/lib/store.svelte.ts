/*
 * What the person on duty changes: the time, holds, beds and wake-ups done. It lives in the
 * session of the browser tab: it survives a change of page and is gone when the tab closes.
 */
import { clock, guests, places, run, trains, type Holds } from './night';

const key = 'dream-session';
export const start = 430;
/* Whoever had to get up before the sample night begins is awake already. */
const up = Object.fromEntries(trains.flatMap((train) => run(train, {}).flatMap((stop) => guests.filter((guest) => guest.train === train.id && guest.to === stop.station && stop.arrive - guest.before < start).map((guest) => [guest.id, true]))));
const fresh = () => ({
  now: start,
  train: '401',
  holds: {} as Holds,
  places: { ...places } as Record<string, string>,
  done: { ...up } as Record<string, boolean>,
  log: [
    { at: 366, text: 'Snow on the pass, no limits on speed so far.' },
    { at: 309, text: '402 leaves Tarn Pass, 24 minutes late. The door is locked and marked.' },
    { at: 285, text: '402 stands at Tarn Pass. A door on coach 23 does not close.' },
  ],
});
export const store = $state(fresh());
export const toasts = $state<{ id: number; text: string; undo?: () => void }[]>([]);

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
    /* A broken entry is ignored and the sample night stays. */
  }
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

/* Changes something, saves it, says so and can take it back. */
export const change = (text: string, act: () => void) => {
  const before = JSON.stringify(store);
  act();
  save();
  say(text, () => {
    Object.assign(store, JSON.parse(before), { now: store.now });
    save();
  });
};
export const hold = (id: string, station: number, name: string, minutes: number) =>
  change(minutes ? `${id} now waits ${minutes} minutes in ${name}.` : `${id} no longer waits in ${name}.`, () => {
    store.holds[id] = { ...store.holds[id], [station]: minutes };
    store.log.unshift({ at: store.now, text: minutes ? `${id} is held in ${name} for ${minutes} minutes.` : `The hold of ${id} in ${name} is lifted.` });
  });
export const again = () => {
  Object.assign(store, fresh());
  save();
  say(`The night starts again at ${clock(start)}.`);
};
