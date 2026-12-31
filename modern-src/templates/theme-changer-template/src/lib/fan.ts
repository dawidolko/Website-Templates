/* The fan: a chosen sheet dyes the page. It can be kept for the next visit and up to five can go into the envelope. */
import { pairs, sheets } from '../site.config';
import { contrast, inksFor } from './colour';

const root = document.documentElement;
const blades = [...document.querySelectorAll<HTMLInputElement>('[name="sheet"]')];
const own = document.querySelector<HTMLInputElement>('#own')!;
const keep = document.querySelector<HTMLButtonElement>('[data-keep]')!;
const put = document.querySelector<HTMLButtonElement>('[data-put]')!;
const envelope = document.querySelector<HTMLElement>('[data-envelope]')!;
const say = (name: string, text: string) => document.querySelectorAll(`[data-say="${name}"]`).forEach((place) => (place.textContent = text));
const key = 'recto-sheet';
let current = { name: '', hex: '' };
let dyed = false;
let chosen: { name: string; hex: string }[] = [];

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as { name: string; hex: string } | null;
  } catch {
    return null;
  }
};

const show = () => {
  const inks = inksFor(current.hex);
  if (dyed) for (const [name, value] of Object.entries(inks)) root.style.setProperty(`--${name}`, value);
  for (const blade of blades) blade.checked = blade.value === current.hex;
  own.value = current.hex;
  say('name', current.name);
  say('hex', current.hex);
  say('ink', `${contrast(inks.ink, current.hex).toFixed(1)} to 1`);
  say('second', `${contrast(inks.brand, current.hex).toFixed(1)} to 1`);
  const kept = read()?.hex === current.hex;
  keep.textContent = kept ? 'Forget this sheet' : 'Keep this sheet';
  put.textContent = chosen.some((item) => item.hex === current.hex) ? 'Take it out of the envelope' : 'Put it in the envelope';
  put.disabled = chosen.length >= 5 && !chosen.some((item) => item.hex === current.hex);
  document.dispatchEvent(new CustomEvent('dyed'));
};

const dye = (sheet: { name: string; hex: string }) => {
  current = sheet;
  dyed = true;
  show();
};

/** Without a choice of its own the page lies on the sheet of the palette in the colour menu. */
const usual = () => {
  dyed = false;
  for (const name of Object.keys(inksFor('#ffffff'))) root.style.removeProperty(`--${name}`);
  current = sheets.find(({ id }) => id === pairs[root.dataset.palette ?? 'quiet'][root.dataset.theme === 'dark' ? 1 : 0])!;
  show();
};

for (const blade of blades) blade.addEventListener('change', () => dye(sheets.find(({ hex }) => hex === blade.value)!));
own.addEventListener('input', () => dye(sheets.find(({ hex }) => hex === own.value) ?? { name: 'Your own', hex: own.value }));
document.addEventListener('lookchange', usual);
keep.addEventListener('click', () => {
  try {
    if (read()?.hex === current.hex) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({ name: current.name, hex: current.hex }));
  } catch {
    /* Without storage the sheet lasts until the page is left. */
  }
  show();
});

const pack = () => {
  envelope.replaceChildren(...chosen.map((item) => {
    const leaf = document.createElement('i');
    leaf.style.background = item.hex;
    return leaf;
  }));
  const names = chosen.map((item) => (item.name === 'Your own' ? item.hex : item.name));
  say('packed', names.length ? `In the envelope: ${names.join(', ')}.` : 'The envelope is empty. Pull a sheet out of the fan and put it in.');
  const field = document.querySelector<HTMLInputElement>('#which')!;
  if (!field.dataset.own) field.value = names.join(', ');
};
put.addEventListener('click', () => {
  chosen = chosen.some((item) => item.hex === current.hex) ? chosen.filter((item) => item.hex !== current.hex) : [...chosen, current];
  pack();
  show();
});
document.querySelector('#which')!.addEventListener('input', (event) => ((event.target as HTMLElement).dataset.own = 'yes'));

const kept = read();
if (kept && /^#[0-9a-f]{6}$/i.test(kept.hex)) dye(kept);
else usual();
chosen = ['sky', 'marigold', 'post'].map((id) => sheets.find((item) => item.id === id)!);
pack();
show();
