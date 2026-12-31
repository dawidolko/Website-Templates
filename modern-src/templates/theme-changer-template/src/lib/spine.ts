/* How thick and how heavy a book gets. Paper is about 1.25 cubic centimetres for each gram. */
import { site } from '../site.config';

const form = document.querySelector<HTMLFormElement>('[data-book]')!;
const say = (name: string, text: string) => (document.querySelector(`[data-say="${name}"]`)!.textContent = text);

const show = () => {
  const data = new FormData(form);
  const pages = Number(data.get('pages'));
  const grams = Number(data.get('grams'));
  const [, wide, high] = site.formats[Number(data.get('format'))];
  const leaves = Math.ceil(pages / 2);
  const block = (leaves * grams * 1.25) / 1000;
  const weight = (leaves * grams * wide * high) / 1e6;
  document.querySelector('[data-pages]')!.textContent = `${pages} pages`;
  say('spine', `${block.toFixed(1)} mm`);
  say('weight', weight >= 1000 ? `${(weight / 1000).toFixed(1)} kg` : `${Math.round(weight)} g`);
  say('paper', site.weights.find((item) => item.grams === grams)!.text);
  say('bind', block < 3 ? 'Too thin to glue. We would staple it.' : block < 45 ? 'Good for a glued spine with a title on it.' : 'Better make two volumes.');
  document.querySelector<HTMLElement>('[data-block]')!.style.setProperty('--thick', `${block}mm`);
};
form.addEventListener('input', show);
form.addEventListener('submit', (event) => event.preventDefault());
show();
