/* The token strip: rides are torn off it, put in a good order and priced with the cheapest packs. */
import { site } from '../site.config';

const { rides, packs, strip } = site;
const stalls = [...document.querySelectorAll<HTMLButtonElement>('[data-ride]')];
const tickets = [...document.querySelectorAll<HTMLElement>('[data-ticket]')];
const list = document.querySelector<HTMLOListElement>('[data-order]')!;
const say = (name: string, text: string) => (document.querySelector(`[data-say="${name}"]`)!.textContent = text);
const chosen = new Set(site.first);

/** The smallest sum for so many tokens. A bigger pack may be cheaper than the exact number. */
const cost = (tokens: number): number => (tokens <= 0 ? 0 : Math.min(...packs.map((pack) => pack.price + cost(tokens - pack.tokens))));

const time = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} ${hours === 1 ? 'hour' : 'hours'}`, rest && `${rest} minutes`].filter(Boolean).join(' ') || 'no time at all';
};

const advice = (order: typeof rides) => {
  const spins = order.filter((ride) => ride.kind === 'spin').length;
  const eats = order.filter((ride) => ride.kind === 'food').length;
  if (!order.length) return 'Press a ride and the strip gets shorter.';
  if (spins && eats) return 'Spin first, eat after. We learned that for you.';
  if (order.some((ride) => ride.id === 'wheel') && order.length > 1) return 'The wheel comes last, when the lights are on.';
  if (spins > 1) return 'Two that spin, one after the other. Hold on to somebody.';
  if (eats === order.length) return 'Only food. We have seen worse plans.';
  return 'An easy evening. Nobody will lose a shoe.';
};

const show = () => {
  const order = rides.filter((ride) => chosen.has(ride.id)).sort((a, b) => a.when - b.when);
  const tokens = order.reduce((sum, ride) => sum + ride.tokens, 0);
  for (const stall of stalls) {
    const ride = rides.find(({ id }) => id === stall.dataset.ride)!;
    const on = chosen.has(ride.id);
    stall.setAttribute('aria-pressed', String(on));
    stall.disabled = !on && tokens + ride.tokens > strip;
  }
  tickets.forEach((ticket, index) => ticket.toggleAttribute('data-torn', index >= strip - tokens));
  list.replaceChildren(
    ...order.map((ride) => {
      const item = document.createElement('li');
      const name = document.createElement('b');
      const note = document.createElement('span');
      name.textContent = ride.name;
      note.textContent = `${ride.tokens} ${ride.tokens === 1 ? 'token' : 'tokens'}, ${ride.minutes} min`;
      item.append(name, note);
      return item;
    }),
  );
  say('tokens', `${tokens} ${tokens === 1 ? 'token' : 'tokens'}`);
  say('price', `€${cost(tokens)}`);
  say('time', time(order.reduce((sum, ride) => sum + ride.minutes, 0)));
  say('left', `${strip - tokens} of ${strip} left on the strip`);
  say('advice', advice(order));
};

for (const stall of stalls) stall.addEventListener('click', () => {
  const id = stall.dataset.ride!;
  if (!chosen.delete(id)) chosen.add(id);
  show();
});
document.querySelector('[data-clear]')!.addEventListener('click', () => {
  chosen.clear();
  show();
});
let pushes = 0;
document.querySelector('[data-push]')!.addEventListener('click', () => {
  pushes += 1;
  document.querySelector<HTMLElement>('.wheel')!.style.setProperty('--push', `${pushes * 1.5 * 90}deg`);
});
show();
