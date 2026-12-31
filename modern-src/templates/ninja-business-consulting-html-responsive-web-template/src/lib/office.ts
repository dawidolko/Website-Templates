/* The first page: the sentence at four distances, the room from above and what it would cost. */
import { clap } from './clap';
import { clear, desks, heard, reach, reverb, share, wallArea, type Room } from './room';

export const office = () => {
  const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
  const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
  const fixes: { id: 'ceiling' | 'carpet' | 'curtains' | 'screens'; name: string; cost: number; by: string }[] = JSON.parse(one('[data-fixes]').dataset.fixes!);
  const input = one<HTMLInputElement>('#sentence');
  const boxes = all<HTMLInputElement>('[data-fix]');
  const sliders = [one<HTMLInputElement>('#long'), one<HTMLInputElement>('#wide')] as const;
  const room = (): Room => ({ long: Number(sliders[0].value), wide: Number(sliders[1].value), ...Object.fromEntries(boxes.map((box) => [box.dataset.fix!, box.checked])) }) as Room;

  const write = (line: HTMLElement, text: string, part: number) => {
    const arrived = heard(text, part);
    let index = 0;
    let whole = 0;
    const words = text.split(' ').map((word) => {
      const box = document.createElement('span');
      const letters = [...word].map((letter) => ({ letter, on: arrived[index++]! }));
      index += 1;
      for (const { letter, on } of letters) {
        if (on) box.append(letter);
        else {
          const gone = document.createElement('i');
          gone.textContent = letter;
          box.append(gone);
        }
      }
      if (letters.length && letters.every(({ on }) => on)) {
        box.className = 'whole';
        whole += 1;
      }
      return box;
    });
    line.replaceChildren(...words.flatMap((word, place) => (place ? [' ', word] : [word])));
    return whole;
  };

  const show = () => {
    const now = room();
    const text = input.value.trim().replace(/\s+/g, ' ') || input.defaultValue;
    const words = text.split(' ').length;
    for (const row of all('[data-metres]')) {
      const whole = write(row.querySelector<HTMLElement>('[data-line]')!, text, share(clear(now, Number(row.dataset.metres))));
      row.querySelector('[data-words]')!.textContent = whole === words ? 'every word' : whole ? `${whole} of ${words} words` : 'no word';
    }
    const far = reach(now);
    const time = reverb(now);
    const people = desks(now);
    const [me, ...others] = people as [{ x: number; y: number }, ...{ x: number; y: number }[]];
    const near = others.map((other) => Math.hypot(other.x - me.x, other.y - me.y) < far);
    const count = near.filter(Boolean).length;
    one('[data-plan]').setAttribute('viewBox', `-.4 -.4 ${now.long + 0.8} ${now.wide + 0.8}`);
    one('[data-plan]').innerHTML = `<defs><clipPath id="room"><path d="M0 0h${now.long}v${now.wide}H0z"/></clipPath></defs>
      <path class="floor${now.carpet ? ' floor--carpet' : ''}" d="M0 0h${now.long}v${now.wide}H0z"/>
      <circle class="reach" clip-path="url(#room)" cx="${me.x}" cy="${me.y}" r="${far.toFixed(2)}"/>
      ${people.map(({ x, y }, index) => `<path class="desk" d="M${x - 0.8} ${y - 0.75}h1.6v.75h-1.6z"/>${now.screens ? `<path class="screen" d="M${x - 0.95} ${y - 0.95}h1.9"/>` : ''}<circle class="${index ? (near[index - 1] ? 'person person--hears' : 'person') : 'person person--you'}" cx="${x}" cy="${y + 0.34}" r=".3"/>`).join('')}
      <path class="walls" d="M0 0h${now.long}v${now.wide}H0z"/>${now.curtains ? `<path class="curtain" d="M.2 .28${Array.from({ length: Math.floor((now.long - 0.4) / 0.5) }, () => 'q.125-.26 .25 0t.25 0').join('')}"/>` : ''}`;
    one('[data-count]').textContent = `${count} of ${others.length}`;
    one('[data-reach]').textContent = `Your voice carries ${far.toFixed(0)} m before it turns into a murmur.`;
    one('[data-time]').textContent = `${time.toFixed(1)} s`;
    one('[data-long]').textContent = `${now.long} m`;
    one('[data-wide]').textContent = `${now.wide} m`;
    const cost = fixes.reduce((sum, fix) => sum + (now[fix.id] ? fix.cost * (fix.by === 'floor' ? now.long * now.wide : fix.by === 'wall' ? wallArea(now) : people.length) : 0), 0);
    one('[data-cost]').textContent = cost ? `about €${(Math.round(cost / 100) * 100).toLocaleString('en-GB')}` : 'nothing yet';
  };
  [input, ...sliders, ...boxes].forEach((field) => field.addEventListener('input', show));
  one('[data-clap]').addEventListener('click', () => clap(reverb(room())));
  show();
};
