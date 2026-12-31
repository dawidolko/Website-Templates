/* Looks for free days in the planner, lays a strip of tape over them and hands them to the booking page or a calendar. */
import { gap, next, pieces, say, text, type Span } from './year';
interface Kind { id: string; name: string; days: number; price: number }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const form = one<HTMLFormElement>('[data-find]');
const { year, kinds, bookings }: { year: number; kinds: Kind[]; bookings: Span[] } = JSON.parse(form.dataset.find!);
const after = one<HTMLInputElement>('#after');
const [first, last] = [`${year}-01-01`, `${year}-12-31`];
const today = text(new Date());
/* Tomorrow at the earliest. When the year of the planner is over, it still shows how it works. */
const earliest = today >= first && today < last ? next(today) : first;
after.min = earliest;
after.max = last;
if (after.value < earliest) after.value = earliest;
let found: Span | undefined;
const asked = document.querySelector<HTMLInputElement>(`input[name="kind"][value="${CSS.escape(new URLSearchParams(location.search).get('kind') ?? '')}"]`);
if (asked) asked.checked = true;

const kind = () => kinds.find((each) => each.id === one<HTMLInputElement>('input[name="kind"]:checked').value)!;
const show = (from = after.value || earliest) => {
  const { days, price, id } = kind();
  found = gap(bookings, days, from < earliest ? earliest : from, last);
  one('[data-found]').replaceChildren(...(found ? pieces(found) : []).map((piece) => {
    const tape = document.createElement('span');
    tape.className = 'found';
    tape.style.cssText = `--m:${piece.month};--d:${piece.first};--n:${piece.last - piece.first + 1}`;
    return tape;
  }));
  one('[data-when]').textContent = !found ? 'Nothing left this year' : found.from === found.to ? say(found.from) : `${say(found.from)} to ${say(found.to)}`;
  one('[data-cost]').textContent = found ? `${days} ${days === 1 ? 'day' : 'days'} of work, €${price.toLocaleString('en-GB')} with paint` : 'Try an earlier date, or something smaller.';
  one('[data-do]').hidden = !found;
  if (found) one<HTMLAnchorElement>('[data-book]').href = `book.html?kind=${id}&from=${found.from}&to=${found.to}`;
};
form.addEventListener('change', () => show());
form.addEventListener('submit', (event) => event.preventDefault());
one('[data-later]').addEventListener('click', () => found && show(next(found.to)));
one('[data-save]').addEventListener('click', () => {
  if (!found) return;
  const plain = (day: string) => day.replaceAll('-', '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Freely Signs//Template//EN', 'BEGIN:VEVENT', `UID:${plain(found.from)}-${kind().id}@example.com`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${plain(found.from)}`, `DTEND;VALUE=DATE:${plain(next(found.to))}`, `SUMMARY:Lou paints: ${kind().name.toLowerCase()}`, 'END:VEVENT', 'END:VCALENDAR'];
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' })), download: 'lou-paints.ics' });
  link.click();
  URL.revokeObjectURL(link.href);
});
show();
