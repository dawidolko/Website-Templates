/* The wheel: sliders and the points on the clay change the same six numbers; a pot from the shelf is a starting shape. */
import { draw, fromQuery, litres, radius, toQuery, widest, type Glaze, type Shape } from './pot';
const one = <T extends Element = HTMLElement>(query: string) => document.querySelector<T>(query)!;
const all = <T extends Element = HTMLElement>(query: string) => [...document.querySelectorAll<T>(query)];
const scene = one<SVGSVGElement>('[data-wheel]');

const start = () => {
  const { glazes }: { glazes: Glaze[] } = JSON.parse(scene.dataset.wheel!);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const dial = (id: string) => one<HTMLInputElement>(`#${id}`);
  const keys = ['height', 'lip', 'neck', 'belly', 'at', 'foot'] as const;
  let shape = fromQuery(location.search, Object.fromEntries(keys.map((key) => [key, Number(dial(key).value)])) as unknown as Shape);
  const askedGlaze = one<HTMLInputElement>(`input[name="glaze"][value="${new URLSearchParams(location.search).get('glaze')}"]`);
  if (askedGlaze) askedGlaze.checked = true;

  const purpose = (volume: number) => {
    if (shape.foot < shape.belly * 0.34 && shape.height > 14) return 'It will lean. Give it a wider foot.';
    if (shape.neck < 1.5) return 'One daisy, or nothing at all.';
    if (shape.height > 42) return 'Umbrellas, or a very long sunflower.';
    if (shape.height <= 14 && shape.lip >= 7) return 'Soup, fruit, or keys by the door.';
    if (shape.height <= 15) return volume < 0.6 ? 'Tea, coffee, pencils.' : 'Salt, sugar, wooden spoons.';
    if (shape.neck < 3.5) return 'One branch, or a litre of water.';
    if (shape.lip > shape.belly) return 'A big bunch that wants to fall open.';
    return 'A bunch from the market.';
  };
  const show = (moving = false) => {
    const glaze = glazes.find((each) => each.id === one<HTMLInputElement>('input[name="glaze"]:checked').value)!;
    one('[data-pot]').innerHTML = draw(shape, glaze, 'wheel');
    const wide = widest(shape);
    const at = radius(shape);
    const points: Record<string, [number, number]> = { lip: [shape.lip, 1], neck: [shape.neck, Math.max(shape.at / 100 + 0.12, 0.86)], belly: [shape.belly, shape.at / 100], foot: [shape.foot, 0] };
    for (const [key, [, t]] of Object.entries(points)) one(`[data-grip="${key}"]`).setAttribute('transform', `translate(${at(t)} ${-shape.height * t})`);
    one('[data-high]').setAttribute('d', `M${-wide - 5} 0V${-shape.height}M${-wide - 6.2} 0h2.4M${-wide - 6.2} ${-shape.height}h2.4`);
    one('[data-high-text]').setAttribute('transform', `translate(${-wide - 6.4} ${-shape.height / 2})`);
    one('[data-high-text]').textContent = `${Math.round(shape.height)} cm`;
    if (moving) return;
    const volume = litres(shape);
    one('[data-holds]').textContent = volume < 1 ? `${Math.round(volume * 20) * 50} ml` : `${volume.toFixed(1)} litres`;
    one('[data-wide]').textContent = `${Math.round(wide * 2)} cm at the widest`;
    one('[data-for]').textContent = purpose(volume);
    one('[data-price]').textContent = `About €${Math.round((14 + shape.height * wide * 0.32) / 5) * 5}`;
    for (const key of keys) {
      dial(key).value = String(shape[key]);
      one(`output[for="${key}"]`).textContent = key === 'at' ? `${Math.round(shape.at)} %` : `${key === 'height' ? Math.round(shape.height) : (shape[key] * 2).toFixed(0)} cm`;
    }
    one<HTMLAnchorElement>('[data-order]').href = `order.html${toQuery(shape, glaze.id)}`;
  };

  /* The picture comes nearer for small pots. Never while a hand is on the clay. */
  const fit = () => {
    const room = Math.max(26, shape.height) + 6;
    const wide = Math.max(48, widest(shape) * 2 + 24, room * 0.82);
    scene.setAttribute('viewBox', `${-wide / 2} ${-room} ${wide} ${room + 11}`);
  };

  let turn = 0;
  const morph = (goal: Shape) => {
    cancelAnimationFrame(turn);
    if (calm.matches) return void ((shape = goal), show(), fit());
    const [from, begin] = [{ ...shape }, performance.now()];
    const step = (now: number) => {
      const t = Math.min(1, (now - begin) / 700);
      const ease = 1 - (1 - t) ** 3;
      shape = Object.fromEntries(keys.map((key) => [key, from[key] + (goal[key] - from[key]) * ease])) as unknown as Shape;
      if (t < 1) return show(true), void (turn = requestAnimationFrame(step));
      shape = goal;
      show();
      fit();
    };
    turn = requestAnimationFrame(step);
  };

  for (const key of keys) dial(key).addEventListener('change', fit);
  for (const key of keys) dial(key).addEventListener('input', () => ((shape = { ...shape, [key]: Number(dial(key).value) }), show()));
  for (const glaze of all('input[name="glaze"]')) glaze.addEventListener('change', () => show());
  for (const button of all('[data-start]')) button.addEventListener('click', () => {
    const pot: { shape: Shape; glaze: string } = JSON.parse(button.dataset.start!);
    one<HTMLInputElement>(`input[name="glaze"][value="${pot.glaze}"]`).checked = true;
    morph(pot.shape);
    one('#wheel').scrollIntoView({ block: 'start' });
  });

  const snap = (key: string, value: number) => {
    const { min, max, step } = dial(key);
    return Math.min(Number(max), Math.max(Number(min), Math.round(value / Number(step)) * Number(step)));
  };
  for (const grip of all<SVGGElement>('[data-grip]')) {
    const key = grip.dataset.grip as 'lip' | 'neck' | 'belly' | 'foot';
    const move = (event: PointerEvent) => {
      const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform((one<SVGGElement>('[data-ground]')).getScreenCTM()!.inverse());
      shape = { ...shape, [key]: snap(key, spot.x) };
      if (key === 'lip') shape.height = snap('height', -spot.y);
      if (key === 'belly') shape.at = snap('at', (-spot.y / shape.height) * 100);
      show();
    };
    grip.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      grip.setPointerCapture(event.pointerId);
      grip.addEventListener('pointermove', move);
    });
    for (const end of ['pointerup', 'pointercancel'] as const) grip.addEventListener(end, () => {
      grip.removeEventListener('pointermove', move);
      fit();
    });
  }
  show();
  fit();
};
if (scene) start();
