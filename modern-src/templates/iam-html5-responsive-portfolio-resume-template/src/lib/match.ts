/* Reads a job advert on the device and prints which of the wanted things are in stock. Nothing is sent. */
interface Line { name: string; years?: number; find: string }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const field = one<HTMLTextAreaElement>('#advert');
const { skills, missing, advert }: { skills: Line[]; missing: Line[]; advert: string } = JSON.parse(field.dataset.stock!);
const list = (target: string, lines: Line[], say: (line: Line) => string) => {
  one(target).replaceChildren(...lines.map((line) => {
    const row = document.createElement('li');
    row.className = 'line';
    row.append(...[line.name, say(line)].map((text) => Object.assign(document.createElement('span'), { textContent: text })));
    return row;
  }));
};
const check = () => {
  const text = field.value;
  const wanted = (line: Line) => new RegExp(line.find, 'i').test(text);
  const [found, none] = [skills.filter(wanted), missing.filter(wanted)];
  const known = found.length + none.length;
  list('[data-found]', found, (line) => `${line.years} years`);
  list('[data-none]', none, () => 'not in stock');
  one('[data-paper]').hidden = !text.trim();
  one('[data-some]').hidden = !none.length;
  one('[data-total]').textContent = known ? `${found.length} of ${known}` : 'nothing I know';
  one('[data-advice]').textContent = !known ? 'No word in this advert is on my list. Write to me anyway if you think that is wrong.' : found.length / known >= 0.7 ? 'That looks like a job for me.' : found.length / known >= 0.4 ? 'Half and half. Worth ten minutes on the phone.' : 'Somebody else will make you happier. I may know who.';
  one('[data-screen]').textContent = text.trim() ? `${text.trim().split(/\s+/).length} words read, ${found.length} found` : 'Waiting for your advert';
};
field.addEventListener('input', check);
one('[data-example]').addEventListener('click', () => {
  field.value = advert;
  check();
});
one('[data-clear]').addEventListener('click', () => {
  field.value = '';
  check();
  field.focus();
});
check();
