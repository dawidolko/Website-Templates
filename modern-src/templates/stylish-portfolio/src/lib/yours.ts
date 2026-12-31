/* Draws the pot of the address once more on the order page. */
import { draw, fromQuery, litres, widest, type Glaze, type Shape } from './pot';

const picture = document.querySelector<SVGSVGElement>('[data-yours]');
if (picture) {
  const { glazes, first }: { glazes: Glaze[]; first: { shape: Shape } } = JSON.parse(picture.dataset.yours!);
  const shape = fromQuery(location.search, first.shape);
  const glaze = glazes.find((each) => each.id === new URLSearchParams(location.search).get('glaze')) ?? glazes[0]!;
  const [wide, holds] = [widest(shape), litres(shape)];
  picture.setAttribute('viewBox', `${-wide - 1} ${-shape.height - 3} ${wide * 2 + 2} ${shape.height + 6}`);
  picture.innerHTML = draw(shape, glaze, 'yours');
  document.querySelector('[data-numbers]')!.textContent = `${Math.round(shape.height)} cm high, ${Math.round(wide * 2)} cm wide, ${holds < 1 ? `${Math.round(holds * 20) * 50} ml` : `${holds.toFixed(1)} litres`}, glazed in ${glaze.name.toLowerCase()}.`;
  document.querySelector<HTMLAnchorElement>('[data-back]')!.href = `index.html${location.search}`;
}
