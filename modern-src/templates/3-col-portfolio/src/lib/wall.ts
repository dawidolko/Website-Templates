/*
 * Tries a paper on a wall. The room is drawn in centimetres. The number of rolls is counted as a decorator does it:
 * strips of 53 cm, each cut to whole repeats with 10 cm to spare, from rolls of 10.05 m.
 */
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const room = one<SVGSVGElement>('[data-room]');
const data: { repeat: number; tile: number; price: number; roll: { width: number; length: number }; ways: string[][] } = JSON.parse(room.dataset.room!);
const [wide, high] = [one<HTMLInputElement>('#wide'), one<HTMLInputElement>('#high')];
const picked = (name: string) => one<HTMLInputElement>(`input[name="${name}"]:checked`);

const show = () => {
  const [width, height] = [Number(wide.value), Number(high.value)];
  const repeat = Math.round(data.repeat * Number(picked('size').value));
  const strips = Math.ceil(width / data.roll.width);
  const cut = Math.ceil((height + 10) / repeat) * repeat;
  const each = Math.max(1, Math.floor(data.roll.length / cut));
  const rolls = Math.ceil(strips / each);
  one('[data-wide]').textContent = `${(width / 100).toFixed(1)} m`;
  one('[data-high]').textContent = `${(height / 100).toFixed(1)} m`;
  one('[data-rolls]').textContent = `${rolls} ${rolls === 1 ? 'roll' : 'rolls'}`;
  one('[data-sum]').textContent = `€${rolls * data.price}. ${strips} strips of ${(cut / 100).toFixed(2)} m, ${each} from each roll. The repeat is ${repeat} cm.`;
  const zoom = Math.max(width + 40, 420);
  room.setAttribute('viewBox', `${(width - zoom) / 2} ${-20} ${zoom} ${height + 90}`);
  one('[data-wall]').setAttribute('width', String(width));
  one('[data-wall]').setAttribute('height', String(height));
  one('[data-floor]').setAttribute('transform', `translate(0 ${height})`);
  one('[data-lamp]').setAttribute('transform', `translate(${width - 60} ${height})`);
  one('[data-things]').setAttribute('transform', `translate(${Math.max(20, width / 2 - 130)} ${height})`);
  room.querySelector('pattern')!.setAttribute('patternTransform', `scale(${repeat / data.tile})`);
  const way = Number(picked('way').value);
  data.ways[way]!.forEach((color, index) => room.style.setProperty(`--p${index}`, color));
  const order = one<HTMLAnchorElement>('[data-order]');
  order.href = `../order.html?paper=${order.dataset.order}&way=${way}&rolls=${rolls}`;
};
for (const field of [wide, high, ...document.querySelectorAll<HTMLInputElement>('input[name="way"], input[name="size"]')]) field.addEventListener('input', show);
one('[data-print]').addEventListener('click', () => print());
show();
