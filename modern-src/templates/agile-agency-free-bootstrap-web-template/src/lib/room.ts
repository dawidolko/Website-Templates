/* The room: ceiling and width decide which acts fit. Chosen acts make the evening. */
import { drawings } from './acts';

interface Act { id: string; name: string; who: string; high: number; wide: number; minutes: number; price: number; text: string }
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const acts: Act[] = JSON.parse(one('[data-acts]').dataset.acts!);
const [high, wide] = [one<HTMLInputElement>('#high'), one<HTMLInputElement>('#wide')];
const picks = all<HTMLInputElement>('[name="act"]');
const tonight = new Set<string>();
const note = one<HTMLTextAreaElement>('#note');
let wrote = '';
const metres = (value: number) => `${(value / 100).toFixed(1)} m`;
const fits = (act: Act) => act.high <= Number(high.value) && act.wide <= Number(wide.value);

const evening = () => {
  const list = acts.filter((act) => tonight.has(act.id));
  one('[data-list]').replaceChildren(...list.map((act) => {
    const row = document.createElement('li');
    const drop = document.createElement('button');
    row.innerHTML = `<svg viewBox="${act.id === 'wire' ? '-460 -420 920 430' : `${-Math.max(150, act.high / 2)} ${-Math.max(290, act.high * 1.03)} ${Math.max(300, act.high)} ${Math.max(300, act.high * 1.06)}`}" aria-hidden="true">${drawings[act.id]}</svg><span><b></b><small></small></span>`;
    row.querySelector('b')!.textContent = act.name;
    row.querySelector('small')!.textContent = `${act.minutes} min, €${act.price.toLocaleString('en-GB')}${fits(act) ? '' : '. Does not fit into your room any more'}`;
    drop.type = 'button';
    drop.className = 'link';
    drop.textContent = 'Take out';
    drop.setAttribute('aria-label', `Take out ${act.name}`);
    drop.addEventListener('click', () => { tonight.delete(act.id); show(); one('[data-sum]').focus(); });
    row.append(drop);
    return row;
  }));
  const price = list.reduce((sum, act) => sum + act.price, 0);
  one('[data-empty]').hidden = list.length > 0;
  one('[data-sum]').textContent = list.length ? `${list.reduce((sum, act) => sum + act.minutes, 0)} minutes on stage, €${price.toLocaleString('en-GB')}` : 'Nobody yet';
  if (!note.value || note.value === wrote) {
    wrote = list.length ? `${list.map((act) => act.name).join(', ')}. Ceiling ${metres(Number(high.value))}, floor ${metres(Number(wide.value))}.` : '';
    note.value = wrote;
  }
};
const show = () => {
  const [ceiling, floor] = [Number(high.value), Number(wide.value)];
  const act = acts[Number(picks.find((pick) => pick.checked)!.value)]!;
  const good = fits(act);
  /* The drawing always shows ten metres in height; walls and ceiling move in. */
  one('[data-hall]').innerHTML = `<path class="hall" d="M${-floor / 2} 0V${-ceiling}H${floor / 2}V0z"/><g class="${good ? 'act' : 'act act--off'}">${drawings[act.id]}</g>
    <path class="slab" d="M-900-1000H900V${-ceiling}H-900zM-900-1000H${-floor / 2}V0H-900zM900-1000H${floor / 2}V0H900z"/><path class="ground" d="M-900 0H900V60H-900z"/>
    <path class="mark" d="M${floor / 2 - 40} -6V${-ceiling + 6}m-9 12l9-12 9 12M${floor / 2 - 49} -18l9 12 9-12"/>${act.high > ceiling ? `<path class="over" d="M-150 ${-act.high}h300"/>` : ''}`;
  one('[data-high]').textContent = metres(ceiling);
  one('[data-wide]').textContent = metres(floor);
  const count = acts.filter(fits).length;
  one('[data-count]').textContent = count ? `${count} of ${acts.length} acts fit` : 'Nobody fits, not even folded';
  picks.forEach((pick, index) => {
    const free = fits(acts[index]!);
    pick.closest('label')!.toggleAttribute('data-off', !free);
    pick.closest('label')!.querySelector('[data-fit]')!.textContent = free ? '' : ', does not fit';
  });
  one('[data-name]').textContent = act.name;
  one('[data-who]').textContent = act.who;
  one('[data-text]').textContent = act.text;
  const missing = [act.high > ceiling ? `${act.high - ceiling} cm of height` : '', act.wide > floor ? `${act.wide - floor} cm of floor` : ''].filter(Boolean);
  one('[data-need]').textContent = good ? `Needs ${metres(act.high)} up and ${metres(act.wide)} across. Fits.` : `Your room lacks ${missing.join(' and ')}.`;
  const add = one<HTMLButtonElement>('[data-add]');
  add.disabled = !good || tonight.has(act.id);
  add.textContent = tonight.has(act.id) ? 'In your evening' : `Take it, €${act.price.toLocaleString('en-GB')}`;
  evening();
};
one('[data-add]').addEventListener('click', () => {
  const act = acts[Number(picks.find((pick) => pick.checked)!.value)]!;
  tonight.add(act.id);
  one('[data-said]').textContent = `${act.name} is in your evening.`;
  show();
  one('[data-name]').focus();
});
[high, wide, ...picks].forEach((field) => field.addEventListener('input', show));
tonight.add('fold');
show();
