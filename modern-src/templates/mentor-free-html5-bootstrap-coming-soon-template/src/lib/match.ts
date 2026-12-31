/*
 * Reads the gaps in the headline, looks for the mentor who fits best and writes the letter in the
 * form below. A gap grows and shrinks with its words, also in browsers without field-sizing.
 */
interface Mentor { id: string; name: string; did: string; text: string; situations: number[]; ways: number[]; hows: number[]; times: number[]; chair: string }
type Gap = 'situation' | 'way' | 'time' | 'how';

const one = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const form = one<HTMLFormElement>('[data-say]');
const { mentors, hours, gaps }: { mentors: Mentor[]; hours: [number, number][]; gaps: Record<Gap, { options: string[] }> } = JSON.parse(form.dataset.say!);
const selects = [...form.querySelectorAll('select')];
const letter = one<HTMLTextAreaElement>('#letter');
let touched = false;
let ranking: Mentor[] = [];
let at = 0;

const ruler = document.createElement('span');
ruler.className = 'say__ruler';
ruler.setAttribute('aria-hidden', 'true');
selects[0].parentElement!.append(ruler);
const fit = () => {
  for (const select of selects) {
    ruler.textContent = select.selectedOptions[0].text;
    select.style.width = `calc(${Math.ceil(ruler.getBoundingClientRect().width) + 2}px + 1.35em)`;
  }
};

const choice = (gap: Gap) => Number(new FormData(form).get(gap));
const words = (gap: Gap) => gaps[gap].options[choice(gap)];
const score = (mentor: Mentor) =>
  (mentor.situations.includes(choice('situation')) ? 8 - mentor.situations.indexOf(choice('situation')) : 0) + (mentor.ways.includes(choice('way')) ? 4 : 0) + (mentor.times.includes(choice('time')) ? 2 : 0) + (mentor.hows.includes(choice('how')) ? 1 : 0);

const nextHour = (mentor: Mentor) => {
  const wanted = mentor.times.includes(choice('time')) ? choice('time') : mentor.times[0];
  const [weekday, hour] = hours[wanted];
  const date = new Date();
  date.setDate(date.getDate() + 2);
  while (date.getDay() !== weekday) date.setDate(date.getDate() + 1);
  return `${date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${hour}:00`;
};

const show = () => {
  const mentor = ranking[at];
  const when = nextHour(mentor);
  one('[data-name]').textContent = mentor.name;
  one('[data-did]').textContent = mentor.did;
  one('[data-text]').textContent = mentor.text;
  one('[data-hour]').textContent = when;
  one('[data-ask]').textContent = `Ask ${mentor.name} for this hour`;
  const good = [
    mentor.ways.includes(choice('way')) && words('way'),
    mentor.times.includes(choice('time')) && `is free on ${words('time')}`,
    mentor.hows.includes(choice('how')) && `likes to ${words('how')}`,
  ].filter(Boolean);
  const missing = !mentor.times.includes(choice('time')) ? ` Not on ${words('time')}, though.` : '';
  one('[data-fit]').textContent = good.length ? `${mentor.name} ${good.length > 1 ? `${good.slice(0, -1).join(', ')} and ${good.at(-1)}` : good[0]}.${missing}` : `Fits in another way than you asked.${missing}`;
  one('[data-chairs]').dataset.on = mentor.chair;
  for (const chair of document.querySelectorAll<SVGElement>('.match .chair--theirs')) chair.toggleAttribute('data-on', chair.dataset.chair === mentor.chair);
  if (!touched) letter.value = `Dear ${mentor.name},\nI am ${words('situation')} and would like an hour with you, on ${when}. I like to ${words('how')}.`;
};
const search = () => {
  fit();
  ranking = [...mentors].sort((a, b) => score(b) - score(a));
  at = 0;
  show();
};

form.addEventListener('change', search);
form.addEventListener('submit', (event) => event.preventDefault());
one('[data-else]').addEventListener('click', () => {
  at = (at + 1) % ranking.length;
  show();
});
letter.addEventListener('input', () => (touched = letter.value.trim() !== ''));
search();
document.fonts.ready.then(fit);
addEventListener('resize', fit);

export {};
