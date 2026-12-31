/* The five programs. Each one reads its own window and writes its own answer. */
const at = <T extends HTMLElement>(name: string) => document.querySelector<T>(`[data-at="${name}"]`)!;
const field = (id: string) => document.getElementById(id) as HTMLInputElement;

/* Either */
const decide = () => {
  const things = field('either-list').value.split('\n').map((line) => line.trim()).filter(Boolean);
  const answer = at('either');
  if (things.length < 2) {
    answer.textContent = things.length ? 'That is easy' : 'Between what?';
    at('either-note').textContent = things.length ? `There is only ${things[0]}.` : 'Write two things, one on each line.';
    return;
  }
  const last = answer.textContent;
  answer.textContent = things[Math.floor(Math.random() * things.length)];
  at('either-note').textContent = answer.textContent === last ? 'Again. It seems to mean it.' : 'Disappointed? Then you wanted the other one.';
};
at('either-go').addEventListener('click', decide);

/* Split */
const split = () => {
  const cents = Math.round(Number(field('split-sum').value) * 100 * (1 + Number(field('split-tip').value) / 100));
  const people = Math.floor(Number(field('split-people').value));
  const answer = at('split');
  const note = at('split-note');
  if (!(cents > 0) || !(people > 0)) {
    answer.textContent = '?';
    note.textContent = 'A sum and at least one person, please.';
    return;
  }
  const each = Math.floor(cents / people);
  const over = cents - each * people;
  answer.textContent = `€${(each / 100).toFixed(2)}`;
  note.textContent = over ? `${over === 1 ? 'One person pays' : `${over} people pay`} one cent more. Together €${(cents / 100).toFixed(2)}.` : `It comes out even. Together €${(cents / 100).toFixed(2)}.`;
};
for (const id of ['split-sum', 'split-people', 'split-tip']) field(id).addEventListener('input', split);

/* Enough */
const enough = () => {
  const goal = Math.max(1, Number(field('enough-goal').value) || 1);
  const words = field('enough-text').value.trim().split(/\s+/).filter(Boolean).length;
  at('enough-bar').style.setProperty('--full', String(Math.min(1, words / goal)));
  at('enough').textContent = words >= goal ? 'Enough.' : `${goal - words} to go`;
  at('enough-note').textContent = words >= goal ? `${words} words. Stop here.` : `${words} ${words === 1 ? 'word' : 'words'} of ${goal}`;
};
for (const id of ['enough-goal', 'enough-text']) field(id).addEventListener('input', enough);

/* Nap */
const nap = () => {
  const minutes = Number(document.querySelector<HTMLInputElement>('[name="nap"]:checked')!.value);
  const up = new Date(Date.now() + minutes * 60000);
  at('nap').textContent = `${String(up.getHours()).padStart(2, '0')}:${String(up.getMinutes()).padStart(2, '0')}`;
};
document.querySelectorAll('[name="nap"]').forEach((radio) => radio.addEventListener('change', nap));
setInterval(nap, 15000);

/* In Cats */
const row = at('cats-row');
const cats = () => {
  const count = (Number(field('cats-number').value) * Number(field('cats-unit').value)) / 0.46;
  const answer = at('cats');
  answer.textContent = !(count > 0) ? 'No cats' : count < 0.95 ? 'Not a whole cat' : `${count < 10 ? Number(count.toFixed(1)).toLocaleString('en-GB') : Math.round(count).toLocaleString('en-GB')} ${count.toFixed(1) === '1.0' ? 'cat' : 'cats'}`;
  const drawn = Math.max(0, Math.min(24, Math.round(count) || 0));
  [...row.children].forEach((cat, index) => ((cat as HTMLElement).toggleAttribute('data-off', index >= drawn)));
  at('cats-note').textContent = count > 24 ? 'We drew the first 24. The others are asleep.' : 'In a row, nose to tail.';
};
for (const id of ['cats-number', 'cats-unit']) field(id).addEventListener('input', cats);

split();
enough();
nap();
cats();
