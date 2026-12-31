/* The frame maker: every choice draws the wall, the corner and the price again. The light slider sits below. */
import { arts } from './art';
import { drawn, frame, outer, type Moulding } from './frame';

const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
interface Shop { mouldings: (Moulding & { name: string; metre: number })[]; mounts: { name: string; colour: string }[]; glasses: { id: string; name: string; square: number; text: string }[]; work: number; mountSquare: number }
const shop: Shop = JSON.parse(one('[data-shop]').dataset.shop!);
const range = (id: string) => one<HTMLInputElement>(`#${id}`);
const chosen = (name: string) => Number(one<HTMLInputElement>(`[name="${name}"]:checked`).value);
const note = one<HTMLTextAreaElement>('#note');
let own: { url: string; w: number; h: number } | undefined;
let wrote = '';

const show = () => {
  const picture = chosen('art');
  const mine = picture === arts.length ? own : undefined;
  const shape = mine ?? arts[Math.min(picture, arts.length - 1)]!;
  const long = Number(range('size').value);
  const big = Math.max(shape.w, shape.h);
  const [w, h] = [Math.round((long * shape.w) / big), Math.round((long * shape.h) / big)];
  const mount = Number(range('mount').value);
  const moulding = shop.mouldings[chosen('moulding')]!;
  const glass = shop.glasses[chosen('glass')]!;
  const inside = mine ? `viewBox="0 0 ${mine.w} ${mine.h}" preserveAspectRatio="xMidYMid slice"><image width="${mine.w}" height="${mine.h}"/>` : drawn(arts[Math.min(picture, arts.length - 1)]!);
  const colour = shop.mounts[chosen('colour')]!;
  const look = { w, h, mount, colour: colour.colour, moulding, glass: glass.id, inside, key: 'wall' };
  const [ow, oh] = outer(look);
  const place = [120 - ow / 2, Math.max(4, 72 - oh / 2)] as const;
  one('[data-wall]').innerHTML = `<rect class="shade" x="${place[0] + 1.6}" y="${place[1] + 2.4}" width="${ow}" height="${oh}"/><g transform="translate(${place.join(' ')})">${frame(look)}</g>`;
  const see = moulding.wide + Math.min(mount, 5) + 5;
  one('[data-corner]').setAttribute('viewBox', `${ow - see} 0 ${see} ${see}`);
  one('[data-corner]').innerHTML = frame({ ...look, key: 'corner' });
  if (mine) all<SVGImageElement>('[data-wall] image, [data-corner] image').forEach((image) => image.setAttribute('href', mine.url));
  const round = (value: number) => value.toFixed(1).replace('.0', '');
  one('[data-size]').textContent = `${w} × ${h} cm`;
  one('[data-mount]').textContent = mount ? `${mount} cm` : 'none';
  one('[data-outer]').textContent = `${round(ow)} × ${round(oh)} cm with the frame`;
  const area = ((w + 2 * mount) * (h + 2 * mount)) / 10000;
  const price = Math.round((((ow + oh) * 2) / 100) * moulding.metre + area * (glass.square + (mount ? shop.mountSquare : 0)) + shop.work);
  one('[data-price]').textContent = `€${price}`;
  one('[data-glass]').textContent = glass.text;
  if (!note.value || note.value === wrote) {
    wrote = `${moulding.name}, ${mount ? `${mount} cm mount in ${colour.name.toLowerCase()}` : 'no mount'}, ${glass.name.toLowerCase()}, picture ${w} × ${h} cm. About €${price}.`;
    note.value = wrote;
  }
};
one('[data-shop]').addEventListener('input', (event) => {
  if ((event.target as HTMLElement).id !== 'own') show();
});
range('own').addEventListener('change', () => {
  const file = range('own').files?.[0];
  const say = one('[data-own]');
  if (!file) return;
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    if (own) URL.revokeObjectURL(own.url);
    own = { url, w: image.naturalWidth || 400, h: image.naturalHeight || 300 };
    const choice = one<HTMLInputElement>('[data-mine]');
    choice.disabled = false;
    choice.checked = true;
    say.textContent = 'Your picture is in the frame. It has not left this device.';
    show();
  };
  image.onerror = () => {
    URL.revokeObjectURL(url);
    say.textContent = 'This file does not open as a picture. A JPG, PNG or WebP will.';
  };
  image.src = url;
});
show();

const years = range('years');
const fade = () => {
  const time = Number(years.value);
  one('[data-years]').textContent = time ? `${time} ${time === 1 ? 'year' : 'years'}` : 'new';
  all('[data-fade]').forEach((pane) => {
    const lost = Math.min(1, (time / 30) * Number(pane.dataset.fade));
    pane.style.filter = `saturate(${(1 - lost * 0.8).toFixed(2)}) sepia(${(lost * 0.45).toFixed(2)}) contrast(${(1 - lost * 0.4).toFixed(2)}) brightness(${(1 + lost * 0.22).toFixed(2)})`;
  });
};
years.addEventListener('input', fade);
fade();
