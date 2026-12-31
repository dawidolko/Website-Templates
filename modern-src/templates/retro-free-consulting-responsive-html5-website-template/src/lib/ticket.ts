/* Finds a ticket, however the number is typed, and shows how far the radio has come. */
interface Ticket { what: string; at: number; price: string; log: string[] }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const tickets: Record<string, Ticket> = JSON.parse(one('[data-tickets]').dataset.tickets!);
const input = one<HTMLInputElement>('#number');
const way = one('[data-way]');
const look = (typed: string) => {
  const digits = typed.replace(/\D/g, '');
  const number = `RT-${digits.padStart(4, '0')}`;
  const ticket = digits ? tickets[number] : undefined;
  way.hidden = !ticket;
  one('[data-none]').textContent = ticket ? '' : digits ? `We have no ticket ${number}. The number stands on the yellow slip, at the bottom.` : 'Write the number first. It stands on the yellow slip.';
  if (!ticket) {
    input.focus();
    return;
  }
  input.value = number;
  one('[data-what]').textContent = ticket.what;
  one('[data-price]').textContent = ticket.price;
  document.querySelectorAll('.steps li').forEach((step, index) => {
    step.toggleAttribute('data-done', index <= ticket.at);
    if (index === ticket.at) step.setAttribute('aria-current', 'step');
    else step.removeAttribute('aria-current');
  });
  one('[data-log]').replaceChildren(...[...ticket.log].reverse().map((text) => {
    const row = document.createElement('li');
    const [day, ...rest] = text.split(': ');
    const strong = document.createElement('b');
    strong.textContent = day!;
    row.append(strong, ` ${rest.join(': ')}`);
    return row;
  }));
  way.focus({ preventScroll: true });
};
one('[data-ask]').addEventListener('submit', (event) => { event.preventDefault(); look(input.value); });
document.querySelectorAll<HTMLElement>('[data-try]').forEach((button) => button.addEventListener('click', () => look(button.dataset.try!)));
