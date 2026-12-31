/* The rain in nine languages, the growing button and the price of a text. */
import { drops, things } from './rain';

interface Language { id: string; name: string; says: string; means: string; things: string; word: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const data: { languages: Language[]; buttons: Record<string, string>[]; sums: { least: number; perDay: number } } = JSON.parse(one('[data-words]').dataset.words!);

const picks = all<HTMLInputElement>('[name="language"]');
const rain = () => {
  const language = data.languages[Number(picks.find((pick) => pick.checked)!.value)]!;
  const says = one('[data-says]');
  says.textContent = language.says;
  says.lang = language.id;
  one('[data-means]').textContent = language.means;
  one('[data-in]').textContent = `${language.name}, word by word:`;
  const kinds = things[language.things]!;
  one('[data-sky]').innerHTML = drops.map((drop, index) => `<svg viewBox="0 0 100 100" style="left:${drop.x.toFixed(1)}%;top:${drop.y.toFixed(1)}%;width:${drop.size.toFixed(1)}rem;--turn:${drop.turn.toFixed(0)}deg;--time:${drop.time.toFixed(1)}s;--wait:${drop.wait.toFixed(1)}s">${kinds[index % kinds.length]}</svg>`).join('');
};
picks.forEach((pick) => pick.addEventListener('change', rain));
rain();

const phrases = all<HTMLInputElement>('[name="phrase"]');
const width = one<HTMLInputElement>('#width');
const grow = () => {
  const phrase = data.buttons[Number(phrases.find((pick) => pick.checked)!.value)]!;
  let bad = 0;
  for (const row of all('[data-button]')) {
    const box = row.querySelector<HTMLElement>('b')!;
    box.style.width = `${width.value}px`;
    box.textContent = phrase[row.dataset.button!]!;
    const over = box.scrollWidth > box.clientWidth + 1;
    row.toggleAttribute('data-over', over);
    row.querySelector('small')!.textContent = over ? 'does not fit' : 'fits';
    bad += Number(over);
  }
  one('[data-width]').textContent = `${width.value} px`;
  one('[data-bad]').textContent = bad ? `${bad} of ${data.languages.length} languages do not fit into this button.` : 'Every language fits. Keep this width.';
};
[...phrases, width].forEach((field) => field.addEventListener('input', grow));
void document.fonts.ready.then(grow);
grow();

const text = one<HTMLTextAreaElement>('#text');
const wanted = all<HTMLInputElement>('[name="into"]');
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
const count = () => {
  const words = text.value.trim() ? text.value.trim().split(/\s+/).length : 0;
  const into = wanted.filter((pick) => pick.checked).map((pick) => data.languages.find((language) => language.id === pick.value)!);
  const price = words && into.length ? into.reduce((sum, language) => sum + Math.max(data.sums.least, words * language.word), 0) : 0;
  one('[data-count]').textContent = words.toLocaleString('en-GB');
  one('[data-price]').textContent = `€${Math.round(price).toLocaleString('en-GB')}`;
  one('[data-days]').textContent = words && into.length ? String(Math.max(1, Math.ceil(words / data.sums.perDay)) + 1) : '0';
  if (!note.value || note.value === wrote) {
    wrote = words && into.length ? `${words} words into ${into.map((language) => language.name).join(', ')}. About €${Math.round(price)}.` : '';
    note.value = wrote;
  }
};
[text, ...wanted].forEach((field) => field.addEventListener('input', count));
count();
