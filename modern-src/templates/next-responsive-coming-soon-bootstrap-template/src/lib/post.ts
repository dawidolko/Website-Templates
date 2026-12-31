/* The posting days, the stamp that moves from the sheet to the envelope and the letter that belongs to it. */
const one = <T extends Element>(selector: string) => document.querySelector<T>(selector)!;
const days = one<HTMLElement>('[data-days]');
const weekday = Number(days.dataset.days);
const now = new Date();
const first = (year: number, month: number) => {
  const date = new Date(year, month, 1);
  while (date.getDay() !== weekday) date.setDate(date.getDate() + 1);
  return date;
};
const posting: Date[] = [];
for (let step = 0; posting.length < 6; step += 1) {
  const date = first(now.getFullYear(), now.getMonth() + step);
  if (date > now) posting.push(date);
}
const next = posting[0];
const wait = Math.ceil((next.getTime() - now.getTime()) / 86400000);
one('[data-next]').textContent = `The next one leaves on ${next.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${wait === 1 ? 'tomorrow' : `in ${wait} days`}.`;
one('[data-mark-day]').textContent = next.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
one('[data-mark-month]').textContent = String(next.getFullYear());

/* Six months, each as a strip of days with the posting day marked. */
days.replaceChildren(
  ...posting.map((date) => {
    const item = document.createElement('li');
    const title = document.createElement('h3');
    title.textContent = date.toLocaleDateString('en-GB', { month: 'long' });
    const number = document.createElement('p');
    number.className = 'days__number';
    number.textContent = String(date.getDate());
    const strip = document.createElement('div');
    strip.className = 'days__month';
    strip.setAttribute('aria-hidden', 'true');
    const before = (new Date(date.getFullYear(), date.getMonth(), 1).getDay() + 6) % 7;
    const count = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= count; day += 1) {
      const mark = document.createElement('i');
      if (day === 1) mark.style.gridColumn = String(before + 1);
      if (day === date.getDate()) mark.className = 'on';
      strip.append(mark);
    }
    item.append(title, number, strip);
    return item;
  }),
);

const envelope = one<HTMLElement>('[data-envelope]');
const sheet = one<HTMLFormElement>('[data-sheet]');
const choose = () => {
  const radio = sheet.querySelector<HTMLInputElement>('input:checked')!;
  envelope.dataset.on = radio.value;
  envelope.classList.remove('envelope--posted');
  for (const stamp of envelope.querySelectorAll<HTMLElement>('[data-stamp]')) stamp.toggleAttribute('data-shown', stamp.dataset.stamp === radio.value);
  for (const letter of document.querySelectorAll<HTMLElement>('[data-letter]')) letter.hidden = letter.dataset.letter !== radio.value;
  one('[data-about]').textContent = radio.dataset.name!.toLowerCase();
};
sheet.addEventListener('change', choose);
choose();
envelope.addEventListener('demo-sent', () => envelope.classList.add('envelope--posted'));

export {};
