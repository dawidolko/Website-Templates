/* The radio on the first page: pointer, magic eye, wave, knob, keys and, if somebody wants it, sound. */
import { sound } from './sound';

interface Station { at: number; name: string; text: string; price: string; time: string; notes: number[] }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const stations: Station[] = JSON.parse(one('[data-stations]').dataset.stations!);
const dial = one<HTMLInputElement>('#dial');
const radio = one('[data-stations]');
const names = [...document.querySelectorAll<HTMLButtonElement>('[data-go]')];
const say = one('[data-say]');
const player = sound();
let tuned = -1;

const wave = (signal: number, place: number) => {
  const points = Array.from({ length: 121 }, (_, index) => {
    const x = index * 5;
    const noise = Math.sin(index * 12.9898 + place * 0.7) * 43758.5453;
    const y = Math.sin(index / 5.2) * 15 * signal * (0.55 + 0.45 * Math.sin(index / 19)) + ((noise - Math.floor(noise)) - 0.5) * 34 * (1 - signal);
    return `${x} ${(20 + y).toFixed(1)}`;
  });
  return `M${points.join('L')}`;
};

const show = () => {
  const place = Number(dial.value);
  const near = stations.reduce((best, station, index) => (Math.abs(station.at - place) < Math.abs(stations[best]!.at - place) ? index : best), 0);
  const off = Math.abs(stations[near]!.at - place);
  const signal = Math.max(0, 1 - off / 60);
  const now = off <= 14 ? near : -1;
  radio.style.setProperty('--at', String(place / 1000));
  radio.style.setProperty('--signal', signal.toFixed(2));
  one('[data-wave]').setAttribute('d', wave(now < 0 ? signal * 0.8 : 1, place));
  names.forEach((name, index) => name.toggleAttribute('data-on', index === now));
  dial.setAttribute('aria-valuetext', now < 0 ? 'between two stations' : stations[now]!.name);
  player.tune(signal, stations[near]!.notes);
  if (now === tuned) return;
  tuned = now;
  radio.toggleAttribute('data-noise', now < 0);
  const station = stations[now];
  say.querySelector('h2')!.textContent = station ? station.name : 'Only noise here';
  say.querySelector('[data-text]')!.textContent = station ? station.text : 'Turn on until the green eye closes.';
  say.querySelector('[data-price]')!.textContent = station ? `${station.price}, ready in ${station.time}` : '';
};

const go = (index: number) => {
  const from = Number(dial.value);
  const to = stations[(index + stations.length) % stations.length]!.at;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dial.value = String(to);
    show();
    return;
  }
  const start = performance.now();
  const long = 250 + Math.abs(to - from) * 0.7;
  const step = (time: number) => {
    const part = Math.min(1, Math.max(0, (time - start) / long));
    dial.value = String(Math.round(from + (to - from) * (1 - (1 - part) ** 3)));
    show();
    if (part < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const place = () => Number(dial.value);
dial.addEventListener('input', show);
names.forEach((name, index) => name.addEventListener('click', () => go(index)));
one('[data-next]').addEventListener('click', () => { const next = stations.findIndex((station) => station.at > place() + 2); go(next); if (next < 0) go(0); });
one('[data-back]').addEventListener('click', () => { const before = stations.findLastIndex((station) => station.at < place() - 2); go(before); });
one('[data-sound]').addEventListener('click', (event) => {
  const on = player.toggle();
  (event.currentTarget as HTMLElement).setAttribute('aria-pressed', String(on));
  show();
});

const knob = one('[data-knob]');
let held = 0;
knob.addEventListener('pointerdown', (event) => { held = event.clientX - event.clientY; knob.setPointerCapture(event.pointerId); });
knob.addEventListener('pointermove', (event) => {
  if (!knob.hasPointerCapture(event.pointerId)) return;
  const now = event.clientX - event.clientY;
  dial.value = String(Number(dial.value) + (now - held) * 2);
  held = now;
  show();
});
show();
